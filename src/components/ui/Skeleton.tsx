/**
 * Skeleton — P1.1 reusable component.
 *
 * Loading placeholder elements. Decorative skeleton bars are hidden from
 * assistive technology with aria-hidden="true". The containing wrapper
 * exposes the loading state to AT via role="status" / aria-label.
 *
 * Usage — single bar:
 *   <Skeleton width={200} height={16} />
 *
 * Usage — multi-line block:
 *   <Skeleton lines={3} loadingLabel="Loading case details" />
 */

import React from "react";

/* ── Single skeleton bar ─────────────────────────────────────────────────── */
interface SkeletonBarProps {
  width?: string | number;
  height?: string | number;
  className?: string;
  style?: React.CSSProperties;
}

function SkeletonBar({ width = "100%", height = 16, className = "", style }: SkeletonBarProps) {
  const resolvedWidth  = typeof width  === "number" ? `${width}px`  : width;
  const resolvedHeight = typeof height === "number" ? `${height}px` : height;

  return (
    <span
      aria-hidden="true"
      className={className}
      style={{
        display: "block",
        width: resolvedWidth,
        height: resolvedHeight,
        borderRadius: "var(--radius-sm)",
        background: "var(--skeleton-base)",
        animation: "skeleton-pulse 1.6s ease-in-out infinite",
        ...style,
      }}
    />
  );
}

/* ── Exported Skeleton component ─────────────────────────────────────────── */
export interface SkeletonProps {
  /** Width of a single bar. Ignored when lines > 1. */
  width?: string | number;
  /** Height of each bar. */
  height?: string | number;
  /** Number of lines to render. When > 1, wraps in a role="status" group. */
  lines?: number;
  /** aria-label for the status wrapper (multi-line mode). */
  loadingLabel?: string;
  className?: string;
}

export function Skeleton({
  width = "100%",
  height = 16,
  lines,
  loadingLabel = "Loading…",
  className = "",
}: SkeletonProps) {
  if (lines && lines > 1) {
    /* Multi-line: expose loading status once at the wrapper level. */
    return (
      <div
        role="status"
        aria-label={loadingLabel}
        style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}
      >
        {Array.from({ length: lines }, (_, i) => (
          <SkeletonBar
            key={i}
            /* Last line is narrower for a natural look */
            width={i === lines - 1 ? "60%" : "100%"}
            height={height}
            className={className}
          />
        ))}
      </div>
    );
  }

  /* Single bar: minimal — still aria-hidden, caller owns context. */
  return <SkeletonBar width={width} height={height} className={className} />;
}

