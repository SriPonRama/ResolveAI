import React from "react";
import Link from "next/link";
import { Panel } from "@/components/ui/Panel";

/* ── Inline SVG Glyphs (Zero Emojis) ─────────────────────────────────────── */
function ArrowRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

/**
 * DemoCallout — Full-width conversion banner inviting exploration of the portal & customer intake.
 */
export function DemoCallout() {
  return (
    <section
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "0 1.5rem",
      }}
      aria-labelledby="cta-heading"
    >
      <Panel
        variant="elevated"
        style={{
          padding: "clamp(2rem, 5vw, 3.5rem)",
          backgroundColor: "var(--bg-surface)",
          border: "1px solid var(--border-interactive)",
          borderRadius: "var(--radius-xl)",
          textAlign: "center",
          boxShadow: "0 20px 40px -15px rgba(80, 54, 79, 0.08)",
        }}
      >
        <span
          style={{
            fontSize: "0.8rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--color-aubergine)",
          }}
        >
          Interactive Experience
        </span>
        <h2
          id="cta-heading"
          style={{
            fontSize: "clamp(1.85rem, 3.5vw, 2.5rem)",
            fontWeight: 800,
            color: "var(--color-ink)",
            letterSpacing: "-0.03em",
            marginTop: "0.5rem",
            marginBottom: "1rem",
          }}
        >
          Experience Policy-Governed Resolution
        </h2>
        <p
          style={{
            fontSize: "1.05rem",
            color: "var(--text-secondary)",
            maxWidth: "640px",
            margin: "0 auto 2rem",
            lineHeight: 1.6,
          }}
        >
          Inspect pre-seeded demo cases in the merchant dashboard, simulate an incoming complaint, or adjust policy thresholds in the state simulator.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/app"
            className="btn btn-primary"
            style={{
              padding: "0.75rem 1.75rem",
              fontSize: "0.95rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            Launch Merchant Portal Demo <ArrowRightIcon />
          </Link>
          <Link
            href="/c/demo-store/report"
            className="btn btn-secondary"
            style={{
              padding: "0.75rem 1.75rem",
              fontSize: "0.95rem",
            }}
          >
            Simulate Customer Intake
          </Link>
          <Link
            href="/admin/simulator"
            className="btn btn-secondary"
            style={{
              padding: "0.75rem 1.5rem",
              fontSize: "0.95rem",
              borderColor: "var(--status-warning-border)",
              color: "var(--status-warning-text)",
            }}
          >
            State Simulator
          </Link>
        </div>
      </Panel>
    </section>
  );
}
