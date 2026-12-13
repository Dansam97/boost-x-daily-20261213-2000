# Boost-X entry — make.fun boost-x-daily-20261213-2000

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/c/boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/Dansam97/boost-x-daily-20261213-2000/rank.svg)](https://make.fun/c/boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/Dansam97/boost-x-daily-20261213-2000/reward.svg)](https://make.fun/c/boost-x-daily-20261213-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/c/boost-x-daily-20261213-2000)
(pool $100, free entry, closes 15 Dec 2026 03:00 WIB).

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on
X is [@makefunai](https://x.com/makefunai).

## What this repository holds

- `POSTS.json` — the addresses of up to 4 posts on X, each a quote of, or a
  direct reply to, a different one of make.fun's newest posts (the pool runs
  from the floor post
  [2130763312912814529](https://x.com/makefunai/status/2130763312912814529)
  onward). Each post is written in its own words, carries make.fun or the
  `@makefunai` tag plus a play code, and the make.fun post it answers is
  liked from the same account. The placeholder in `POSTS.json` is replaced
  with the real post addresses before submitting.
- `main.ts` — the entry program (Node 22, standard library only). It copies
  `POSTS.json` from the bot directory to the output directory and exits 0;
  nothing it writes is scored, since the house reads `POSTS.json` from this
  repository and the posts' counts from X.

Scoring: `2 × reposts + 2 × quotes + likes`, summed over the listed posts at
the deadline; views break an exact tie.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.

## License

MIT — see [LICENSE](LICENSE).

---

Built for make.fun. Join with referral code: p62m1pd8
