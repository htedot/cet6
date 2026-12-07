# deploy.ps1 - sync E:\hahaha\cet6 to htedot/cet6 via GitHub Contents API
# Use when `git push` fails (TLS reset / schannel no credentials).
# Run:  powershell.exe -NoProfile -ExecutionPolicy Bypass -File deploy.ps1

$ErrorActionPreference = 'Stop'
$repo = 'htedot/cet6'
$root = 'E:\hahaha\cet6'
$branch = 'main'

$files = Get-ChildItem -Path $root -Recurse -File -Force |
  Where-Object {
    $_.FullName -notmatch '\\\.git\\' -and
    $_.Name -ne 'deploy.ps1'
  } |
  ForEach-Object { $_.FullName.Substring($root.Length + 1).Replace('\', '/') }

$ok = 0; $fail = 0
foreach ($f in $files) {
  $bytes = [IO.File]::ReadAllBytes((Join-Path $root $f))
  $b64 = [Convert]::ToBase64String($bytes)
  $body = @{ message = 'sync: ' + $f; content = $b64; branch = $branch }

  # existing file needs its blob sha
  $shaOut = & gh api "repos/$repo/contents/$f`?ref=$branch" --jq '.sha' 2>$null
  if ($LASTEXITCODE -eq 0 -and $shaOut) { $body.sha = "$shaOut".Trim() }

  $tmp = [IO.Path]::GetTempFileName()
  [IO.File]::WriteAllText($tmp, ($body | ConvertTo-Json -Compress), (New-Object Text.UTF8Encoding($false)))
  $r = & gh api "repos/$repo/contents/$f" --method PUT --input $tmp 2>&1
  Remove-Item $tmp -Force

  if ($LASTEXITCODE -ne 0) { $fail++; Write-Output ("FAIL " + $f + " :: " + ($r -join ' ')) }
  else { $ok++; Write-Output ("ok   " + $f) }
}

Write-Output ("done: ok=" + $ok + " fail=" + $fail)
Write-Output "site: https://htedot.github.io/cet6/"