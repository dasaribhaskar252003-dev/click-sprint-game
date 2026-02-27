import { NextResponse } from "next/server";

/**
 * In-memory score storage.
 * Stores all submitted scores sorted descending, along with the all-time high score.
 * Note: This resets on server restart — suitable for demo/portfolio use.
 */
interface ScoreEntry {
  score: number;
  difficulty: string;
  rating: string;
  timestamp: string;
}

const scores: ScoreEntry[] = [];
let highScore = 0;

/** Determine a performance rating based on the raw score */
function getRating(score: number): string {
  if (score >= 50) return "Legendary";
  if (score >= 40) return "Insane";
  if (score >= 30) return "Great";
  if (score >= 20) return "Good";
  if (score >= 10) return "Not Bad";
  return "Keep Practicing";
}

/**
 * POST /api/score
 * Receives the final game score and difficulty, stores it in memory,
 * and returns the result along with the high score and top-5 leaderboard.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { score, difficulty = "medium" } = body;

    // Validate incoming score
    if (typeof score !== "number" || score < 0) {
      return NextResponse.json(
        { error: "Invalid score provided" },
        { status: 400 }
      );
    }

    // Validate difficulty
    const validDifficulties = ["easy", "medium", "hard"];
    if (!validDifficulties.includes(difficulty)) {
      return NextResponse.json(
        { error: "Invalid difficulty provided" },
        { status: 400 }
      );
    }

    const rating = getRating(score);
    const timestamp = new Date().toISOString();

    // Create and store entry
    const entry: ScoreEntry = { score, difficulty, rating, timestamp };
    scores.push(entry);

    // Sort descending and keep top 50 to prevent unbounded growth
    scores.sort((a, b) => b.score - a.score);
    if (scores.length > 50) scores.length = 50;

    // Update high score
    if (score > highScore) {
      highScore = score;
    }

    // Get the top 5 for the leaderboard
    const leaderboard = scores.slice(0, 5);

    return NextResponse.json({
      success: true,
      data: {
        score,
        difficulty,
        rating,
        timestamp,
        highScore,
        leaderboard,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to process score" },
      { status: 500 }
    );
  }
}

/**
 * GET /api/score
 * Returns the current high score and top-5 leaderboard.
 */
export async function GET() {
  const leaderboard = scores.slice(0, 5);
  return NextResponse.json({
    success: true,
    data: { highScore, leaderboard },
  });
}
