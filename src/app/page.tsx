import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  ScrollReveal,
  HeroComposition,
  ProblemStrip,
  PipelineWorkflow,
  ScenarioCards,
  SecurityGuardrails,
  DemoCallout,
} from "@/components/landing";

/* ── Inline SVG Arrow (Zero Emojis) ──────────────────────────────────────── */
function ArrowRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "var(--bg-page)",
      }}
    >
      <Navbar />

      {/* Main Content Sections */}
      <main style={{ display: "flex", flexDirection: "column", gap: "clamp(3.5rem, 6vw, 6rem)" }}>
        {/* 1. Hero Section */}
        <section
          style={{
            padding: "clamp(2.5rem, 5vw, 4.5rem) 1.5rem 0",
            textAlign: "center",
            maxWidth: "1200px",
            margin: "0 auto",
            width: "100%",
          }}
          aria-labelledby="hero-title"
        >
          {/* Top Architectural Positioning Badge */}
          <div style={{ marginBottom: "1.25rem" }}>
            <span
              className="simulated-badge"
              style={{
                fontSize: "0.75rem",
                padding: "0.3rem 0.75rem",
                letterSpacing: "0.02em",
              }}
            >
              Simulated Demo Mode • Mock Connectors Active
            </span>
          </div>

          <h1
            id="hero-title"
            style={{
              fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.15,
              color: "var(--color-ink)",
              maxWidth: "920px",
              margin: "0 auto 1.5rem",
            }}
          >
            Resolve customer complaints{" "}
            <span style={{ color: "var(--color-aubergine)" }}>
              before they become PayPal disputes.
            </span>
          </h1>

          <p
            style={{
              fontSize: "clamp(1.05rem, 2vw, 1.25rem)",
              color: "var(--text-secondary)",
              maxWidth: "760px",
              margin: "0 auto 2.25rem",
              lineHeight: 1.6,
            }}
          >
            A policy-governed post-purchase resolution agent for PayPal merchants. The LLM extracts and reasons, deterministic rules evaluate, and humans retain full control on high-risk disputes.
          </p>

          {/* Action CTAs */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "1rem",
              flexWrap: "wrap",
              marginBottom: "clamp(2.5rem, 5vw, 3.5rem)",
            }}
          >
            <Link
              href="/app"
              className="btn btn-primary"
              style={{
                padding: "0.875rem 2rem",
                fontSize: "1rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              Explore Merchant Portal Demo <ArrowRightIcon />
            </Link>
            <Link
              href="/c/demo-store/report"
              className="btn btn-secondary"
              style={{
                padding: "0.875rem 2rem",
                fontSize: "1rem",
              }}
            >
              Simulate Customer Intake
            </Link>
            <Link
              href="/admin/simulator"
              className="btn btn-secondary"
              style={{
                padding: "0.875rem 1.5rem",
                fontSize: "1rem",
                borderColor: "var(--status-warning-border)",
                color: "var(--status-warning-text)",
              }}
            >
              State Simulator Control
            </Link>
          </div>

          {/* Primary Visual Centerpiece: Four-Stage Simulated Product Preview */}
          <HeroComposition />
        </section>

        {/* 2. The Problem & Economic Stakes */}
        <ScrollReveal>
          <ProblemStrip />
        </ScrollReveal>

        {/* 3. The 4-Stage Resolution Pipeline */}
        <ScrollReveal>
          <PipelineWorkflow />
        </ScrollReveal>

        {/* 4. Canonical Walkthrough Scenarios */}
        <ScrollReveal>
          <ScenarioCards />
        </ScrollReveal>

        {/* 5. Architectural Guardrails & Governance */}
        <ScrollReveal>
          <SecurityGuardrails />
        </ScrollReveal>

        {/* 6. Conversion & Interactive Callout */}
        <ScrollReveal>
          <DemoCallout />
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  );
}
