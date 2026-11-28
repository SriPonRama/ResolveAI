import React from "react";
import Link from "next/link";

export interface CustomerPortalShellProps {
  merchantName?: string;
  headline?: string;
  badge?: string;
  children: React.ReactNode;
}

export function CustomerPortalShell({
  merchantName = "Apex Merchants",
  headline = "Customer Support Resolution",
  badge = "Verified Store",
  children,
}: CustomerPortalShellProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--bg-page)",
        /*
         * Responsive padding via clamp: 1rem on small screens, scales to 2rem
         * on larger screens. Avoids a media-query dependency in component styles.
         */
        padding: "clamp(1rem, 4vw, 2rem) 1rem",
      }}
    >
      {/* Mobile-first top header */}
      <header
        style={{
          maxWidth: "720px",
          margin: "0 auto 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.75rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
          <span style={{ fontWeight: 800, fontSize: "1.15rem", color: "var(--color-ink)" }}>
            {merchantName}
          </span>
          <span style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            • {headline}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          {badge && <span className="simulated-badge">{badge}</span>}
          {/*
           * "Powered by ResolveAI" link: min-height 44px ensures touch target
           * meets WCAG 2.2 SC 2.5.8.
           */}
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "44px",
              fontSize: "0.8rem",
              color: "var(--text-secondary)",
              textDecoration: "none",
              padding: "0.25rem 0.65rem",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            Powered by ResolveAI
          </Link>
        </div>
      </header>

      {/* Main portal container */}
      <main style={{ maxWidth: "720px", margin: "0 auto" }}>
        {children}
      </main>
    </div>
  );
}

