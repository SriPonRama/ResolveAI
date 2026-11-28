import React from "react";
import { Panel } from "@/components/ui/Panel";

/* ── Inline SVG Glyphs (Zero Emojis) ─────────────────────────────────────── */
function LayersIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

function TrendingDownIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

/**
 * ProblemStrip — 3-column analysis of the economic stakes for PayPal merchants.
 *
 * Articulates:
 * 1. The Scattered Evidence Dilemma (Store DB vs Carrier vs PayPal)
 * 2. The Dispute Penalty ($15–$20 fees, frozen funds, seller protection forfeiture)
 * 3. The Pre-Dispute Advantage (Fast resolution via customer magic links)
 */
export function ProblemStrip() {
  return (
    <section
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "0 1.5rem",
      }}
      aria-labelledby="problem-heading"
    >
      <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <h2
          id="problem-heading"
          style={{
            fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
            fontWeight: 800,
            color: "var(--color-ink)",
            letterSpacing: "-0.025em",
          }}
        >
          Why Merchants Lose Disputes to Inaction
        </h2>
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "1rem",
            maxWidth: "680px",
            margin: "0.5rem auto 0",
            lineHeight: 1.6,
          }}
        >
          When post-purchase complaints take days to resolve, customers turn directly to the PayPal Resolution Center.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {/* Column 1: Scattered Evidence */}
        <Panel
          variant="bordered"
          style={{
            padding: "1.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "var(--radius-md)",
              backgroundColor: "var(--color-aubergine-subtle)",
              color: "var(--color-aubergine)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <LayersIcon />
          </div>
          <div>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--status-danger-text)" }}>
              The Operational Bottleneck
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginTop: "0.25rem", color: "var(--color-ink)" }}>
              Scattered Evidence
            </h3>
          </div>
          <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
            Order records sit in the store database, tracking events reside on carrier portals, payment captures live in PayPal, and buyer messages hide in support inboxes. Manual collation takes hours per claim.
          </p>
        </Panel>

        {/* Column 2: Dispute Fee Inflation */}
        <Panel
          variant="bordered"
          style={{
            padding: "1.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "var(--radius-md)",
              backgroundColor: "var(--status-danger-bg)",
              color: "var(--status-danger-text)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <TrendingDownIcon />
          </div>
          <div>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--status-danger-text)" }}>
              The Financial Penalty
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginTop: "0.25rem", color: "var(--color-ink)" }}>
              $15–$20 Dispute Fees
            </h3>
          </div>
          <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
            Every formal escalation to PayPal incurs non-refundable dispute fees, locks transaction funds, and risks merchant processing tiers. Unanswered claims automatically default against the seller.
          </p>
        </Panel>

        {/* Column 3: The Pre-Dispute Advantage */}
        <Panel
          variant="bordered"
          style={{
            padding: "1.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "var(--radius-md)",
              backgroundColor: "var(--status-success-bg)",
              color: "var(--status-success-text)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ShieldCheckIcon />
          </div>
          <div>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--status-success-text)" }}>
              The Architecture
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginTop: "0.25rem", color: "var(--color-ink)" }}>
              Pre-Dispute Resolution
            </h3>
          </div>
          <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
            ResolveAI provides a frictionless magic-link intake portal that correlates customer claims against carrier scans and PayPal captures into an audit-ready Evidence Pack before an escalation can occur.
          </p>
        </Panel>
      </div>
    </section>
  );
}
