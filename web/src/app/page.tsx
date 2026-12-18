import { loadLatestSeason } from "@/lib/data";
import PlayerTable from "./PlayerTable";

export default function Home() {
  const { season, updated, players } = loadLatestSeason();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">NBA Player Stats</h1>
        <p className="text-neutral-500">
          {season} season · per-game averages · updated {updated}
        </p>
      </header>
      <PlayerTable players={players} />
    </main>
  );
}
