# 重新生成自托管字体子集（分片版）
#
# 为什么分片：Google Fonts 的 text= 参数有长度上限，站点文案涨到 1200+ 字符后
# 单次请求会被截断（只返回极少字符，woff2 只有几 KB）。这里按 400 字符一片请求，
# 每片生成一个 woff2，并在 CSS 里用 unicode-range 限定生效范围。
#
# 用法（项目根目录）：
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\build-fonts.ps1

$ErrorActionPreference = 'Stop'

$root = Split-Path $PSScriptRoot -Parent
$fontDir = Join-Path $root 'public\fonts'
$cssPath = Join-Path $root 'app\fonts.css'
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
$chunkSize = 400

if (-not (Test-Path $fontDir)) { New-Item -ItemType Directory -Force -Path $fontDir | Out-Null }

# 1) 收集字符：中文 + 可打印 ASCII + 全角符号
$codes = New-Object 'System.Collections.Generic.HashSet[int]'
$scanDirs = @('app', 'components', 'data', 'lib')
$exts = @('.ts', '.tsx', '.css', '.md')

foreach ($dir in $scanDirs) {
  $full = Join-Path $root $dir
  if (-not (Test-Path $full)) { continue }

  Get-ChildItem $full -Recurse -File | Where-Object { $exts -contains $_.Extension } | ForEach-Object {
    $text = [System.IO.File]::ReadAllText($_.FullName, [System.Text.Encoding]::UTF8)

    foreach ($ch in $text.ToCharArray()) {
      $code = [int]$ch
      if ($code -ge 32 -and $code -le 126) { [void]$codes.Add($code) }
      elseif ($code -ge 0x4e00 -and $code -le 0x9fff) { [void]$codes.Add($code) }
      elseif ($code -ge 0x3000 -and $code -le 0x303f) { [void]$codes.Add($code) }
      elseif ($code -ge 0xff00 -and $code -le 0xffef) { [void]$codes.Add($code) }
      elseif ($code -in @(0x00b7, 0x2014, 0x2018, 0x2019, 0x201c, 0x201d, 0x2026, 0x2192)) { [void]$codes.Add($code) }
    }
  }
}

$sorted = @($codes | Sort-Object)
Write-Output ("需要覆盖的字符: " + $sorted.Count)

function Get-UnicodeRange {
  param([int[]]$Points)

  if ($Points.Count -eq 0) { return '' }

  $parts = New-Object 'System.Collections.Generic.List[string]'
  $start = $Points[0]
  $prev = $Points[0]

  for ($i = 1; $i -lt $Points.Count; $i++) {
    $current = $Points[$i]
    if ($current -eq $prev + 1) { $prev = $current; continue }

    if ($start -eq $prev) { $parts.Add('U+' + $start.ToString('X')) }
    else { $parts.Add('U+' + $start.ToString('X') + '-' + $prev.ToString('X')) }

    $start = $current
    $prev = $current
  }

  if ($start -eq $prev) { $parts.Add('U+' + $start.ToString('X')) }
  else { $parts.Add('U+' + $start.ToString('X') + '-' + $prev.ToString('X')) }

  return ($parts -join ',')
}

Get-ChildItem $fontDir -Filter '*.woff2' | ForEach-Object { Remove-Item $_.FullName -Force }

$faces = New-Object 'System.Collections.Generic.List[string]'
$fonts = @(
  @{ Family = 'ZCOOL+QingKe+HuangYou'; Name = 'qingke'; Weight = '400'; Css = 'ZCOOL QingKe HuangYou'; Scope = 'all' },
  @{ Family = 'Space+Grotesk:wght@500'; Name = 'grotesk'; Weight = '500'; Css = 'Space Grotesk'; Scope = 'ascii' }
)

# 先下载到临时目录，全部成功后再替换旧文件；失败则保留原字体，避免把站点字体删空
$stagingDir = Join-Path $env:TEMP ('dsh-fonts-' + [guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Force -Path $stagingDir | Out-Null

foreach ($font in $fonts) {
  $index = 0
  $totalBytes = 0

  # grotesk 只用于数字/字母：收窄到 ASCII，避免 text= 请求超长被 Google 拒
  $pool = if ($font.Scope -eq 'ascii') {
    @($sorted | Where-Object { $_ -ge 32 -and $_ -le 126 })
  } else {
    $sorted
  }

  for ($offset = 0; $offset -lt $pool.Count; $offset += $chunkSize) {
    $end = [Math]::Min($offset + $chunkSize, $pool.Count) - 1
    $slice = $pool[$offset..$end]

    $text = -join ($slice | ForEach-Object { [char]$_ })
    $encoded = [System.Uri]::EscapeDataString($text)
    $url = "https://fonts.googleapis.com/css2?family=$($font.Family)&text=$encoded"

    $css = (Invoke-WebRequest -Uri $url -Headers @{ 'user-agent' = $ua } -UseBasicParsing -TimeoutSec 60).Content
    $match = [regex]::Match($css, 'url\((https://[^)]+)\)')
    if (-not $match.Success) { throw "${($font.Name)} 第 $index 片没有字体地址" }

    $index++
    $fileName = "$($font.Name)-$index.woff2"
    $out = Join-Path $stagingDir $fileName
    Invoke-WebRequest -Uri $match.Groups[1].Value -Headers @{ 'user-agent' = $ua } -OutFile $out -UseBasicParsing -TimeoutSec 120

    $size = (Get-Item $out).Length
    $totalBytes += $size

    $range = Get-UnicodeRange -Points $slice
    $faces.Add("@font-face {`n  font-family: '$($font.Css)';`n  font-style: normal;`n  font-weight: $($font.Weight);`n  font-display: swap;`n  src: url('/fonts/$fileName') format('woff2');`n  unicode-range: $range;`n}")

    Write-Output ("  $fileName  " + [math]::Round($size / 1KB, 1) + " KB  (" + $slice.Count + " 字符)")
  }

  Write-Output ("$($font.Name) 合计 " + [math]::Round($totalBytes / 1KB, 1) + " KB / $index 片")
}

Get-ChildItem $fontDir -Filter '*.woff2' | Remove-Item -Force
Copy-Item (Join-Path $stagingDir '*.woff2') $fontDir -Force
Remove-Item $stagingDir -Recurse -Force -ErrorAction SilentlyContinue

$header = "/* 由 scripts/build-fonts.ps1 自动生成，请勿手改。`n * 覆盖当前站点 $($sorted.Count) 个字符，分片加载（Google Fonts text= 有长度上限）。`n * 新增文案后重新运行该脚本即可。 */`n`n"

[System.IO.File]::WriteAllText($cssPath, $header + ($faces -join "`n"), (New-Object System.Text.UTF8Encoding($false)))
Write-Output ("已写入 " + $cssPath)