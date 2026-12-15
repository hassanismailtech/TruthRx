import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

const productLinks = [
  { to: "/methodology", label: "Method" },
  { to: "/sources", label: "Sources" },
  { to: "/about", label: "About" },
];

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
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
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
            {productLinks.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? "site-nav-link is-active" : "site-nav-link"}>
                {item.label}
              </NavLink>
            ))}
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
            {[...productLinks, { to: "/limitations", label: "Limitations" }].map((item) => (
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
          <p>Find biomedical records related to a public health claim. Read the sources; make your own assessment.</p>
          <p className="footer-boundary">TruthRx is a source-search prototype. It does not provide claim verdicts or medical advice.</p>
        </div>
        <div className="footer-link-group">
          <h2>Explore</h2>
          <Link to="/#search">Evidence search</Link>
          <Link to="/methodology">Method</Link>
          <Link to="/sources">Sources</Link>
          <Link to="/limitations">Limitations</Link>
        </div>
        <div className="footer-link-group">
          <h2>Trust</h2>
          {trustLinks.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
        </div>
        <div className="footer-link-group">
          <h2>Project</h2>
          <Link to="/about">About TruthRx</Link>
          <Link to="/contact">Contact</Link>
          <a href="https://github.com/hassanismailtech/TruthRx" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {year} TruthRx</span>
        <span>PubMed records are provided by the U.S. National Library of Medicine.</span>
        <Link to="/sources">Source attribution</Link>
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
