# 战绩后端（Cloudflare Worker + D1）

前端只通过 `lib/stats/api.ts` 访问这里，两边唯一约定是下面的 HTTP 接口和 JSON 结构。

## 一次性初始化（约 5 分钟，全在免费额度内）

```bash
cd api

# 1. 安装依赖 + 登录 Cloudflare（会弹浏览器授权一次）
npm install
npx wrangler login

# 2. 创建数据库，记下输出的 database_id
npx wrangler d1 create lol-stats

# 3. 把 database_id 填到 wrangler.toml 的 database_id 那一行

# 4. 建表（--remote 表示操作线上库）
npx wrangler d1 execute lol-stats --remote --file=./db/schema.sql

# 5. 设置上传密钥（自己随便定一串，本地工具要用同一个）
npx wrangler secret put UPLOAD_KEY

# 6. 部署，输出里会给你一个 https://xxx.workers.dev 域名（国内建议再绑自定义域名）
npx wrangler deploy
```

验证：

```bash
curl https://stats-api.youngzhou6.space/api/health
# -> {"ok":true,"service":"lol-stats-api"}
```

把域名和那串 `UPLOAD_KEY` 填进本地工具的设置里，就可以上传了。

## 接口

| 方法 | 路径 | 鉴权 | 说明 |
|---|---|---|---|
| GET | `/api/health` | 否 | 健康检查 |
| POST | `/api/matches` | `X-Upload-Key` | 上报一局（同一 gameId 自动去重） |
| GET | `/api/matches?limit=20` | 否 | 最近对局列表 |
| GET | `/api/matches/:id` | 否 | 单局详情（含 10 人数据） |
| GET | `/api/stats/players` | 否 | 玩家胜率榜 |

## 数据表

- `matches`：一局一行（gameId 主键、时长、胜方、`raw_json` 原始留档）
- `participants`：一局十行（召唤师名 + 站内玩家名 + 全部关键统计）

**为什么存 `raw_json`**：现在只做胜率，以后想加「伤害转化率」「参团率」这类指标时，
如果当初没存下来的字段就要重新抓历史对局。留一份原始 JSON，加统计时直接回填。

## 本地自测（不需要 Cloudflare 账号、不需要联网）

```bash
npm test
```

它会：用 esbuild 把 Worker 打包 → 用 Node 内置的 `node:sqlite` 建一个真 SQLite 库
→ 套一层 D1 兼容层 → 直接调用 Worker 的 fetch handler，跑 32 条断言（路由、鉴权、
参数校验、去重、统计聚合、CORS、404）。

改完后端代码后先跑这个，通过了再 `npm run deploy`。

## 本地开发

```bash
npm run db:init:local   # 建本地库（需要 wrangler 能正常跑）
npm run dev             # 起 wrangler dev，默认 http://localhost:8787
```

> 注：`wrangler d1 execute --local` 在部分受限环境（比如靠子进程通信被拦的沙箱）会报
> `write EOF`，这是 wrangler 自身的问题，不影响 `npm test` 和线上部署。
