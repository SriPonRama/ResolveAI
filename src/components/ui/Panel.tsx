/**
 * Panel — P1.1 reusable component.
 *
 * A styled surface container: white background, linen border, shadow-sm,
 * and radius-lg. Replaces ad-hoc glass-panel usage in new components.
 *
 * Props:
 * - as:      HTML element to render (default: "div"). Use "section", "article",
 *            "aside", etc. for semantic markup.
 * - padding: "sm" (16px) | "md" (24px, default) | "lg" (32px)
 */

import React from "react";

type AllowedTag = keyof React.JSX.IntrinsicElements;

export interface PanelProps {
  as?: AllowedTag;
  padding?: "sm" | "md" | "lg";
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  [key: string]: unknown;
}

const paddingValue = { sm: "var(--space-4)", md: "var(--space-6)", lg: "var(--space-8)" } as const;

export function Panel({
  as: Tag = "div",
  padding = "md",
  className = "",
  style,
  children,
  ...rest
}: PanelProps) {
  return (
    <Tag
      {...rest}
      className={["glass-panel", className].filter(Boolean).join(" ")}
      style={{ padding: paddingValue[padding], ...style }}
    >
      {children}
    </Tag>
  );
}

