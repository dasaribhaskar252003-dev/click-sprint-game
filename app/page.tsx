import { GameHeader } from "@/components/game-header";
import { GameArena } from "@/components/game-arena";

/**
 * Home page — server component that renders the game layout.
 * The GameHeader is a server component, while the GameArena
 * is a client component handling all interactive game logic.
 */
export default function Home() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-4 py-12 gap-8">
      <GameHeader />
      <GameArena />
      <footer className="text-xs text-muted-foreground">
        Built with Next.js App Router
      </footer>
    </main>
  );
}
