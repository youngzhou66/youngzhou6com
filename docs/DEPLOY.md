# 发版手册

> 目标：**不找我也能自己发版**。按场景照做就行。
>
> 所有命令都在项目根目录（`D:\dev\dsh-workspace\youngzhou6com`）执行。

---

## 0. 先记住一件事

前端是**纯静态站点**（Next.js 静态导出到 `out/`），后端是**独立的 Worker**（`api/`）。

```
改前端（页面/数据/样式） → 重新构建 out/ → 上传 Cloudflare
改后端（接口/表结构）     → cd api → npx wrangler deploy
```

两者互不影响，可以分开发。

---

## 1. 一键构建（最常用）

双击根目录的 **`release.cmd`**，它会依次：

1. 类型检查（`tsc --noEmit`）
2. 跑测试（127 项，几秒钟）
3. 构建静态站点（后端地址自动从 `.env.production` 读，**不用手动设环境变量**）
4. 把 `out/` 打成 `dist/site.zip`

任何一步失败都会停下来告诉你原因，不会把坏包发出去。

---

## 2. 上传到 Cloudflare（前端）

1. 打开 `https://dash.cloudflare.com` → 左侧 **Workers & Pages**
2. 点 **`lol-group`**
3. 右上角 **New deployment**（或 Deployments → Create deployment）
4. 选 **Upload assets** / 拖拽，把 **`out/` 文件夹内容**（或 `dist/site.zip`）传上去
5. 部署完成后打开 `https://youngzhou6.space` 确认

> **上传的是 `out/` 里面的内容**，不是把 `out` 这个文件夹本身套一层。
>
> 检查是否传对：站点根目录应该有 `index.html`、`_next/`、`fonts/`、`_headers`。

---

## 3. 常见改动场景

### 3.1 只更新英雄评级（最常见的日常）

```powershell
npm run update:champions     # 从 OP.GG 抓最新档位，写入 data/champions.ts
release.cmd                  # 双击，或者 npm run build
```

然后按第 2 步上传。

> 抓不到数据时先看是不是网络问题（OP.GG 直连通常可以，慢的话开代理）。

### 3.2 改玩家名单 / 评级

编辑 `data/players.ts`：

- 加人：往 `PLAYERS` 数组里加一条（`id`、`name`、`tiers`、`tags`）
- 改档位：改对应位置的 `tiers.xxx`（`renshangren` / `dingji` / `npc` / `lawanle`）
- 改标签：`tags` 数组

改完 → `release.cmd` → 上传。

### 3.3 改公告 / 版本号

- 弹窗内容：`components/group/AnnouncementModal.tsx`（顶部还有"当前版本 xx"那一行）
- 变更记录：`CHANGELOG.md`
- README 的版本说明：`README.md` 开头

三处一起改，别漏。

### 3.4 改战绩后端（接口 / 数据库）

```powershell
cd api
npx wrangler deploy          # 发布接口，几秒完成
```

**改表结构**（加字段）要额外跑一次迁移：

```powershell
cd api
# 新增的 SQL 放 db/migrations/ 下，然后：
npx wrangler d1 execute lol-stats --remote --file=./db/migrations/00x_xxx.sql
```

### 3.5 重新打包上传工具（发给朋友）

```powershell
tools\package.cmd
```

产物在 `_dist\`：`lol-uploader-portable.zip`（免安装，发这个）、`lol-uploader-lite.zip`。

> 如果只改了 `tools/lol-uploader/src/*` 或页面，重新打包即可，朋友那边不用换密钥。

---

## 4. 提交代码 & 推送

```powershell
git add -A
git commit -m "说明这次改了什么"
```

推送需要代理（GitHub 直连不稳）：

```powershell
# 先开梯子（127.0.0.1:7892），然后：
git -c http.proxy=http://127.0.0.1:7892 -c https.proxy=http://127.0.0.1:7892 push origin master_lol
```

> 版本号只在 `package.json` / 公告 / README 里，不改也不算错——  
> 只有正式发版（对外说"更新了 vX.Y"）才需要同步改这三处。

---

## 5. 发版后自检清单

打开 `https://youngzhou6.space` 看：

- [ ] 首页能正常打开，公告弹窗显示的是最新版本
- [ ] 英雄池弹窗里显示的 Patch 是新的（如 `16.21`）
- [ ] 展开「内战战绩」能看到选手卡片和局数
- [ ] 点一局能弹出详情（装备/符文/BAN 都在）
- [ ] F12 → Network 刷新两次，`_next/static/*` 应显示 `(memory cache)`

---

## 6. 出问题怎么查

| 现象             | 大概率原因                               | 怎么办                                                                          |
| -------------- | ----------------------------------- | ---------------------------------------------------------------------------- |
| 构建报错           | 类型或测试没过                             | 看 `release.cmd` 停在哪一步，把报错发我                                                  |
| 页面打不开 / 白屏     | 上传的是 `out` 文件夹而不是里面的内容              | 重新传，根目录要有 `index.html`                                                       |
| 战绩面板显示"后端还没配置" | 构建时没读到 `.env.production`            | 确认 `.env.production` 存在，重新 `release.cmd`                                     |
| 战绩面板"加载失败"     | 浏览器连不上 `stats-api.youngzhou6.space` | 浏览器打开 `https://stats-api.youngzhou6.space/api/health`，看到 `{"ok":true}` 就说明通了 |
| 朋友那边打不开 / 很慢   | 缓存头没生效                              | 确认 `out/_headers` 传上去了；否则在 CF 加 Cache Rules                                  |
| 上传战绩 401       | 密钥不对                                | `cd api && npx wrangler secret put UPLOAD_KEY` 重设，同步改工具 `config.json`        |

---

## 7. 一次完整发版的耗时

| 步骤                               | 时间     |
| -------------------------------- | ------ |
| `release.cmd`（检查 + 测试 + 构建 + 打包） | 约 40 秒 |
| 上传 Cloudflare                    | 约 20 秒 |
| 验证                               | 1 分钟   |

**后端不用每次发**，只有改接口或表结构时才需要。
