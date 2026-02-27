/**
 * GameHeader -- displays the app title and a brief description.
 * This is a server component by default.
 */
export function GameHeader() {
  return (
    <header className="text-center">
      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
        Click Sprint
      </h1>
      <p className="mt-2 text-muted-foreground text-balance">
        Click the target as many times as you can in 30 seconds.
        <br />
        <span className="text-sm">
          Choose a difficulty and compete for the top of the leaderboard.
        </span>
      </p>
    </header>
  );
}
