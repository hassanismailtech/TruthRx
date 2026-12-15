import { ReactNode } from "react";
import { ArrowUpRight, BookOpenText, ExternalLink, Info } from "lucide-react";
import { Link } from "react-router-dom";
import { PageMeta } from "./PageMeta";

const founderLinkedIn = "https://www.linkedin.com/in/hassanismailtech";
const github = "https://github.com/hassanismailtech/TruthRx";

interface PageFrameProps {
  title: string;
  description: string;
  path: string;
  eyebrow: string;
  heading: string;
  lead: string;
  children: ReactNode;
  noIndex?: boolean;
}

function PageFrame({ title, description, path, eyebrow, heading, lead, children, noIndex = false }: PageFrameProps) {
  return (
    <main id="main-content" className="content-page">
      <PageMeta title={title} description={description} path={path} noIndex={noIndex} />
      <header className="content-hero">
        <div className="content-hero__rail"><span className="content-hero__mark" aria-hidden="true" /><span>{eyebrow}</span></div>
        <div className="content-hero__main">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">TruthRx</Link><span aria-hidden="true">/</span><span aria-current="page">{eyebrow}</span></nav>
          <h1>{heading}</h1>
          <p>{lead}</p>
        </div>
      </header>
      <div className="content-page__body">{children}</div>
    </main>
  );
}

function ContentSection({ title, children, label }: { title: string; children: ReactNode; label?: string }) {
  return (
    <section className="content-section">
      <div className="content-section__rail">{label && <span>{label}</span>}</div>
      <div className="content-section__main"><h2>{title}</h2>{children}</div>
    </section>
  );
}

function InfoCallout({ children }: { children: ReactNode }) {
  return <aside className="info-callout"><Info size={19} aria-hidden="true" /><div>{children}</div></aside>;
}

export function MethodologyPage() {
  return (
    <PageFrame title="Methodology — TruthRx" description="How TruthRx searches Crossref and Europe PMC records and handles user-selected PDF passages." path="/methodology" eyebrow="Method" heading="A transparent path from query to record." lead="TruthRx searches scholarly metadata through Crossref, with Europe PMC as a fallback, and returns bibliographic records with links to originals. Visitors can extract selectable text from a PDF locally. It does not interpret evidence or decide whether a claim is true.">
      <ContentSection title="What happens when you search" label="Current process">
        <div className="method-flow">
          <article><span className="method-flow__glyph">A</span><h3>Claim text is checked</h3><p>The service accepts a short public claim, checks its length, and does not support patient-specific searches.</p></article>
          <article><span className="method-flow__glyph">B</span><h3>Scholarly metadata is searched</h3><p>The server queries Crossref first and uses Europe PMC if the first source is unavailable. Each source can return up to eight metadata records.</p></article>
          <article><span className="method-flow__glyph">C</span><h3>Records link to source</h3><p>TruthRx displays returned bibliographic metadata and a stable link to the original record. Visitors open and review the publication themselves.</p></article>
        </div>
      </ContentSection>
      <ContentSection title="What the method does not do" label="Boundary">
        <p>An optional AI Gateway action can suggest candidate claims from a passage selected by the visitor. It does not assess truth. There is no confidence score, study-quality review, consensus estimate, human editorial verdict, or medical recommendation. Search rank and result count are not evidence that a claim is supported.</p>
        <InfoCallout><strong>A result is a lead for review.</strong> Read the source, confirm the population and methods, and consider whether it actually addresses the claim.</InfoCallout>
      </ContentSection>
      <div className="content-next"><span>Continue reading</span><Link to="/sources">Sources and attribution <ArrowUpRight size={16} aria-hidden="true" /></Link><Link to="/limitations">Known limitations <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
    </PageFrame>
  );
}

export function SourcesPage() {
  return (
    <PageFrame title="Sources — TruthRx" description="TruthRx searches scholarly metadata through Crossref and Europe PMC. See attribution and source limitations." path="/sources" eyebrow="Sources" heading="Know where every record comes from." lead="The current prototype queries Crossref first and uses Europe PMC as a fallback for scholarly literature metadata.">
      <ContentSection title="Connected today" label="01 / Source">
        <article className="source-profile">
          <div className="source-profile__icon"><BookOpenText size={24} aria-hidden="true" /></div>
          <div><span className="source-profile__status">Source in the current search workflow</span><h3>Crossref</h3><p>Crossref returns scholarly publication metadata, including titles, publication names, authors, dates, and DOI links. TruthRx uses the public REST API to retrieve bounded search results. Crossref metadata does not establish that a publication supports a claim.</p><a href="https://www.crossref.org/documentation/retrieve-metadata/rest-api/" target="_blank" rel="noreferrer">Visit Crossref API documentation <ExternalLink size={15} aria-hidden="true" /></a></div>
        </article>
        <article className="source-profile"><div className="source-profile__icon"><BookOpenText size={24} aria-hidden="true" /></div><div><span className="source-profile__status">Fallback source in the current search workflow</span><h3>Europe PMC</h3><p>Europe PMC is a biomedical literature service operated by EMBL-EBI. TruthRx uses its REST API when Crossref cannot serve a search, returning bibliographic metadata and links to original records. Article access and reuse rights differ by record.</p><a href="https://europepmc.org/" target="_blank" rel="noreferrer">Visit Europe PMC <ExternalLink size={15} aria-hidden="true" /></a></div></article>
        <p className="source-attribution">TruthRx is an independent prototype and is not affiliated with or endorsed by Crossref, EMBL-EBI, Europe PMC, NCBI, NLM, or NIH.</p>
      </ContentSection>
      <ContentSection title="What a literature match means" label="Interpretation">
        <p>A match means that a connected metadata source returned a bibliographic record for the search wording. It does not mean that the paper supports the claim, that the study is reliable, that the evidence is current, or that the result applies to an individual.</p>
        <p>Search terms can be broad, ambiguous, or poorly represented in database indexing. Results may omit relevant guidance, local evidence, non-English sources, or material outside Crossref and Europe PMC.</p>
      </ContentSection>
      <ContentSection title="No other live integrations" label="Availability">
        <p>TruthRx currently searches Crossref and Europe PMC metadata only. It does not query WHO, CDC, news organizations, or social platforms. PDF parsing is local; optional AI suggestions require an explicit user action and are unavailable until the server is configured with a Gateway key.</p>
        <Link className="text-link" to="/methodology">Read how the search works <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </ContentSection>
    </PageFrame>
  );
}

export function LimitationsPage() {
  return (
    <PageFrame title="Limitations — TruthRx" description="Understand what TruthRx's literature search can and cannot establish. It is not a claim verdict or medical advice." path="/limitations" eyebrow="Limitations" heading="A source match is not a conclusion." lead="TruthRx is a small evidence-discovery prototype. Use it to locate records, then inspect the original source and its context.">
      <ContentSection title="Not a truth or fact-checking verdict" label="01 / Scope"><p>TruthRx does not decide whether a statement is true, false, misleading, or supported. It does not calculate confidence or weigh conflicting findings.</p></ContentSection>
      <ContentSection title="Not medical advice" label="02 / Health"><p>Do not use TruthRx to diagnose, treat, prevent disease, or make care decisions. It does not evaluate a person's symptoms or medical history. For health decisions, speak with a qualified health professional.</p></ContentSection>
      <ContentSection title="Metadata indexes are not complete coverage" label="03 / Sources"><p>The prototype searches Crossref and Europe PMC metadata. These services do not contain every public-health recommendation, local policy, report, preprint, or relevant study. A search with no results is not evidence that no evidence exists.</p></ContentSection>
      <ContentSection title="Study quality and applicability are not assessed" label="04 / Review"><p>The prototype does not read or grade study methods, assess bias, check whether the population matches the claim, or compare an article with a body of evidence. A publication may be irrelevant, outdated, superseded, or misinterpreted if read without context.</p></ContentSection>
      <ContentSection title="Keep sensitive information out of searches" label="05 / Privacy"><p>Submit only public claims. Do not include a person's name, symptoms, diagnosis, patient details, private messages, or confidential information. Claim searches are sent to TruthRx and Crossref; if that service is unavailable, a query is sent to Europe PMC. PDFs are parsed in the browser and are not uploaded. Only a passage explicitly selected for AI suggestions is sent to Vercel AI Gateway, when configured.</p><Link className="text-link" to="/privacy">Read the privacy notice <ArrowUpRight size={16} aria-hidden="true" /></Link></ContentSection>
      <InfoCallout><strong>If something looks wrong,</strong> see the <Link to="/corrections">corrections page</Link>. There are no published TruthRx claim verdicts in this prototype.</InfoCallout>
    </PageFrame>
  );
}

export function AboutPage() {
  return (
    <PageFrame title="About — TruthRx" description="TruthRx is a founder-built prototype for finding scholarly source records related to public health claims." path="/about" eyebrow="About" heading="Built to make the source easier to find." lead="TruthRx began with a question about health misinformation: can people reach the sources behind a claim without treating a search result as the answer?"><ContentSection title="A narrow first step" label="Product today"><p>The public prototype searches Crossref scholarly metadata, with Europe PMC as a fallback, for records related to a short public health claim. Visitors can also extract selectable PDF text locally and use a selected passage to start a search. Optional AI suggestions are unavailable until configured and are not fact-checks. The product does not provide an automated verdict, health alert feed, or personalized advice.</p><p>The wider idea is to make evidence trails and review processes easier to inspect. That direction still needs user research, safety design, and operational validation.</p></ContentSection><ContentSection title="Founder" label="People"><div className="founder-card"><div className="founder-card__monogram" aria-hidden="true">HI</div><div><h3>Hassan Ismail</h3><p>Founder and builder of TruthRx. Based in Lagos, Nigeria.</p><a href={founderLinkedIn} target="_blank" rel="noreferrer">Connect on LinkedIn <ExternalLink size={15} aria-hidden="true" /></a></div></div><p>Hassan is a member of the inaugural Nigeria Health Watchers Student Ambassadors cohort. This is an individual role; Nigeria Health Watch does not endorse, fund, or partner with TruthRx.</p><a className="text-link" href="https://nigeriahealthwatch.com/articles/press-release/nigeria-health-watch-launches-nigeria-health-watchers-network-inaugural-cohort-of-student-ambassadors/" target="_blank" rel="noreferrer">Read the cohort announcement <ExternalLink size={15} aria-hidden="true" /></a></ContentSection></PageFrame>
  );
}

export function ContactPage() {
  return (
    <PageFrame title="Contact — TruthRx" description="Contact the founder of TruthRx through a verified public profile. Do not share patient or private health details." path="/contact" eyebrow="Contact" heading="Get in touch with the builder." lead="TruthRx is an early prototype. For project questions or collaboration inquiries, contact the founder through a public professional profile.">
      <ContentSection title="Founder contact" label="Available channel"><article className="contact-card"><div><span className="contact-card__label">Professional profile</span><h3>Hassan Ismail · @hassanismailtech</h3><p>The TruthRx domain email alias is being configured. Until it is ready, LinkedIn is the verified public contact route.</p></div><a className="primary-button" href={founderLinkedIn} target="_blank" rel="noreferrer">Open LinkedIn <ExternalLink size={15} aria-hidden="true" /></a></article><p className="contact-note">Please do not send patient details, symptoms, or confidential health information through social media. No response-time commitment is currently published.</p></ContentSection>
      <ContentSection title="Corrections and product feedback" label="Before you write"><p>There are no public claim assessments or published health alerts in this prototype. If you found a problem in the site or its source links, use the public profile above and describe only the page or record involved—do not include private health information.</p><Link className="text-link" to="/corrections">Read corrections guidance <ArrowUpRight size={16} aria-hidden="true" /></Link></ContentSection>
    </PageFrame>
  );
}

export function CorrectionsPage() {
  return (
    <PageFrame title="Corrections — TruthRx" description="How to raise a concern about a TruthRx page or source link. There are no public claim verdicts in the current prototype." path="/corrections" eyebrow="Corrections" heading="Make a concern easy to trace." lead="TruthRx does not currently publish claim verdicts or editorial assessments. This page explains how to flag a factual or source-link issue in the public site.">
      <ContentSection title="What can be raised" label="Scope"><p>You can point out inaccurate product copy, a broken source link, a citation mismatch, or a factual error on a public TruthRx page. The current prototype has no published claim records to appeal or correct.</p></ContentSection>
      <ContentSection title="How to contact the founder" label="Contact"><p>The TruthRx email alias is not ready. For now, use the founder's public LinkedIn profile and include the page URL and a short description of the issue. Do not send symptoms, patient information, or private messages.</p><a className="text-link" href={founderLinkedIn} target="_blank" rel="noreferrer">Contact Hassan Ismail on LinkedIn <ExternalLink size={15} aria-hidden="true" /></a><p>No monitoring or response-time commitment is currently offered. A dedicated correction channel will be published only after it is operational.</p></ContentSection>
    </PageFrame>
  );
}

export function PrivacyPage() {
  return (
    <PageFrame title="Privacy — TruthRx" description="Privacy information for the current TruthRx prototype, including search text, hosting, Crossref and Europe PMC requests, local PDF extraction, and optional AI suggestions." path="/privacy" eyebrow="Privacy" heading="A short search, with clear boundaries." lead="This notice describes the current prototype. It is not a promise that hosting or source providers collect no data; review their own privacy policies before submitting anything sensitive.">
      <ContentSection title="Information you submit" label="Search text"><p>When you use the search form, the claim text is sent in a POST request to TruthRx's API. Searches are not saved to a TruthRx account or application database, and the prototype has no login or saved search history. Do not include personal, patient, or confidential information.</p></ContentSection>
      <ContentSection title="Hosting and source providers" label="Service providers"><p>The website and API are hosted by Vercel. Vercel may process service, device, usage, IP, diagnostic, and log information under its own privacy notice. The server sends claim searches to Crossref and may also send them to Europe PMC if Crossref is unavailable. If a visitor explicitly requests AI claim suggestions and the feature is configured, the selected passage is sent to Vercel AI Gateway. PDFs are parsed locally and are not uploaded.</p><p>The prototype uses a transient in-memory request limit based on request address to reduce abuse. It does not create a durable search-history record. Platform-side processing and retention are governed by each provider's policies and settings.</p><ul className="policy-links"><li><a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noreferrer">Vercel Privacy Notice <ExternalLink size={14} aria-hidden="true" /></a></li><li><a href="https://www.crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/" target="_blank" rel="noreferrer">Crossref API access information <ExternalLink size={14} aria-hidden="true" /></a></li><li><a href="https://europepmc.org/About" target="_blank" rel="noreferrer">Europe PMC information <ExternalLink size={14} aria-hidden="true" /></a></li></ul></ContentSection>
      <ContentSection title="Cookies, analytics, and retention" label="Collection"><p>TruthRx does not currently use advertising pixels, third-party analytics, account tracking, or an application database. The hosting platform may use essential service mechanisms and retain operational logs according to its own policy and plan configuration. The notice will be updated before accounts, storage, analytics, or additional model processing is introduced.</p></ContentSection>
      <ContentSection title="Privacy questions" label="Contact"><p>For privacy questions, use the public founder profile. Do not include sensitive health details. Do not include sensitive health details in the message.</p><a className="text-link" href={founderLinkedIn} target="_blank" rel="noreferrer">Contact the founder <ExternalLink size={15} aria-hidden="true" /></a></ContentSection>
      <p className="policy-review-note">Last updated: December 15, 2026. This prototype notice has not received jurisdiction-specific legal review.</p>
    </PageFrame>
  );
}

export function TermsPage() {
  return (
    <PageFrame title="Terms — TruthRx" description="Current service boundaries for the TruthRx evidence-search prototype. Final terms require legal review." path="/terms" eyebrow="Terms" heading="Use the search as a research starting point." lead="TruthRx is an experimental public evidence-search interface. This page summarizes its current boundaries; final service terms require legal review.">
      <InfoCallout><strong>Draft service summary.</strong> These terms have not received jurisdiction-specific legal review and should not be treated as final legal advice.</InfoCallout>
      <ContentSection title="Informational use only" label="01 / Purpose"><p>The current tool searches Crossref and Europe PMC bibliographic records for text related to a public health statement. It does not provide medical advice, diagnosis, treatment, clinical decision support, or a truth/falsity determination.</p></ContentSection>
      <ContentSection title="Review original sources" label="02 / Sources"><p>Search results can be incomplete, irrelevant, outdated, or misunderstood. You are responsible for opening and assessing the original publication and consulting qualified professionals for health decisions.</p></ContentSection>
      <ContentSection title="Do not submit sensitive or harmful material" label="03 / Use"><p>Use only public claim text. Do not submit identifiable health information, patient details, confidential communications, or content you are not authorized to share. Do not use the service to make urgent care decisions.</p></ContentSection>
      <ContentSection title="Third-party content and service availability" label="04 / Service"><p>Crossref and Europe PMC bibliographic records remain subject to each source's terms and policies. The prototype may be incomplete, rate limited, or unavailable while it is being developed.</p><Link className="text-link" to="/sources">View source details <ArrowUpRight size={16} aria-hidden="true" /></Link></ContentSection>
      <p className="policy-review-note">Draft summary updated December 15, 2026. Final terms must be reviewed by qualified counsel before being represented as binding service terms.</p>
    </PageFrame>
  );
}

export function AccessibilityPage() {
  return (
    <PageFrame title="Accessibility — TruthRx" description="TruthRx targets WCAG 2.2 AA. Manual accessibility review is in progress; no conformance claim is made." path="/accessibility" eyebrow="Accessibility" heading="Designed for clear, keyboard-friendly reading." lead="TruthRx targets WCAG 2.2 AA. A complete manual accessibility review has not yet been completed, so no conformance claim is made.">
      <ContentSection title="Current target" label="Standard"><p>We are building toward the Web Content Accessibility Guidelines 2.2 Level AA, including keyboard access, visible focus, semantic structure, readable contrast, reflow, and announced search states.</p></ContentSection>
      <ContentSection title="Review status" label="Verification"><p>Automated checks alone cannot establish conformance. Keyboard-only navigation, screen-reader flow, zoom/reflow, contrast, touch target sizing, and reduced-motion behavior remain on the release checklist.</p></ContentSection>
      <ContentSection title="Report a barrier" label="Feedback"><p>The TruthRx email alias is not yet available. You can contact the founder through the public LinkedIn profile. Please describe the page and barrier; do not include personal health details.</p><a className="text-link" href={founderLinkedIn} target="_blank" rel="noreferrer">Contact the founder <ExternalLink size={15} aria-hidden="true" /></a></ContentSection>
      <p className="policy-review-note">Accessibility target: WCAG 2.2 AA. Review status: not yet audited. Updated December 15, 2026.</p>
    </PageFrame>
  );
}

export function AlertsPage() {
  return (
    <PageFrame title="Alerts unavailable — TruthRx" description="TruthRx does not currently offer a live health alert feed." path="/alerts" eyebrow="Not available" heading="Live health alerts are not part of this prototype." lead="The earlier concept showed sample outbreak notices. Those were mock content and are not displayed as current health information here." noIndex>
      <ContentSection title="Where to look instead" label="Current status"><p>TruthRx does not operate an outbreak monitor or live alert service. For current public-health notices, visit the relevant official health authority directly.</p><p>Our current product searches scholarly metadata through Crossref, uses Europe PMC when Crossref is unavailable, and can extract PDF text locally. It does not monitor news, social platforms, or public-health alerts.</p><Link className="text-link" to="/sources">See the connected source <ArrowUpRight size={16} aria-hidden="true" /></Link></ContentSection>
    </PageFrame>
  );
}

