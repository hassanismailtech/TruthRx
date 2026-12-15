import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Index from "@/pages/Index";

const renderHome = () => render(<MemoryRouter><Index /></MemoryRouter>);
const record = { id: "pmid:12345", pmid: "12345", title: "Malaria vaccine trial in children", source: "Public Health Journal", publishedAt: "2025-01-12", authors: "A. Researcher", url: "https://pubmed.ncbi.nlm.nih.gov/12345/" };
afterEach(() => vi.unstubAllGlobals());

describe("TruthRx evidence workflow", () => {
  it("searches a public health claim and renders dated source metadata without a verdict", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ source: "Europe PMC", searchedAt: "2026-12-15T12:00:00.000Z", count: 1, results: [record] }));
    vi.stubGlobal("fetch", fetchMock); renderHome();
    fireEvent.change(screen.getByLabelText(/what public health claim/i), { target: { value: "malaria vaccine efficacy in children" } });
    fireEvent.click(screen.getByRole("button", { name: "Search evidence" }));
    expect(await screen.findByRole("heading", { name: /records related to/i })).toBeInTheDocument();
    expect(screen.getByText(/2025-01-12/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /malaria vaccine trial/i })).toHaveAttribute("href", record.url);
    expect(screen.getByText(/not a review of study quality or a conclusion/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith("/api/evidence", expect.objectContaining({ method: "POST" }));
  });
  it("explains empty results without implying a claim is false", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ source: "Europe PMC", searchedAt: "2026-12-15T12:00:00.000Z", count: 0, results: [] })));
    renderHome();
    fireEvent.change(screen.getByLabelText(/what public health claim/i), { target: { value: "a rare public health claim" } });
    fireEvent.click(screen.getByRole("button", { name: "Search evidence" }));
    expect(await screen.findByRole("heading", { name: /no matching europe pmc records/i })).toBeInTheDocument();
    expect(screen.getByText(/does not mean the claim is false/i)).toBeInTheDocument();
  });
  it("offers local PDF extraction with a user selected passage", async () => {
    renderHome();
    expect(screen.getByText(/extract selectable text in your browser/i)).toBeInTheDocument();
    expect(screen.getByText(/nothing is uploaded/i)).toBeInTheDocument();
  });
});
