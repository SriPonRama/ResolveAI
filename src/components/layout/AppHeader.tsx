"use client";

import { useState } from "react";

/* ── SVG Icons ───────────────────────────────────────────────────────────── */
function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export interface AppHeaderProps {
  /** Called to open the mobile sidebar drawer. */
  onOpenSidebar?: () => void;
  /** Whether the sidebar drawer is currently open (drives aria-expanded). */
  isSidebarOpen?: boolean;
}

export function AppHeader({ onOpenSidebar, isSidebarOpen = false }: AppHeaderProps) {
  const [killSwitchActive, setKillSwitchActive] = useState(false);
  const [mode, setMode] = useState<"auto" | "approval" | "shadow">("auto");

  return (
    <header
      style={{
        minHeight: "64px",
        backgroundColor: "var(--bg-surface)",
        borderBottom: "1px solid var(--border-subtle)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 1.5rem",
        position: "sticky",
        top: 0,
        zIndex: 40,
        gap: "0.75rem",
        flexWrap: "wrap",
      }}
      aria-label="Merchant portal header"
    >
      {/* Mobile sidebar toggle — hidden on desktop via CSS */}
      <button
        onClick={onOpenSidebar}
        aria-expanded={isSidebarOpen}
        aria-controls="merchant-sidebar"
        aria-label={isSidebarOpen ? "Close navigation menu" : "Open navigation menu"}
        className="app-header-sidebar-toggle"
        style={{
          display: "none", /* shown via CSS on mobile */
          alignItems: "center",
          justifyContent: "center",
          width: "44px",
          height: "44px",
          padding: 0,
          border: "1px solid var(--border-interactive)",
          borderRadius: "var(--radius-md)",
          background: "transparent",
          color: "var(--color-ink)",
          cursor: "pointer",
          flexShrink: 0,
        }}
      >
        <MenuIcon />
      </button>

      {/* Left operational indicators */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", flexGrow: 1 }}>
        <span className="simulated-badge">
          Simulated PayPal
        </span>

        {/* Policy mode selector — clearly labeled as simulated preview */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            backgroundColor: "var(--bg-surface-alt)",
            padding: "0.25rem 0.65rem",
            borderRadius: "var(--radius-full)",
            border: "1px solid var(--border-interactive)",
            fontSize: "0.75rem",
            color: "var(--text-secondary)",
          }}
          title="Simulated preview: backend policy persistence will activate upon completion of Phase 7b / Phase 11"
        >
          <span className="app-header-policy-label" style={{ fontWeight: 600 }}>Policy Mode:</span>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as "auto" | "approval" | "shadow")}
            style={{
              backgroundColor: "transparent",
              border: "none",
              color:
                mode === "auto"
                  ? "var(--status-success-text)"
                  : mode === "approval"
                  ? "var(--status-warning-text)"
                  : "var(--color-aubergine)",
              fontWeight: 700,
              cursor: "pointer",
              outline: "none",
              fontSize: "0.75rem",
            }}
            aria-label="Policy mode selection (simulated preview)"
          >
            <option value="auto">Auto</option>
            <option value="approval">Approval</option>
            <option value="shadow">Shadow</option>
          </select>
          <span
            style={{
              fontSize: "0.625rem",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              color: "var(--text-muted)",
              fontWeight: 700,
            }}
          >
            [Preview]
          </span>
        </div>
      </div>

      {/* Right operational controls & profile */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        {/* Emergency Kill Switch — clearly labeled as simulated preview */}
        <button
          onClick={() => setKillSwitchActive(!killSwitchActive)}
          className={`btn btn-sm ${killSwitchActive ? "btn-danger" : "btn-secondary"}`}
          style={{ gap: "0.4rem", whiteSpace: "nowrap" }}
          title="Simulated preview: halt execution switch will persist to database and halt executor upon completion of Phase 7b / Phase 8"
          aria-pressed={killSwitchActive}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: killSwitchActive ? "var(--status-danger-border)" : "var(--status-danger-text)",
              flexShrink: 0,
            }}
            aria-hidden="true"
          />
          <span className="app-header-kill-switch-label">
            {killSwitchActive ? "KILL SWITCH: ACTIVE" : "Kill Switch"}
          </span>
          <span
            style={{
              fontSize: "0.625rem",
              textTransform: "uppercase",
              letterSpacing: "0.03em",
              opacity: 0.8,
            }}
          >
            [Preview]
          </span>
        </button>

        {/* User Persona Profile */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
            padding: "0.3rem 0.65rem",
            borderRadius: "var(--radius-md)",
            backgroundColor: "var(--bg-surface-alt)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "var(--color-aubergine)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "var(--color-white)",
            }}
            aria-hidden="true"
          >
            SJ
          </div>
          <div className="app-header-user-name" style={{ lineHeight: 1.2 }}>
            <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-ink)" }}>Sarah J.</div>
            <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>Store Owner</div>
          </div>
        </div>
      </div>
    </header>
  );
}
