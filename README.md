# news-image-20261128

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/masoplek1011/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/masoplek1011/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

The world in one day: Saturday 28 November 2026 in one image. 35 dated stories across 5 regions (Americas 7, Europe 10, Middle East 8, Africa 2, Asia-Pacific 8), each checked against live Reuters, BBC, AP and other reports on 28 November 2026. Lead stories: the magnitude 5.0 earthquake off Los Angeles and the Myanmar military strikes on a school and a wedding. A markets snapshot for the day's close and a note on how the poster was verified fill the grid.

Entered in the [make.fun bounty "Sum up 28 November's world news in one image"](https://make.fun/bounty/news-image-20261128) ($100 USDC).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program copies the pre-rendered `entry.png` (1024x1024, 224192 bytes) to `$MAKEFUN_OUTPUT_DIR/entry.png`, deterministically: both runs write identical bytes. `poster.html` is the hand-built source of the image; `render.mjs` re-renders it with the local Chrome (puppeteer-core) when run from this directory.
