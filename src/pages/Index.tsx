import { FormEvent, useState } from "react";
import { ArrowDownRight, ArrowUpRight, BookOpenText, CircleHelp, ExternalLink, FileSearch2, FileUp, ShieldAlert, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { EvidenceSearchResponse, MAX_CLAIM_LENGTH } from "@/lib/europe-pmc-search";
import { extractLocalPdf, PdfIntakeError } from "@/lib/local-pdf";
import { PageMeta } from "./PageMeta";
import "./Index.css";

type SearchState = "idle" | "loading" | "results" | "empty" | "error";
const suggestedQueries = ["Malaria vaccines reduce severe disease in children", "Vitamin A supplementation during pregnancy", "Air pollution increases childhood asthma risk"];

function EvidenceSearch() {
  const [claim, setClaim] = useState("");
  const [searchedClaim, setSearchedClaim] = useState("");
  const [state, setState] = useState<SearchState>("idle");
  const [result, setResult] = useState<EvidenceSearchResponse | null>(null);
  const [message, setMessage] = useState("");
  const [pdfText, setPdfText] = useState("");
  const [pdfStatus, setPdfStatus] = useState("");
  const [pdfLoading, setPdfLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [aiMessage, setAiMessage] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  const runSearch = async (value: string) => {
    const normalized = value.trim();
    if (normalized.length < 3 || normalized.length > MAX_CLAIM_LENGTH) {
      setMessage(`Enter between 3 and ${MAX_CLAIM_LENGTH} characters.`); setState("error"); return;
    }
    setClaim(normalized); setSearchedClaim(normalized); setState("loading"); setMessage(""); setResult(null);
    try {
      const response = await fetch("/api/evidence", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ claim: normalized }) });
      const payload = await response.json();
      if (!response.ok) { setMessage(typeof payload?.message === "string" ? payload.message : "Evidence search is temporarily unavailable. No assessment was made."); setState("error"); return; }
      const data = payload as EvidenceSearchResponse;
      if (!Array.isArray(data.results)) { setMessage("The source returned an unreadable response. No assessment was made."); setState("error"); return; }
      setResult(data); setState(data.results.length ? "results" : "empty");
    } catch { setMessage("Connection failed. Check your internet connection and try again."); setState("error"); }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); void runSearch(claim); };

  const handlePdf = async (file?: File) => {
    setPdfText(""); setPdfStatus(""); setSuggestions([]); setAiMessage("");
    if (!file) return;
    setPdfLoading(true);
    try {
      const extracted = await extractLocalPdf(file);
      setPdfText(extracted.text);
      setPdfStatus(`Read ${extracted.pages} pages in this browser. The PDF was not uploaded.`);
    } catch (error) {
      const messages: Record<string, string> = {
        file_too_large: "Choose a PDF under 10 MB.", not_pdf: "This file does not appear to be a PDF.",
        too_many_pages: "This first version supports PDFs up to 30 pages.", no_extractable_text: "No selectable text was found. Scanned-image PDFs are not supported yet.",
        invalid_pdf: "This PDF could not be read. It may be encrypted, malformed, or unsupported.",
      };
      setPdfStatus(error instanceof PdfIntakeError ? messages[error.code] : "This PDF could not be read.");
    } finally { setPdfLoading(false); }
  };

  const selection = () => {
    const textarea = document.getElementById("pdf-extracted-text") as HTMLTextAreaElement | null;
    return textarea?.value.slice(textarea.selectionStart, textarea.selectionEnd).trim() ?? "";
  };

  const useSelectedPassage = () => {
    const passage = selection();
    if (!passage) { setPdfStatus("Select a passage in the extracted text first."); return; }
    setClaim(passage.slice(0, MAX_CLAIM_LENGTH)); setState("idle");
    setPdfStatus(passage.length > MAX_CLAIM_LENGTH ? "Passage copied and shortened to the 280-character claim limit. Edit it before searching." : "Passage copied into the claim field. Review it before searching.");
  };

  const suggestClaims = async () => {
    const excerpt = selection();
    if (excerpt.length < 30) { setAiMessage("Select at least 30 characters of text first."); return; }
    setAiLoading(true); setAiMessage(""); setSuggestions([]);
    try {
      const response = await fetch("/api/claim-suggestions", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ excerpt: excerpt.slice(0, 4_000) }) });
      const payload = await response.json();
      if (!response.ok) { setAiMessage(typeof payload?.message === "string" ? payload.message : "AI suggestions are unavailable."); return; }
      const claims = Array.isArray(payload?.suggestions) ? payload.suggestions.filter((item: unknown): item is string => typeof item === "string") : [];
      setSuggestions(claims);
      if (!claims.length) setAiMessage("No clear health claims were suggested in this passage.");
    } catch { setAiMessage("Could not reach the suggestion service. Your PDF remains in this browser."); }
    finally { setAiLoading(false); }
  };

  return <section className="search-stage" id="search" aria-labelledby="search-title">
    <div className="search-stage__intro">
      <p className="eyebrow-line"><span className="status-pin" /> Evidence intake / health</p>
      <h2 id="search-title">Bring the claim. Find its trail.</h2>
      <p>Paste a public health claim or open a text PDF locally. Search biomedical literature, then inspect each original record in context.</p>
      <div className="search-facts"><span><BookOpenText size={17} aria-hidden="true" /> Crossref + Europe PMC</span><span><FileSearch2 size={17} aria-hidden="true" /> PDF text stays local</span><span><ShieldAlert size={17} aria-hidden="true" /> Sources, not verdicts</span></div>
    </div>
    <div className="search-console">
      <div className="search-console__topline"><span>Evidence workspace</span><span className="source-chip">Crossref · Europe PMC</span></div>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="claim-input">What public health claim are you researching?</label>
        <textarea id="claim-input" name="claim" value={claim} onChange={(event) => setClaim(event.target.value.slice(0, MAX_CLAIM_LENGTH))} placeholder="For example: A malaria vaccine reduces severe malaria in young children." maxLength={MAX_CLAIM_LENGTH} rows={3} aria-describedby="claim-help claim-count" />
        <div className="field-meta"><span id="claim-help">Use a public statement. Leave out patient, personal, or private information.</span><span id="claim-count" aria-live="polite">{claim.length}/{MAX_CLAIM_LENGTH}</span></div>
        <div className="search-actions"><button className="primary-button" type="submit" disabled={state === "loading"}>{state === "loading" ? "Searching literature…" : "Search evidence"}{state !== "loading" && <ArrowUpRight size={17} aria-hidden="true" />}</button><span className="source-note">Up to 8 literature records. Search matches are not an assessment.</span></div>
      </form>
      <div className="pdf-intake">
        <div className="pdf-intake__heading"><FileUp size={19} aria-hidden="true" /><div><strong>Have an article or health report?</strong><span>Extract selectable text in your browser. Nothing is uploaded.</span></div></div>
        <label className="pdf-picker" htmlFor="pdf-file">{pdfLoading ? "Reading PDF…" : "Choose a PDF"}<input id="pdf-file" type="file" accept="application/pdf,.pdf" onChange={(event) => void handlePdf(event.target.files?.[0])} disabled={pdfLoading} /></label>
        <p className="pdf-status" role="status">{pdfStatus || "Text PDFs up to 10 MB and 30 pages. Scanned image PDFs are not supported."}</p>
        {pdfText && <div className="pdf-extract"><label htmlFor="pdf-extracted-text">Extracted text ({pdfText.length.toLocaleString()} characters)</label><textarea id="pdf-extracted-text" value={pdfText} readOnly rows={7} aria-describedby="pdf-selection-help" /><span id="pdf-selection-help">Select a passage to search it or ask AI for candidate claims.</span><div className="pdf-actions"><button className="secondary-button" type="button" onClick={useSelectedPassage}>Use selected passage</button><button className="secondary-button ai-action" type="button" onClick={() => void suggestClaims()} disabled={aiLoading}><Sparkles size={16} aria-hidden="true" />{aiLoading ? "Finding candidate claims…" : "Suggest claims with AI"}</button></div><p className="ai-disclosure">AI sends only your selected passage (up to 4,000 characters) to Vercel AI Gateway when configured. Suggestions are machine-generated leads, not fact-checks.</p>{aiMessage && <p className="pdf-status" role="status">{aiMessage}</p>}{suggestions.length > 0 && <ul className="claim-suggestions" aria-label="AI suggested claims">{suggestions.map((item, index) => <li key={`${index}-${item}`}><span>{item}</span><button type="button" onClick={() => { setClaim(item); setState("idle"); }}>Use claim</button></li>)}</ul>}</div>}
      </div>
      <div className="suggestions" aria-label="Example searches"><span>Try a public claim</span>{suggestedQueries.map((query) => <button key={query} type="button" onClick={() => { setClaim(query); void runSearch(query); }} disabled={state === "loading"}>{query}<ArrowUpRight size={13} aria-hidden="true" /></button>)}</div>
      <p className="search-disclaimer">Claim searches are sent to TruthRx and scholarly metadata services Crossref and Europe PMC. Do not submit patient details, private messages, or confidential material. For research support only; not medical advice.</p>
    </div>
    <div className={`results-stage ${state === "idle" ? "results-stage--idle" : ""}`} aria-live="polite" aria-busy={state === "loading"}>
      {state === "idle" && <div className="result-placeholder"><div className="placeholder-symbol"><FileSearch2 size={24} aria-hidden="true" /></div><div><h3>Your source trail starts here.</h3><p>Search a public claim to see literature records, publication details, and links to original sources.</p></div><ArrowDownRight className="placeholder-arrow" size={24} aria-hidden="true" /></div>}
      {state === "loading" && <p className="search-status" role="status"><span className="loading-dot" aria-hidden="true" /> Searching scholarly sources for “{searchedClaim}”</p>}
      {state === "error" && <div className="status-panel status-panel--error" role="alert"><h3>Search unavailable</h3><p>{message}</p><p>No assessment was made. Try again when the service is available.</p></div>}
      {state === "empty" && <div className="status-panel" role="status"><h3>No matching records found</h3><p>This search returned no records from the connected indexes. That does not mean the claim is false or that no evidence exists elsewhere.</p></div>}
      {state === "results" && result && <div className="results-content"><div className="results-heading"><div><p className="results-eyebrow">{result.source} search results</p><h3>Records related to “{searchedClaim}”</h3></div><span className="result-count">{result.count} {result.count === 1 ? "record" : "records"}</span></div><ol className="record-list">{result.results.map((record) => <li key={record.id} className="record-item"><h4><a href={record.url} target="_blank" rel="noreferrer">{record.title}<ExternalLink size={15} aria-hidden="true" /></a></h4><p className="record-meta">{record.source} · {record.publishedAt}</p><p className="record-authors">{record.authors}</p><p className="record-identifiers">{[record.pmid && `PMID ${record.pmid}`, record.pmcid, record.doi && `DOI ${record.doi}`].filter(Boolean).join(" · ")}</p><a className="record-link" href={record.url} target="_blank" rel="noreferrer">Open original record <ArrowUpRight size={15} aria-hidden="true" /></a></li>)}</ol><p className="results-caveat">These are bibliographic search matches, not a review of study quality or a conclusion about the claim. Read each source in context.</p><p className="retrieved-at">Search completed {new Date(result.searchedAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })} · Source: {result.source}</p></div>}
    </div>
  </section>;
}

function EvidencePath() {
  return <section className="evidence-path section-frame" aria-labelledby="path-title"><div className="section-rail"><span>Evidence infrastructure</span></div><div className="section-main"><div className="section-heading-row"><div><p className="eyebrow-line">From a public claim to a reviewable trail</p><h2 id="path-title">Search is one step in the system.</h2></div><Link className="text-link" to="/platform">See the platform thesis <ArrowUpRight size={16} aria-hidden="true" /></Link></div><div className="path-diagram" aria-label="TruthRx evidence workflow"><article className="path-step"><span className="path-step__index">01</span><div className="path-step__icon"><FileSearch2 size={21} aria-hidden="true" /></div><h3>Capture what was said</h3><p>Start with exact public wording or select a passage from a local PDF.</p></article><span className="path-connector" aria-hidden="true" /><article className="path-step path-step--active"><span className="path-step__index">02</span><div className="path-step__icon"><BookOpenText size={21} aria-hidden="true" /></div><h3>Trace source material</h3><p>Search scholarly indexes and inspect linked literature records.</p></article><span className="path-connector" aria-hidden="true" /><article className="path-step"><span className="path-step__index">03</span><div className="path-step__icon"><ExternalLink size={21} aria-hidden="true" /></div><h3>Review, update, correct</h3><p>Human review and correction history shape the broader platform direction.</p></article></div><p className="path-boundary"><CircleHelp size={17} aria-hidden="true" /> A matching record does not tell you whether the claim is accurate.</p></div></section>;
}

export default function Index() {
  return <main id="main-content" className="home-page">
    <PageMeta title="TruthRx — Find the evidence trail behind health claims" description="Search public health claims against biomedical literature. Extract PDF text locally, inspect dated sources, and keep machine suggestions separate from evidence." path="/" />
    <section className="home-hero" aria-labelledby="hero-title"><div className="home-hero__copy"><p className="hero-context"><span className="hero-context__mark" aria-hidden="true" /> Evidence infrastructure, starting with health</p><h1 id="hero-title">A health claim should never lose its <em>source.</em></h1><p className="hero-lead">Claims travel through feeds, conversations and newsrooms. Their wording, evidence and context are harder to carry along. TruthRx is building a traceable path from what was said to the sources behind it, with human review and corrections as the longer-term direction.</p><div className="hero-actions"><a className="primary-button" href="#search">Search a public claim <ArrowUpRight size={17} aria-hidden="true" /></a><Link className="secondary-button" to="/platform">Explore the platform <ArrowDownRight size={16} aria-hidden="true" /></Link></div><p className="hero-limit"><strong>Available now</strong> Literature search across Crossref and Europe PMC, plus local text-PDF extraction. Search records are not a judgment about a claim.</p></div><div className="hero-visual" aria-label="Illustrative view of a claim connected to inspectable source records"><div className="hero-visual__caption"><span>THE EVIDENCE TRAIL</span><span>PUBLIC CLAIM → SOURCES</span></div><div className="trail-window"><div className="trail-window__top"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>TruthRx / evidence workspace</span><span className="window-status"><i /> Live workflow</span></div><div className="trail-claim"><span className="trail-kicker">START WITH THE WORDS</span><p>“What evidence is available for this public health claim?”</p><span className="trail-source">Public claim · supplied by researcher</span></div><div className="trail-route" aria-hidden="true"><i /><span /><i /><span /><i /></div><div className="trail-records"><div className="trail-record trail-record--crossref"><span className="trail-record__icon"><BookOpenText size={18} aria-hidden="true" /></span><span><strong>Crossref</strong><small>Scholarly metadata search</small></span><span className="trail-record__tag">Available now</span></div><div className="trail-record trail-record--europe"><span className="trail-record__icon"><FileSearch2 size={18} aria-hidden="true" /></span><span><strong>Europe PMC</strong><small>Fallback literature search</small></span><span className="trail-record__tag">Available now</span></div><div className="trail-record trail-record--review"><span className="trail-record__icon"><CircleHelp size={18} aria-hidden="true" /></span><span><strong>Human review</strong><small>Planned product direction</small></span><span className="trail-record__tag">In design</span></div></div><div className="trail-window__footer"><span>Records open at their original source</span><span>Search ≠ assessment</span></div></div><p className="visual-side-note"><span>Keep the source attached.</span><span>Keep the judgment human.</span></p></div></section>
    <div className="home-band" aria-label="TruthRx product principles"><div><strong>Trace the claim</strong><span>Preserve the public wording and its origin</span></div><div><strong>Inspect the evidence</strong><span>Follow dated sources instead of opaque scores</span></div><div><strong>Keep judgment accountable</strong><span>Review, disagreement, and corrections belong in the record</span></div></div>
    <EvidenceSearch />
    <EvidencePath />
    <section className="stakes-section" aria-labelledby="stakes-title"><div className="stakes-section__lead"><p className="eyebrow-line">The cost of a missing trail</p><h2 id="stakes-title">A screenshot travels.<br /><em>The context often doesn’t.</em></h2><p>A health claim can be repeated far from the study, guidance or original report it came from. A headline can outlive its caveat. A correction can arrive after the first version has already spread.</p><p>For the person checking it, the first job is often simple and slow: recover the exact wording, find the source, and understand what that source actually says.</p></div><div className="stakes-note"><span className="stakes-note__mark" aria-hidden="true">Rx</span><div><p className="stakes-note__label">A workflow to earn</p><h3>Find the record.<br />Keep the trail.</h3><p>TruthRx starts with public health because source context matters here. The first release helps people search scholarly records and open the originals. Shared review and correction histories are a product direction, not a capability we claim today.</p><Link className="text-link" to="/teams">Explore the team workflow <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div></section>
    <section className="roadmap-section" aria-labelledby="roadmap-title"><div className="roadmap-section__heading"><p className="eyebrow-line">One connected system, built in stages</p><h2 id="roadmap-title">From a search to an evidence trail.</h2><p>The ambition is broader than one literature search. Each layer has to earn its place through real use, source quality and clear safeguards.</p></div><div className="roadmap-grid"><article className="roadmap-card roadmap-card--live"><span className="roadmap-card__state">Available now</span><span className="roadmap-card__step">01 / Find</span><h3>Bring a claim into view.</h3><p>Search a public health claim across connected scholarly indexes. Extract selectable text from a PDF locally and inspect the original records.</p><Link to="/#search" className="text-link">Try the workflow <ArrowUpRight size={16} aria-hidden="true" /></Link></article><article className="roadmap-card roadmap-card--planned"><span className="roadmap-card__state">Product direction</span><span className="roadmap-card__step">02 / Review</span><h3>Make reasoning reviewable.</h3><p>Explore human assessments, disagreement, updates and corrections linked to the claim and its sources. This workflow is not yet implemented.</p><Link to="/teams" className="text-link">See the team thesis <ArrowUpRight size={16} aria-hidden="true" /></Link></article><article className="roadmap-card roadmap-card--explore"><span className="roadmap-card__state">Under exploration</span><span className="roadmap-card__step">03 / Connect</span><h3>Meet people where they work.</h3><p>API and MCP access, browser-assisted intake and additional evidence domains need technical, user and source-policy validation before commitment.</p><Link to="/integrations" className="text-link">View integration direction <ArrowUpRight size={16} aria-hidden="true" /></Link></article></div></section>
    <section className="scope-band" aria-labelledby="scope-title"><div className="scope-band__label"><span className="scope-mark" aria-hidden="true">!</span><span>Trust starts with boundaries</span></div><div className="scope-band__copy"><h2 id="scope-title">Evidence is not a verdict.</h2><p>TruthRx searches biomedical literature and can extract text PDFs locally. It does not decide whether a claim is true, grade study quality, calculate consensus, or give medical advice. The platform thesis is broader: traceable evidence and review workflows across sources, tools, and teams.</p><Link className="light-link" to="/limitations">See current limitations <ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
    <section className="source-feature section-frame" aria-labelledby="source-title"><div className="section-rail"><span>Connected today</span></div><div className="section-main source-feature__main"><div className="source-feature__copy"><p className="eyebrow-line">Two live literature adapters</p><h2 id="source-title">Scholarly records, made searchable.</h2><p>TruthRx searches Crossref metadata first and Europe PMC as a fallback, then links to the original publication records. This is one source layer in a wider evidence infrastructure thesis.</p><Link className="text-link" to="/sources">How source records work <ArrowUpRight size={16} aria-hidden="true" /></Link></div><div className="source-tile"><div className="source-tile__top"><BookOpenText size={22} aria-hidden="true" /><span>SEARCH SOURCES</span></div><strong>Crossref + Europe PMC</strong><p>Scholarly publication metadata</p><div className="source-tile__bottom"><span>Open records</span><span className="source-active"><i aria-hidden="true" /> Live search</span></div></div></div></section>
    <section className="closing-cta" aria-labelledby="closing-title"><div className="closing-cta__index">TRUTHRX / EVIDENCE INFRASTRUCTURE</div><div><h2 id="closing-title">Health is chapter one.</h2><p>The first workflow is a starting point for evidence operations across claims, sources, and review.</p></div><Link className="closing-cta__button" to="/integrations">Explore integration direction <ArrowUpRight size={17} aria-hidden="true" /></Link></section>
  </main>;
}
