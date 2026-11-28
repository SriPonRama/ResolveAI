import React from "react";
import { Panel } from "@/components/ui/Panel";

/* ── Inline SVG Glyphs (Zero Emojis) ─────────────────────────────────────── */
function ShieldLockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <rect x="9" y="11" width="6" height="5" rx="1" />
      <path d="M10 11V9a2 2 0 1 1 4 0v2" />
    </svg>
  );
}

function CodeBranchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="6" y1="3" x2="6" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </svg>
  );
}

function PowerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
      <line x1="12" y1="2" x2="12" y2="12" />
    </svg>
  );
}

function ClipboardListIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <path d="M9 14l2 2 4-4" />
    </svg>
  );
}

const GUARDRAILS = [
  {
    title: "Write Credential Isolation",
    icon: ShieldLockIcon,
    description:
      "Language models have strictly zero access to PayPal payment write credentials. Only the dedicated backend Action Executor module can dispatch refunds or submit evidence packages.",
  },
  {
    title: "Deterministic Rule Evaluation",
    icon: CodeBranchIcon,
    description:
      "Deterministic pure-code functions evaluate incoming claims against merchant-configured JSON rules; any ambiguous, missing, or unsupported conditions strictly default to human review rather than automated action.",
  },
  {
    title: "Emergency Kill Switch",
    icon: PowerIcon,
    description:
      "Merchants can instantly freeze all automated actions platform-wide with one click in the top navigation bar. When active, all incoming cases immediately hold for manual reviewer approval.",
  },
  {
    title: "Version-Recorded Decision Audit Logs",
    icon: ClipboardListIcon,
    description:
      "Every single automated or manual decision records the exact rule ID, active policy version, risk signal breakdown, and timestamped evidence citations for complete regulatory compliance.",
  },
];

/**
 * SecurityGuardrails — 4 technical pillars of enterprise safety and governance.
 */
export function SecurityGuardrails() {
  return (
    <section
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "0 1.5rem",
      }}
      aria-labelledby="security-heading"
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
          Enterprise Safety
        </span>
        <h2
          id="security-heading"
          style={{
            fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
            fontWeight: 800,
            color: "var(--color-ink)",
            letterSpacing: "-0.025em",
            marginTop: "0.4rem",
          }}
        >
          Architectural Guardrails & Governance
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
          Engineered for merchant control, deterministic policy execution, and complete auditability.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {GUARDRAILS.map((item) => {
          const Icon = item.icon;
          return (
            <Panel
              key={item.title}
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
                {item.title}
              </h3>

              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                {item.description}
              </p>
            </Panel>
          );
        })}
      </div>
    </section>
  );
}
