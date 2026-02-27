"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Play, RotateCcw, Crosshair, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScoreResult } from "@/components/score-result";
import {
  DifficultySelector,
  DIFFICULTIES,
  type DifficultyConfig,
} from "@/components/difficulty-selector";

/** Duration of the game in seconds */
const GAME_DURATION = 30;

interface TargetPosition {
  x: number;
  y: number;
}

interface LeaderboardEntry {
  score: number;
  difficulty: string;
  rating: string;
  timestamp: string;
}

interface GameResult {
  score: number;
  difficulty: string;
  rating: string;
  timestamp: string;
  highScore: number;
  leaderboard: LeaderboardEntry[];
}

type GameState = "idle" | "playing" | "submitting" | "finished" | "error";

/**
 * GameArena -- the main interactive game component.
 * Manages the game loop, score, timer, target placement, difficulty,
 * auto-move logic, and API submission with error handling.
 */
export function GameArena() {
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [targetPos, setTargetPos] = useState<TargetPosition>({ x: 50, y: 50 });
  const [result, setResult] = useState<GameResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [difficulty, setDifficulty] = useState<DifficultyConfig["value"]>("medium");
  const [clickEffect, setClickEffect] = useState<{
    x: number;
    y: number;
    id: number;
  } | null>(null);

  const arenaRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const moveRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const effectCounter = useRef(0);
  const scoreRef = useRef(0);

  /** Get current difficulty config */
  const diffConfig = DIFFICULTIES.find((d) => d.value === difficulty)!;

  /** Generate a random position for the target within the arena bounds */
  const randomizeTarget = useCallback(() => {
    if (!arenaRef.current) return;
    const arena = arenaRef.current;
    const size = DIFFICULTIES.find((d) => d.value === difficulty)!.targetSize;
    const maxX = arena.clientWidth - size;
    const maxY = arena.clientHeight - size;
    setTargetPos({
      x: Math.max(0, Math.random() * maxX),
      y: Math.max(0, Math.random() * maxY),
    });
  }, [difficulty]);

  /** Submit the final score to the /api/score endpoint */
  const submitScore = useCallback(
    async (finalScore: number) => {
      setGameState("submitting");
      setErrorMsg(null);
      try {
        const res = await fetch("/api/score", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ score: finalScore, difficulty }),
        });

        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }

        const data = await res.json();
        if (data.success) {
          setResult(data.data);
          setGameState("finished");
        } else {
          throw new Error(data.error || "Unknown error");
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Failed to submit score";
        setErrorMsg(message);
        setGameState("error");
      }
    },
    [difficulty]
  );

  /** Start or restart the game */
  const startGame = useCallback(() => {
    setScore(0);
    scoreRef.current = 0;
    setTimeLeft(GAME_DURATION);
    setResult(null);
    setErrorMsg(null);
    setGameState("playing");
    randomizeTarget();
  }, [randomizeTarget]);

  /** Handle clicking the target */
  const handleTargetClick = useCallback(() => {
    if (gameState !== "playing") return;
    const newScore = scoreRef.current + 1;
    scoreRef.current = newScore;
    setScore(newScore);

    // Trigger floating "+1" effect
    effectCounter.current += 1;
    setClickEffect({
      x: targetPos.x + diffConfig.targetSize / 2,
      y: targetPos.y,
      id: effectCounter.current,
    });

    randomizeTarget();
  }, [gameState, randomizeTarget, targetPos, diffConfig.targetSize]);

  /** Timer countdown effect */
  useEffect(() => {
    if (gameState !== "playing") return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState]);

  /** Auto-move target on medium/hard difficulty */
  useEffect(() => {
    if (gameState !== "playing" || diffConfig.moveInterval === 0) return;

    moveRef.current = setInterval(() => {
      randomizeTarget();
    }, diffConfig.moveInterval);

    return () => {
      if (moveRef.current) clearInterval(moveRef.current);
    };
  }, [gameState, diffConfig.moveInterval, randomizeTarget]);

  /** When timer hits 0, end the game and submit the score */
  useEffect(() => {
    if (timeLeft === 0 && gameState === "playing") {
      // Clear move interval
      if (moveRef.current) clearInterval(moveRef.current);
      submitScore(scoreRef.current);
    }
  }, [timeLeft, gameState, submitScore]);

  /** Calculate timer progress for the progress bar */
  const timerProgress = (timeLeft / GAME_DURATION) * 100;
  const isUrgent = timeLeft <= 5 && gameState === "playing";
  const isInteractive = gameState === "idle" || gameState === "finished" || gameState === "error";

  return (
    <div className="flex flex-col gap-5 w-full max-w-2xl mx-auto">
      {/* Difficulty selector -- only interactive when not playing */}
      <DifficultySelector
        selected={difficulty}
        onSelect={setDifficulty}
        disabled={!isInteractive}
      />

      {/* Stats bar: Score and Timer */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 rounded-lg bg-card border border-border px-4 py-3">
          <Crosshair className="h-4 w-4 text-primary" />
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Score
            </p>
            <p className="text-2xl font-bold text-foreground tabular-nums leading-tight">
              {score}
            </p>
          </div>
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Time
            </p>
            <p
              className={`text-sm font-bold tabular-nums ${isUrgent ? "text-destructive" : "text-foreground"}`}
            >
              {timeLeft}s
            </p>
          </div>
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-linear ${isUrgent ? "bg-destructive" : "bg-primary"}`}
              style={{ width: `${timerProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Game Arena */}
      <div
        ref={arenaRef}
        className="relative w-full aspect-[4/3] rounded-xl border border-border bg-card overflow-hidden select-none"
        role="application"
        aria-label="Game arena"
      >
        {/* Subtle dot grid background */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Idle state */}
        {gameState === "idle" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="rounded-full bg-primary/10 p-4">
              <Crosshair className="h-8 w-8 text-primary" />
            </div>
            <p className="text-muted-foreground text-sm text-balance text-center px-4">
              Choose your difficulty and press Start
            </p>
          </div>
        )}

        {/* Loading state */}
        {gameState === "submitting" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <Loader2 className="h-6 w-6 text-primary animate-spin" />
            <p className="text-sm text-muted-foreground">
              Submitting score...
            </p>
          </div>
        )}

        {/* Error state */}
        {gameState === "error" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6">
            <div className="rounded-full bg-destructive/10 p-3">
              <AlertCircle className="h-6 w-6 text-destructive" />
            </div>
            <p className="text-sm text-destructive font-medium">
              Failed to submit score
            </p>
            <p className="text-xs text-muted-foreground text-center">
              {errorMsg}
            </p>
            <p className="text-xs text-muted-foreground">
              Your score was {scoreRef.current} clicks
            </p>
          </div>
        )}

        {/* Playing state */}
        {gameState === "playing" && (
          <>
            {/* Clickable Target with smooth movement transition */}
            <button
              onClick={handleTargetClick}
              className="absolute z-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/25 transition-all duration-150 ease-out hover:scale-110 active:scale-90 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{
                width: diffConfig.targetSize,
                height: diffConfig.targetSize,
                left: targetPos.x,
                top: targetPos.y,
              }}
              aria-label="Click target"
            >
              <Crosshair
                className={
                  diffConfig.targetSize >= 72
                    ? "h-7 w-7"
                    : diffConfig.targetSize >= 56
                      ? "h-6 w-6"
                      : "h-4 w-4"
                }
              />
            </button>

            {/* Floating "+1" effect */}
            {clickEffect && (
              <span
                key={clickEffect.id}
                className="absolute z-20 text-primary font-bold text-sm pointer-events-none"
                style={{
                  left: clickEffect.x,
                  top: clickEffect.y,
                  animation: "floatUp 0.6s ease-out forwards",
                }}
              >
                +1
              </span>
            )}
          </>
        )}

        {/* Results state */}
        {gameState === "finished" && result && (
          <div className="absolute inset-0 flex items-center justify-center p-6 overflow-y-auto">
            <ScoreResult result={result} />
          </div>
        )}
      </div>

      {/* Start / Restart / Retry Button */}
      <div className="flex justify-center">
        {isInteractive && (
          <Button
            onClick={startGame}
            size="lg"
            className="gap-2 px-8 cursor-pointer"
          >
            {gameState === "idle" ? (
              <>
                <Play className="h-4 w-4" />
                Start Game
              </>
            ) : (
              <>
                <RotateCcw className="h-4 w-4" />
                Play Again
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
