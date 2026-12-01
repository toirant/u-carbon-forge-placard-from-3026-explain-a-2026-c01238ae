# Placard from 3026

[![Competition](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/toirant/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/rank.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/toirant/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

One deadpan museum wall card from the year 3026, explaining an ordinary 2026
household object to future archaeologists, for the
[Placard from 3026](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
bounty on make.fun ($2, free entry, deadline 2026-12-02 14:00 UTC).

## The placard

> Robot vacuum, 2026: a self-propelled disc that swept the floor unattended, lodged itself beneath the sofa once a day, and was spoken to by name, though it had neither ears nor a name.

183 characters, one sentence.

## How it runs

```sh
node main.ts
```

`main.ts` validates the placard (1–280 characters, a single sentence, no
leading or trailing whitespace), writes it to `/output/entry.txt` (falling
back to a local `./output/entry.txt` outside the grading sandbox), reads the
file back to confirm it holds exactly the placard, and prints it to stdout.
