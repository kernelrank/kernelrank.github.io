# KernelRank

Static GitHub Pages homepage for the Hotspot-20 kernel optimization benchmark.

## Local preview

Run `python3 -m http.server 8000` from this directory and open `http://localhost:8000`.

## Site data

- `data/leaderboard.json` supplies the released overall and per-device scores, component scores, latency savings, and independent retest pass counts.
- `data/search.json` stores mean savings fractions at 0–80 counted candidates and 1M/7M reported tokens per task, plus device-specific estimated API costs. A token checkpoint outside a recorded curve is `null`.
- `data/tasks.json` lists the 20 tasks and their input-case counts.
- `assets/kernelrank-paper.pdf` is the paper shown by the homepage. Figures are rendered from the paper assets.

Search results come from the equivalent-speedup curves. The final leaderboard is based on audited savings and correctness, as documented in the paper.
