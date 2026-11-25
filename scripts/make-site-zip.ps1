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
