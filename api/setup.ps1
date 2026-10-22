# 战绩后端一键部署（Cloudflare Worker + D1）
#
# 用法：双击 setup.cmd，或在 api 目录执行
#   powershell -NoProfile -ExecutionPolicy Bypass -File .\setup.ps1
#
# 会在需要你操作的地方停下来：登录授权（浏览器点一下）、输入上传密钥。
# 其余（建库、填 database_id、建表、部署）自动完成。
# 任何一步失败都可以按 docs/CLOUDFLARE-SETUP.md 里的命令手动补。

$ErrorActionPreference = 'Stop'
Set-Location -Path $PSScriptRoot

function Step($text) {
  Write-Host ""
  Write-Host "=== $text ===" -ForegroundColor Cyan
}

function Fail($text) {
  Write-Host "  ✗ $text" -ForegroundColor Red
  exit 1
}

# ---------- 0. 环境检查 ----------
Step '0/6 环境检查'

$node = Get-Command node -ErrorAction SilentlyContinue
if (-not $node) { Fail '没有找到 node，请先安装 Node.js 18+：https://nodejs.org' }
Write-Host ("  node {0}" -f (& node -v))

if (-not (Test-Path 'node_modules\wrangler\bin\wrangler.js')) {
  Write-Host '  正在安装依赖（首次约 30~50MB）…'
  & npm install --no-audit --no-fund --legacy-peer-deps
  if ($LASTEXITCODE -ne 0) { Fail 'npm install 失败' }
}

$wrangler = Join-Path $PSScriptRoot 'node_modules\wrangler\bin\wrangler.js'
Write-Host ("  wrangler {0}" -f (& node $wrangler --version))

# ---------- 1. 登录 ----------
Step '1/6 登录 Cloudflare'

& node $wrangler whoami *> $null
if ($LASTEXITCODE -ne 0) {
  Write-Host '  需要登录：即将打开浏览器，点 Allow 授权' -ForegroundColor Yellow
  & node $wrangler login
  if ($LASTEXITCODE -ne 0) { Fail '登录失败' }
} else {
  Write-Host '  已登录'
}

# ---------- 2. 创建数据库 ----------
Step '2/6 创建 D1 数据库'

$tomlPath = Join-Path $PSScriptRoot 'wrangler.toml'
$toml = Get-Content $tomlPath -Raw -Encoding UTF8

if ($toml -match 'database_id\s*=\s*"[0-9a-fA-F\-]{20,}"') {
  Write-Host '  wrangler.toml 里已经有 database_id，跳过创建'
} else {
  Write-Host '  正在创建 lol-stats …'
  $createOut = (& node $wrangler d1 create lol-stats 2>&1 | Out-String)
  Write-Host $createOut

  $match = [regex]::Match($createOut, 'database_id\s*=\s*"([0-9a-fA-F\-]{20,})"')
  if (-not $match.Success) {
    Fail '没能从输出里解析出 database_id。请手动复制到 api/wrangler.toml 后再运行本脚本'
  }

  $dbId = $match.Groups[1].Value
  $toml = [regex]::Replace($toml, 'database_id\s*=\s*"[^"]*"', ('database_id = "' + $dbId + '"'))
  [System.IO.File]::WriteAllText($tomlPath, $toml, (New-Object System.Text.UTF8Encoding($false)))
  Write-Host ("  已写入 database_id: {0}" -f $dbId) -ForegroundColor Green
}

# ---------- 3. 建表 ----------
Step '3/6 初始化数据表'

& node $wrangler d1 execute lol-stats --remote --file=./db/schema.sql
if ($LASTEXITCODE -ne 0) { Fail '建表失败（可以手动执行 npm run db:init 看详细输出）' }
Write-Host '  表已就绪（重复执行是安全的）' -ForegroundColor Green

# ---------- 4. 上传密钥 ----------
Step '4/6 设置上传密钥'

$keyPath = Join-Path $PSScriptRoot '.upload-key.txt'
$uploadKey = $null

if (Test-Path $keyPath) {
  $uploadKey = (Get-Content $keyPath -Raw).Trim()
  Write-Host '  检测到上次保存的密钥，直接复用'
} else {
  $uploadKey = Read-Host '  给上传接口定一串密钥（随便打，越乱越好，之后本地工具要填同一个）'
  if ([string]::IsNullOrWhiteSpace($uploadKey)) { Fail '密钥不能为空' }
  Set-Content -Path $keyPath -Value $uploadKey -Encoding UTF8 -NoNewline
  Write-Host ("  已保存到 {0}（已加入 .gitignore）" -f $keyPath) -ForegroundColor DarkGray
}

$uploadKey | & node $wrangler secret put UPLOAD_KEY
if ($LASTEXITCODE -ne 0) {
  Fail '设置密钥失败，可以手动执行 npx wrangler secret put UPLOAD_KEY'
}
Write-Host '  密钥已写入' -ForegroundColor Green

# ---------- 5. 部署 ----------
Step '5/6 部署 Worker'

$deployOut = (& node $wrangler deploy 2>&1 | Out-String)
Write-Host $deployOut
if ($LASTEXITCODE -ne 0) { Fail '部署失败' }

$urlMatch = [regex]::Match($deployOut, 'https://[a-zA-Z0-9\.\-]+\.workers\.dev')
$backendUrl = if ($urlMatch.Success) { $urlMatch.Value } else { '' }

# ---------- 6. 收尾提示 ----------
Step '6/6 完成'

if ($backendUrl) {
  Write-Host ("  后端地址：{0}" -f $backendUrl) -ForegroundColor Green

  try {
    $health = Invoke-RestMethod -Uri "$backendUrl/api/health" -TimeoutSec 20
    if ($health.ok) { Write-Host '  健康检查通过 ✓' -ForegroundColor Green }
  } catch {
    Write-Host '  健康检查没通过，稍等几秒再手动访问 /api/health' -ForegroundColor Yellow
  }

  Write-Host ''
  Write-Host '  接下来两件事：' -ForegroundColor Cyan
  Write-Host ("   1) Cloudflare Pages → 你的项目 → Settings → Environment variables")
  Write-Host ("      添加 NEXT_PUBLIC_STATS_API_BASE = {0}" -f $backendUrl)
  Write-Host ("      然后重新部署一次前端")
  Write-Host ("   2) 打开 tools\lol-uploader\start.cmd，填：")
  Write-Host ("      后端地址 = {0}" -f $backendUrl)
  Write-Host ("      上传密钥 = {0}" -f $uploadKey)
} else {
  Write-Host '  部署完成，但没能从输出里解析出地址，请到 Cloudflare Dashboard 查看 Worker 域名'
}

Write-Host ''
