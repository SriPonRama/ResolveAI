"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

/* ── Hamburger / Close SVG icons ─────────────────────────────────────────── */
function HamburgerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/how-it-works", label: "How It Works" },
    { href: "/security", label: "Security & Guardrails" },
    { href: "/admin/simulator", label: "Demo Simulator" },
  ];

  const isSimulator = (href: string) => href === "/admin/simulator";

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "var(--bg-surface)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
      aria-label="Public main navigation"
    >
      {/* Top bar */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0.875rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        {/* Brand identity */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              textDecoration: "none",
            }}
          >
            <span
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "var(--radius-md)",
                backgroundColor: "var(--color-aubergine)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "1.1rem",
                color: "var(--color-white)",
                letterSpacing: "-0.02em",
                flexShrink: 0,
              }}
              aria-hidden="true"
            >
              R
            </span>
            <span
              style={{
                fontSize: "1.25rem",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                color: "var(--color-ink)",
              }}
            >
              ResolveAI
            </span>
          </Link>
          <span className="simulated-badge" title="Running in simulated mode with mock data">
            Simulated PayPal
          </span>
        </div>

        {/* Desktop navigation links — hidden on mobile via CSS */}
        <div className="nav-desktop-links" style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.9rem", fontWeight: 500 }}>
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                style={{
                  color: pathname === href
                    ? (isSimulator(href) ? "var(--status-warning-text)" : "var(--color-aubergine)")
                    : "var(--text-secondary)",
                  fontWeight: pathname === href ? 700 : 500,
                  textDecoration: "none",
                  borderBottom: pathname === href
                    ? `2px solid ${isSimulator(href) ? "var(--status-warning-border)" : "var(--color-aubergine)"}`
                    : "2px solid transparent",
                  paddingBottom: "0.25rem",
                }}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Action CTAs */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <Link href="/login" className="btn btn-secondary btn-sm">
              Sign In
            </Link>
            <Link href="/app" className="btn btn-primary btn-sm">
              Enter Merchant Portal →
            </Link>
          </div>
        </div>

        {/* Mobile hamburger toggle — shown via CSS on mobile */}
        <button
          className="nav-toggle-btn"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-public-nav"
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isMobileMenuOpen ? <CloseIcon /> : <HamburgerIcon />}
        </button>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-public-nav"
        className={`nav-mobile-menu${isMobileMenuOpen ? " nav-mobile-menu--open" : ""}`}
        aria-label="Mobile navigation"
      >
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`nav-mobile-link${pathname === href ? " nav-mobile-link--active" : ""}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {label}
          </Link>
        ))}

        {/* CTA row */}
        <div style={{ display: "flex", gap: "0.75rem", padding: "0.75rem 1.25rem", borderTop: "1px solid var(--border-subtle)", flexWrap: "wrap" }}>
          <Link
            href="/login"
            className="btn btn-secondary btn-sm"
            style={{ flexGrow: 1, justifyContent: "center" }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Sign In
          </Link>
          <Link
            href="/app"
            className="btn btn-primary btn-sm"
            style={{ flexGrow: 1, justifyContent: "center" }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Merchant Portal →
          </Link>
        </div>
      </div>
    </nav>
  );
}
