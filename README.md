# NBA Stats

NBA player stats, advanced analytics and (eventually) projections.

## Layout

| Folder | What it is |
|---|---|
| `pipeline/` | Python scripts that pull stats from NBA.com and compute advanced metrics |
| `data/` | JSON output of the pipeline, read by the site at build time |
| `web/` | Next.js (TypeScript) website, exported as static files |
| `.github/workflows/` | Daily job: refresh data, rebuild, deploy to GitHub Pages |

## Run locally

```bash
# 1. Pull fresh data
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python pipeline/fetch_player_stats.py

# 2. Start the site at http://localhost:3000
cd web
npm install
npm run dev
```

## Roadmap

- [x] Season per-game stats with TS% and eFG%
- [ ] Player pages with game logs
- [ ] Team pages and standings
- [ ] More advanced metrics (usage, per-100, on/off)
- [ ] Projections
- [ ] Live games (needs a server host, see plan)
