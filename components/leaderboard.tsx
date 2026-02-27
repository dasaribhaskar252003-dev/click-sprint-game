"use client";

import { Medal } from "lucide-react";

interface LeaderboardEntry {
  score: number;
  difficulty: string;
  rating: string;
  timestamp: string;
}

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  highScore: number;
}

/**
 * Leaderboard -- displays the top-5 scores and the all-time high score.
 * Renders within the results screen after a game ends.
 */
export function Leaderboard({ entries, highScore }: LeaderboardProps) {
  if (entries.length === 0) return null;

  return (
    <div className="w-full rounded-lg border border-border bg-secondary/30 p-4">
      <div className="flex items-center gap-2 mb-3">
        <Medal className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
          Leaderboard
        </h3>
        <span className="ml-auto text-xs text-muted-foreground">
          Best: {highScore}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        {entries.map((entry, i) => (
          <div
            key={`${entry.timestamp}-${i}`}
            className="flex items-center gap-3 rounded-md bg-card/50 px-3 py-2"
          >
            <span
              className={`text-xs font-bold tabular-nums w-5 text-center ${
                i === 0
                  ? "text-primary"
                  : i === 1
                    ? "text-muted-foreground"
                    : "text-muted-foreground/60"
              }`}
            >
              {i + 1}
            </span>
            <span className="text-sm font-semibold text-foreground tabular-nums">
              {entry.score}
            </span>
            <span className="text-xs text-muted-foreground capitalize">
              {entry.difficulty}
            </span>
            <span className="ml-auto text-xs text-muted-foreground/80">
              {entry.rating}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
