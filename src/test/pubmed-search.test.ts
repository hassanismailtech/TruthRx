import { describe, expect, it, vi } from "vitest";
import { searchPubMedEvidence } from "@/lib/pubmed-search";

const searchPayload = { esearchresult: { idlist: ["12345"] } };
const summaryPayload = {
  result: {
    uids: ["12345"],
    "12345": {
      uid: "12345",
      title: "A study title",
      fulljournalname: "Journal of Public Health",
      pubdate: "2025 Jan",
      authors: [{ name: "A. Researcher" }, { name: "B. Researcher" }],
    },
  },
};

describe("searchPubMedEvidence", () => {
  it("returns bounded, source-linked bibliographic records", async () => {
    const fetcher = vi.fn()
      .mockResolvedValueOnce(Response.json(searchPayload))
      .mockResolvedValueOnce(Response.json(summaryPayload));

    const result = await searchPubMedEvidence(" malaria vaccine efficacy ", {
      email: "research@truthrx.tech",
      fetcher,
      now: () => new Date("2026-12-15T12:00:00.000Z"),
    });

    expect(result).toEqual({
      source: "PubMed",
      searchedAt: "2026-12-15T12:00:00.000Z",
      count: 1,
      results: [{
        pmid: "12345",
        title: "A study title",
        journal: "Journal of Public Health",
        publishedAt: "2025 Jan",
        authors: ["A. Researcher", "B. Researcher"],
        url: "https://pubmed.ncbi.nlm.nih.gov/12345/",
      }],
    });
    expect(fetcher).toHaveBeenCalledTimes(2);
    const firstUrl = new URL(fetcher.mock.calls[0][0] as string);
    expect(firstUrl.hostname).toBe("eutils.ncbi.nlm.nih.gov");
    expect(firstUrl.searchParams.get("term")).toBe("malaria vaccine efficacy");
    expect(firstUrl.searchParams.get("tool")).toBe("truthrx");
    expect(firstUrl.searchParams.get("email")).toBe("research@truthrx.tech");
    expect(firstUrl.searchParams.get("retmax")).toBe("6");
  });

  it("returns an empty result instead of manufacturing sample data", async () => {
    const fetcher = vi.fn().mockResolvedValueOnce(Response.json({ esearchresult: { idlist: [] } }));
    const result = await searchPubMedEvidence("rare public health claim", {
      email: "research@truthrx.tech",
      fetcher,
    });
    expect(result.count).toBe(0);
    expect(result.results).toEqual([]);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("rejects invalid query sizes before any network request", async () => {
    const fetcher = vi.fn();
    await expect(searchPubMedEvidence("  ", { email: "research@truthrx.tech", fetcher }))
      .rejects.toMatchObject({ code: "invalid_query" });
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("requires a configured developer contact address", async () => {
    const fetcher = vi.fn();
    await expect(searchPubMedEvidence("public health claim", { email: "", fetcher }))
      .rejects.toMatchObject({ code: "configuration" });
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("normalizes provider failures without passing raw errors through", async () => {
    const fetcher = vi.fn().mockResolvedValueOnce(new Response("", { status: 429 }));
    await expect(searchPubMedEvidence("public health claim", {
      email: "research@truthrx.tech",
      fetcher,
    })).rejects.toMatchObject({ code: "upstream_unavailable" });
  });

  it("rejects provider payloads above the response-size limit", async () => {
    const oversized = new Response(" ".repeat(256 * 1024 + 1), { status: 200 });
    const fetcher = vi.fn().mockResolvedValueOnce(oversized);
    await expect(searchPubMedEvidence("public health claim", {
      email: "research@truthrx.tech",
      fetcher,
    })).rejects.toMatchObject({ code: "upstream_invalid" });
  });
});
