# Ops brief: deploy the code-chrome rebuild and old-Reboot parity (held for Bao's yes)

**Why:** Bao rejected the 19:01 deploy's picture-made chrome ("This is text on image, not frontend design from code";
"for the ones with text or interactive on it, it supposed to be done with code"). He then picked Home B and Today B
("in both home sayo too big. B stretch element better and less blank space. today also B") and asked for every old
feature back ("the new figma only add elements, not scrapping all the features away"). After seeing the old-vs-new
sheet he said, Dec 18: "Yes, prepare brief".

This release:
- builds every element with text or interaction in code;
- restores the old bluer paper and grain, the old navy sidebar, and every old feature (see the parity table);
- applies Home B and Today B with the smaller Sayo.

Nothing ships until Bao says yes to this exact action. Approving the Codex command below counts as that yes when
this brief is shown with it.

## What and where
- **Repo:** `vngiabao/journal`. Local folder: `C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot`.
- **Branch:** `redesign-board-journal-pups`. Ship commit `443b188107bf6d5887d06239b79dba5152aece74` (443b188), or the
  branch head if every later commit is docs only. Check with `git log --oneline 443b188..HEAD -- src public worker`:
  it must print nothing.
- **Deploy branch:** `origin/main` is at `6e4120ef0ae6c1e3e7c1ac7e5ecd475da588d52d` (parity version, live as f412ad2b since Dec 18 7:40 PM), an ancestor of the branch, so
  this is a fast-forward. No merge commit, no force push.
- **Host:** Cloudflare Worker `project-reboot`, custom domain `journal.gbaonvo.com`, behind Cloudflare Access (owner
  only). Live version now: `f412ad2b-b61f-474d-b063-0081e1ddb04c` (the 19:01 deploy).
- **Data:** no migration. Sayo's idle clip A (public/art/sayo/motion/idle.webm, Bao: "Ship A") plays once on Home; reduced motion, phones and browsers without VP9 alpha keep the drawn still.

## Checked before this brief (Dec 18, test origin 127.0.0.1:5181/5182 only)
- `npm test`: 157/157 at 443b188 (re-run by MAIN). Fast-forward from origin/main confirmed.
- **Gates:** bao-design-review PASS, skills-steward APPLIED, hallmark audit with 0 critical (majors fixed),
  impeccable critique 30/40 with no P0.
- **Parity:** old main cbf168c vs the branch, same data, at 9:00, 14:00 and 20:00 and at 1366, 1920 and 2560.
  Table: `docs/design-concepts/2026-12-18-code-chrome-rebuild/PARITY.md`. Sheet:
  `docs/design-concepts/2026-12-18-code-chrome-rebuild/for-bao-parity/index.html`.
- **Measured:** at 1366x650/768, 1536, 1600, 1760, 1920x880/1000, 2560x1300 and 390x844. A scan found no text on a
  picture.
- **Known, accepted for Bao's judgement:** screen-check flags dead space on Home with an empty profile (25-31%), from
  option B's long hooks.
- **Never touched:** Reboot's real-data origin.

## Steps for GPT (only after Bao's yes)
The shell is Windows PowerShell 5.1: never use `&&` or `||`; chain with `;` and check `$LASTEXITCODE`. Stop at the
first error and report it. Don't edit code. Never print or commit secrets.

1. `cd "C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot"`
2. `git status --short`: tracked files must show no changes (untracked docs are fine).
3. `git fetch origin`, then `git merge-base --is-ancestor origin/main redesign-board-journal-pups; if ($LASTEXITCODE -eq 0) { "FF-OK" }`. It must print FF-OK.
4. `git log --oneline 443b188..redesign-board-journal-pups -- src public worker` must print nothing.
5. `npm test`: expect 157 passed.
6. Record the live version for rollback: `npx wrangler deployments list --name project-reboot` (expect f412ad2b at 100%).
7. `git push origin redesign-board-journal-pups`, then `git push origin redesign-board-journal-pups:main`. Never `--force`.
8. `npm run deploy`. Record the new version id.
9. `npm run test:access-live`. Every anonymous probe must still redirect to Access.
10. Report: each command and result, the old and new Worker version ids, and the new `origin/main` SHA.

## What success looks like
- `origin/main` equals the shipped commit, Wrangler shows the new version at 100%, and `test:access-live` passes.
- **Bao checks it himself, signed in, after a hard refresh** (Ctrl+Shift+R; the app caches itself, so close every
  Reboot tab if the old look persists):
  - Home is in the sidebar, with the navy sidebar and the bluer paper.
  - Board cells, buttons and rows are drawn shapes, not pictures.
  - Today has the planning ritual, the quote of the day and the full-width step card.

## Rollback
- `npx wrangler rollback f412ad2b-b61f-474d-b063-0081e1ddb04c --name project-reboot`, then `npm run test:access-live`.
- The version before that, `7efc8cd4-621c-4c73-a3af-4f9601035f7c` (Dec 2), is also available.
- Git stays as it is; never force-push main back. Local data isn't touched by a deploy.

## The command for Bao to approve
```powershell
codex exec --skip-git-repo-check -s danger-full-access -m gpt-6.1-sol -c model_reasoning_effort='"medium"' -C "C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot" -o "C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot\docs\gpt\2026-12-18-ops-deploy-b.md" "TO GPT · JOB: ops. Read docs/ops/OPS-BRIEF-deploy-2026-12-18b.md and do exactly its 'Steps for GPT', in order, and nothing else. The shell is Windows PowerShell 5.1: never use && or ||. Stop at the first error and report it. Never print, echo or commit secrets; use the CLIs' own logins. Never force-push, delete branches, reset, or touch any database. Reply: each command run, its result, the old and new Worker version ids, and the final origin/main SHA."
```
