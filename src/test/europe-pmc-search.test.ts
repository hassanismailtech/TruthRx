// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { searchEvidence } from "@/lib/europe-pmc-search";

const crossrefPayload = { message: { items: [{
  DOI: "10.1234/example", title: ["A malaria vaccine study"], "container-title": ["Global Health Research"],
  published: { "date-parts": [[2025, 6, 1]] }, author: [{ given: "A.", family: "Author" }, { given: "B.", family: "Author" }],
}] } };

describe("scholarly literature adapters", () => {
  it("normalizes Crossref bibliographic metadata", async () => {
    const fetcher = vi.fn().mockResolvedValue(Response.json(crossrefPayload));
    const result = await searchEvidence("malaria vaccine efficacy", { fetcher, now: () => new Date("2026-12-15T12:00:00.000Z") });
    expect(result).toMatchObject({ source: "Crossref", count: 1, searchedAt: "2026-12-15T12:00:00.000Z" });
    expect(result.results[0]).toMatchObject({ id: "doi:10.1234/example", doi: "10.1234/example", title: "A malaria vaccine study", publishedAt: "2025-06-01", url: "https://doi.org/10.1234/example" });
    const requested = new URL(fetcher.mock.calls[0][0] as string);
    expect(requested.origin + requested.pathname).toBe("https://api.crossref.org/works");
    expect(requested.searchParams.get("query.bibliographic")).toBe("malaria vaccine efficacy");
    expect(requested.searchParams.get("rows")).toBe("8");
  });

  it("falls back to Europe PMC when Crossref is unavailable and bounds records", async () => {
    const rows = Array.from({ length: 12 }, (_, index) => ({ pmid: String(index + 1), title: `Record ${index + 1}` }));
    const fetcher = vi.fn()
      .mockRejectedValueOnce(new Error("Crossref unavailable"))
      .mockResolvedValueOnce(Response.json({ resultList: { result: rows } }));
    const result = await searchEvidence("health evidence query", { fetcher });
    expect(result.results).toHaveLength(8);
    expect(result.source).toBe("Europe PMC");
    const empty = await searchEvidence("different claim", { fetcher: vi.fn().mockResolvedValue(Response.json({ message: { items: [] } })) });
    expect(empty).toMatchObject({ count: 0, results: [] });
  });

  it("rejects invalid input and fails clearly when both providers return malformed data", async () => {
    const fetcher = vi.fn();
    await expect(searchEvidence("no", { fetcher })).rejects.toMatchObject({ code: "invalid_query" });
    expect(fetcher).not.toHaveBeenCalled();
    const malformed = vi.fn().mockResolvedValue(Response.json({}));
    await expect(searchEvidence("a sufficiently long query", { fetcher: malformed })).rejects.toMatchObject({ code: "upstream_unavailable" });
  });
});
