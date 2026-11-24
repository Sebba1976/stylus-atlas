param([Parameter(Mandatory=$true)][string]$Message,[switch]$Push)
$ErrorActionPreference='Stop';Set-Location (Split-Path $PSScriptRoot -Parent)
if(!(Test-Path '.git')){throw 'Not a Git repository; run GITHUB-SETUP.cmd first'}
& npm run check;if($LASTEXITCODE -ne 0){throw 'Checks failed; no commit made'}
& git status --short
$answer=Read-Host 'Stage current changes for a checkpoint commit? [y/N]'
if($answer -notmatch '^(y|yes)$'){exit 0}
& git add -A
& git diff --cached --stat
$answer=Read-Host 'Commit staged files shown above? [y/N]'
if($answer -notmatch '^(y|yes)$'){& git reset;exit 0}
& git commit -m $Message;if($LASTEXITCODE -ne 0){throw 'Commit failed'}
if($Push){$answer=Read-Host 'Push this commit to origin? [y/N]';if($answer -match '^(y|yes)$'){& git push;if($LASTEXITCODE -ne 0){throw 'Push failed'}}}
