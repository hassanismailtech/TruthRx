export const MAX_CLAIM_LENGTH = 280;
export const MAX_RESULTS = 6;
const MAX_UPSTREAM_BYTES = 256 * 1024;

const EUTILS_BASE = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils";

export interface PubMedRecord {
  pmid: string;
  title: string;
  journal: string;
  publishedAt: string;
  authors: string[];
  url: string;
}

export interface EvidenceSearchResponse {
  source: "PubMed";
  searchedAt: string;
  count: number;
  results: PubMedRecord[];
}

export type EvidenceSearchErrorCode =
  | "invalid_query"
  | "configuration"
  | "upstream_unavailable"
  | "upstream_invalid";

export class EvidenceSearchError extends Error {
  constructor(public readonly code: EvidenceSearchErrorCode) {
    super(code);
    this.name = "EvidenceSearchError";
  }
}

interface SearchOptions {
  email: string;
  fetcher?: typeof fetch;
  timeoutMs?: number;
  now?: () => Date;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function normalizeRecords(payload: unknown): PubMedRecord[] {
  if (!payload || typeof payload !== "object") {
    throw new EvidenceSearchError("upstream_invalid");
  }

  const result = (payload as { result?: unknown }).result;
  if (!result || typeof result !== "object") {
    throw new EvidenceSearchError("upstream_invalid");
  }

  const summary = result as Record<string, unknown>;
  const uids = summary.uids;
  if (!Array.isArray(uids)) {
    throw new EvidenceSearchError("upstream_invalid");
  }

  return uids
    .slice(0, MAX_RESULTS)
    .map((uid): PubMedRecord | null => {
      if (typeof uid !== "string" || !/^\d+$/.test(uid)) return null;
      const item = summary[uid];
      if (!item || typeof item !== "object") return null;

      const record = item as Record<string, unknown>;
      if (typeof record.title !== "string" || !record.title.trim()) return null;
      const authors = Array.isArray(record.authors)
        ? record.authors
            .map((author) => {
              if (!author || typeof author !== "object") return "";
              const name = (author as { name?: unknown }).name;
              return typeof name === "string" ? name : "";
            })
            .filter(Boolean)
            .slice(0, 3)
        : [];

      return {
        pmid: uid,
        title: record.title.trim(),
        journal:
          typeof record.fulljournalname === "string"
            ? record.fulljournalname
            : typeof record.source === "string"
              ? record.source
              : "PubMed record",
        publishedAt:
          typeof record.pubdate === "string" ? record.pubdate : "Date not provided",
        authors,
        url: `https://pubmed.ncbi.nlm.nih.gov/${uid}/`,
      };
    })
    .filter((record): record is PubMedRecord => record !== null);
}

async function readJson(response: Response): Promise<unknown> {
  const declaredLength = Number(response.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_UPSTREAM_BYTES) {
    await response.body?.cancel();
    throw new EvidenceSearchError("upstream_invalid");
  }

  if (!response.body) throw new EvidenceSearchError("upstream_invalid");
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_UPSTREAM_BYTES) {
      await reader.cancel();
      throw new EvidenceSearchError("upstream_invalid");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new EvidenceSearchError("upstream_invalid");
  }
}

/** Searches PubMed and returns bibliographic candidates; it does not assess a claim. */
export async function searchPubMedEvidence(
  rawClaim: string,
  options: SearchOptions,
): Promise<EvidenceSearchResponse> {
  const claim = rawClaim.trim();
  if (claim.length < 3 || claim.length > MAX_CLAIM_LENGTH) {
    throw new EvidenceSearchError("invalid_query");
  }
  if (!options || !isValidEmail(options.email)) {
    throw new EvidenceSearchError("configuration");
  }

  const fetcher = options.fetcher ?? fetch;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? 8_000);
  const common = new URLSearchParams({
    db: "pubmed",
    tool: "truthrx",
    email: options.email,
    retmode: "json",
  });

  try {
    const searchParams = new URLSearchParams(common);
    searchParams.set("term", claim);
    searchParams.set("retmax", String(MAX_RESULTS));

    const searchResponse = await fetcher(
      `${EUTILS_BASE}/esearch.fcgi?${searchParams.toString()}`,
      { headers: { Accept: "application/json" }, signal: controller.signal },
    );
    if (!searchResponse.ok) throw new EvidenceSearchError("upstream_unavailable");

    const searchPayload = (await readJson(searchResponse)) as {
      esearchresult?: { idlist?: unknown };
    };
    const ids = searchPayload?.esearchresult?.idlist;
    if (!Array.isArray(ids) || ids.some((id) => typeof id !== "string" || !/^\d+$/.test(id))) {
      throw new EvidenceSearchError("upstream_invalid");
    }

    const boundedIds = ids.slice(0, MAX_RESULTS) as string[];
    if (boundedIds.length === 0) {
      return {
        source: "PubMed",
        searchedAt: (options.now ?? (() => new Date()))().toISOString(),
        count: 0,
        results: [],
      };
    }

    const summaryParams = new URLSearchParams(common);
    summaryParams.set("id", boundedIds.join(","));
    const summaryResponse = await fetcher(
      `${EUTILS_BASE}/esummary.fcgi?${summaryParams.toString()}`,
      { headers: { Accept: "application/json" }, signal: controller.signal },
    );
    if (!summaryResponse.ok) throw new EvidenceSearchError("upstream_unavailable");

    const results = normalizeRecords(await readJson(summaryResponse));
    return {
      source: "PubMed",
      searchedAt: (options.now ?? (() => new Date()))().toISOString(),
      count: results.length,
      results,
    };
  } catch (error) {
    if (error instanceof EvidenceSearchError) throw error;
    if (controller.signal.aborted) throw new EvidenceSearchError("upstream_unavailable");
    throw new EvidenceSearchError("upstream_invalid");
  } finally {
    clearTimeout(timeout);
  }
}
