import React from "react";
import Link from "next/link";

export interface AuthShellProps {
  title: string;
  subtitle?: string;
  badge?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function AuthShell({
  title,
  subtitle,
  badge = "Mock Mode • Sandbox Ready",
  children,
  footer,
}: AuthShellProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1rem",
        backgroundColor: "var(--bg-page)",
      }}
    >
      <div
        className="glass-panel"
        style={{
          width: "100%",
          maxWidth: "440px",
          padding: "2.5rem 2rem",
          boxShadow: "var(--shadow-md)",
        }}
      >
        {/* Brand header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "1rem",
              textDecoration: "none",
            }}
          >
            <span
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "var(--radius-md)",
                backgroundColor: "var(--color-aubergine)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "1.2rem",
                color: "var(--color-white)",
                letterSpacing: "-0.02em",
              }}
              aria-hidden="true"
            >
              R
            </span>
            <span
              style={{
                fontSize: "1.5rem",
                fontWeight: 800,
                color: "var(--color-ink)",
                letterSpacing: "-0.025em",
              }}
            >
              ResolveAI
            </span>
          </Link>

          {badge && (
            <div style={{ marginBottom: "0.75rem" }}>
              <span className="simulated-badge">{badge}</span>
            </div>
          )}

          <h1
            style={{
              fontSize: "1.5rem",
              fontWeight: 800,
              color: "var(--color-ink)",
              marginBottom: "0.35rem",
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </h1>

          {subtitle && (
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.875rem",
                lineHeight: "var(--leading-normal)",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Content & Form */}
        <div>{children}</div>

        {/* Optional footer link */}
        {footer && (
          <div
            style={{
              marginTop: "1.75rem",
              paddingTop: "1.25rem",
              borderTop: "1px solid var(--border-subtle)",
              textAlign: "center",
              fontSize: "0.85rem",
              color: "var(--text-secondary)",
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

