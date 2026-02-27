"use client";

import { cn } from "@/lib/utils";

/**
 * Difficulty configuration for each mode.
 * Controls target size (px) and repositioning interval (ms).
 */
export interface DifficultyConfig {
  label: string;
  value: "easy" | "medium" | "hard";
  targetSize: number;
  moveInterval: number;
  description: string;
}

export const DIFFICULTIES: DifficultyConfig[] = [
  {
    label: "Easy",
    value: "easy",
    targetSize: 72,
    moveInterval: 0,
    description: "Large target, no auto-move",
  },
  {
    label: "Medium",
    value: "medium",
    targetSize: 56,
    moveInterval: 1500,
    description: "Standard target, moves every 1.5s",
  },
  {
    label: "Hard",
    value: "hard",
    targetSize: 40,
    moveInterval: 800,
    description: "Small target, moves every 0.8s",
  },
];

interface DifficultySelectorProps {
  selected: DifficultyConfig["value"];
  onSelect: (value: DifficultyConfig["value"]) => void;
  disabled?: boolean;
}

/**
 * DifficultySelector -- renders a row of buttons for choosing game difficulty.
 * Disabled during active gameplay.
 */
export function DifficultySelector({
  selected,
  onSelect,
  disabled = false,
}: DifficultySelectorProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-xs text-muted-foreground uppercase tracking-wider">
        Difficulty
      </p>
      <div className="flex items-center gap-2">
        {DIFFICULTIES.map((d) => (
          <button
            key={d.value}
            onClick={() => onSelect(d.value)}
            disabled={disabled}
            title={d.description}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              "disabled:opacity-40 disabled:cursor-not-allowed",
              selected === d.value
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {d.label}
          </button>
        ))}
      </div>
    </div>
  );
}
