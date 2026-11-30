import Link from "next/link";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-subtle)",
        backgroundColor: "var(--bg-surface)",
        padding: "4rem 2rem 2.5rem",
        marginTop: "auto",
      }}
      aria-label="Site footer"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          {/* Brand & mission */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <span
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: "var(--color-aubergine)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  color: "var(--color-white)",
                  fontSize: "0.9rem",
                }}
                aria-hidden="true"
              >
                R
              </span>
              <span style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--color-ink)" }}>
                ResolveAI
              </span>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.6, marginBottom: "1rem" }}>
              Policy-governed post-purchase resolution SaaS built specifically for PayPal merchants. Pure rules decide, humans retain full control on high-risk disputes.
            </p>
            <span className="simulated-badge">Running in Mock Mode</span>
          </div>

          {/* Product links */}
          <div>
            <h4 style={{ fontSize: "0.875rem", fontWeight: 700, color: "var(--color-ink)", marginBottom: "1rem", letterSpacing: "0.02em" }}>
              Product Navigation
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem", fontSize: "0.875rem" }}>
              <li>
                <Link href="/how-it-works" style={{ color: "var(--text-secondary)" }}>
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/security" style={{ color: "var(--text-secondary)" }}>
                  Security & Guardrails
                </Link>
              </li>
              <li>
                <Link href="/app" style={{ color: "var(--text-secondary)" }}>
                  Merchant Operations Portal
                </Link>
              </li>
              <li>
                <Link href="/c/demo-store/report" style={{ color: "var(--text-secondary)" }}>
                  Customer Intake Portal
                </Link>
              </li>
              <li>
                <Link href="/admin/simulator" style={{ color: "var(--text-secondary)" }}>
                  State Simulator
                </Link>
              </li>
            </ul>
          </div>

          {/* Approved Demo scenarios */}
          <div>
            <h4 style={{ fontSize: "0.875rem", fontWeight: 700, color: "var(--color-ink)", marginBottom: "1rem", letterSpacing: "0.02em" }}>
              Verified Demo Cases
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem", fontSize: "0.875rem" }}>
              <li>
                <Link href="/app/cases/CASE-1001" style={{ color: "var(--text-secondary)" }}>
                  Case 1: Lost Package (Auto-Refund)
                </Link>
              </li>
              <li>
                <Link href="/app/cases/CASE-1002" style={{ color: "var(--text-secondary)" }}>
                  Case 2: Damaged Item (Human Approval)
                </Link>
              </li>
              <li>
                <Link href="/app/disputes" style={{ color: "var(--text-secondary)" }}>
                  Case 3: PayPal Dispute Pipeline
                </Link>
              </li>
            </ul>
          </div>

          {/* Compliance & mock disclaimer */}
          <div>
            <h4 style={{ fontSize: "0.875rem", fontWeight: 700, color: "var(--color-ink)", marginBottom: "1rem", letterSpacing: "0.02em" }}>
              Safety & Compliance
            </h4>
            <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", lineHeight: 1.55, marginBottom: "0.75rem" }}>
              ResolveAI is currently operating under a simulated sandbox harness. No genuine PayPal funds are debited or credited. Claim acceptance and refunds are simulated per PayPal REST API findings.
            </p>
            <p style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
              © {new Date().getFullYear()} ResolveAI. Built for small PayPal merchants.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
