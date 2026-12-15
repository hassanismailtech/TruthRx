// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { searchEvidence } from "@/lib/europe-pmc-search";

describe("Europe PMC literature adapter", () => {
  it("normalizes bibliographic metadata and builds a stable identifier URL", async () => {
    const fetcher = vi.fn().mockResolvedValue(Response.json({ resultList: { result: [{
      pmid: "12345", pmcid: "PMC67890", doi: "10.1234/example", title: "A malaria vaccine study",
      journalTitle: "Global Health Research", firstPublicationDate: "2025-06-01", authorString: "A. Author, B. Author",
    }] } }));
    const result = await searchEvidence("malaria vaccine efficacy", { fetcher, now: () => new Date("2026-12-15T12:00:00.000Z") });
    expect(result).toMatchObject({ source: "Europe PMC", count: 1, searchedAt: "2026-12-15T12:00:00.000Z" });
    expect(result.results[0]).toMatchObject({ id: "pmid:12345", pmid: "12345", title: "A malaria vaccine study", url: "https://pubmed.ncbi.nlm.nih.gov/12345/" });
    const requested = new URL(fetcher.mock.calls[0][0] as string);
    expect(requested.origin + requested.pathname).toBe("https://www.ebi.ac.uk/europepmc/webservices/rest/search");
    expect(requested.searchParams.get("query")).toBe("malaria vaccine efficacy");
    expect(requested.searchParams.get("pageSize")).toBe("8");
  });

  it("bounds records and maps an empty result list", async () => {
    const rows = Array.from({ length: 12 }, (_, index) => ({ pmid: String(index + 1), title: `Record ${index + 1}` }));
    const result = await searchEvidence("health evidence query", { fetcher: vi.fn().mockResolvedValue(Response.json({ resultList: { result: rows } })) });
    expect(result.results).toHaveLength(8);
    const empty = await searchEvidence("different claim", { fetcher: vi.fn().mockResolvedValue(Response.json({ resultList: { result: [] } })) });
    expect(empty).toMatchObject({ count: 0, results: [] });
  });

  it("rejects invalid input and malformed upstream payloads", async () => {
    const fetcher = vi.fn();
    await expect(searchEvidence("no", { fetcher })).rejects.toMatchObject({ code: "invalid_query" });
    expect(fetcher).not.toHaveBeenCalled();
    await expect(searchEvidence("a sufficiently long query", { fetcher: vi.fn().mockResolvedValue(Response.json({ resultList: {} })) })).rejects.toMatchObject({ code: "upstream_invalid" });
  });
});
