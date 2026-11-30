/**
 * Button — P1.1 reusable component.
 *
 * Variants: primary | secondary | ghost | danger
 * Sizes:    sm | md (default) | lg
 *
 * - Disabled state: opacity 0.5, cursor not-allowed, aria-disabled.
 *   Text/icon contrast is maintained (opacity ≥ 0.5 keeps text readable).
 * - Loading state: spinner shown, aria-busy set, button non-interactive.
 * - Renders an accessible <button> element.
 */

import React from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children?: React.ReactNode;
}

const variantClass: Record<ButtonVariant, string> = {
  primary:   "btn btn-primary",
  secondary: "btn btn-secondary",
  ghost:     "btn btn-ghost",
  danger:    "btn btn-danger",
};

const sizeClass: Record<ButtonSize, string> = {
  sm: "btn-sm",
  md: "",
  lg: "btn-lg",
};

/** Minimal inline spinner — no SVG file dependency. */
function Spinner() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      style={{ animation: "spin 0.75s linear infinite", flexShrink: 0 }}
    >
      <circle
        cx="7"
        cy="7"
        r="5.5"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="2"
      />
      <path
        d="M7 1.5A5.5 5.5 0 0 1 12.5 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const classes = [
    variantClass[variant],
    sizeClass[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {/* Spinner keyframe — injected once, harmless if duplicated. */}
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <button
        {...rest}
        className={classes}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
      >
        {loading && <Spinner />}
        {children}
      </button>
    </>
  );
}

