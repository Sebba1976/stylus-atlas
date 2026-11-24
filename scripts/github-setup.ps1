param([string]$RepoName='stylus-atlas',[ValidateSet('private','public')][string]$Visibility='private',[switch]$NoPush)
$ErrorActionPreference='Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)
function Must($cmd){if(!(Get-Command $cmd -ErrorAction SilentlyContinue)){throw "Missing $cmd; run SETUP-WINDOWS.cmd first."}}
Must 'git';Must 'gh'
Write-Host 'GitHub setup - no remote actions without explicit confirmation.'
& gh auth status 2>$null
if($LASTEXITCODE -ne 0){Write-Host 'Browser-based GitHub login is needed.';& gh auth login;if($LASTEXITCODE -ne 0){throw 'GitHub login was not completed'}}
if(!(Test-Path '.git')){& git init -b main;if($LASTEXITCODE -ne 0){throw 'git init failed'}}
& git rev-parse --verify HEAD 2>$null | Out-Null
$hasCommit=($LASTEXITCODE -eq 0)
& git status --short
if(!(Test-Path '.gitignore')){throw 'Missing .gitignore; stopping to avoid leaking local files.'}
if(!$hasCommit){
  $answer=Read-Host 'Create initial v1.2 source commit after reviewing .gitignore? [y/N]'
  if($answer -notmatch '^(y|yes)$'){Write-Host 'No commit created.';exit 0}
  & git add -A;if($LASTEXITCODE -ne 0){throw 'git add failed'}
  & git diff --cached --stat
  $answer=Read-Host 'Commit these staged files? [y/N]'
  if($answer -notmatch '^(y|yes)$'){& git reset;Write-Host 'Nothing committed.';exit 0}
  & git commit -m 'Baseline: Stylus Atlas v1.2 with VS Code workflow'
  if($LASTEXITCODE -ne 0){throw 'Commit failed. Set Git user.name and user.email and retry.'}
  & git tag v1.2.0-vscode-baseline
}
& git remote get-url origin 2>$null | Out-Null
$hasRemote=($LASTEXITCODE -eq 0)
if(!$hasRemote){
  Write-Host "Proposed GitHub repository: $RepoName ($Visibility)"
  if($Visibility -eq 'public'){Write-Warning 'PUBLIC makes these repository files visible to everyone.'}
  $answer=Read-Host 'Create repository on GitHub now? [y/N]'
  if($answer -notmatch '^(y|yes)$'){Write-Host 'Local Git repository ready. No GitHub repo created.';exit 0}
  $args=@('repo','create',$RepoName,"--$Visibility",'--source=.','--remote=origin')
  if(!$NoPush){$args+='--push'}
  & gh @args
  if($LASTEXITCODE -ne 0){throw 'GitHub repository creation failed. No force operations were attempted.'}
}else{
  Write-Host 'origin remote already exists: no duplicate GitHub repository will be created.'
  if(!$NoPush){$answer=Read-Host 'Push current checked-out branch to existing origin? [y/N]';if($answer -match '^(y|yes)$'){& git push -u origin HEAD;if($LASTEXITCODE -ne 0){throw 'Push failed'}}}
}
Write-Host 'Done. Use git status / git log to review changes.'
