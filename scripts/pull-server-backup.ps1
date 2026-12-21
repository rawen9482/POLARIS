# Pulls the latest verified SQLite backup from polaris-server to Windows (lexan).
# Excludes secrets.json — database backup only (off-device copy for 3-2-1 resilience).

param(
  [string]$HostAlias = "polaris",
  [string]$DestDir = "C:\Users\salam\Documents\POLARIS-Ubuntu-Backup\daily"
)

$ErrorActionPreference = "Stop"
New-Item -ItemType Directory -Force -Path $DestDir | Out-Null

$latest = (ssh -o BatchMode=yes -o ConnectTimeout=5 $HostAlias "ls -1t /var/lib/polaris/backups/polaris-*.db 2>/dev/null | head -n 1").Trim()
if (-not $latest) {
  Write-Output "Fallback to polaris-remote (Tailscale)..."
  $HostAlias = "polaris-remote"
  $latest = (ssh -o BatchMode=yes -o ConnectTimeout=8 $HostAlias "ls -1t /var/lib/polaris/backups/polaris-*.db 2>/dev/null | head -n 1").Trim()
}

if (-not $latest) {
  throw "No verified SQLite backups found on $HostAlias."
}

$filename = Split-Path -Path $latest -Leaf
$destPath = Join-Path -Path $DestDir -ChildPath $filename

scp -o BatchMode=yes "${HostAlias}:${latest}" "$destPath"
$item = Get-Item -LiteralPath $destPath
if ($item.Length -le 0) {
  throw "Downloaded backup is empty: $destPath"
}

Write-Output ("Off-device backup pulled: {0} ({1:N1} KB)" -f $item.FullName, ($item.Length / 1KB))
