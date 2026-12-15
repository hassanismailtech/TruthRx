// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { handleEvidenceRequest } from "../../api/evidence";

const result = { source: "Europe PMC" as const, searchedAt: "2026-12-15T12:00:00.000Z", count: 0, results: [] };
function makeRequest(body: string, options: { method?: string; ip?: string; origin?: string; contentType?: string } = {}) {
  return new Request("https://truthrx.tech/api/evidence", { method: options.method ?? "POST", headers: {
    "content-type": options.contentType ?? "application/json", "x-real-ip": options.ip ?? crypto.randomUUID(),
    ...(options.origin ? { origin: options.origin } : {}),
  }, body: options.method === "GET" ? undefined : body });
}

describe("POST /api/evidence", () => {
  beforeEach(() => vi.clearAllMocks());
  it("rejects non-POST and cross-origin requests", async () => {
    expect((await handleEvidenceRequest(makeRequest("", { method: "GET" }))).status).toBe(405);
    expect((await handleEvidenceRequest(makeRequest(JSON.stringify({ claim: "public claim" }), { origin: "https://attacker.example" }))).status).toBe(403);
  });
  it("validates JSON and body size", async () => {
    expect((await handleEvidenceRequest(makeRequest("{"))).status).toBe(400);
    expect((await handleEvidenceRequest(makeRequest(JSON.stringify({ claim: "x".repeat(5_000) }), { ip: "large-case" }))).status).toBe(413);
  });
  it("returns normalized results without source-contact configuration", async () => {
    const search = vi.fn().mockResolvedValue(result);
    const response = await handleEvidenceRequest(makeRequest(JSON.stringify({ claim: "  public health claim  " }), { ip: "valid-europe-case" }), { search, now: () => 100_000 });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(result);
    expect(search).toHaveBeenCalledWith("public health claim");
    expect(response.headers.get("cache-control")).toBe("no-store");
  });
  it("rate-limits repeated searches in one function instance", async () => {
    const search = vi.fn().mockResolvedValue(result);
    const ip = `limit-${crypto.randomUUID()}`;
    const statuses: number[] = [];
    for (let i = 0; i < 7; i += 1) statuses.push((await handleEvidenceRequest(makeRequest(JSON.stringify({ claim: "public health claim" }), { ip }), { search, now: () => 200_000 })).status);
    expect(statuses).toEqual([200, 200, 200, 200, 200, 200, 429]);
  });
});
