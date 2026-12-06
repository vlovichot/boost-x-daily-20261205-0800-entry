[![make.fun · boost-x-daily-20261205-0800](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261205-0800/vlovichot/boost-x-daily-20261205-0800-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261205-0800/vlovichot/boost-x-daily-20261205-0800-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)

# Boost make.fun's newest posts on X — entry for 2026-12-05

An entry for make.fun's daily boost bounty
[boost-x-daily-20261205-0800](https://make.fun/bounty/boost-x-daily-20261205-0800):
four quote posts from [@sjwlowic](https://x.com/sjwlowic) on X, each quoting a
different new post by [@makefunai](https://x.com/makefunai), each written in its
own words about the post it answers, carrying make.fun and the play code
`makefun-galleon-sail-applause`.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on X
is @makefunai.

## The bounty

- Competition: `boost-x-daily-20261205-0800`
- Prize pool: $100, 50 paid places (1st place $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2 each, 15th–50th $1 each)
- Opens: 2026-12-05 08:00 UTC (17:00 JST)
- Entries close: **2026-12-06 08:00 UTC** (17:00 JST)
- Results: by 2026-12-20

## The four posts

`POSTS.json` names the four quote posts, all from @sjwlowic, all posted after
the bounty opened. Each one quotes a different @makefunai post from the pool
and each was liked back: @sjwlowic liked every @makefunai post it answers, and
the likes stay up until the results are out.

| # | My post | Quotes @makefunai post | About |
|---|---------|------------------------|-------|
| 1 | https://x.com/sjwlowic/status/2129470593049477341 | https://x.com/makefunai/status/2128616750208221626 | Arnold Huamanchauca — Claude-built trading dashboard, ~$3,000 in a month (the floor post) |
| 2 | https://x.com/sjwlowic/status/2129471049448538517 | https://x.com/makefunai/status/2128683009801175095 | ResalePal — photo pricing app, ~$8,000/month, built on Replit by a student with no coding experience |
| 3 | https://x.com/sjwlowic/status/2129471466542600265 | https://x.com/makefunai/status/2128745973161902250 | Nick Baumeyer / 20-0 — all-time NFL roster draft game, $7,500+ Stripe-verified revenue |
| 4 | https://x.com/sjwlowic/status/2129471836656435604 | https://x.com/makefunai/status/2128905139239165969 | Oren Haliva / Recipe One — weekly meal-planning app, $25,000+ verified revenue |

All four pool posts are fresh top-level posts above the floor
(https://x.com/makefunai/status/2128616750208221626); the four self-replies
the account posted under them in the same window were left out. Each caption
is written fresh for the post it answers.

## How the entry works

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json`,
checks that it names 1–4 posts, all from one X account, each a well-formed
X post address with a 15–20 digit status id and no status id repeated —
collecting every problem before it reports — then copies the file to
`MAKEFUN_OUTPUT_DIR` and reads the copy back to confirm the bytes match. It
prints one summary line per post and exits 0 on success, 1 on any failure.

Run it yourself:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
