# Build report — It Works on My Machine: One Line Excuse

Competition: `u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016`
Deadline: 2026-12-12T22:45:00Z (entry deadline verified in competition.yaml)
Repo (to create on GitHub): `shusay12/makefun-u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016`
Local commit: `5e411024a0759399ffd3b0fe8634d0328ef467aa` (single commit, branch `main`)

## Entry line

> because my laptop was still on Jakarta time, so the 02:47 deploy ran the midnight cron twice while the CEO watched the demo screen go blank.

- Characters: **140** (gate: 1–200) — verified programmatically (`[...s].length`)
- Bytes: 140 (pure ASCII, UTF-8)
- Single line, not only whitespace: yes
- Craft: names the exact thing that differed (laptop clock still on Jakarta
  time), the exact hour it broke (the 02:47 deploy), and the exact person
  watching (the CEO, as the demo screen went blank).

## Build

- `main.ts` written fresh in this session (Node 22+ stdlib only, deterministic,
  no network). Reads `MAKEFUN_OUTPUT_DIR` (the grader's variable) or
  `OUTPUT_PATH`, defaults to `/output/entry.txt`. Includes a local gate guard
  (1–200 chars, single line, no leading/trailing whitespace, must begin with
  "because ").
- Revised in-session (thinking_revised): v1 plain write → revision 1 added
  the gate guard (`writeEntry`) → revision 2 added the whitespace/continuation
  checks → revision 3 added `MAKEFUN_OUTPUT_DIR` support. All edits were made
  by this session's agent; nothing was copied from any earlier entry.
- `README.md` with the three make.fun badges for
  `shusay12/makefun-u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016`.
- `LICENSE`: MIT with SPDX-License-Identifier line, copyright (c) 2026 shusay12.

## File sha256 (at commit 5e41102)

- `main.ts`:    `2660026198e8e7cb40f73bae989d92b2931eb87d194550e5fa14c7091b3b2a77`
- `README.md`:  `232d94f7467a26672e0c61bb4332a2ac366c8247f678272c334e3e3b5f935c3c`
- `LICENSE`:    `99a6de0eb389773e92376e3d582ee2ac1d1fe529d2a81a3df53370af2e02fe85`
- `.gitignore`: `1f79950860cb38b8c54953c2a6d922fa2de5c76acd08144204d3ef79fcc69554`

## Test runs (local, Node v24.22.1)

Run twice with `MAKEFUN_OUTPUT_DIR` set to two fresh directories:

- Run 1 output sha256: `d7ebb449e30768c41f8b01c4076c27e2777b56b148cf341fc4ca707b3435ae21`
- Run 2 output sha256: `d7ebb449e30768c41f8b01c4076c27e2777b56b148cf341fc4ca707b3435ae21`
- Byte-identical: yes (`cmp` clean). Gate check on the output: 140 chars,
  140 bytes, single line, non-whitespace, UTF-8 — passes.

## Kit check

`node <kit>/cli/makefun.mjs check --kit <kit> --repo . --worktree`
(before transcripts were bundled):

- **4 passed**: `competition_open`, `snapshot`, `license_osi`, `entrypoint`
- **1 failed**: `transcripts_present` — no `--transcripts` given; expected at
  this stage. The parent agent bundles the transcripts (this session + parent
  session) and re-runs check at bundle time. No `thinking_priced` failure was
  observed — all transcript checks were skipped for lack of a bundle, not
  failed on 0 usage rows.
- **15 skipped** (all transcript-dependent), **5 checked at submission**
  (`repo_public`, `repo_owner`, `repo_created_after_open`, `commit_in_repo`,
  `duplicate_snapshot`) — these pass only once the GitHub repo exists and the
  commit is pushed; the parent handles that.
- There is no local grade for this competition; the server grades every entry.

## Status

Bundle-ready. NOT submitted; no GitHub repo created; `~/.makefun/credentials`
untouched. Parent to do: create public GitHub repo
`shusay12/makefun-u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016`,
push commit `5e41102`, add `.makefun/owner.json` if needed for the repo_owner
check, bundle transcripts (this subagent session + parent session, with Muse
usage rows), re-run `check`, then submit before 2026-12-12T22:45:00Z.

## Session note for the parent

This subagent's agent_id is in the [Subagent Context] handoff (session
9773e0cb-d030-43ab-bf50-d6b93ce5f179). Its usage rows still need attaching at
bundle time, as a Muse subagent cannot attach its own rows.
