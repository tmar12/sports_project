"""Fetch season per-game stats for every NBA player and write them to data/.

Usage:
    python pipeline/fetch_player_stats.py            # current season
    python pipeline/fetch_player_stats.py 2024-25    # a specific season
"""

import json
import sys
from datetime import date
from pathlib import Path

from nba_api.stats.endpoints import leaguedashplayerstats

DATA_DIR = Path(__file__).resolve().parent.parent / "data"


def current_season() -> str:
    """NBA seasons start in October, so Oct-Dec belongs to the season starting this year."""
    today = date.today()
    start = today.year if today.month >= 10 else today.year - 1
    return f"{start}-{str(start + 1)[-2:]}"


def add_advanced(row: dict) -> dict:
    """Add simple advanced stats computed from the box-score totals."""
    fga, fta, pts = row["FGA"], row["FTA"], row["PTS"]
    tsa = fga + 0.44 * fta
    row["TS_PCT"] = round(pts / (2 * tsa), 3) if tsa else None
    row["EFG_PCT"] = round((row["FGM"] + 0.5 * row["FG3M"]) / fga, 3) if fga else None
    return row


def main() -> None:
    season = sys.argv[1] if len(sys.argv) > 1 else current_season()
    print(f"Fetching player stats for {season}...")

    df = leaguedashplayerstats.LeagueDashPlayerStats(
        season=season, per_mode_detailed="PerGame", timeout=60
    ).get_data_frames()[0]

    keep = [
        "PLAYER_ID", "PLAYER_NAME", "TEAM_ABBREVIATION", "AGE", "GP", "MIN",
        "PTS", "REB", "AST", "STL", "BLK", "TOV",
        "FGM", "FGA", "FG_PCT", "FG3M", "FG3A", "FG3_PCT", "FTM", "FTA", "FT_PCT",
    ]
    players = [add_advanced(r) for r in df[keep].to_dict(orient="records")]
    players.sort(key=lambda r: r["PTS"], reverse=True)

    DATA_DIR.mkdir(exist_ok=True)
    out = DATA_DIR / f"players_{season}.json"
    out.write_text(json.dumps({"season": season, "updated": date.today().isoformat(),
                               "players": players}, indent=1))
    print(f"Wrote {len(players)} players to {out}")


if __name__ == "__main__":
    main()
