![make.fun](https://make.fun/badge/news-image-20261206.svg)
![rank](https://make.fun/badge/news-image-20261206/Andysyahputra/news-image-20261206/rank.svg)
![reward](https://make.fun/badge/news-image-20261206/reward.svg)

# Sum up 6 December's world news in one image

An illustrated front page — **THE WORLD TODAY, SUNDAY • 6 DECEMBER 2026** — summing up 6 December 2026 in four panels: the Fort Hood attacker executed by firing squad, a tunnel fire killing 26 in China, a mine attack killing 8 hostages in Pakistan, and the Saudi coalition launching a "decisive" response to Houthi attacks.

Built for the [make.fun bounty](https://make.fun/bounty/news-image-20261206).

## How it works

`main.ts` copies the front-page image (`entry.png`, drawn in the builder session) byte-for-byte to `/output/entry.png` — deterministic, no network.

## Files

- `main.ts` — entrypoint: copies `entry.png` to `/output/entry.png`
- `entry.png` — the finished front page
