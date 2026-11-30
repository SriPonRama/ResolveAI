/**
 * ResolveAI UI component library — P1.1
 *
 * Central barrel export for all reusable design-system components.
 * Import from "@/components/ui" in application code.
 *
 * Excluded from P1.1 (require native dependencies or providers):
 *   - Dialog (focus trap)
 *   - Tooltip (positioning)
 *   - Toast (global provider + portal)
 * These will be addressed in a later phase.
 */

export { Button } from "./Button";
export type { ButtonProps, ButtonVariant, ButtonSize } from "./Button";

export { Badge } from "./Badge";
export type { BadgeProps, BadgeVariant, BadgeSize } from "./Badge";

export { Input } from "./Input";
export type { InputProps } from "./Input";

export { Textarea } from "./Textarea";
export type { TextareaProps } from "./Textarea";

export { Select } from "./Select";
export type { SelectProps, SelectOption } from "./Select";

export { Panel } from "./Panel";
export type { PanelProps } from "./Panel";

export { Skeleton } from "./Skeleton";
export type { SkeletonProps } from "./Skeleton";

export { EmptyState } from "./EmptyState";
export type { EmptyStateProps } from "./EmptyState";

export { Tabs } from "./Tabs";
export type { TabsProps, TabItem } from "./Tabs";

