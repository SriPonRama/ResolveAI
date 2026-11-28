import React from "react";
import Link from "next/link";
import { Panel } from "@/components/ui/Panel";
import { Badge } from "@/components/ui/Badge";

/* ── Inline SVG Glyphs (Zero Emojis) ─────────────────────────────────────── */
function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

/**
 * ScenarioCards — The 3 canonical walkthrough cards using verified fixture data.
 *
 * Mapped directly to:
 * - CASE-1001: Lost Package Auto-Refund ($89.00 USD, Risk 12/100, Gate: AUTO_EXECUTE)
 * - CASE-1002: Damaged Item Human Approval ($145.50 USD, Risk 48/100, Gate: REQUIRE_APPROVAL)
 * - CASE-1003 / PP-D-5501: PayPal Chargeback Defense ($199.00 USD, Risk 22/100, 72h fixture snapshot)
 */
export function ScenarioCards() {
  return (
    <section
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "0 1.5rem",
      }}
      aria-labelledby="scenarios-heading"
    >
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <span
          style={{
            fontSize: "0.8rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--color-aubergine)",
          }}
        >
          Seeded Test Fixtures
        </span>
        <h2
          id="scenarios-heading"
          style={{
            fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
            fontWeight: 800,
            color: "var(--color-ink)",
            letterSpacing: "-0.025em",
            marginTop: "0.4rem",
          }}
        >
          Three Canonical Walkthrough Scenarios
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
          Explore representative post-purchase scenarios pre-configured with authentic fixture data.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "1.75rem",
        }}
      >
        {/* Scenario 1: CASE-1001 */}
        <Panel
          variant="bordered"
          style={{
            padding: "1.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Badge variant="success">Scenario 1 • Auto-Refund</Badge>
            <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
              CASE-1001
            </span>
          </div>

          <div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-ink)", margin: "0 0 0.5rem" }}>
              Lost Package Auto-Refund
            </h3>
            <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
              USPS carrier tracking shows no movement for 8 consecutive days. Customer Sarah Jenkins has 0 prior refunds in 90 days. Order amount ($89.00 USD) is under the $150 merchant rule cap.
            </p>
          </div>

          <div
            style={{
              padding: "0.875rem 1rem",
              borderRadius: "var(--radius-md)",
              backgroundColor: "var(--bg-surface-alt)",
              border: "1px solid var(--border-subtle)",
              display: "flex",
              flexDirection: "column",
              gap: "0.4rem",
              fontSize: "0.8125rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-secondary)" }}>Order Amount:</span>
              <span style={{ fontWeight: 700 }}>$89.00 USD</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-secondary)" }}>Risk Score:</span>
              <span style={{ fontWeight: 700, color: "var(--status-success-text)" }}>12 / 100 (Low)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-secondary)" }}>Decision Gate:</span>
              <span style={{ fontWeight: 700, color: "var(--color-aubergine)" }}>AUTO_EXECUTE [Preview]</span>
            </div>
          </div>

          <div style={{ marginTop: "auto" }}>
            <Link
              href="/app/cases/CASE-1001"
              className="btn btn-secondary btn-sm"
              style={{ width: "100%", justifyContent: "center", gap: "0.4rem" }}
            >
              Inspect Case Detail <ArrowRightIcon />
            </Link>
          </div>
        </Panel>

        {/* Scenario 2: CASE-1002 */}
        <Panel
          variant="bordered"
          style={{
            padding: "1.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Badge variant="warning">Scenario 2 • Reviewer Approval</Badge>
            <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
              CASE-1002
            </span>
          </div>

          <div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-ink)", margin: "0 0 0.5rem" }}>
              Damaged Item Human Review
            </h3>
            <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
              Customer David Miller submits a photo of a cracked ceramic set ($145.50 USD). Because customer has 1 refund claim within the past 90 days, the policy engine holds automated execution for reviewer approval.
            </p>
          </div>

          <div
            style={{
              padding: "0.875rem 1rem",
              borderRadius: "var(--radius-md)",
              backgroundColor: "var(--bg-surface-alt)",
              border: "1px solid var(--border-subtle)",
              display: "flex",
              flexDirection: "column",
              gap: "0.4rem",
              fontSize: "0.8125rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-secondary)" }}>Order Amount:</span>
              <span style={{ fontWeight: 700 }}>$145.50 USD</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-secondary)" }}>Risk Score:</span>
              <span style={{ fontWeight: 700, color: "var(--status-warning-text)" }}>48 / 100 (Medium)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-secondary)" }}>Decision Gate:</span>
              <span style={{ fontWeight: 700, color: "var(--status-warning-text)" }}>REQUIRE_APPROVAL</span>
            </div>
          </div>

          <div style={{ marginTop: "auto" }}>
            <Link
              href="/app/cases/CASE-1002"
              className="btn btn-secondary btn-sm"
              style={{ width: "100%", justifyContent: "center", gap: "0.4rem" }}
            >
              Review & Approve Claim <ArrowRightIcon />
            </Link>
          </div>
        </Panel>

        {/* Scenario 3: CASE-1003 / PP-D-5501 */}
        <Panel
          variant="bordered"
          style={{
            padding: "1.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Badge variant="danger">Scenario 3 • PayPal Chargeback</Badge>
            <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
              PP-D-5501
            </span>
          </div>

          <div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-ink)", margin: "0 0 0.5rem" }}>
              PayPal Dispute Defense
            </h3>
            <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
              Buyer Marcus Vance opened a dispute directly in PayPal claiming package never arrived ($199.00 USD). UPS tracking confirms signed delivery to buyer address. System compiles evidence submission pack.
            </p>
          </div>

          <div
            style={{
              padding: "0.875rem 1rem",
              borderRadius: "var(--radius-md)",
              backgroundColor: "var(--bg-surface-alt)",
              border: "1px solid var(--border-subtle)",
              display: "flex",
              flexDirection: "column",
              gap: "0.4rem",
              fontSize: "0.8125rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-secondary)" }}>Dispute Amount:</span>
              <span style={{ fontWeight: 700 }}>$199.00 USD</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-secondary)" }}>Risk Score:</span>
              <span style={{ fontWeight: 700, color: "var(--color-ink)" }}>22 / 100</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-secondary)" }}>Fixture Snapshot:</span>
              <span style={{ fontWeight: 700, color: "var(--status-danger-text)" }}>72h due (Oct 31, 2026)</span>
            </div>
          </div>

          <div style={{ marginTop: "auto", display: "flex", gap: "0.5rem" }}>
            <Link
              href="/app/disputes"
              className="btn btn-secondary btn-sm"
              style={{ flex: 1, justifyContent: "center", gap: "0.4rem" }}
            >
              Disputes Hub <ArrowRightIcon />
            </Link>
            <Link
              href="/app/cases/CASE-1003"
              className="btn btn-secondary btn-sm"
              style={{ flex: 1, justifyContent: "center", gap: "0.4rem" }}
            >
              Case View <ArrowRightIcon />
            </Link>
          </div>
        </Panel>
      </div>
    </section>
  );
}
