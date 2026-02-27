"use client";

import { Trophy, Star } from "lucide-react";
import { Leaderboard } from "@/components/leaderboard";

interface LeaderboardEntry {
  score: number;
  difficulty: string;
  rating: string;
  timestamp: string;
}

/**
 * ScoreResult -- displays the API response after the game ends.
 * Shows the submitted score, rating, difficulty, high score, and leaderboard.
 */
interface ScoreResultProps {
  result: {
    score: number;
    difficulty: string;
    rating: string;
    timestamp: string;
    highScore: number;
    leaderboard: LeaderboardEntry[];
  };
}

export function ScoreResult({ result }: ScoreResultProps) {
  const isNewHighScore = result.score === result.highScore && result.score > 0;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 w-full flex flex-col items-center gap-4">
      {/* Main score card */}
      <div className="w-full rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-center gap-2 text-primary mb-4">
          <Trophy className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-widest">
            Game Over
          </span>
        </div>

        <div className="text-center mb-4">
          <p className="text-6xl font-bold text-foreground tabular-nums">
            {result.score}
          </p>
          <p className="text-sm text-muted-foreground mt-1">clicks</p>
          {isNewHighScore && (
            <div className="flex items-center justify-center gap-1.5 mt-2 text-primary">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                New High Score
              </span>
              <Star className="h-3.5 w-3.5 fill-current" />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 rounded-lg bg-secondary/50 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Rating</span>
            <span className="text-sm font-semibold text-primary">
              {result.rating}
            </span>
          </div>
          <div className="h-px bg-border" />
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Difficulty</span>
            <span className="text-sm font-semibold text-foreground capitalize">
              {result.difficulty}
            </span>
          </div>
          <div className="h-px bg-border" />
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">High Score</span>
            <span className="text-sm font-semibold text-foreground tabular-nums">
              {result.highScore}
            </span>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <Leaderboard
        entries={result.leaderboard}
        highScore={result.highScore}
      />
    </div>
  );
}
