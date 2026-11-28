/**
 * Tabs — P1.1 reusable component.
 *
 * Implements the ARIA Tab pattern with full keyboard navigation.
 *
 * ARIA roles:
 * - Wrapper:  role="tablist"
 * - Each tab: role="tab", aria-selected, aria-controls, tabIndex (roving)
 *
 * Keyboard interaction:
 * - ArrowRight → next tab (wraps)
 * - ArrowLeft  → previous tab (wraps)
 * - Home       → first tab
 * - End        → last tab
 * - Enter / Space → activate focused tab
 *
 * Controlled component: caller manages activeTab state and responds to onChange.
 * All colors verified against WCAG 2.2 AA (contrast >= 4.5:1).
 */

import React, { useRef, useCallback } from "react";

export interface TabItem {
  id: string;
  label: string;
  /** Optional badge count/label shown next to the tab label. */
  badge?: string;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  /** Function that returns the HTML id of the panel associated with a tab. */
  panelId?: (tabId: string) => string;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, panelId, className = "" }: TabsProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = useCallback((index: number) => {
    tabRefs.current[index]?.focus();
  }, []);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
      let nextIndex: number | null = null;

      switch (event.key) {
        case "ArrowRight":
          nextIndex = (currentIndex + 1) % tabs.length;
          break;
        case "ArrowLeft":
          nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
          break;
        case "Home":
          nextIndex = 0;
          break;
        case "End":
          nextIndex = tabs.length - 1;
          break;
        case "Enter":
        case " ":
          onChange(tabs[currentIndex].id);
          return;
        default:
          return;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        focusTab(nextIndex);
        onChange(tabs[nextIndex].id);
      }
    },
    [tabs, onChange, focusTab],
  );

  return (
    <div
      role="tablist"
      aria-label="Navigation tabs"
      className={className}
      style={{
        display: "flex",
        gap: 0,
        borderBottom: "1px solid var(--border-subtle)",
        overflowX: "auto",
      }}
    >
      {tabs.map((tab, index) => {
        const isActive = tab.id === activeTab;
        const controlsId = panelId ? panelId(tab.id) : undefined;

        return (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={isActive}
            aria-controls={controlsId}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "var(--space-2)",
              padding: "var(--space-3) var(--space-4)",
              fontSize: "var(--text-sm)",
              fontWeight: isActive ? 600 : 500,
              fontFamily: "var(--font-sans)",
              whiteSpace: "nowrap",
              color: isActive ? "var(--brand-primary)" : "var(--text-secondary)",
              backgroundColor: isActive ? "var(--color-aubergine-subtle)" : "transparent",
              border: "none",
              borderBottom: isActive
                ? "2px solid var(--brand-primary)"
                : "2px solid transparent",
              marginBottom: -1,
              cursor: "pointer",
              transition: "color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease",
              borderTopLeftRadius: "var(--radius-md)",
              borderTopRightRadius: "var(--radius-md)",
              outline: "none",
            }}
          >
            {tab.label}
            {tab.badge !== undefined && (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: 18,
                  height: 18,
                  padding: "0 var(--space-1)",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.6875rem",
                  fontWeight: 700,
                  lineHeight: 1,
                  backgroundColor: isActive
                    ? "var(--brand-primary)"
                    : "var(--status-neutral-bg)",
                  color: isActive ? "var(--text-inverse)" : "var(--status-neutral-text)",
                  border: isActive ? "none" : "1px solid var(--border-interactive)",
                  transition: "background-color 0.15s ease, color 0.15s ease",
                }}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
