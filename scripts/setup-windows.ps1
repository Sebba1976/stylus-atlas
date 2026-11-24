param([switch]$SkipOptionalTools)
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)

function Has($name) { return [bool](Get-Command $name -ErrorAction SilentlyContinue) }
function Refresh-Path {
  $env:PATH = [Environment]::GetEnvironmentVariable('PATH','Machine') + ';' + [Environment]::GetEnvironmentVariable('PATH','User')
}
function Try-InstallWinget($id,$label,$manualUrl) {
  if (!(Has 'winget')) {
    Write-Warning "winget is not installed or registered correctly. Cannot automatically install $label."
    Write-Host "Official manual download: $manualUrl"
    return $false
  }
  Write-Host "Attempting to install $label via Windows Package Manager..."
  try {
    # A command can be resolvable in PATH while its packaged application cannot launch.
    & winget.exe install --id $id --exact --accept-package-agreements --accept-source-agreements
    $wingetExit = $LASTEXITCODE
    if ($wingetExit -ne 0) {
      Write-Warning "winget returned exit code $wingetExit for $label."
      Write-Host "Official manual download: $manualUrl"
      return $false
    }
  } catch {
    Write-Warning "winget could not run ($($_.Exception.Message)). This is a Windows App Installer issue, not a Stylus Atlas issue."
    Write-Host "Official manual download: $manualUrl"
    return $false
  }
  Refresh-Path
  return $true
}
function Require-Tool($cmd,$id,$label,$url) {
  if (Has $cmd) { return }
  $installed = Try-InstallWinget $id $label $url
  Refresh-Path
  if (!(Has $cmd)) {
    if ($installed) {
      throw "$label installed, but $cmd is not yet in PATH. Close and reopen your terminal, then run SETUP-WINDOWS.cmd again."
    }
    throw "$label is required. Install it from $url, close and reopen your terminal, then run SETUP-WINDOWS.cmd again. You can repair winget separately in Windows Settings > Apps > Installed apps > App Installer > Advanced options."
  }
}

Write-Host 'Stylus Atlas: Windows setup and source validation'
Require-Tool 'node' 'OpenJS.NodeJS.LTS' 'Node.js LTS' 'https://nodejs.org/en/download'
Require-Tool 'git' 'Git.Git' 'Git for Windows' 'https://git-scm.com/downloads/win'
if (!(Has 'npm')) { throw 'npm not found. Repair/reinstall Node.js from https://nodejs.org/en/download, reopen the terminal and retry.' }
$major=[int]((& node --version).TrimStart('v').Split('.')[0])
if($major -lt 20){ throw 'Node.js 20 or newer is required: https://nodejs.org/en/download' }

if (!(Has 'gh') -and !$SkipOptionalTools) {
  $answer=Read-Host 'GitHub CLI is not installed. Attempt automatic installation? [y/N]'
  if($answer -match '^(y|yes)$') {
    $null = Try-InstallWinget 'GitHub.cli' 'GitHub CLI' 'https://cli.github.com/'
    Refresh-Path
    if (!(Has 'gh')) { Write-Warning 'GitHub CLI remains unavailable. Continue with local development; install it manually to use GITHUB-SETUP.cmd.' }
  } else {
    Write-Host 'Skipping optional GitHub CLI. Git and local tests will still work.'
  }
}
Write-Host 'Installing project dependencies (currently none beyond Node itself)...'
& npm install --ignore-scripts --no-audit --no-fund
if($LASTEXITCODE -ne 0){throw 'npm install failed'}
Write-Host 'Running syntax, data-integrity and regression checks...'
& npm run check
if($LASTEXITCODE -ne 0){throw 'Checks failed; review output before continuing'}
Write-Host "`nReady. Open folder in VS Code. Run: npm start"
Write-Host 'Optional GitHub creation: .\GITHUB-SETUP.cmd'
