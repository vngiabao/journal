# Ops brief: deploy the Dec 18 Reboot upgrade (held for Bao's yes)

**Why:** Bao, Dec 18, 2026: "Yes, check then brief". This ships the SHIRO + Sayo upgrade:
- Home (the front door, with option B on big screens);
- Today's planks and its seven type sizes;
- the Board fixes;
- SHIRO's suggestions on Today;
- the night voice;
- the page boundary.

Nothing ships until Bao says yes to this exact action. Approving the Codex command below counts as that yes when this brief is shown with it.

## What and where
- **Repo:** `vngiabao/journal` (GitHub account `vngiabao`, never AStoryAdmin). Local folder:
  `C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot`.
- **Branch:** `redesign-board-journal-pups`. Ship at commit `ecad7b3bbbcf32d1fa799ad2d83729cfef1833b5` (ecad7b3), or at the
  branch head if the only later commits are docs. Check with `git log --oneline ecad7b3..HEAD -- src public worker`:
  it must print nothing.
- **Deploy branch:** `main` on origin. It's at `cbf168c242a34c51b6977c664e84ec6265b2bc04` (Dec 1), an ancestor of
  the branch, so this is a fast-forward. No merge commit and no force push.
- **Host:** Cloudflare Worker `project-reboot` (account `c171df5a2c42c7c28825bc0d2e64698b`), custom domain
  `journal.gbaonvo.com`, behind Cloudflare Access (owner only). Deploy uses the existing Wrangler login
  (`npm run deploy`, which is `tsc -b && vite build && wrangler deploy`). See `DEPLOYMENT.md`.
- **Data:** no database migration in this release. SHIRO's suggestions read the `reboot_suggestions` table on
  Supabase project `brepokoccawgqtxqxuwg`. Bao ran `supabase/reboot-suggestions.sql` (Part A) himself; that's
  recorded in the build notes and Claude hasn't re-checked it. If the table is missing, the app still works: Today
  shows "SHIRO can't be reached" and nothing breaks. The separate owner-read rule
  (`supabase/OPS-BRIEF-owner-read.md`) is **not** part of this release.

## Checked before this brief (Claude, Dec 18, test origin 127.0.0.1:5181 only)
- **Tests:** `npm test` 157/157.
- **Type check:** clean.
- **Design gates:**
  - bao-design-review PASS;
  - skills-steward APPLIED;
  - impeccable critique 32/40;
  - hallmark pre-deploy audit (`build-check/hallmark-audit-predeploy.md`: 0 critical; its 2 majors were fixed in ecad7b3).
- **Real Edge windows:** 1366x768, 1920x1000, 2560x1300, 390x844 (phone emulation) and an emulated 80% zoom. The
  screenshots and `REPORT.txt` are in `docs/design-concepts/2026-12-18-shiro-sayo-upgrade/evidence-edge/`.
  - No page errors.
  - No sideways scroll.
  - No text under 14px.
  - A keyboard walk of Home and Today showed every control with a visible focus ring.
- **Never touched:** Reboot's real-data origin (journal.gbaonvo.com or 127.0.0.1:5174). Nothing was seeded or tested
  there.

## Steps for GPT (only after Bao's yes)
Stop at the first error and report it. Don't edit code. Never print or commit secrets.

1. `cd "C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot"`
2. `git status --short`: tracked files must show no changes. Untracked docs and build-check files are fine; they
   aren't in `dist/`.
3. `git fetch origin`, then
   `git merge-base --is-ancestor origin/main redesign-board-journal-pups; if ($LASTEXITCODE -eq 0) { "FF-OK" }` (PowerShell 5.1 has no `&&`). It must print FF-OK.
4. `git log --oneline ecad7b3..redesign-board-journal-pups -- src public worker` must print nothing. If it prints
   anything, stop and report.
5. `npm test`: expect 157 passed.
6. Record the version that's live now, for rollback: `npx wrangler deployments list --name project-reboot`. Note
   the current version id.
7. Push the branch, then fast-forward main. Never use `--force`:
   - `git push origin redesign-board-journal-pups`
   - `git push origin redesign-board-journal-pups:main`
8. `npm run deploy`. Record the new version id that Wrangler prints.
9. `npm run test:access-live`. Every anonymous probe must still redirect to Access (owner only).
10. Report: each command and its result, the old and new Worker version ids, and the new `origin/main` SHA.

## What success looks like
- `origin/main` equals the shipped commit; Wrangler shows the new version live; `test:access-live` passes.
- **Bao checks the live site himself** (signed in, in his own Edge; no test entries, no seeding):
  - https://journal.gbaonvo.com opens on **Home**: the crane rail, Sayo, the greeting and one button.
  - In a window 1900px or wider, the day shows beside the greeting as planks: the frog, then the next three.
  - **Today**'s list rows are the painted planks.
  - The phone tab bar shows Today, Journal, Horizon, Progress and Board.

## Rollback
- **Fast:** `npx wrangler rollback <previous version id from step 6> --name project-reboot`. This restores the
  previous Worker within seconds. Then run `npm run test:access-live`.
- Git stays as it is: `main` keeps the new commits. A later `git revert` on main undoes them in source, if Bao
  wants that. Never force-push main back.
- Local data isn't touched by a deploy. Journal records live in each browser's IndexedDB, plus the opt-in sync.

## The command for Bao to approve
```powershell
codex exec --skip-git-repo-check -s danger-full-access -m gpt-6.1-sol -c model_reasoning_effort='"medium"' -C "C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot" -o "C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot\docs\gpt\2026-12-18-ops-deploy.md" "TO GPT · JOB: ops. Read docs/ops/OPS-BRIEF-deploy-2026-12-18.md and do exactly its 'Steps for GPT', in order, and nothing else. Stop at the first error and report it. Never print, echo or commit secrets; use the CLIs' own logins. Never force-push, delete branches, reset, or touch any database. Reply: each command run, its result, the old and new Worker version ids, and the final origin/main SHA."
```
