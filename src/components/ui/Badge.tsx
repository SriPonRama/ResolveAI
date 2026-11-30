/**
 * Badge — P1.1 reusable component.
 *
 * Stateless status indicator. All five variants meet WCAG AA (≥ 4.5:1)
 * on their respective background colours using standard accessible tokens.
 *
 * Variants: success | warning | danger | info | neutral
 * Sizes:    sm (default) | md
 */

import React from "react";

export type BadgeVariant = "success" | "warning" | "danger" | "info" | "neutral";
export type BadgeSize = "sm" | "md";

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
  children: React.ReactNode;
}

const variantClass: Record<BadgeVariant, string> = {
  success: "badge badge-success",
  warning: "badge badge-warning",
  danger:  "badge badge-danger",
  info:    "badge badge-info",
  neutral: "badge badge-neutral",
};

/** md size adds extra horizontal padding */
const sizeStyle: Record<BadgeSize, React.CSSProperties> = {
  sm: {},
  md: { padding: "0.3rem 0.75rem", fontSize: "0.8125rem" },
};

export function Badge({
  variant = "neutral",
  size = "sm",
  className = "",
  children,
}: BadgeProps) {
  const classes = [variantClass[variant], className].filter(Boolean).join(" ");

  return (
    <span className={classes} style={sizeStyle[size]}>
      {children}
    </span>
  );
}

