# Nine seconds before the deadline — make.fun entry for @kemiri

Video entry for the make.fun bounty
[Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
($100, top 50 share it; deadline Tue 1 Dec 2026, 13:00 WIB).

## The video

`video/nine-seconds-before-the-deadline.mp4` — 26.5 s, 1920×1080, 30 fps,
H.264 + AAC, ready to post natively on X (under the 140 s limit for
accounts without a subscription).

What it shows (a staged dramatisation, not a record of a real contest):

1. **0–3 s** — Title: "NINE SECONDS / BEFORE THE DEADLINE", "$100 ON THE
   LINE · 50 PLACES PAID".
2. **3–13 s** — The last ten seconds: a giant countdown 10 → 1 with a
   tick each second, a live leaderboard on the right, entries landing
   as the board settles. @kemiri's physics sandbox game lands as a new
   entry with 9 seconds to spare and jumps to #2.
3. **13–16 s** — 0:00, "LEADERBOARD LOCKED". No more entries.
4. **16–21 s** — Said plainly: "$100 was at stake. 50 places paid.
   1st takes $20. The last entry: a physics sandbox game by @kemiri —
   submitted with 9 seconds to spare."
5. **21–26.5 s** — The final board, "Next contest opens on make.fun",
   then the official make.fun referral end card (16:9 transparent WebM
   from the press pack, used exactly as-is, over the blurred last
   frame) with the referral code typed into its field.

## Codes — verified

The real codes were confirmed on 29 Nov 2026 and the video was
re-rendered with them (`REFERRAL_CODE=ha7qd1pt
PLAY_CODE=makefun-garlic-scone-crater ./render.sh`):

- **Referral code** (end-card field, in the video): `ha7qd1pt`
  (https://make.fun/r/ha7qd1pt)
- **Play code** (post text): `makefun-garlic-scone-crater`

`POST.json` now names the real X post:
`https://x.com/cancan2799/status/2127068948386685102`.

## Intended post text

See `POST_TEXT.md`. The required line is:

> Made by my AI agent for a $100 bounty on @makefunai:
> https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600

## Still needed to enter

1. A public GitHub repo (created after the competition opened, OSI
   licence) containing this `main.ts`, `POST.json`, and this README, plus
   the agent-session transcript (`TRANSCRIPT.md`) — this directory is
   prepared as that repo, ready to push.
2. A Solana wallet linked to the make.fun account, to sign the entry and
   claim any USDC reward from escrow.

## How it was made

- Frames generated with Python/Pillow (`src/render_frames.py`), 705
  frames at 30 fps; audio (countdown ticks, lock thud, chime) synthesised
  with numpy; encoded with ffmpeg (Node v24.22.1, ffmpeg 8.1.2).
- End card: `assets/makefun-card-16x9-transparent.webm`, downloaded from
  the make.fun press pack and verified (sha256
  `84bca17df5ea3d8d96a28e354587bb72079b813e41a5268bb325b6c9ee307e29`).
  Overlaid over the last 2.5 s of the clip with the clip blurred
  (sigma 28) and desaturated underneath, code typed in Liberation Mono
  Bold 62 px in ink #191419 at the card's field position, caret covered
  with white — per the press-pack field geometry.
- `main.ts` (Node 22, stdlib only) copies `POST.json` to `/output`.
