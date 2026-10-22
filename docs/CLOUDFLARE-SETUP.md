# 用 Cloudflare 免费套餐跑战绩后端（手把手）

这篇只讲怎么把 `api/` 这个后端跑起来，全程免费，不需要买服务器、不需要域名（可选）。
命令都在 **项目根目录** 执行。

> **懒人路线**：双击 `api/setup.cmd`，按提示点一次浏览器授权、输入一串密钥，
> 建库、建表、部署全部自动完成，最后会打印后端地址和下一步。
> 想自己控制每一步、或者脚本某步失败了，就按下面的手动流程走。

---

## 0. 准备

| 需要 | 说明 |
|---|---|
| Cloudflare 账号 | https://dash.cloudflare.com/sign-up 注册，免费 |
| Node.js 18+ | 这台机器已经装了 v24 |
| 终端 | PowerShell 或 CMD 都行 |

> 第一次 `npm install` 会下载 wrangler（约 30~50MB），建议用 WiFi。

---

## 1. 安装依赖并登录

```powershell
cd api
npm install
npx wrangler login
```

`wrangler login` 会弹浏览器让你授权，点 **Allow** 就行。授权一次以后不用再登。

验证登录成功：

```powershell
npx wrangler whoami
```

---

## 2. 创建数据库

```powershell
npx wrangler d1 create lol-stats
```

输出里会有一段：

```toml
[[d1_databases]]
binding = "DB"
database_name = "lol-stats"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

**把 `database_id` 那一行的值复制出来**，打开 `api/wrangler.toml`，
替换掉占位符 `<把 npx wrangler d1 create 输出的 database_id 填这里>`。

---

## 3. 建表

```powershell
npx wrangler d1 execute lol-stats --remote --file=./db/schema.sql
```

看到一堆 `Executed` 就成功了。检查一下：

```powershell
npx wrangler d1 execute lol-stats --remote --command="SELECT name FROM sqlite_master WHERE type='table'"
```

应该能看到 `matches` 和 `participants` 两张表。

---

## 4. 设置上传密钥

自己随便定一串字符（越长越好），比如 `lol-stats-2026-abc123xyz`：

```powershell
npx wrangler secret put UPLOAD_KEY
```

它会提示你粘贴，粘贴后回车。这个密钥之后要填到本地工具里，两边必须一致。

---

## 5. 部署

```powershell
npx wrangler deploy
```

成功后会输出一个地址，类似：

```
https://lol-stats-api.youngzhou66.workers.dev
```

验证：

```powershell
curl https://lol-stats-api.youngzhou66.workers.dev/api/health
```

返回 `{"ok":true,"service":"lol-stats-api"}` 就通了。

**把这个地址记下来**，下一步和本地工具都要用。

---

## 6. 让前端接上后端

前端是纯静态站，后端地址在**构建时**注入，所以要在 Cloudflare Pages 里加环境变量：

1. 打开 Cloudflare Dashboard → **Workers & Pages** → 你的 Pages 项目
2. **Settings** → **Environment variables**
3. 添加一条：
   - Name：`NEXT_PUBLIC_STATS_API_BASE`
   - Value：`https://lol-stats-api.youngzhou66.workers.dev`（换成你自己的）
4. 保存后 **重新部署一次**（Deployments → Retry deployment，或重新 push 代码）

> 为什么必须重新部署：`NEXT_PUBLIC_` 开头的变量是打包时写进 JS 的，
> 不像服务端变量那样能随时改。

本地开发也一样，在项目根目录建 `.env.local`：

```
NEXT_PUBLIC_STATS_API_BASE=https://lol-stats-api.youngzhou66.workers.dev
```

---

## 7. 跨域白名单（容易忘）

后端只允许 `api/wrangler.toml` 里 `ALLOWED_ORIGINS` 列出的来源访问，默认是：

```toml
ALLOWED_ORIGINS = "https://youngzhou6.space,http://localhost:3000,http://127.0.0.1:3000"
```

如果你换了域名（比如加了 `www.` 或新域名），一定要把它加进去，然后重新 `npx wrangler deploy`。
否则浏览器控制台会报 CORS 错误，页面显示"加载失败"。

---

## 8. 配置本地上传工具

```powershell
cd tools\lol-uploader
```

双击 `start.cmd`（或 `node src/server.mjs`），浏览器打开 `http://127.0.0.1:8787`，然后：

1. 「后端地址」填 `https://lol-stats-api.youngzhou66.workers.dev`
2. 「上传密钥」填第 4 步设的那串
3. 点保存
4. 打开英雄联盟客户端并登录
5. 点「读取最近对局」→ 选一局 → 上传

---

## 9. 可选：给后端绑个好记的域名

默认的 `xxx.workers.dev` 在国内访问不算快，可以绑到自己的域名上：

1. 域名必须已经托管在同一个 Cloudflare 账号下（`youngzhou6.space` 应该已经是了）
2. Dashboard → **Workers & Pages** → 选你的 Worker → **Settings** → **Domains & Routes**
3. **Add** → **Custom domain** → 填 `stats.youngzhou6.space`
4. Cloudflare 会自动加 DNS 记录和证书

然后把第 6 步的环境变量、第 8 步的后端地址都换成新域名，
并把新域名加进 `ALLOWED_ORIGINS` 后重新部署。

---

## 10. 免费额度够不够

| 资源 | 免费额度 | 你的用量（10 人、每周 25 局） |
|---|---|---|
| Workers 请求 | 10 万次/天 | 约 4 次/天 |
| D1 存储 | 5 GB | 一局约 8KB，够存几十万局 |
| D1 写入 | 10 万行/天 | 约 40 行/天 |
| Pages 静态请求 | 无限 | — |

基本可以忽略额度这回事。真超了也是 `$5/月`，不是按流量计费。

---

## 常见问题

**Q: `wrangler d1 create` 报 "database already exists"**
说明之前建过。直接去 Dashboard → **Storage & Databases** → **D1** 里找到 `lol-stats`，
复制它的 UUID 填进 `wrangler.toml` 即可。

**Q: 部署后 `/api/health` 返回 404**
检查 `wrangler.toml` 里的 `main = "src/index.ts"` 是否还在，以及是不是在 `api/` 目录下执行的部署。

**Q: 上传返回 401 unauthorized**
本地工具填的密钥和后端 `UPLOAD_KEY` 不一致。重新执行 `npx wrangler secret put UPLOAD_KEY`，注意不要多复制空格。

**Q: 上传返回 400 "participants must contain at least 2 valid rows"**
对局数据里玩家名是空的，通常是客户端还没同步完。等 30 秒重新读取。

**Q: 以后想改表结构怎么办**
新增字段：写一个 `api/db/migrations/002_xxx.sql`，然后
`npx wrangler d1 execute lol-stats --remote --file=./db/migrations/002_xxx.sql`。
**不要直接改 `schema.sql` 就完事**——那个文件只在初始化时跑一次。

**Q: 怎么看数据库里的数据**
```powershell
npx wrangler d1 execute lol-stats --remote --command="SELECT id, played_at, duration_sec FROM matches ORDER BY played_at DESC LIMIT 5"
```

**Q: 想删掉重来**
```powershell
npx wrangler d1 delete lol-stats
```
然后从第 2 步重新开始。
