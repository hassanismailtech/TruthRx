import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const trustLinks = [
  { to: "/limitations", label: "Limitations" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/accessibility", label: "Accessibility" },
  { to: "/corrections", label: "Corrections" },
];

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M10 5H5v22h5M22 5h5v22h-5" />
      <circle cx="16" cy="16" r="3.1" />
      <path d="M16 12.9v-5" />
    </svg>
  );
}

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    document.querySelectorAll<HTMLDetailsElement>(".nav-dropdown").forEach((item) => { item.open = false; });
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const openDropdown = document.querySelector<HTMLDetailsElement>(".nav-dropdown[open]");
        const focusTarget = openDropdown?.querySelector<HTMLElement>("summary");
        document.querySelectorAll<HTMLDetailsElement>(".nav-dropdown").forEach((item) => { item.open = false; });
        setOpen(false);
        if (open) menuButtonRef.current?.focus();
        else focusTarget?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="brand" to="/" aria-label="TruthRx home">
            <BrandMark />
            <span>TruthRx</span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <details className={`nav-dropdown${["/platform", "/methodology", "/sources", "/limitations"].includes(location.pathname) ? " is-active" : ""}`}>
              <summary>Platform <ChevronDown size={15} aria-hidden="true" /></summary>
              <div className="nav-dropdown__menu">
                <Link to="/platform"><strong>Overview</strong><span>Product vision and current scope</span></Link>
                <Link to="/methodology"><strong>Method</strong><span>How today’s search works</span></Link>
                <Link to="/sources"><strong>Sources</strong><span>Connected source and attribution</span></Link>
                <Link to="/limitations"><strong>Limitations</strong><span>What results can and cannot tell you</span></Link>
              </div>
            </details>
            <details className={`nav-dropdown${location.pathname === "/teams" ? " is-active" : ""}`}>
              <summary>Solutions <ChevronDown size={15} aria-hidden="true" /></summary>
              <div className="nav-dropdown__menu">
                <Link to="/teams"><strong>For health teams</strong><span>Candidate workflows we are learning about</span></Link>
                <Link to="/contact"><strong>Talk through a workflow</strong><span>Share how your team follows a public claim</span></Link>
              </div>
            </details>
            <details className={`nav-dropdown${location.pathname === "/integrations" ? " is-active" : ""}`}>
              <summary>Developers <ChevronDown size={15} aria-hidden="true" /></summary>
              <div className="nav-dropdown__menu nav-dropdown__menu--right">
                <Link to="/integrations"><strong>Integrations</strong><span>API, MCP, sources, and extensions</span></Link>
                <a href="https://github.com/hassanismailtech/TruthRx" target="_blank" rel="noreferrer"><strong>GitHub</strong><span>Open-source project repository</span></a>
              </div>
            </details>
            <details className={`nav-dropdown${["/methodology", "/sources", "/limitations", "/corrections"].includes(location.pathname) ? " is-active" : ""}`}>
              <summary>Resources <ChevronDown size={15} aria-hidden="true" /></summary>
              <div className="nav-dropdown__menu nav-dropdown__menu--right">
                <Link to="/methodology"><strong>Method</strong><span>How the current search works</span></Link>
                <Link to="/sources"><strong>Sources</strong><span>Connected indexes and attribution</span></Link>
                <Link to="/limitations"><strong>Limitations</strong><span>What results can and cannot tell you</span></Link>
                <Link to="/corrections"><strong>Corrections</strong><span>How to flag an issue with this site</span></Link>
              </div>
            </details>
            <NavLink to="/about" className={({ isActive }) => isActive ? "site-nav-link is-active" : "site-nav-link"}>About</NavLink>
          </nav>

          <Link className="header-action" to="/#search">
            Search a claim <ArrowUpRight size={16} aria-hidden="true" />
          </Link>

          <button
            ref={menuButtonRef}
            className="mobile-menu-button"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
            {[
              { to: "/platform", label: "Platform" },
              { to: "/methodology", label: "Method" },
              { to: "/sources", label: "Sources" },
              { to: "/teams", label: "Solutions for teams" },
              { to: "/integrations", label: "Developers & integrations" },
              { to: "/contact", label: "Share a workflow" },
              { to: "/about", label: "About TruthRx" },
              { to: "/limitations", label: "Limitations" },
            ].map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? "mobile-nav-link is-active" : "mobile-nav-link"}>
                {item.label}
              </NavLink>
            ))}
            <Link className="mobile-nav-cta" to="/#search">Search a claim <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </nav>
        )}
      </header>
    </>
  );
}

function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="footer-intro">
          <Link className="brand brand--inverse" to="/">
            <BrandMark /><span>TruthRx</span>
          </Link>
          <p>Evidence infrastructure for public health claims. Trace the source, keep the context, and preserve the review.</p>
          <p className="footer-boundary">Today: Crossref search with Europe PMC fallback, local PDF text extraction, and optional AI claim suggestions. Future API, MCP, and browser workflows remain planned or under exploration.</p>
        </div>
        <div className="footer-link-group">
          <h2>Platform</h2>
          <Link to="/platform">Overview</Link>
          <Link to="/#search">Current search</Link>
          <Link to="/methodology">Method</Link>
          <Link to="/sources">Sources</Link>
        </div>
        <div className="footer-link-group">
          <h2>Trust</h2>
          {trustLinks.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
        </div>
        <div className="footer-link-group">
          <h2>Workflows</h2>
          <Link to="/teams">For teams</Link>
          <Link to="/integrations">Integrations</Link>
          <Link to="/about">About TruthRx</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-link-group">
          <h2>Project</h2>
          <a href="https://github.com/hassanismailtech/TruthRx" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
          <Link to="/corrections">Corrections</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/accessibility">Accessibility</Link>
          <Link to="/limitations">Limitations</Link>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {year} TruthRx</span>
        <span>Europe PMC is an EMBL-EBI service; TruthRx is independent. PubMed may be linked as a source record.</span>
        <Link to="/sources">Attribution</Link>
      </div>
    </footer>
  );
}

export default function SiteShell() {
  return (
    <div className="truthrx-site">
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </div>
  );
}
