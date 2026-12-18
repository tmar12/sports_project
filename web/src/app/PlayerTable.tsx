"use client";

import { useMemo, useState } from "react";
import type { Player } from "@/lib/data";

type Col = { key: keyof Player; label: string; title: string; pct?: boolean };

const COLS: Col[] = [
  { key: "GP", label: "GP", title: "Games played" },
  { key: "MIN", label: "MIN", title: "Minutes per game" },
  { key: "PTS", label: "PTS", title: "Points per game" },
  { key: "REB", label: "REB", title: "Rebounds per game" },
  { key: "AST", label: "AST", title: "Assists per game" },
  { key: "STL", label: "STL", title: "Steals per game" },
  { key: "BLK", label: "BLK", title: "Blocks per game" },
  { key: "TOV", label: "TOV", title: "Turnovers per game" },
  { key: "FG_PCT", label: "FG%", title: "Field goal percentage", pct: true },
  { key: "FG3_PCT", label: "3P%", title: "Three-point percentage", pct: true },
  {
    key: "TS_PCT",
    label: "TS%",
    title: "True shooting %: scoring efficiency counting 2s, 3s and free throws",
    pct: true,
  },
  {
    key: "EFG_PCT",
    label: "eFG%",
    title: "Effective FG %: field goal % that credits 3-pointers for their extra point",
    pct: true,
  },
];

const fmt = (v: unknown, pct?: boolean) =>
  v == null ? "–" : pct ? ((v as number) * 100).toFixed(1) : (v as number).toFixed(1);

export default function PlayerTable({ players }: { players: Player[] }) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<keyof Player>("PTS");
  const [desc, setDesc] = useState(true);
  const [minGames, setMinGames] = useState(5);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return players
      .filter((p) => p.GP >= minGames)
      .filter(
        (p) =>
          !q ||
          p.PLAYER_NAME.toLowerCase().includes(q) ||
          p.TEAM_ABBREVIATION.toLowerCase() === q,
      )
      .sort((a, b) => {
        const av = (a[sortKey] ?? -Infinity) as number | string;
        const bv = (b[sortKey] ?? -Infinity) as number | string;
        const cmp = av < bv ? -1 : av > bv ? 1 : 0;
        return desc ? -cmp : cmp;
      });
  }, [players, query, sortKey, desc, minGames]);

  const sortBy = (key: keyof Player) => {
    if (key === sortKey) setDesc(!desc);
    else {
      setSortKey(key);
      setDesc(key !== "PLAYER_NAME");
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          placeholder="Search player or team (e.g. LAL)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full max-w-sm rounded-lg border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
          autoFocus
        />
        <label className="flex items-center gap-2 text-sm text-neutral-500">
          Min games
          <input
            type="number"
            min={0}
            value={minGames}
            onChange={(e) => setMinGames(Number(e.target.value) || 0)}
            className="w-16 rounded-lg border border-neutral-300 bg-transparent px-2 py-1 dark:border-neutral-700"
          />
        </label>
        <span className="text-sm text-neutral-500">{rows.length} players</span>
      </div>

      <div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
        <table className="w-full text-sm tabular-nums">
          <thead className="bg-neutral-50 text-left dark:bg-neutral-900">
            <tr>
              <th className="px-3 py-2 text-neutral-500">#</th>
              <Th label="Player" active={sortKey === "PLAYER_NAME"} desc={desc}
                  onClick={() => sortBy("PLAYER_NAME")} left />
              <Th label="Team" active={sortKey === "TEAM_ABBREVIATION"} desc={desc}
                  onClick={() => sortBy("TEAM_ABBREVIATION")} left />
              {COLS.map((c) => (
                <Th key={c.key} label={c.label} title={c.title} active={sortKey === c.key}
                    desc={desc} onClick={() => sortBy(c.key)} />
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((p, i) => (
              <tr key={p.PLAYER_ID}
                  className="border-t border-neutral-100 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900">
                <td className="px-3 py-1.5 text-neutral-400">{i + 1}</td>
                <td className="whitespace-nowrap px-3 py-1.5 font-medium">{p.PLAYER_NAME}</td>
                <td className="px-3 py-1.5 text-neutral-500">{p.TEAM_ABBREVIATION}</td>
                {COLS.map((c) => (
                  <td key={c.key}
                      className={`px-3 py-1.5 text-right ${sortKey === c.key ? "font-semibold" : ""}`}>
                    {fmt(p[c.key], c.pct)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Th(props: {
  label: string; title?: string; active: boolean; desc: boolean;
  onClick: () => void; left?: boolean;
}) {
  return (
    <th className={`px-3 py-2 ${props.left ? "text-left" : "text-right"}`} title={props.title}>
      <button onClick={props.onClick}
              className={`whitespace-nowrap hover:underline ${props.active ? "" : "text-neutral-500"}`}>
        {props.label}
        {props.active ? (props.desc ? " ↓" : " ↑") : ""}
      </button>
    </th>
  );
}
