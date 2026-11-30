/**
 * Input — P1.1 reusable component.
 *
 * Renders a labeled <input> with optional hint and error message.
 * Error state: danger border on input + danger-coloured message below.
 * Disabled state: input element itself is disabled with readable contrast (> 4.5:1).
 * The label retains full contrast to maintain visual accessibility per WCAG 2.2 AA.
 *
 * Accessibility:
 * - <label> is always associated via htmlFor/id.
 * - aria-invalid set when error is present.
 * - aria-describedby links to hint or error paragraph.
 */

import React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Visible label text — always required for accessibility. */
  label: string;
  /** id is required so the label association is unambiguous. */
  id: string;
  /** Small helper text below the input. */
  hint?: string;
  /** Validation error message. Replaces hint visually when present. */
  error?: string;
}

export function Input({
  label,
  id,
  hint,
  error,
  disabled,
  className = "",
  ...rest
}: InputProps) {
  const hintId  = hint  ? `${id}-hint`  : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = errorId ?? hintId;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-1)",
      }}
    >
      <label
        htmlFor={id}
        style={{
          fontSize: "var(--text-sm)",
          fontWeight: 600,
          color: "var(--text-secondary)",
          lineHeight: "var(--leading-tight)",
        }}
      >
        {label}
      </label>

      <input
        {...rest}
        id={id}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={["input-field", className].filter(Boolean).join(" ")}
      />

      {error ? (
        <p
          id={errorId}
          role="alert"
          style={{
            fontSize: "var(--text-xs)",
            color: "var(--status-danger-text)",
            lineHeight: "var(--leading-snug)",
          }}
        >
          {error}
        </p>
      ) : hint ? (
        <p
          id={hintId}
          style={{
            fontSize: "var(--text-xs)",
            color: "var(--text-muted)",
            lineHeight: "var(--leading-snug)",
          }}
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}
