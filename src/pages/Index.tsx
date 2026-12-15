import { FormEvent, useState } from "react";
import { ArrowDownRight, ArrowUpRight, BookOpenText, CircleHelp, ExternalLink, FileSearch2, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { EvidenceSearchResponse, MAX_CLAIM_LENGTH } from "@/lib/pubmed-search";
import { PageMeta } from "./PageMeta";
import "./Index.css";

type SearchState = "idle" | "loading" | "results" | "empty" | "error";

const suggestedQueries = [
  "malaria vaccine efficacy in children",
  "vitamin A supplementation during pregnancy",
  "air pollution and childhood asthma",
];

function EvidenceSearch() {
  const [claim, setClaim] = useState("");
  const [searchedClaim, setSearchedClaim] = useState("");
  const [state, setState] = useState<SearchState>("idle");
  const [result, setResult] = useState<EvidenceSearchResponse | null>(null);
  const [message, setMessage] = useState("");

  const runSearch = async (value: string) => {
    const normalized = value.trim();
    if (normalized.length < 3 || normalized.length > MAX_CLAIM_LENGTH) {
      setMessage(`Enter between 3 and ${MAX_CLAIM_LENGTH} characters.`);
      setState("error");
      return;
    }

    setClaim(normalized);
    setSearchedClaim(normalized);
    setState("loading");
    setMessage("");
    setResult(null);

    try {
      const response = await fetch("/api/evidence", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ claim: normalized }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setMessage(typeof payload?.message === "string" ? payload.message : "Evidence search is temporarily unavailable. No assessment was made.");
        setState("error");
        return;
      }
      const searchResult = payload as EvidenceSearchResponse;
      if (!Array.isArray(searchResult.results)) {
        setMessage("The source returned an unreadable response. No assessment was made.");
        setState("error");
        return;
      }
      setResult(searchResult);
      setState(searchResult.results.length ? "results" : "empty");
    } catch {
      setMessage("Connection failed. Check your internet connection and try again.");
      setState("error");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void runSearch(claim);
  };

  return (
    <section className="search-stage" id="search" aria-labelledby="search-title">
      <div className="search-stage__intro">
        <p className="eyebrow-line"><span className="status-pin" /> PubMed record search</p>
        <h2 id="search-title">Start with the claim.</h2>
        <p>Search for biomedical records related to a public health statement. Open the original source and examine its context.</p>
        <div className="search-facts">
          <span><BookOpenText size={17} aria-hidden="true" /> PubMed only</span>
          <span><FileSearch2 size={17} aria-hidden="true" /> Up to 6 records</span>
          <span><ShieldAlert size={17} aria-hidden="true" /> No verdict generated</span>
        </div>
      </div>

      <div className="search-console">
        <div className="search-console__topline">
          <span>Evidence search</span>
          <span className="source-chip">NCBI · PubMed</span>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="claim-input">What public claim are you researching?</label>
          <textarea
            id="claim-input"
            name="claim"
            value={claim}
            onChange={(event) => setClaim(event.target.value.slice(0, MAX_CLAIM_LENGTH))}
            placeholder="Enter a short public claim…"
            maxLength={MAX_CLAIM_LENGTH}
            rows={3}
            aria-describedby="claim-help claim-count"
          />
          <div className="field-meta">
            <span id="claim-help">Do not include patient, personal, or private information.</span>
            <span id="claim-count" aria-live="polite">{claim.length}/{MAX_CLAIM_LENGTH}</span>
          </div>
          <div className="search-actions">
            <button className="primary-button" type="submit" disabled={state === "loading"}>
              {state === "loading" ? "Searching PubMed…" : "Search evidence"}
              {state !== "loading" && <ArrowUpRight size={17} aria-hidden="true" />}
            </button>
            <span className="source-note">The search returns bibliographic matches, not an assessment.</span>
          </div>
        </form>
        <div className="suggestions" aria-label="Example searches">
          <span>Example searches</span>
          {suggestedQueries.map((query) => (
            <button key={query} type="button" onClick={() => { setClaim(query); void runSearch(query); }} disabled={state === "loading"}>
              {query}<ArrowUpRight size={13} aria-hidden="true" />
            </button>
          ))}
        </div>
        <p className="search-disclaimer">Live PubMed requests are not enabled while source-contact configuration is pending. For information and research support only; not medical advice.</p>
      </div>

      <div className={`results-stage ${state === "idle" ? "results-stage--idle" : ""}`} aria-live="polite" aria-busy={state === "loading"}>
        {state === "idle" && (
          <div className="result-placeholder">
            <div className="placeholder-symbol"><FileSearch2 size={24} aria-hidden="true" /></div>
            <div><h3>Your source trail starts here.</h3><p>Search a public claim to see the matching PubMed records and links to the originals.</p></div>
            <ArrowDownRight className="placeholder-arrow" size={24} aria-hidden="true" />
          </div>
        )}
        {state === "loading" && <p className="search-status" role="status"><span className="loading-dot" aria-hidden="true" /> Searching PubMed for “{searchedClaim}”</p>}
        {state === "error" && <div className="status-panel status-panel--error" role="alert"><h3>Search unavailable</h3><p>{message}</p><p>No assessment was made. You can try again when the service is available.</p></div>}
        {state === "empty" && <div className="status-panel" role="status"><h3>No matching PubMed records found</h3><p>This search returned no records. That does not mean the claim is false or that no evidence exists elsewhere.</p></div>}
        {state === "results" && result && (
          <div className="results-content">
            <div className="results-heading">
              <div><p className="results-eyebrow">PubMed search results</p><h3>Records related to “{searchedClaim}”</h3></div>
              <span className="result-count">{result.count} {result.count === 1 ? "record" : "records"}</span>
            </div>
            <ol className="record-list">
              {result.results.map((record) => (
                <li key={record.pmid} className="record-item">
                  <h4><a href={record.url} target="_blank" rel="noreferrer">{record.title}<ExternalLink size={15} aria-hidden="true" /></a></h4>
                  <p className="record-meta">{record.journal} <span aria-hidden="true">·</span> {record.publishedAt}</p>
                  {record.authors.length > 0 && <p className="record-authors">{record.authors.join(", ")}</p>}
                  <a className="record-link" href={record.url} target="_blank" rel="noreferrer">Open PubMed record <ArrowUpRight size={15} aria-hidden="true" /></a>
                </li>
              ))}
            </ol>
            <p className="results-caveat">These are bibliographic search matches, not a review of study quality or a conclusion about the claim. Read each source in context.</p>
            <p className="retrieved-at">Search completed {new Date(result.searchedAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })} · Source: PubMed / NCBI</p>
          </div>
        )}
      </div>
    </section>
  );
}

function EvidencePath() {
  return (
    <section className="evidence-path section-frame" aria-labelledby="path-title">
      <div className="section-rail"><span>Current workflow</span></div>
      <div className="section-main">
        <div className="section-heading-row">
          <div><p className="eyebrow-line">From wording to source record</p><h2 id="path-title">A search is a starting point.</h2></div>
          <Link className="text-link" to="/methodology">Read the method <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="path-diagram" aria-label="TruthRx search process">
          <article className="path-step"><span className="path-step__index">01</span><div className="path-step__icon"><FileSearch2 size={21} aria-hidden="true" /></div><h3>Enter a public claim</h3><p>Use a short statement. Leave out private or patient information.</p></article>
          <span className="path-connector" aria-hidden="true" />
          <article className="path-step path-step--active"><span className="path-step__index">02</span><div className="path-step__icon"><BookOpenText size={21} aria-hidden="true" /></div><h3>Search PubMed</h3><p>TruthRx requests a small set of matching literature records.</p></article>
          <span className="path-connector" aria-hidden="true" />
          <article className="path-step"><span className="path-step__index">03</span><div className="path-step__icon"><ExternalLink size={21} aria-hidden="true" /></div><h3>Review the original</h3><p>Open each source and consider its methods, date, and context.</p></article>
        </div>
        <p className="path-boundary"><CircleHelp size={17} aria-hidden="true" /> A matching record does not tell you whether the claim is accurate.</p>
      </div>
    </section>
  );
}

const Index = () => (
  <main id="main-content" className="home-page">
    <PageMeta title="TruthRx — Find the sources behind health claims" description="Search public health claims against PubMed records. Follow source links and review the evidence in context; TruthRx does not issue claim verdicts." path="/" />
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="home-hero__copy">
        <p className="hero-context"><span className="hero-context__mark" aria-hidden="true" /> Evidence discovery for public health</p>
        <h1 id="hero-title">Follow health claims to the source.</h1>
        <p className="hero-lead">Search biomedical literature related to a public health statement. See the record, open the source, and understand what this search can—and cannot—tell you.</p>
        <div className="hero-actions">
          <a className="primary-button" href="#search">Search a claim <ArrowDownRight size={17} aria-hidden="true" /></a>
          <Link className="secondary-button" to="/methodology">Explore the method <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <p className="hero-limit">A source finder, not a medical authority or truth detector.</p>
      </div>
      <div className="hero-visual" aria-label="Illustration of a health claim linked to a PubMed source record">
        <div className="hero-visual__caption"><span>WORKFLOW DIAGRAM</span><span>QUERY → SOURCE</span></div>
        <div className="source-sheet source-sheet--back"><span className="sheet-rule sheet-rule--short" /><span className="sheet-rule" /><span className="sheet-rule sheet-rule--medium" /><span className="sheet-rule" /></div>
        <div className="source-sheet source-sheet--middle"><span className="sheet-label">PUBLIC CLAIM</span><strong>What does the literature say?</strong><span className="sheet-rule sheet-rule--medium" /><span className="sheet-rule" /></div>
        <div className="source-sheet source-sheet--front">
          <div className="record-top"><BookOpenText size={18} aria-hidden="true" /><span>PUBMED RECORD</span><span className="record-live-dot" /></div>
          <h2>Source metadata, made inspectable.</h2>
          <div className="sheet-rule sheet-rule--long" /><div className="sheet-rule sheet-rule--medium" />
          <div className="record-footer"><span>Journal · Date · Authors</span><ArrowUpRight size={15} aria-hidden="true" /></div>
        </div>
        <div className="visual-side-note"><span>Evidence is a path.</span><span>Every result points outward.</span></div>
      </div>
    </section>

    <div className="home-band" aria-label="Current product boundaries">
          <div><strong>One source in scope</strong><span>PubMed via NCBI E-utilities</span></div>
          <div><strong>Source-linked records</strong><span>Bibliographic matches, not a verdict</span></div>
          <div><strong>Privacy by default</strong><span>No account or saved search history</span></div>
    </div>

    <EvidenceSearch />
    <EvidencePath />

    <section className="scope-band" aria-labelledby="scope-title">
      <div className="scope-band__label"><span className="scope-mark" aria-hidden="true">!</span><span>Scope matters</span></div>
      <div className="scope-band__copy"><h2 id="scope-title">A search match is not a conclusion.</h2><p>TruthRx currently retrieves bibliographic records from PubMed. It does not assess whether a claim is true, grade study quality, calculate consensus, or give medical advice.</p><Link className="light-link" to="/limitations">See the limitations <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
    </section>

      <section className="source-feature section-frame" aria-labelledby="source-title">
      <div className="section-rail"><span>Source of record</span></div>
      <div className="section-main source-feature__main">
        <div className="source-feature__copy"><p className="eyebrow-line">Connected today</p><h2 id="source-title">One source. Clearly named.</h2><p>Every search in this prototype goes to PubMed, a database of biomedical literature maintained by the U.S. National Library of Medicine at the National Institutes of Health.</p><Link className="text-link" to="/sources">About PubMed and NCBI <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
        <div className="source-tile"><div className="source-tile__top"><BookOpenText size={22} aria-hidden="true" /><span>SEARCH SOURCE</span></div><strong>PubMed</strong><p>Biomedical literature records</p><div className="source-tile__bottom"><span>NCBI · NLM · NIH</span><span>Contact setup pending</span></div></div>
      </div>
    </section>

    <section className="closing-cta" aria-labelledby="closing-title">
      <div className="closing-cta__index">TRUTHRX / EVIDENCE SEARCH</div><div><h2 id="closing-title">Start with a source. Keep the context.</h2><p>Search a public claim and follow the results to their original records.</p></div><a className="closing-cta__button" href="#search">Search PubMed <ArrowUpRight size={17} aria-hidden="true" /></a>
    </section>
  </main>
);

export default Index;
