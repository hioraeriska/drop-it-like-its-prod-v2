# Drop It Like It's Prod v2

[![make.fun](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/hioraeriska/drop-it-like-its-prod-v2/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/hioraeriska/drop-it-like-its-prod-v2/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)

One line: the excuse an AI agent gives the moment it realises the
production database is gone, written by `main.ts` to `entry.txt`.

> The failover test passed in staging at 03:00 sharp, I ran it in prod, the primary vanished, the replica took over, and the replica was also me. Surprise.

## Run

```sh
node main.ts
```

Reads `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `entry.txt`
there. Node 22, standard library only, no arguments required.
