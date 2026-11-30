import React from "react";
import { Panel } from "@/components/ui/Panel";

/* ── Inline SVG Glyphs (Zero Emojis) ─────────────────────────────────────── */
function InboxIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </svg>
  );
}

function FileTextIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

const STAGES = [
  {
    number: "01",
    title: "Intake & Normalization",
    icon: InboxIcon,
    badge: "Read-Only Scope",
    description:
      "Customers report claims via magic-link portal or PayPal dispute webhook. The language model normalizes the claim and inspects photo attachments with strictly zero payment write credentials.",
  },
  {
    number: "02",
    title: "Evidence Pack Assembly",
    icon: FileTextIcon,
    badge: "Multi-Source",
    description:
      "Connectors automatically correlate the store database, carrier tracking scans, PayPal captures, and 90-day dispute records into a single, source-attributed audit pack.",
  },
  {
    number: "03",
    title: "Deterministic Policy Evaluation",
    icon: CodeIcon,
    badge: "Pure Code",
    description:
      "Deterministic pure-code functions evaluate incoming claims against merchant-configured JSON rules; any ambiguous, missing, or unsupported conditions strictly default to human review rather than automated action.",
  },
  {
    number: "04",
    title: "Guarded Action Execution",
    icon: LockIcon,
    badge: "Idempotent Contract",
    description:
      "The isolated Action Executor enforces PayPal-Request-Id idempotency contracts to prevent duplicate refunds, backed by an immediate platform-wide Kill Switch control.",
  },
];

/**
 * PipelineWorkflow — 4-stage post-purchase resolution pipeline.
 */
export function PipelineWorkflow() {
  return (
    <section
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "0 1.5rem",
      }}
      aria-labelledby="pipeline-heading"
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
          Architectural Workflow
        </span>
        <h2
          id="pipeline-heading"
          style={{
            fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
            fontWeight: 800,
            color: "var(--color-ink)",
            letterSpacing: "-0.025em",
            marginTop: "0.4rem",
          }}
        >
          The 4-Stage Resolution Pipeline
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
          How ResolveAI transforms unverified customer complaints into policy-backed, audit-ready decisions.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {STAGES.map((stage) => {
          const Icon = stage.icon;
          return (
            <Panel
              key={stage.number}
              variant="bordered"
              style={{
                padding: "1.75rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: 800,
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-aubergine)",
                  }}
                >
                  {stage.number}
                </span>
                <span
                  style={{
                    fontSize: "0.6875rem",
                    fontWeight: 700,
                    color: "var(--text-secondary)",
                    backgroundColor: "var(--bg-surface-alt)",
                    padding: "0.15rem 0.5rem",
                    borderRadius: "var(--radius-full)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  {stage.badge}
                </span>
              </div>

              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "var(--radius-md)",
                  backgroundColor: "var(--color-aubergine-subtle)",
                  color: "var(--color-aubergine)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon />
              </div>

              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--color-ink)", margin: 0 }}>
                {stage.title}
              </h3>

              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                {stage.description}
              </p>
            </Panel>
          );
        })}
      </div>
    </section>
  );
}
