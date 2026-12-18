import fs from "node:fs";
import path from "node:path";

export type Player = {
  PLAYER_ID: number;
  PLAYER_NAME: string;
  TEAM_ABBREVIATION: string;
  AGE: number;
  GP: number;
  MIN: number;
  PTS: number;
  REB: number;
  AST: number;
  STL: number;
  BLK: number;
  TOV: number;
  FG_PCT: number;
  FG3_PCT: number;
  FT_PCT: number;
  TS_PCT: number | null;
  EFG_PCT: number | null;
};

export type SeasonData = { season: string; updated: string; players: Player[] };

// Data files are written by pipeline/fetch_player_stats.py into ../data.
// This runs at build time only, so the deployed site is pure static files.
const DATA_DIR = path.join(process.cwd(), "..", "data");

export function loadLatestSeason(): SeasonData {
  const files = fs
    .readdirSync(DATA_DIR)
    .filter((f) => /^players_\d{4}-\d{2}\.json$/.test(f))
    .sort();
  if (files.length === 0) {
    throw new Error("No data found. Run: python pipeline/fetch_player_stats.py");
  }
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, files.at(-1)!), "utf8"));
}
