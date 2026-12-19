# Deploy brief b (docs/ops/OPS-BRIEF-deploy-2026-12-18b.md), for Bao to run himself while GPT is out of usage.
# Stops at the first failure. Never force-pushes, never touches data.
$ErrorActionPreference = 'Stop'
Set-Location "C:\Users\vngia\OneDrive - Umich\Desktop\My startups\Project Reboot"

function Stop-Deploy($msg) { Write-Host "STOP: $msg" -ForegroundColor Red; exit 1 }

Write-Host "1. Tracked changes" -ForegroundColor Cyan
$dirty = git status --porcelain --untracked-files=no
if ($dirty) { Stop-Deploy "tracked files changed:`n$dirty" }

Write-Host "2. Fetch + fast-forward check" -ForegroundColor Cyan
git fetch origin
if ($LASTEXITCODE -ne 0) { Stop-Deploy "git fetch failed" }
git merge-base --is-ancestor origin/main redesign-board-journal-pups
if ($LASTEXITCODE -ne 0) { Stop-Deploy "main is not an ancestor of the branch (not a fast-forward)" }

Write-Host "3. No code after the reviewed commit 443b188" -ForegroundColor Cyan
$later = git log --oneline 443b188..redesign-board-journal-pups -- src public worker
if ($later) { Stop-Deploy "code changed after 443b188:`n$later" }

Write-Host "4. Tests" -ForegroundColor Cyan
npm test
if ($LASTEXITCODE -ne 0) { Stop-Deploy "tests failed" }

Write-Host "5. Live version now (for rollback; expect f412ad2b at 100%)" -ForegroundColor Cyan
npx wrangler deployments list --name project-reboot
if ($LASTEXITCODE -ne 0) { Stop-Deploy "wrangler not logged in? run: npx wrangler login" }

Write-Host "6. Push branch, fast-forward main (no force)" -ForegroundColor Cyan
git push origin redesign-board-journal-pups
if ($LASTEXITCODE -ne 0) { Stop-Deploy "branch push failed" }
git push origin redesign-board-journal-pups:main
if ($LASTEXITCODE -ne 0) { Stop-Deploy "main fast-forward failed" }

Write-Host "7. Deploy" -ForegroundColor Cyan
npm run deploy
if ($LASTEXITCODE -ne 0) { Stop-Deploy "deploy failed; live is unchanged unless wrangler printed a new version" }

Write-Host "8. Access still guards the site" -ForegroundColor Cyan
npm run test:access-live
if ($LASTEXITCODE -ne 0) { Stop-Deploy "ACCESS CHECK FAILED. Roll back now: npx wrangler rollback f412ad2b-b61f-474d-b063-0081e1ddb04c --name project-reboot" }

Write-Host "9. Final state" -ForegroundColor Cyan
git ls-remote origin refs/heads/main
npx wrangler deployments list --name project-reboot
Write-Host "DONE. Hard refresh journal.gbaonvo.com (Ctrl+Shift+R). Rollback if needed: npx wrangler rollback f412ad2b-b61f-474d-b063-0081e1ddb04c --name project-reboot" -ForegroundColor Green
