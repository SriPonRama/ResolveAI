/**
 * Textarea — P1.1 reusable component.
 *
 * Same label/hint/error/disabled pattern as Input.
 * Renders a <textarea> with resize: vertical only.
 *
 * Accessibility:
 * - <label> associated via htmlFor/id.
 * - aria-invalid set when error is present.
 * - aria-describedby links to hint or error paragraph.
 * - Disabled state preserves label contrast per WCAG 2.2 AA.
 */

import React from "react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Visible label text — always required for accessibility. */
  label: string;
  /** id is required so the label association is unambiguous. */
  id: string;
  /** Small helper text below the textarea. */
  hint?: string;
  /** Validation error message. Replaces hint visually when present. */
  error?: string;
}

export function Textarea({
  label,
  id,
  hint,
  error,
  disabled,
  className = "",
  style,
  ...rest
}: TextareaProps) {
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

      <textarea
        {...rest}
        id={id}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={["input-field", className].filter(Boolean).join(" ")}
        style={{ resize: "vertical", minHeight: "7rem", ...style }}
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
