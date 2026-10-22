# 战绩后端一键部署（Cloudflare Worker + D1）
#
# 用法：双击 setup.cmd，或在 api 目录执行
#   powershell -NoProfile -ExecutionPolicy Bypass -File .\setup.ps1
#
# 会在需要你操作的地方停下来：登录授权（浏览器点一下）、输入上传密钥。
# 其余（建库、填 database_id、建表、部署）自动完成。
# 全程日志写到 api/setup.log，出问题把它发出来即可。

# ---- 控制台编码：中文 Windows 下避免乱码 ----
try {
  [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)
  $OutputEncoding = New-Object System.Text.UTF8Encoding($false)
} catch {
  # 个别受限环境不允许改控制台编码，忽略即可
}

# ---- 关键：不要把原生程序的 stderr 当成致命错误 ----
# wrangler 在"未登录"等情况下会把提示写到 stderr，
# 如果这里用 'Stop'，PowerShell 会直接终止脚本，根本走不到后面的步骤。
$ErrorActionPreference = 'Continue'

Set-Location -Path $PSScriptRoot

$logPath = Join-Path $PSScriptRoot 'setup.log'
try {
  Start-Transcript -Path $logPath -Force | Out-Null
} catch {
  Write-Host '（无法写日志文件，继续执行）' -ForegroundColor DarkYellow
}

$wrangler = Join-Path $PSScriptRoot 'node_modules\wrangler\bin\wrangler.js'
$stepNo = 0

function Step($text) {
  $script:stepNo++
  Write-Host ''
  Write-Host ("=== [{0}] {1} ===" -f $script:stepNo, $text) -ForegroundColor Cyan
}

function Fail($text) {
  Write-Host ''
  Write-Host ("  ✗ 失败：{0}" -f $text) -ForegroundColor Red
  Write-Host ("  日志已保存：{0}" -f $logPath) -ForegroundColor Yellow
  Write-Host '  可以把这份日志发给开发者排查。' -ForegroundColor Yellow
  try { Stop-Transcript | Out-Null } catch { }
  exit 1
}

# 调用 wrangler，统一处理退出码与输出
function Invoke-Wrangler {
  param(
    [string[]]$Arguments,
    [switch]$Quiet
  )

  $output = (& node $wrangler @Arguments 2>&1 | Out-String)
  $code = $LASTEXITCODE

  if (-not $Quiet -and $output.Trim()) {
    Write-Host $output.TrimEnd()
  }

  return [pscustomobject]@{ Code = $code; Output = $output }
}

# ---------- 0. 环境检查 ----------
Step '环境检查'

$node = Get-Command node -ErrorAction SilentlyContinue
if (-not $node) {
  Fail '没有找到 node，请先安装 Node.js 18+：https://nodejs.org'
}
Write-Host ("  node {0}" -f (& node -v))

if (-not (Test-Path $wrangler)) {
  Write-Host '  正在安装依赖（首次约 30~50MB，请耐心等）…'
  & npm install --no-audit --no-fund --legacy-peer-deps
  if ($LASTEXITCODE -ne 0) {
    Fail 'npm install 失败（检查网络，或手动在 api 目录执行 npm install）'
  }
}
Write-Host ("  wrangler {0}" -f (& node $wrangler --version))

# ---------- 1. 登录 ----------
Step '登录 Cloudflare'

# wrangler 4 把凭据存在 %APPDATA%\xdg.config\.wrangler\config\default.toml，
# 不是老的 ~\.wrangler\...；而且未登录时 whoami 的退出码也是 0，
# 所以只能靠 whoami 的输出文本来判断。
$credFile = Join-Path $env:APPDATA 'xdg.config\.wrangler\config\default.toml'

function Test-LoggedIn {
  $who = Invoke-Wrangler -Arguments @('whoami') -Quiet

  if ($who.Output -match 'not authenticated') { return $false }
  if ($who.Output -match 'You are logged in') { return $true }

  # 输出格式万一变了，退回看凭据文件是否非空
  return (Test-Path $credFile) -and ((Get-Item $credFile).Length -gt 0)
}

if (-not (Test-LoggedIn)) {
  Write-Host '  尚未登录。' -ForegroundColor Yellow
  Write-Host '  浏览器会自动打开 Cloudflare 授权页，登录后点 "Allow"。' -ForegroundColor DarkGray
  Write-Host '  如果浏览器没打开，把下面打印的链接复制到浏览器里。' -ForegroundColor DarkGray
  Write-Host ''

  # 关键：登录必须让 wrangler 直接连终端，不能用管道捕获输出，
  # 否则它检测到 stdout 不是 TTY，交互流程会直接坏掉。
  & node $wrangler login

  if (-not (Test-LoggedIn)) {
    Write-Host ''
    Write-Host '  自动登录没成功，请另开一个窗口手动执行下面两条命令：' -ForegroundColor Yellow
    Write-Host ("    cd {0}" -f $PSScriptRoot) -ForegroundColor White
    Write-Host '    node node_modules\wrangler\bin\wrangler.js login' -ForegroundColor White
    Write-Host ''
    Read-Host '  授权完成、看到成功提示后，回到这里按回车继续'

    if (-not (Test-LoggedIn)) {
      Fail '仍未检测到登录凭据（~\.wrangler\config\default.toml 不存在），请确认浏览器里点了 Allow'
    }
  }
}
Write-Host '  已登录' -ForegroundColor Green

# ---------- 2. 创建数据库 ----------
Step '创建 D1 数据库'

$tomlPath = Join-Path $PSScriptRoot 'wrangler.toml'
$toml = [System.IO.File]::ReadAllText($tomlPath, [System.Text.Encoding]::UTF8)

if ($toml -match 'database_id\s*=\s*"[0-9a-fA-F\-]{20,}"') {
  Write-Host '  wrangler.toml 里已有 database_id，跳过创建'
} else {
  Write-Host '  正在创建 lol-stats …'
  $create = Invoke-Wrangler -Arguments @('d1', 'create', 'lol-stats')

  $match = [regex]::Match($create.Output, 'database_id\s*=\s*"([0-9a-fA-F\-]{20,})"')
  if (-not $match.Success) {
    if ($create.Output -match 'not authenticated|Authentication error|10000') {
      Fail '建库时提示未认证：请先在浏览器完成 wrangler login 授权后重跑'
    }
    Fail ('没能从输出里解析出 database_id。' +
      ' 如果提示数据库已存在，请到 Cloudflare Dashboard → Storage & Databases → D1 复制 UUID，' +
      '手动填到 api/wrangler.toml 的 database_id，然后重新运行本脚本。')
  }

  $dbId = $match.Groups[1].Value
  $toml = [regex]::Replace($toml, 'database_id\s*=\s*"[^"]*"', ('database_id = "' + $dbId + '"'))
  [System.IO.File]::WriteAllText($tomlPath, $toml, (New-Object System.Text.UTF8Encoding($false)))
  Write-Host ("  已写入 database_id: {0}" -f $dbId) -ForegroundColor Green
}

# ---------- 3. 建表 ----------
Step '初始化数据表'

$schema = Invoke-Wrangler -Arguments @('d1', 'execute', 'lol-stats', '--remote', '--file=./db/schema.sql')
if ($schema.Code -ne 0) {
  Fail '建表失败（可手动执行 npm run db:init 看详细信息）'
}
Write-Host '  表已就绪（重复执行是安全的）' -ForegroundColor Green

# ---------- 4. 上传密钥 ----------
Step '设置上传密钥'

$keyPath = Join-Path $PSScriptRoot '.upload-key.txt'
$uploadKey = $null

if (Test-Path $keyPath) {
  $uploadKey = (Get-Content $keyPath -Raw).Trim()
  Write-Host '  检测到上次保存的密钥，直接复用'
} else {
  Write-Host '  给上传接口定一串密钥，比如 lol-stats-2026-xyz' -ForegroundColor Yellow
  Write-Host '  （只用字母数字和连字符，之后本地工具要填同一个）' -ForegroundColor DarkGray
  $uploadKey = Read-Host '  请输入上传密钥'

  if ([string]::IsNullOrWhiteSpace($uploadKey)) {
    Fail '密钥不能为空'
  }

  Set-Content -Path $keyPath -Value $uploadKey -Encoding UTF8 -NoNewline
  Write-Host ("  已保存到 {0}（已加入 .gitignore）" -f $keyPath) -ForegroundColor DarkGray
}

# 密钥用 stdin 喂给 wrangler；这里也不能用管道捕获输出（会破坏它的交互）
$uploadKey | & node $wrangler secret put UPLOAD_KEY
if ($LASTEXITCODE -ne 0) {
  Fail ('设置密钥失败。也可以手动执行：' +
    'node node_modules\wrangler\bin\wrangler.js secret put UPLOAD_KEY，然后粘贴密钥回车')
}
Write-Host '  密钥已写入' -ForegroundColor Green

# ---------- 5. 部署 ----------
Step '部署 Worker'

$deploy = Invoke-Wrangler -Arguments @('deploy')
if ($deploy.Code -ne 0) {
  Fail '部署失败（看上方 wrangler 的报错）'
}

$urlMatch = [regex]::Match($deploy.Output, 'https://[a-zA-Z0-9\.\-]+\.workers\.dev')
$backendUrl = if ($urlMatch.Success) { $urlMatch.Value } else { '' }

# ---------- 6. 收尾 ----------
Step '完成'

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
  Write-Host '   1) Cloudflare Pages → 你的项目 → Settings → Environment variables'
  Write-Host ("      添加 NEXT_PUBLIC_STATS_API_BASE = {0}，然后重新部署前端" -f $backendUrl)
  Write-Host '   2) 打开 tools\lol-uploader\start.cmd，填：'
  Write-Host ("      后端地址 = {0}" -f $backendUrl)
  Write-Host ("      上传密钥 = {0}" -f $uploadKey)
} else {
  Write-Host '  部署命令执行了，但没解析出地址，请到 Cloudflare Dashboard 查看 Worker 域名'
}

Write-Host ''
try { Stop-Transcript | Out-Null } catch { }
