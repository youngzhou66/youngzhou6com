# 把 out/ 打成 Cloudflare 能正确解压的 zip。
#
# 为什么不用 Compress-Archive：Windows PowerShell 5.1 的 Compress-Archive
# 写出的条目路径是反斜杠（_next\static\chunks\xxx.js），Cloudflare 解压时
# 会把整串当成一个文件名，导致 /_next/... 与 /fonts/... 全部 404，
# 只有根目录的 HTML 能打开。
#
# 这里用 ZipArchive 手动写入，条目名统一成正斜杠。

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Join-Path $PSScriptRoot '..'
$outDir = (Resolve-Path (Join-Path $root 'out')).Path
$zipPath = Join-Path $root 'dist\site.zip'

$distDir = Split-Path $zipPath -Parent
if (-not (Test-Path $distDir)) {
  New-Item -ItemType Directory -Force -Path $distDir | Out-Null
}

if (Test-Path $zipPath) {
  Remove-Item $zipPath -Force
}


# ---------- 一致性检查：out 必须比源码新 ----------
# 防止「改了代码但忘了 next build，直接把旧 out 打包」这种错误
$sourceDirs = @('app', 'components', 'lib', 'data', 'public')
$newestSource = Get-ChildItem ($sourceDirs | ForEach-Object { Join-Path $root $_ }) -Recurse -File -ErrorAction SilentlyContinue |
  Where-Object { $_.Extension -in @('.ts', '.tsx', '.css') } |
  Sort-Object LastWriteTime -Descending |
  Select-Object -First 1

$outIndex = Join-Path $outDir 'index.html'

if ($newestSource -and (Test-Path $outIndex)) {
  $outTime = (Get-Item $outIndex).LastWriteTime

  if ($newestSource.LastWriteTime -gt $outTime) {
    Write-Output "  [X] 构建产物比源码旧，拒绝打包"
    Write-Output ("      最新源码: " + $newestSource.FullName.Replace($root + '\', '') + "  " + $newestSource.LastWriteTime)
    Write-Output ("      out/index.html: " + $outTime)
    Write-Output "      先跑 npm run build 再打包（或者直接用 release.cmd）"
    exit 1
  }
}
$zip = [System.IO.Compression.ZipFile]::Open($zipPath, 'Create')

try {
  $files = Get-ChildItem $outDir -Recurse -File

  foreach ($file in $files) {
    $relative = $file.FullName.Substring($outDir.Length + 1).Replace('\', '/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
      $zip,
      $file.FullName,
      $relative,
      [System.IO.Compression.CompressionLevel]::Optimal
    ) | Out-Null
  }
} finally {
  $zip.Dispose()
}

$info = Get-Item $zipPath
Write-Output ("已生成 " + $zipPath)
Write-Output ("条目 " + $files.Count + " 个，" + [math]::Round($info.Length / 1KB, 1) + " KB")
