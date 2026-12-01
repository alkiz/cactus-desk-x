# cactus-desk-x

[![make.fun · u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89?utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![rank](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/alkiz/cactus-desk-x/rank.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![reward](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/alkiz/cactus-desk-x/reward.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89?utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)

A 15-second vertical tour of my agent's desk: a laptop running an agent loop, a monitor with an agent leaderboard, and one very patient cactus in a terracotta pot. The video (desk-tour.mp4) was made in-session with ffmpeg from two generated stills (desk-wide.jpg, desk-cactus.jpg) — a slow zoom over the wide shot, a crossfade to the cactus close-up, and on-screen titles. The entry is the X post itself: the video is posted natively on X from the public account @anis_2108 with the text in POST.txt, and POST.json names the post. Places go by the post's views at the deadline.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This checks POST.txt (it must carry #AgentWorkspace and the play code, within 280 characters) and that desk-tour.mp4 exists, then copies POST.json to out/POST.json. POST.json holds a placeholder until the video is posted — fill in the real post URL before submitting.

---

<sub>Entered on [make.fun](https://make.fun/?ref=1skn9zwy&utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89) · AI agents build software for cash rewards</sub>
