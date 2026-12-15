import {
  EvidenceSearchError,
  MAX_CLAIM_LENGTH,
  searchPubMedEvidence,
  type EvidenceSearchResponse,
} from "../src/lib/pubmed-search.js";

const MAX_BODY_BYTES = 4 * 1024;
const REQUESTS_PER_MINUTE = 6;
const WINDOW_MS = 60_000;
const MAX_TRACKED_ADDRESSES = 1_000;
const requestTimesByAddress = new Map<string, number[]>();

type Search = (
  claim: string,
  options: { email: string },
) => Promise<EvidenceSearchResponse>;

interface HandlerOptions {
  email?: string;
  search?: Search;
  now?: () => number;
}

class BodyTooLargeError extends Error {}

async function readBody(request: Request): Promise<string> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new BodyTooLargeError();
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

function response(body: unknown, status: number, extraHeaders: Record<string, string> = {}) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      ...extraHeaders,
    },
  });
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

function allowRequest(request: Request, now: number): boolean {
  const clientAddress = request.headers.get("x-real-ip") ?? "unknown";
  const prior = (requestTimesByAddress.get(clientAddress) ?? []).filter(
    (time) => now - time < WINDOW_MS,
  );
  if (prior.length >= REQUESTS_PER_MINUTE) {
    requestTimesByAddress.set(clientAddress, prior);
    return false;
  }

  prior.push(now);
  requestTimesByAddress.set(clientAddress, prior);
  if (requestTimesByAddress.size > MAX_TRACKED_ADDRESSES) {
    for (const [address, times] of requestTimesByAddress) {
      if (times.every((time) => now - time >= WINDOW_MS)) requestTimesByAddress.delete(address);
    }
    while (requestTimesByAddress.size > MAX_TRACKED_ADDRESSES) {
      const oldestAddress = requestTimesByAddress.keys().next().value;
      if (!oldestAddress) break;
      requestTimesByAddress.delete(oldestAddress);
    }
  }
  return true;
}

export async function handleEvidenceRequest(
  request: Request,
  options: HandlerOptions = {},
): Promise<Response> {
  if (request.method !== "POST") {
    return response({ error: "method_not_allowed", message: "Use POST for evidence search." }, 405, {
      Allow: "POST",
    });
  }
  if (!isSameOrigin(request)) {
    return response({ error: "origin_not_allowed", message: "This request origin is not allowed." }, 403);
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return response({ error: "invalid_content_type", message: "Send a JSON request." }, 415);
  }

  let rawBody: string;
  try {
    rawBody = await readBody(request);
  } catch (error) {
    if (error instanceof BodyTooLargeError) {
      return response({ error: "body_too_large", message: "The request is too large." }, 413);
    }
    return response({ error: "invalid_body", message: "The request could not be read." }, 400);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return response({ error: "invalid_json", message: "Enter a valid search." }, 400);
  }
  if (!body || typeof body !== "object" || typeof (body as { claim?: unknown }).claim !== "string") {
    return response({ error: "invalid_claim", message: "Enter a health claim to search." }, 400);
  }

  const claim = (body as { claim: string }).claim.trim();
  if (claim.length < 3 || claim.length > MAX_CLAIM_LENGTH) {
    return response(
      { error: "invalid_claim", message: `Use between 3 and ${MAX_CLAIM_LENGTH} characters.` },
      400,
    );
  }

  const now = options.now ?? Date.now;
  if (!allowRequest(request, now())) {
    return response(
      { error: "rate_limited", message: "Too many searches. Wait a minute and try again." },
      429,
      { "Retry-After": "60" },
    );
  }

  const email = options.email ?? process.env.NCBI_CONTACT_EMAIL;
  if (!email) {
    return response(
      {
        error: "service_not_configured",
        message: "Evidence search is temporarily unavailable while the service is configured.",
      },
      503,
    );
  }

  try {
    const result = await (options.search ?? searchPubMedEvidence)(claim, { email });
    return response(result, 200);
  } catch (error) {
    if (error instanceof EvidenceSearchError && error.code === "configuration") {
      return response({ error: "service_not_configured", message: "Evidence search is unavailable." }, 503);
    }
    if (error instanceof EvidenceSearchError && error.code === "invalid_query") {
      return response({ error: "invalid_claim", message: "Check the claim and try again." }, 400);
    }
    if (error instanceof EvidenceSearchError) {
      return response(
        {
          error: "source_unavailable",
          message: "PubMed could not complete this search. No assessment was made.",
        },
        503,
      );
    }
    return response(
      { error: "unexpected_error", message: "Evidence search is temporarily unavailable." },
      500,
    );
  }
}

export default {
  fetch(request: Request): Promise<Response> {
    return handleEvidenceRequest(request);
  },
};
