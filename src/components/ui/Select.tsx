/**
 * Select — P1.1 reusable component.
 *
 * Renders a native <select> element — no custom dropdown overlay.
 * Same label/hint/error/disabled pattern as Input and Textarea.
 *
 * Accessibility:
 * - <label> associated via htmlFor/id.
 * - aria-invalid set when error is present.
 * - aria-describedby links to hint or error paragraph.
 * - Native <select> provides full keyboard and AT support.
 * - Disabled state preserves label contrast per WCAG 2.2 AA.
 */

import React from "react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /** Visible label text — always required for accessibility. */
  label: string;
  /** id is required so the label association is unambiguous. */
  id: string;
  /** Available options. */
  options: SelectOption[];
  /** Small helper text below the select. */
  hint?: string;
  /** Validation error message. Replaces hint visually when present. */
  error?: string;
  /** Placeholder option text shown at the top (value = ""). */
  placeholder?: string;
}

export function Select({
  label,
  id,
  options,
  hint,
  error,
  disabled,
  placeholder,
  className = "",
  ...rest
}: SelectProps) {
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

      <select
        {...rest}
        id={id}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={["input-field", className].filter(Boolean).join(" ")}
        style={{ cursor: disabled ? "not-allowed" : "pointer" }}
      >
        {placeholder !== undefined && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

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
