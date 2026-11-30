"use client";

import Link from "next/link";
import { Panel } from "@/components/ui/Panel";
import { Badge } from "@/components/ui/Badge";

/* ── Inline SVG Glyphs (Zero Emojis) ─────────────────────────────────────── */
function CheckCircleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function AlertTriangleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

/**
 * HeroComposition — Four-stage simulated product preview using demo fixtures.
 *
 * Faithfully depicts CASE-1001:
 * Stage 1: Incoming customer complaint & tracking stall anomaly.
 * Stage 2: Verified Evidence Pack assembly across store, carrier, and payment sources.
 * Stage 3: Deterministic policy rule evaluation (RULE-LOST-PKG) executed in pure code.
 * Stage 4: Guarded execution contract with PayPal-Request-Id idempotency & Kill Switch preview state.
 */
export function HeroComposition() {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "1080px",
        margin: "0 auto",
        textAlign: "left",
      }}
      aria-label="Four-stage simulated product preview using existing demo fixtures"
    >
      <Panel
        variant="elevated"
        style={{
          padding: "clamp(1.25rem, 3vw, 2rem)",
          backgroundColor: "var(--bg-surface)",
          border: "1px solid var(--border-interactive)",
          boxShadow: "0 20px 40px -15px rgba(80, 54, 79, 0.08)",
          borderRadius: "var(--radius-xl)",
        }}
      >
        {/* Top Control Bar Mockup */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.75rem",
            paddingBottom: "1.25rem",
            marginBottom: "1.5rem",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.35rem",
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "var(--color-aubergine)",
                backgroundColor: "var(--color-aubergine-subtle)",
                padding: "0.25rem 0.65rem",
                borderRadius: "var(--radius-full)",
                border: "1px solid var(--border-interactive)",
              }}
            >
              <ShieldCheckIcon />
              Simulated Case Pipeline • CASE-1001
            </span>
            <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
              Order ORD-89421 • $89.00 USD
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span
              style={{
                fontSize: "0.7rem",
                fontWeight: 600,
                color: "var(--text-secondary)",
                backgroundColor: "var(--bg-surface-alt)",
                padding: "0.2rem 0.5rem",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              Kill Switch: Off [Preview]
            </span>
            <span
              style={{
                fontSize: "0.7rem",
                fontWeight: 600,
                color: "var(--status-success-text)",
                backgroundColor: "var(--status-success-bg)",
                padding: "0.2rem 0.5rem",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--status-success-border)",
              }}
            >
              Policy Mode: Auto
            </span>
          </div>
        </div>

        {/* 4-Stage Simulated Architecture Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {/* Stage 1: Incoming Claim */}
          <div
            style={{
              padding: "1.25rem",
              borderRadius: "var(--radius-lg)",
              backgroundColor: "var(--bg-surface-alt)",
              border: "1px solid var(--border-subtle)",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--color-aubergine)" }}>
                Stage 1 • Claim Intake
              </span>
              <Badge variant="neutral">Direct Complaint</Badge>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--color-ink)" }}>Sarah Jenkins</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>sarah.jenkins@example.com</div>
            </div>
            <p
              style={{
                fontSize: "0.8125rem",
                lineHeight: 1.5,
                color: "var(--text-secondary)",
                fontStyle: "italic",
                backgroundColor: "var(--bg-surface)",
                padding: "0.65rem 0.75rem",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-subtle)",
                margin: 0,
              }}
            >
              &ldquo;I ordered this over 10 days ago and the tracking has not updated in over a week. The package appears to be lost in transit.&rdquo;
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--status-warning-text)",
                backgroundColor: "var(--status-warning-bg)",
                padding: "0.35rem 0.55rem",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--status-warning-border)",
              }}
            >
              <AlertTriangleIcon />
              USPS: Stalled 8 consecutive days
            </div>
          </div>

          {/* Stage 2: Assembled Evidence Pack */}
          <div
            style={{
              padding: "1.25rem",
              borderRadius: "var(--radius-lg)",
              backgroundColor: "var(--bg-surface-alt)",
              border: "1px solid var(--border-subtle)",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--color-aubergine)" }}>
                Stage 2 • Evidence Pack
              </span>
              <Badge variant="success">Verified Sources</Badge>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.78125rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "0.35rem 0.5rem", backgroundColor: "var(--bg-surface)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-subtle)" }}>
                <span style={{ color: "var(--text-secondary)" }}>Store Connector:</span>
                <span style={{ fontWeight: 600 }}>6 orders • 0 refunds 90d</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "0.35rem 0.5rem", backgroundColor: "var(--bg-surface)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-subtle)" }}>
                <span style={{ color: "var(--text-secondary)" }}>Carrier Tracking:</span>
                <span style={{ fontWeight: 600 }}>USPS 9400... (Oct 18 scan)</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "0.35rem 0.5rem", backgroundColor: "var(--bg-surface)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-subtle)" }}>
                <span style={{ color: "var(--text-secondary)" }}>Payment Capture:</span>
                <span style={{ fontWeight: 600, fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>SIM-CAP-789102 (OK)</span>
              </div>
            </div>

            <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "0.5rem", borderTop: "1px solid var(--border-subtle)" }}>
              <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>Risk Score:</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--status-success-text)" }}>
                12 / 100 (Low Risk)
              </span>
            </div>
          </div>

          {/* Stage 3: Deterministic Policy Gate */}
          <div
            style={{
              padding: "1.25rem",
              borderRadius: "var(--radius-lg)",
              backgroundColor: "var(--bg-surface-alt)",
              border: "1px solid var(--border-subtle)",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--color-aubergine)" }}>
                Stage 3 • Policy Gate
              </span>
              <span style={{ fontSize: "0.6875rem", fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
                RULE-LOST-PKG
              </span>
            </div>

            <div style={{ fontSize: "0.8125rem", color: "var(--color-ink)", fontWeight: 600 }}>
              Auto-refund lost package below $150 with stalled scan &gt; 6 days
            </div>

            <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", lineHeight: 1.4, margin: 0 }}>
              Deterministic pure-code evaluation matched all conditions: carrier stalled 8d &gt; 6d, customer refund count 0 &lt; 2, amount $89.00 &lt; $150 cap.
            </p>

            <div
              style={{
                marginTop: "auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.5rem 0.75rem",
                borderRadius: "var(--radius-md)",
                backgroundColor: "var(--status-success-bg)",
                border: "1px solid var(--status-success-border)",
              }}
            >
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--status-success-text)", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                <CheckCircleIcon />
                Gate: AUTO_EXECUTE
              </span>
              <span style={{ fontSize: "0.6875rem", color: "var(--text-secondary)" }}>[Simulated Preview]</span>
            </div>
          </div>

          {/* Stage 4: Guarded Execution */}
          <div
            style={{
              padding: "1.25rem",
              borderRadius: "var(--radius-lg)",
              backgroundColor: "var(--bg-surface-alt)",
              border: "1px solid var(--border-subtle)",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--color-aubergine)" }}>
                Stage 4 • Guarded Execution
              </span>
              <Badge variant="neutral">Idempotent</Badge>
            </div>

            <div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>Simulated Action:</div>
              <div style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--color-aubergine)" }}>
                REFUND_FULL: $89.00 USD
              </div>
            </div>

            <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", lineHeight: 1.4 }}>
              <strong>Execution Contract:</strong> <code>PayPal-Request-Id</code> idempotency option supported by mock client (runtime simulation contract).
            </div>

            <div style={{ marginTop: "auto", display: "flex", gap: "0.5rem" }}>
              <Link
                href="/app/cases/CASE-1001"
                className="btn btn-secondary btn-sm"
                style={{ width: "100%", justifyContent: "center", fontSize: "0.78125rem" }}
              >
                Inspect Live Detail in Portal →
              </Link>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}
