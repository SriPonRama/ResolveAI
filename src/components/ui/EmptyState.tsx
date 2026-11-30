/**
 * EmptyState — P1.1 reusable component.
 *
 * Displayed when a list or section has no items. Conveys status to AT
 * via role="status". The decorative geometric element is CSS-only (no SVG
 * file, no emoji).
 */

import React from "react";

export interface EmptyStateProps {
  title: string;
  description?: string;
  /** Optional action element (e.g., a Button). */
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, className = "" }: EmptyStateProps) {
  return (
    <div
      role="status"
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-4)",
        padding: "var(--space-12) var(--space-6)",
        textAlign: "center",
      }}
    >
      {/* Decorative geometric element — hidden from AT */}
      <span
        aria-hidden="true"
        style={{
          display: "block",
          width: 48,
          height: 48,
          borderRadius: "50%",
          border: "2px solid var(--border-strong)",
          backgroundColor: "var(--bg-surface-alt)",
          position: "relative",
        }}
      >
        {/* Inner diamond */}
        <span
          style={{
            position: "absolute",
            inset: 0,
            margin: "auto",
            display: "block",
            width: 16,
            height: 16,
            borderRadius: 2,
            border: "1.5px solid var(--border-strong)",
            transform: "rotate(45deg)",
            top: "50%",
            left: "50%",
            marginTop: -8,
            marginLeft: -8,
          }}
        />
      </span>

      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
        <p
          style={{
            fontSize: "var(--text-md)",
            fontWeight: 600,
            color: "var(--text-primary)",
            lineHeight: "var(--leading-tight)",
          }}
        >
          {title}
        </p>
        {description && (
          <p
            style={{
              fontSize: "var(--text-sm)",
              color: "var(--text-muted)",
              lineHeight: "var(--leading-normal)",
              maxWidth: 360,
            }}
          >
            {description}
          </p>
        )}
      </div>

      {action && <div>{action}</div>}
    </div>
  );
}

