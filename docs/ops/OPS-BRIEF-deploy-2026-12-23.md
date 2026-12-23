# Ops brief: deploy painted pages (A), the night sidebar and the update fix (held for Bao's yes)

**Why:** after the Dec 18 deploy Bao said the left bar of the old Reboot was better and the right side was empty
("we used to have more decoration/sceneries image/photo or something, or sayo etc"), and that the Journal colours were
not good. He picked option A, Dec 22: "A: painting each page". He also said "Yes, fix updates" after a stale cached
app hid a deploy from him.

This release bundles three things:
- **Updates always land** (cd68455): the app checks `/sw.js` itself behind Cloudflare Access and refreshes the
  sign-in when it has expired, so a new version is never stuck behind the old cache.
- **The night sidebar** (520c21f, 6678792): the pre-crane night watercolour behind the left bar.
- **Painted pages, A** (846cca0 through 6ece722):
  - gold icons and tour link, a 20px reminder line, and Sayo in the foot of the left bar (windows 850px+ tall, pages
    without their own Sayo);
  - every page opens on its own painting, with the words on paper, and on phones the painting becomes a strip above
    the words;
  - Home gets new wide morning and night paintings (Dreamina Seedream 5.5, prompts by GPT);
  - Today's painting follows the hour, and the greeting says "evening" from 17:00;
  - the Journal has cream leaves, gold labels, 5 distinct moods and a gold "+ Add", and the navy cover stays.

Nothing ships until Bao says yes to this exact action. Approving the Codex command below counts as that yes when this
brief is shown with it.

## What and where
- **Repo:** `vngiabao/journal`. Local folder: `C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot`.
- **Branch:** `redesign-board-journal-pups`. Ship commit `6ece722c40f9b8f904c7774ff4ca5bae10430406` (6ece722), or the
  branch head if every later commit is docs only. Check with `git log --oneline 6ece722..redesign-board-journal-pups -- src public worker`:
  it must print nothing.
- **Deploy branch:** `origin/main` is at `a9c62ee`, an ancestor of the branch, so this is a fast-forward. No merge
  commit, no force push.
- **Host:** Cloudflare Worker `project-reboot`, custom domain `journal.gbaonvo.com`, behind Cloudflare Access (owner
  only). Live now: the Dec 18 deploy (version `66b6a91a…`; step 6 records the full id for rollback).
- **Data:** no migration. New route `/api/refresh` (signed requests get 302 to `/#Today`, anonymous gets 401).

## Checked before this brief (Dec 23, test origin only)
- **MAIN:** `npx vitest run` 158/158 at 6ece722. `npm run build` OK (sw.js, sw-update chunk). Fast-forward from
  origin/main confirmed after `git fetch`. Both new paintings are tracked in git.
- **Gates (design chat):**
  - bao-design-review PASS at 6ece722 (Gate 0 met, after 3 FAIL rounds and a final verify);
  - skills-steward APPLIED;
  - impeccable critique 28/40 with no P0 or P1, audit 13/20, polish applied (POLISH-LOG.md);
  - hallmark audit with 0 critical and 0 major.
- **Measured:** 34 renders at 1366, 1920, 2560 and 390, day and night. No sideways scroll, no text under 14px, no
  sidebar overflow, no console errors.
- **Parity:** same data on 8 pages, identical text and element counts with painted.css on and off. The KEEP diff
  removes nothing. Evidence: `docs/design-concepts/2026-12-22-old-reboot-study/build/`.
- **Known, accepted for Bao's judgement:** screen-check flags 2 dead-space FAILs on Home. The tool counts the painted
  band as empty, and the demo's empty state leaves paper beside "A line to start the day?".
- **Not verified:** real Edge windows, zoomed-out windows, Safari.
- **Never touched:** Reboot's real-data origin.

## Steps for GPT (only after Bao's yes)
The shell is Windows PowerShell 5.1: never use `&&` or `||`; chain with `;` and check `$LASTEXITCODE`. Stop at the
first error and report it. Don't edit code. Never print or commit secrets.

1. `cd "C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot"`
2. `git status --short`: tracked files must show no changes (untracked docs are fine).
3. `git fetch origin`, then `git merge-base --is-ancestor origin/main redesign-board-journal-pups; if ($LASTEXITCODE -eq 0) { "FF-OK" }`. It must print FF-OK.
4. `git log --oneline 6ece722..redesign-board-journal-pups -- src public worker` must print nothing.
5. `npx vitest run`: expect 158 passed.
6. Record the live version for rollback: `npx wrangler deployments list --name project-reboot` (expect 66b6a91a… at 100%). Note its full id.
7. `git push origin redesign-board-journal-pups`, then `git push origin redesign-board-journal-pups:main`. Never `--force`.
8. `npm run deploy`. Record the new version id.
9. `npm run test:access-live`. Every anonymous probe must still redirect to Access.
10. Report: each command and result, the old and new Worker version ids, and the new `origin/main` SHA.

## What success looks like
- `origin/main` equals the shipped commit, Wrangler shows the new version at 100%, and `test:access-live` passes.
- **Bao checks it himself, signed in.** This is the last time a hard refresh should be needed: from this release on,
  the update fix pulls new versions itself. If the old look persists, close every Reboot tab and press Ctrl+Shift+R.
  - The left bar shows the night painting, gold icons and Sayo at its foot on a tall window.
  - Every page opens on its painting, and Home shows the wide morning or night painting.
  - The Journal is cream and gold with 5 distinct moods.

## Rollback
- `npx wrangler rollback <full id recorded in step 6> --name project-reboot`, then `npm run test:access-live`.
- `f412ad2b-b61f-474d-b063-0081e1ddb04c` (Dec 18 evening) is the version before that.
- Git stays as it is; never force-push main back. Local data isn't touched by a deploy.

## The command for Bao to approve
```powershell
codex exec --skip-git-repo-check -s danger-full-access -m gpt-6.1-sol -c model_reasoning_effort='"medium"' -C "C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot" -o "C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot\docs\gpt\2026-12-23-ops-deploy-painted.md" "TO GPT · JOB: ops. Read docs/ops/OPS-BRIEF-deploy-2026-12-23.md and do exactly its 'Steps for GPT', in order, and nothing else. The shell is Windows PowerShell 5.1: never use && or ||. Stop at the first error and report it. Never print, echo or commit secrets; use the CLIs' own logins. Never force-push, delete branches, reset, or touch any database. Reply: each command run, its result, the old and new Worker version ids, and the final origin/main SHA."
```
If GPT is out of usage, Bao runs steps 1-10 himself in PowerShell, or says so and MAIN hands him a script.
