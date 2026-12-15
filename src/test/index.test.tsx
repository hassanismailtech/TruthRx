import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Index from "@/pages/Index";

const renderHome = () => render(<MemoryRouter><Index /></MemoryRouter>);

const record = {
  pmid: "12345",
  title: "Malaria vaccine trial in children",
  journal: "Journal of Public Health",
  publishedAt: "2025 Jan",
  authors: ["A. Researcher"],
  url: "https://pubmed.ncbi.nlm.nih.gov/12345/",
};

afterEach(() => vi.unstubAllGlobals());

describe("TruthRx evidence-search experience", () => {
  it("submits a public claim and shows dated, source-linked records without a verdict", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json({
      source: "PubMed",
      searchedAt: "2026-12-15T12:00:00.000Z",
      count: 1,
      results: [record],
    }));
    vi.stubGlobal("fetch", fetchMock);
    renderHome();

    fireEvent.change(screen.getByLabelText(/what public claim/i), {
      target: { value: "malaria vaccine efficacy in children" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Search evidence" }));

    expect(await screen.findByRole("heading", { name: /records related to/i })).toBeInTheDocument();
    expect(screen.getByText(/2025 Jan/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /malaria vaccine trial/i })).toHaveAttribute("href", record.url);
    expect(screen.getByText(/not a review of study quality or a conclusion/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith("/api/evidence", expect.objectContaining({ method: "POST" }));
  });

  it("explains an empty search without implying that a claim is false", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({
      source: "PubMed",
      searchedAt: "2026-12-15T12:00:00.000Z",
      count: 0,
      results: [],
    })));
    renderHome();
    fireEvent.change(screen.getByLabelText(/what public claim/i), { target: { value: "a rare public health claim" } });
    fireEvent.click(screen.getByRole("button", { name: "Search evidence" }));

    expect(await screen.findByRole("heading", { name: /no matching pubmed records/i })).toBeInTheDocument();
    expect(screen.getByText(/does not mean the claim is false/i)).toBeInTheDocument();
  });

  it("shows provider configuration errors without inventing results", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({
      error: "service_not_configured",
      message: "Evidence search is temporarily unavailable while the service is configured.",
    }, { status: 503 })));
    renderHome();
    fireEvent.change(screen.getByLabelText(/what public claim/i), { target: { value: "public health claim" } });
    fireEvent.click(screen.getByRole("button", { name: "Search evidence" }));

    expect(await screen.findByRole("heading", { name: "Search unavailable" })).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole("list")).not.toBeInTheDocument());
  });
});
