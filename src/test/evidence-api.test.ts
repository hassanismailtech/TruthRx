// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { handleEvidenceRequest } from "../../api/evidence";

const result = {
  source: "PubMed" as const,
  searchedAt: "2026-12-15T12:00:00.000Z",
  count: 0,
  results: [],
};

function makeRequest(body: string, options: { method?: string; ip?: string; origin?: string; contentType?: string } = {}) {
  return new Request("https://truthrx.tech/api/evidence", {
    method: options.method ?? "POST",
    headers: {
      "content-type": options.contentType ?? "application/json",
      "x-real-ip": options.ip ?? crypto.randomUUID(),
      ...(options.origin ? { origin: options.origin } : {}),
    },
    body: options.method === "GET" ? undefined : body,
  });
}

describe("POST /api/evidence", () => {
  beforeEach(() => vi.clearAllMocks());

  it("rejects non-POST methods", async () => {
    const response = await handleEvidenceRequest(makeRequest("", { method: "GET" }));
    expect(response.status).toBe(405);
    expect(response.headers.get("allow")).toBe("POST");
  });

  it("rejects cross-origin requests", async () => {
    const response = await handleEvidenceRequest(makeRequest(JSON.stringify({ claim: "public claim" }), {
      origin: "https://attacker.example",
    }));
    expect(response.status).toBe(403);
  });

  it("validates JSON and rejects oversized bodies", async () => {
    const invalid = await handleEvidenceRequest(makeRequest("{"), { email: "research@truthrx.tech" });
    expect(invalid.status).toBe(400);

    const oversized = await handleEvidenceRequest(
      makeRequest(JSON.stringify({ claim: "x".repeat(5_000) }), { ip: "oversized-case" }),
      { email: "research@truthrx.tech" },
    );
    expect(oversized.status).toBe(413);
  });

  it("does not call NCBI until the developer contact is configured", async () => {
    const search = vi.fn();
    const response = await handleEvidenceRequest(
      makeRequest(JSON.stringify({ claim: "public health claim" }), { ip: "no-email-case" }),
      { search },
    );
    expect(response.status).toBe(503);
    expect(search).not.toHaveBeenCalled();
  });

  it("returns normalized source results for a valid query", async () => {
    const search = vi.fn().mockResolvedValue(result);
    const response = await handleEvidenceRequest(
      makeRequest(JSON.stringify({ claim: "  public health claim  " }), { ip: "valid-search-case" }),
      { email: "research@truthrx.tech", search, now: () => 100_000 },
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(result);
    expect(search).toHaveBeenCalledWith("public health claim", { email: "research@truthrx.tech" });
    expect(response.headers.get("cache-control")).toBe("no-store");
  });

  it("rate-limits repeated requests in one function instance", async () => {
    const search = vi.fn().mockResolvedValue(result);
    const ip = `limit-${crypto.randomUUID()}`;
    const options = { email: "research@truthrx.tech", search, now: () => 200_000 };
    const statuses: number[] = [];
    for (let i = 0; i < 7; i += 1) {
      const response = await handleEvidenceRequest(
        makeRequest(JSON.stringify({ claim: "public health claim" }), { ip }),
        options,
      );
      statuses.push(response.status);
    }
    expect(statuses.slice(0, 6)).toEqual([200, 200, 200, 200, 200, 200]);
    expect(statuses[6]).toBe(429);
    expect(search).toHaveBeenCalledTimes(6);
  });
});
