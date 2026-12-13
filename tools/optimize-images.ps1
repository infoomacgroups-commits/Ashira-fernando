param(
  [Parameter(Mandatory = $true)][string]$EncoderPath,
  [Parameter(Mandatory = $true)][string]$DecoderPath
)

# cwebp reports progress on stderr; keep that informational stream from being
# promoted to a terminating PowerShell error and check its exit code instead.
$ErrorActionPreference = "Continue"
$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$outputRoot = Join-Path $root "assets/optimized"

$files = git -c safe.directory='*' -C $root ls-files assets __l5e |
  Where-Object { $_ -match '\.(png|jpe?g|webp)$' }
$tempRoot = Join-Path $env:TEMP ("ashira-webp-build-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Force -Path $tempRoot | Out-Null
$manifest = [System.Collections.Generic.Dictionary[string,string]]::new([System.StringComparer]::OrdinalIgnoreCase)
$optimizedBytesTotal = 0L
$sourceBytesTotal = 0L

for ($i = 0; $i -lt $files.Count; $i++) {
  $relative = $files[$i].Replace('\', '/')
  $input = Join-Path $root $relative
  if ($relative.StartsWith('assets/')) {
    $destination = 'assets/optimized/' + $relative.Substring(7) + '.webp'
  } elseif ($relative.StartsWith('__l5e/')) {
    $destination = '__l5e/optimized/' + $relative.Substring(6) + '.webp'
  } else {
    continue
  }

  $output = Join-Path $root $destination
  New-Item -ItemType Directory -Force -Path (Split-Path -Parent $output) | Out-Null
  $encoded = Join-Path $tempRoot ($i.ToString('D4') + '.webp')
  $intermediate = Join-Path $tempRoot ($i.ToString('D4') + '.png')
  $sourceForEncoder = $input
  if ([IO.Path]::GetExtension($input).ToLowerInvariant() -eq '.webp') {
    & $DecoderPath $input -o $intermediate 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) { continue }
    $sourceForEncoder = $intermediate
  }

  $extension = [IO.Path]::GetExtension($input).ToLowerInvariant()
  $quality = if ($extension -eq '.jpg' -or $extension -eq '.jpeg') { 88 } else { 92 }
  & $EncoderPath -q $quality -m 4 -alpha_q 100 -metadata icc -o $encoded $sourceForEncoder 2>&1 | Out-Null
  if ($LASTEXITCODE -ne 0 -or !(Test-Path $encoded)) { continue }

  $sourceBytes = (Get-Item -LiteralPath $input).Length
  $optimizedBytes = (Get-Item -LiteralPath $encoded).Length
  if ($optimizedBytes -lt ($sourceBytes * 0.98)) {
    Copy-Item -LiteralPath $encoded -Destination $output -Force
    $manifest[$relative] = $destination.Replace('\', '/')
    $sourceBytesTotal += $sourceBytes
    $optimizedBytesTotal += $optimizedBytes
  }

  if (($i + 1) % 25 -eq 0) {
    Write-Output ("Converted {0}/{1}; {2} assets are smaller so far" -f ($i + 1), $files.Count, $manifest.Count)
  }
}

$mapJson = $manifest | ConvertTo-Json -Compress
$mapPath = Join-Path $root 'assets/optimized-images.js'
Set-Content -LiteralPath $mapPath -Value ("window.OPTIMIZED_IMAGE_MAP = " + $mapJson + ";") -Encoding utf8
$savedPercent = if ($sourceBytesTotal) { 100 * (1 - $optimizedBytesTotal / $sourceBytesTotal) } else { 0 }
Write-Output ("Finished: {0}/{1} assets optimized; {2:N1} MB became {3:N1} MB ({4:N1}% smaller)" -f $manifest.Count, $files.Count, ($sourceBytesTotal / 1MB), ($optimizedBytesTotal / 1MB), $savedPercent)
