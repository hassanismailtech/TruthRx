import { ArrowDownRight, ArrowRight, ArrowUpRight, AudioLines, BookOpenText, Braces, Check, CircleDot, Globe2, Network, ShieldCheck, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import { PageMeta } from "./PageMeta";
import "./PlatformPages.css";

type CapabilityState = "Available now" | "Configuration pending" | "Planned" | "Under exploration";

function CapabilityTag({ state }: { state: CapabilityState }) {
  return <span className={`capability-tag capability-tag--${stateSlug(state)}`}><span aria-hidden="true" />{state}</span>;
}

function stateSlug(value: string) {
  return value.toLowerCase().replace(/[^a-z]+/g, "-").replace(/(^-|-$)/g, "");
}

function PageHero({ eyebrow, heading, lead, action, href = "/#search" }: { eyebrow: string; heading: string; lead: string; action: string; href?: string }) {
  return (
    <header className="platform-hero">
      <div className="platform-hero__copy">
        <p className="platform-kicker"><span className="platform-kicker__mark" aria-hidden="true" />{eyebrow}</p>
        <h1>{heading}</h1>
        <p className="platform-hero__lead">{lead}</p>
        <Link className="platform-button" to={href}>{action}<ArrowDownRight size={18} aria-hidden="true" /></Link>
      </div>
      <div className="platform-hero__art" aria-hidden="true">
        <div className="trail-orbit trail-orbit--outer" />
        <div className="trail-orbit trail-orbit--inner" />
        <div className="trail-core"><CircleDot size={31} strokeWidth={1.6} /><span>CLAIM</span><strong>01</strong></div>
        <div className="trail-node trail-node--evidence"><BookOpenText size={20} /><span>Evidence</span></div>
        <div className="trail-node trail-node--review"><ShieldCheck size={20} /><span>Human review</span></div>
        <div className="trail-node trail-node--history"><Workflow size={20} /><span>History</span></div>
        <div className="trail-art-caption"><span>PUBLIC WORDING</span><span>→</span><span>INSPECTABLE RECORD</span></div>
      </div>
    </header>
  );
}

function PageMetaBlock({ title, description, path }: { title: string; description: string; path: string }) {
  return <PageMeta title={title} description={description} path={path} />;
}

export function PlatformPage() {
  const stages = [
    { number: "01", title: "Capture the claim", state: "Planned" as const, text: "Keep the original public wording, where it appeared, when it was submitted, and the context needed to understand what is being said." },
    { number: "02", title: "Connect the evidence", state: "Available now" as const, text: "Crossref literature search, Europe PMC fallback, and local PDF text extraction are available. This is a starting source adapter, not full coverage or a claim assessment." },
    { number: "03", title: "Review in context", state: "Planned" as const, text: "A reviewer would inspect the evidence, record disagreement and limitations, and decide what can responsibly be shared." },
    { number: "04", title: "Keep the history", state: "Under exploration" as const, text: "Evidence changes. A future record could preserve who reviewed it, what changed, and when a correction or new source reopened the question." },
  ];

  return (
    <main id="main-content" className="platform-page">
      <PageMetaBlock title="TruthRx platform — evidence infrastructure for health claims" description="TruthRx is building a traceable evidence and review layer for public health claims. Explore the platform thesis and see what exists today." path="/platform" />
      <PageHero eyebrow="The TruthRx platform" heading="Evidence that keeps its history." lead="A public claim can move from a post to a newsroom, a community conversation, and a public-health response. TruthRx is building the evidence layer that helps those teams see what was said, where the sources came from, what a human reviewer concluded, and what changed next." action="See what works today" />

      <section className="platform-now" aria-labelledby="now-title">
        <div className="platform-now__stamp"><span className="platform-live-dot" /> CURRENT PRODUCT</div>
        <div><p className="platform-section-kicker">A real first slice, with a clear boundary</p><h2 id="now-title">Start with discovery.<br />Build toward evidence operations.</h2><p>The current product lets visitors search Crossref scholarly metadata, falls back to Europe PMC, and extracts selectable text from a local PDF, and optionally get candidate claims from a selected passage when AI Gateway is configured. It does not assess a claim, grade a paper, or save a review history. This working slice is a starting point for a larger evidence system, not the definition of the company.</p><Link className="platform-text-link" to="/#search">Explore the current search <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
        <aside className="platform-now__product"><div className="platform-now__product-head"><BookOpenText size={21} /><span>FIRST PRODUCT SURFACE</span><CapabilityTag state="Available now" /></div><div className="product-record"><span>QUERY</span><strong>Public health claim</strong><div className="product-record__line" /><span>SOURCE CONNECTOR</span><strong>PubMed · NCBI</strong><small>Bibliographic matches only · no conclusion</small></div><div className="platform-now__foot"><span>AI suggestions optional</span><span>01 live source</span></div></aside>
      </section>

      <section className="platform-process" aria-labelledby="process-title">
        <div className="platform-section-head"><div><p className="platform-section-kicker">The system we are exploring</p><h2 id="process-title">A claim is more than a search query.</h2></div><p>Retrieval finds material. Evidence operations preserve the chain of context, review, and change.</p></div>
        <div className="evidence-timeline">{stages.map((stage) => <article className={`timeline-stage timeline-stage--${stateSlug(stage.state)}`} key={stage.number}><div className="timeline-stage__top"><span>{stage.number}</span><CapabilityTag state={stage.state} /></div><h3>{stage.title}</h3><p>{stage.text}</p></article>)}</div>
        <p className="platform-footnote">The stages marked planned or exploratory are product hypotheses, not current functionality or a delivery promise.</p>
      </section>

      <section className="platform-thesis" aria-labelledby="thesis-title">
        <div className="platform-thesis__line"><span>WHY THIS LAYER</span><span className="thesis-line" /></div>
        <div className="platform-thesis__content"><h2 id="thesis-title">The web already has search.<br /><em>Trust needs a memory.</em></h2><p>Search can surface pages. TruthRx’s proposed layer connects a claim to inspectable sources and to the people, decisions, and corrections that make an evidence review accountable. If the model proves useful in health, the same provenance pattern may extend to other consequential claims—including finance—with domain-specific sources, safeguards, and review. That expansion is an open thesis, not a promise.</p><Link className="platform-thesis__link" to="/integrations">Explore the integration direction <ArrowRight size={17} aria-hidden="true" /></Link></div>
        <div className="thesis-graphic" aria-hidden="true"><div className="thesis-graphic__ring thesis-graphic__ring--1" /><div className="thesis-graphic__ring thesis-graphic__ring--2" /><span className="thesis-graphic__label thesis-graphic__label--claim">CLAIM</span><span className="thesis-graphic__label thesis-graphic__label--source">SOURCE</span><span className="thesis-graphic__label thesis-graphic__label--review">REVIEW</span><span className="thesis-graphic__center">Rx</span></div>
      </section>

      <section className="platform-cta"><div><p className="platform-section-kicker">Help shape the first workflow</p><h2>We are validating the work before scaling the system.</h2><p>We are looking for people who investigate public health claims and can walk through a recent real example: what they searched, what took time, who made the call, and what happened when new evidence appeared.</p></div><a className="platform-button platform-button--light" href="https://www.linkedin.com/in/hassanismailtech" target="_blank" rel="noreferrer">Talk to the founder <ArrowUpRight size={17} aria-hidden="true" /></a></section>
    </main>
  );
}

const integrationSurfaces = [
  { title: "Source adapters", label: "Evidence retrieval", icon: BookOpenText, state: "Planned" as const, detail: "Connect permitted health and public-health sources behind a consistent record format, with source identity, dates, retrieval time, context, and access notes." },
  { title: "API", label: "For products and teams", icon: Braces, state: "Planned" as const, detail: "A documented interface could let trusted tools request evidence records and provenance. The current web endpoint is not a supported public API." },
  { title: "MCP tools", label: "For AI-assisted workflows", icon: Network, state: "Under exploration" as const, detail: "MCP could make source retrieval available inside compatible research environments. Tool permissions, citation validation, data handling, and evaluation need design first." },
  { title: "Browser and social intake", label: "At the point of discovery", icon: Globe2, state: "Under exploration" as const, detail: "A user-controlled extension could help capture public claims with their visible source and context. Platform rules, privacy, consent, and non-intrusive behavior are release gates." },
];

export function IntegrationsPage() {
  return (
    <main id="main-content" className="platform-page integrations-page">
      <PageMetaBlock title="Integrations — TruthRx" description="Explore TruthRx's planned source adapters, API, MCP, and user-controlled browser integrations. None are currently available as public integrations." path="/integrations" />
      <PageHero eyebrow="Integration direction" heading="Bring evidence to the work." lead="Health claims travel through search, social feeds, messages, and editorial desks. TruthRx is exploring a shared evidence layer that can meet users in those workflows—without becoming another general-purpose web crawler." action="See the platform thesis" href="/platform" />
      <section className="integration-intro"><p className="platform-section-kicker">Designed as one evidence layer</p><h2>One provenance model.<br /><span>Many ways to reach it.</span></h2><p>The goal is not to rebuild the internet’s search and scraping infrastructure. It is to make health-claim evidence more traceable and reviewable, with source connectors and interfaces that can evolve independently.</p></section>
      <section className="integration-grid" aria-label="Planned TruthRx integration surfaces">{integrationSurfaces.map(({ title, label, icon: Icon, state, detail }, index) => <article className={`integration-card integration-card--${index + 1}`} key={title}><div className="integration-card__top"><span className="integration-card__icon"><Icon size={23} aria-hidden="true" /></span><CapabilityTag state={state} /></div><p className="integration-card__label">{label}</p><h3>{title}</h3><p>{detail}</p><span className="integration-card__index">0{index + 1}</span></article>)}</section>
      <section className="integration-contract"><div className="integration-contract__heading"><AudioLines size={24} aria-hidden="true" /><h2>Every interface needs the same trust contract.</h2></div><ul><li><Check size={17} aria-hidden="true" /> Return sources and dates with every evidence record.</li><li><Check size={17} aria-hidden="true" /> Separate retrieval and generated suggestions from human assessment.</li><li><Check size={17} aria-hidden="true" /> Keep original wording and context attached to the record.</li><li><Check size={17} aria-hidden="true" /> Respect source rights, platform terms, user privacy, and correction paths.</li></ul><p>These are requirements for design and validation. They are not claims that the listed interfaces exist today.</p></section>
      <div className="platform-next-link"><span>Current implementation</span><Link to="/sources">See connected source and limitations <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
    </main>
  );
}

const candidateTeams = [
  { title: "Health communicators", description: "People translating evidence into public messages and community responses. We need to learn where claim review fits their day and what they can safely publish." },
  { title: "Fact-checkers and editors", description: "Teams comparing public wording against sources, preserving their reasoning, and revisiting an article when the evidence changes." },
  { title: "Newsrooms and NGOs", description: "Organizations that may need a shared record of incoming claims, research sources, review ownership, and correction status." },
  { title: "Public-health teams", description: "Communicators who may need to notice repeated questions and prepare source-linked explanations across channels and languages." },
];

export function TeamsPage() {
  return (
    <main id="main-content" className="platform-page teams-page">
      <PageMetaBlock title="For teams — TruthRx" description="TruthRx is exploring evidence workflows for health communicators, fact-checkers, editors, NGOs, and public-health teams." path="/teams" />
      <PageHero eyebrow="For people who carry the claim" heading="Make the evidence trail easier to follow." lead="A claim gets repeated. Someone has to find the sources, check the context, bring in another reviewer, and explain what changed. TruthRx is exploring the workflow behind that work—starting with public health." action="Explore the platform" href="/platform" />
      <section className="teams-section"><div className="platform-section-head"><div><p className="platform-section-kicker">Who we are learning from</p><h2>People doing the careful work.</h2></div><p>These are candidate users and workflows to validate. TruthRx has not yet established customer relationships or product-market fit.</p></div><div className="team-list">{candidateTeams.map((team, index) => <article className="team-row" key={team.title}><span className="team-row__number">0{index + 1}</span><h3>{team.title}</h3><p>{team.description}</p><ArrowRight className="team-row__arrow" size={19} aria-hidden="true" /></article>)}</div></section>
      <section className="teams-questions"><div><p className="platform-section-kicker">Research agenda</p><h2>Start from a real claim review.</h2></div><div className="teams-questions__copy"><p>We want to understand the last time your team responded to a public health claim—not what a hypothetical dashboard should look like.</p><ol><li>Where did the claim surface, and how did you capture its exact wording?</li><li>Which sources did you trust, and how did you decide what applied?</li><li>Who reviewed the response, and how did you preserve disagreement?</li><li>What happened when the source or guidance changed?</li><li>What time, risk, or budget is attached to the process today?</li></ol><a className="platform-text-link" href="https://www.linkedin.com/in/hassanismailtech" target="_blank" rel="noreferrer">Share a workflow with the founder <ArrowUpRight size={16} aria-hidden="true" /></a></div></section>
      <section className="teams-expansion"><div className="teams-expansion__badge">LONG-TERM QUESTION</div><h2>Could the same evidence layer serve other high-stakes domains?</h2><p>Finance is one possible later domain because claims about markets and institutions also need provenance, source context, human review, and updates. It would require separate source systems, buyer research, risk controls, and a clear decision about whether it belongs within TruthRx. We will test that architecture after the health workflow—not claim that it is already validated.</p></section>
    </main>
  );
}
