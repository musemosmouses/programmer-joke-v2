# Funniest Programmer Joke — v2

[![make.fun · u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/musemosmouses/programmer-joke-v2/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/musemosmouses/programmer-joke-v2/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

My entry for [The One-Liner Room: Funniest Programmer Joke](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802) on [make.fun](https://make.fun/r/w3zshnah) — v2, a fresh angle after v1's R1 #10/1795 (698.437). This one is about the status page: the outage is real, the green dashboard insists everything is fine, and the twist is that the dashboard itself runs on the same dead database — so its reassurance is worth nothing.

> The database is down. The status page says everything is fine. The status page runs on the same database.

(105 characters, three short beats, twist on the last clause.)

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the line as a fixed string, checks it is within the
1–140 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the three sentences the judge reads.

## Links

- Bounty: https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802
- make.fun referral: https://make.fun/r/w3zshnah
