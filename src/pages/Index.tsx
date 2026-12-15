import { FormEvent, useState } from "react";
import { EvidenceSearchResponse, MAX_CLAIM_LENGTH } from "@/lib/pubmed-search";
import "./Index.css";

type SearchState = "idle" | "loading" | "results" | "empty" | "error";

const suggestedQueries = [
  "malaria vaccine efficacy",
  "vitamin A supplementation and pregnancy",
  "air pollution and childhood asthma",
];

const Index = () => {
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
        setMessage(
          typeof payload?.message === "string"
            ? payload.message
            : "Evidence search is temporarily unavailable. No assessment was made.",
        );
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

  const handleSuggestion = (value: string) => {
    setClaim(value);
    void runSearch(value);
  };

  return (
    <div className="truthrx-site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="TruthRx home">
            <span className="brand-mark" aria-hidden="true">T</span>
            <span>TruthRx</span>
          </a>
          <nav aria-label="Main navigation" className="main-nav">
            <a href="#how-it-works">How it works</a>
            <a href="#scope">Scope</a>
            <a href="#privacy">Privacy</a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="hero-section" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-kicker">Evidence search for public health claims</p>
            <h1 id="hero-title">Follow the claim to the evidence.</h1>
            <p className="hero-description">
              Search biomedical literature related to a public health claim. Inspect the source records yourself; TruthRx does not issue a verdict.
            </p>
          </div>

          <div className="search-panel" id="search">
            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor="claim-input">What public claim are you researching?</label>
              <textarea
                id="claim-input"
                name="claim"
                value={claim}
                onChange={(event) => setClaim(event.target.value.slice(0, MAX_CLAIM_LENGTH))}
                placeholder="For example: malaria vaccine efficacy in children"
                maxLength={MAX_CLAIM_LENGTH}
                rows={3}
                aria-describedby="claim-help claim-count"
              />
              <div className="field-meta">
                <span id="claim-help">Use a public claim only. Do not include patient or personal health information.</span>
                <span id="claim-count" aria-live="polite">{claim.length}/{MAX_CLAIM_LENGTH}</span>
              </div>
              <div className="search-actions">
                <button className="primary-button" type="submit" disabled={state === "loading"}>
                  {state === "loading" ? "Searching PubMed…" : "Search evidence"}
                </button>
                <span className="source-note">Searches PubMed records</span>
              </div>
              <p className="search-disclaimer">
                A matching publication is not proof that a claim is true or false, and this is not medical advice.
              </p>
            </form>

            <div className="suggestions" aria-label="Example searches">
              <span>Try a search</span>
              {suggestedQueries.map((query) => (
                <button key={query} type="button" onClick={() => handleSuggestion(query)} disabled={state === "loading"}>
                  {query}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section
          className={`results-section ${state === "idle" ? "results-idle" : ""}`}
          aria-label="Evidence search results"
          aria-live="polite"
          aria-busy={state === "loading"}
        >
          {state === "idle" && (
            <div className="results-intro">
              <span className="section-rule" aria-hidden="true" />
              <p>Source records, dates, and links for a human to review.</p>
            </div>
          )}
          {state === "loading" && (
            <div className="search-status" role="status">
              <span className="loading-dot" aria-hidden="true" />
              Searching PubMed for records related to “{searchedClaim}”
            </div>
          )}
          {state === "error" && (
            <div className="status-panel status-error" role="alert">
              <h2 id="results-title">Search unavailable</h2>
              <p>{message}</p>
            </div>
          )}
          {state === "empty" && (
            <div className="status-panel" role="status">
              <h2 id="results-title">No matching PubMed records found</h2>
              <p>This search returned no records. That does not mean the claim is false or that no evidence exists elsewhere.</p>
            </div>
          )}
          {state === "results" && result && (
            <div className="results-content">
              <div className="results-heading">
                <div>
                  <p className="results-eyebrow">PubMed search results</p>
                  <h2 id="results-title">Records related to “{searchedClaim}”</h2>
                </div>
                <p className="result-count">{result.count} {result.count === 1 ? "record" : "records"}</p>
              </div>
              <ol className="record-list">
                {result.results.map((record) => (
                  <li key={record.pmid} className="record-item">
                    <h3><a href={record.url} target="_blank" rel="noreferrer">{record.title}</a></h3>
                    <p className="record-meta">
                      {record.journal} <span aria-hidden="true">·</span> {record.publishedAt}
                    </p>
                    {record.authors.length > 0 && <p className="record-authors">{record.authors.join(", ")}</p>}
                    <a className="record-link" href={record.url} target="_blank" rel="noreferrer">
                      View PubMed record <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ol>
              <p className="results-caveat">
                These are bibliographic search matches, not a review of study quality or a conclusion about the claim. Check each record and its context.
              </p>
            </div>
          )}
        </section>

        <section className="editorial-section" id="how-it-works" aria-labelledby="how-title">
          <div className="section-heading">
            <p className="section-kicker">The workflow</p>
            <h2 id="how-title">Find sources. Review them in context.</h2>
          </div>
          <div className="steps-list">
            <article className="step-item">
              <span className="step-number" aria-hidden="true">01</span>
              <div><h3>Enter a public claim</h3><p>Use the wording that people are discussing. Leave out personal, patient, and private information.</p></div>
            </article>
            <article className="step-item">
              <span className="step-number" aria-hidden="true">02</span>
              <div><h3>Search PubMed</h3><p>TruthRx sends the text to PubMed through NCBI E-utilities and requests a small set of matching literature records.</p></div>
            </article>
            <article className="step-item">
              <span className="step-number" aria-hidden="true">03</span>
              <div><h3>Open and assess the sources</h3><p>Read the original records and evaluate their methods, dates, population, and limits. The search does not assess the claim.</p></div>
            </article>
          </div>
        </section>

        <section className="scope-section" id="scope" aria-labelledby="scope-title">
          <div>
            <p className="section-kicker">Scope and limitations</p>
            <h2 id="scope-title">A source finder, not a medical authority.</h2>
          </div>
          <div className="scope-copy">
            <p>This prototype searches PubMed bibliographic records. PubMed may not contain public-health guidance, local policy, fact-checks, or every relevant source.</p>
            <p>TruthRx does not determine whether a claim is true, measure consensus, grade research quality, diagnose, recommend treatment, or replace a qualified health professional.</p>
            <p>Search results can be incomplete or irrelevant. Inspect the original publication and consult appropriate experts before communicating a health conclusion.</p>
          </div>
        </section>

        <section className="privacy-section" id="privacy" aria-labelledby="privacy-title">
          <div className="privacy-heading">
            <p className="section-kicker">Privacy</p>
            <h2 id="privacy-title">Search only public information.</h2>
          </div>
          <div className="privacy-copy">
            <p>TruthRx has no account or saved search history. Your search is sent to the TruthRx endpoint hosted by Vercel and then to NCBI PubMed to retrieve records. The endpoint does not store the claim in an application database. A transient IP-based request limit is used to reduce abuse; hosting and source providers may process request data under their own policies.</p>
            <p>Do not submit symptoms, patient details, private messages, or confidential material. This notice describes the current prototype; it must be updated if data handling changes.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top"><span className="brand-mark" aria-hidden="true">T</span><span>TruthRx</span></a>
        <p>Public health evidence search. PubMed records are provided by NCBI; TruthRx does not provide medical advice or claim verdicts.</p>
        <a href="https://www.linkedin.com/in/hassanismailtech" target="_blank" rel="noreferrer">Contact and corrections</a>
      </footer>
    </div>
  );
};

export default Index;
