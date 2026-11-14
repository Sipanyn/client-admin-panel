
import type {
  TaskPriority,
  TaskLabel,
} from "@/components/types/types";

export const PRIORITY_CONFIG: Record<
  TaskPriority,
  { label: string; color: string }
> = {
  low: {
    label: "Low",
    color: "#22c55e",
  },
  medium: {
    label: "Medium",
    color: "#eab308",
  },
  high: {
    label: "High",
    color: "#f97316",
  },
  urgent: {
    label: "Urgent",
    color: "#ef4444",
  },
};

export const LABEL_CONFIG: Record<
  TaskLabel,
  { label: string; color: string; bg: string }
> = {
  feature: {
    label: "Feature",
    color: "#1d4ed8",
    bg: "#dbeafe",
  },
  bug: {
    label: "Bug",
    color: "#dc2626",
    bg: "#fee2e2",
  },
  design: {
    label: "Design",
    color: "#7c3aed",
    bg: "#ede9fe",
  },
  documentation: {
    label: "Documentation",
    color: "#0891b2",
    bg: "#cffafe",
  },
  improvement: {
    label: "Improvement",
    color: "#059669",
    bg: "#d1fae5",
  },
  urgent: {
    label: "Urgent",
    color: "#d97706",
    bg: "#fef3c7",
  },
};