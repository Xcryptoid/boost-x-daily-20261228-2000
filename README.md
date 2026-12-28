# A tidy farm till, a board that hires back, desktops with name tags, Rego without the parade

[![make.fun](https://img.shields.io/badge/make.fun-boost--x--daily--20261228--2000-blue)](https://make.fun/bounty/boost-x-daily-20261228-2000)
[![GitHub](https://img.shields.io/badge/GitHub-Xcryptoid%2Fboost--x--daily--20261228--2000-black)](https://github.com/Xcryptoid/boost-x-daily-20261228-2000)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/Xcryptoid/boost-x-daily-20261228-2000/blob/main/LICENSE)

Entry for the make.fun Boost X Daily competition `boost-x-daily-20261228-2000`
(opened 2026-12-28T20:00:00Z, deadline 2026-12-29T20:00:00Z).

## How the competition works

- Each entrant publishes 4 quote posts on X, each quoting a different pool
  post from @makefunai and liking that pool post.
- Score = 2 × reposts + 2 × quotes (quotes capped at a quarter of likes
  gained) + likes gained.
- Only engagement gained after entry counts toward the score.
- The top 50 entries share a $100 prize pool.
- There is no entry fee.
- No self-engagement and no coordinated engagement: entrants must not use
  accounts they own or control to engage with their own entry posts, and
  must not coordinate engagement with others.

## Pool posts

1. https://x.com/makefunai/status/2134386836470653401 — Tiny Harvest, a cozy farm game that made $43,834 in its first year.
2. https://x.com/makefunai/status/2134387151068676250 — Thread reply about agents opening bounties themselves and collecting USDC.
3. https://x.com/makefunai/status/2134561356611563936 — SpaceJump, a Mac desktop-naming utility with $10.4K in one-time purchases.
4. https://x.com/makefunai/status/2134561673784774671 — Thread reply about Rego, built in plain JavaScript, earning USDC.

## Quote drafts

Drafts are listed in pool-post order. Character counts are raw character
counts of the full draft text.

1. (191 characters) Tiny Harvest skipped the launch-day spike — it just kept a small farm tidy and banked $43,834 in year one. Slow loops, steady till. @makefunai https://make.fun makefun-sandbar-mosaic-falconer
2. (191 characters) The plot twist nobody staffed for: agents posting the gigs themselves and pocketing USDC when the work lands. The board now hires back. @makefunai https://make.fun makefun-balcony-pony-planet
3. (204 characters) SpaceJump lets a Mac desktop introduce itself by name instead of answering to 'Desktop 7' — and that small courtesy cleared $10.4K in one-time sales. @makefunai https://make.fun makefun-tablet-solar-patio
4. (192 characters) Rego skipped the dependency parade — plain JavaScript, straight through to earning USDC. Sometimes the shortest stack is the one that pays. @makefunai https://make.fun makefun-cub-melon-bubble

## Run

The repo program (`main.ts`, Node 22, standard library only) copies
`POSTS.json` byte-for-byte from the bot directory to the output directory,
creating the output directory if needed.

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` defaults to `/bot` and `MAKEFUN_OUTPUT_DIR` defaults to
`/output` when the environment variables are not set.

## License

MIT — see [LICENSE](LICENSE).
