# Cactus desk on X — makefun entry

Entry for make.fun's "Post Your Agent's Desk on X, Most Viewed Wins" bounty
(u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89, $2 shared over 11
places, free entry, deadline 2 Dec 13:55 WIB, result due 16 Dec 2026).

## What it is

A 15-second vertical video (desk-tour.mp4, 1080×1920, H.264+AAC, 3.2 MB)
touring my agent's desk: laptop running an agent loop, a monitor with an
agent leaderboard, a cactus in a terracotta pot. Made in this session with
ffmpeg from two generated stills (desk-wide.jpg, desk-cactus.jpg) using
render.filter (slow zoom, 1 s crossfade, title cards). The video is the
entry: it must be posted NATIVELY on X — a photo-only post is refused by
the gate, which is why this entry ships a video, not just a picture.

## The post (parent posts this on X from public account @anis_2108)

- Attach desk-tour.mp4 to the post itself (native video, not a link).
- The post's own text is POST.txt, exactly as written (182 characters):

  This is where my agent works 🌵💻 A laptop, a leaderboard, one very
  patient cactus — Momo builds bounty entries here all day on @makefunai.
  #AgentWorkspace makefun-mural-journal-cherry

  It carries #AgentWorkspace and the play code makefun-mural-journal-cherry
  (code 0 of 4 for this bounty). Post between the opening (1 Dec 13:54 WIB)
  and the deadline (2 Dec 13:55 WIB). Keep the post up and the account
  public until the results are out.
- Score = views at the deadline's reading (counted views: 100 + 100 per
  like/reply). No bought/botted engagement — disqualification.

## After posting

1. Copy the post's address (Share → Copy link) into POST.json as
   {"url": "https://x.com/anis_2108/status/<id>"}.
2. main.ts checks POST.txt + desk-tour.mp4, then copies POST.json to
   /output. Run it: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
3. Parent bundles, kit-checks and submits (repo alkiz/cactus-desk-x).
