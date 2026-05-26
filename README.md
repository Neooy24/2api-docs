# 原力API 文档站

基于 [VitePress](https://vitepress.dev) 的 2api.cloud 用户文档。

## 本地开发

```bash
npm install
npm run dev      # 启动开发服务器，默认 http://localhost:5173
npm run build    # 生成静态站点到 .vitepress/dist
npm run preview  # 本地预览构建产物
```

## 目录结构

```
.
├── .vitepress/
│   └── config.mjs        # 站点配置（标题、侧栏、导航）
├── public/               # 静态资源（图片、favicon）
├── index.md              # 首页
├── register/             # 快速开始（6 页）
├── token/                # 模型分组介绍
├── ccswitch/             # CC-Switch 使用
├── cli/                  # CLI 配置教程
├── faq/                  # 常见问题
├── advanced/             # 进阶客户端
├── paint/                # 绘图模型
└── tos/                  # 服务条款
```

## 部署到 Cloudflare Pages

### 准备工作

1. **GitHub**：把本仓库推到 GitHub
2. **Cloudflare 账号**：登录 [dash.cloudflare.com](https://dash.cloudflare.com)
3. **域名**：在 Cloudflare 上托管 `2api.cloud`（或子域名 `docs.2api.cloud`）

### 方式一：Cloudflare Pages 直连 GitHub（推荐）

1. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git
2. 选择本仓库
3. 构建配置：
   - Framework preset: `VitePress`
   - Build command: `npm run build`
   - Build output directory: `.vitepress/dist`
   - Root directory: `/`（或仓库子目录）
   - Node version: `20`（在 Environment variables 中设置 `NODE_VERSION=20`）
4. Save and Deploy

每次推送到 `main` 自动重新部署。

### 方式二：GitHub Actions（已配置）

如果想用 GitHub Actions 部署（已生成 `.github/workflows/deploy.yml`）：

1. 在 Cloudflare → My Profile → API Tokens 创建 Token，模板选「Edit Cloudflare Workers」
2. GitHub 仓库 → Settings → Secrets and variables → Actions 添加：
   - `CLOUDFLARE_API_TOKEN`：上一步生成的 Token
   - `CLOUDFLARE_ACCOUNT_ID`：Cloudflare Dashboard 右侧栏可见
3. 在 Cloudflare Pages 先创建一个空项目 `2api-docs`
4. 推送代码即可触发部署

### 绑定子域名

部署成功后会得到 `2api-docs.pages.dev` 形式的临时域名。绑定 `docs.2api.cloud`：

1. Cloudflare Pages 项目 → Custom domains → Set up a custom domain
2. 输入 `docs.2api.cloud` → Continue
3. Cloudflare 会自动添加 CNAME 记录指向 `2api-docs.pages.dev`
4. 等待 DNS 生效（一般 1 分钟以内）

### 把 2api.cloud 上的「文档」按钮指过来

域名生效后，登录 2api.cloud 控制台 → 系统设置 → 通用设置 → 文档链接，改为 `https://docs.2api.cloud`。

或直接通过 API：

```bash
curl -X PUT https://2api.cloud/api/option/ \
  -H "Content-Type: application/json" \
  -H "Cookie: session=..." \
  -H "New-Api-User: 1" \
  -d '{"key":"general_setting.docs_link","value":"https://docs.2api.cloud"}'
```

## 内容补全清单

各章节中标有 `::: info 本页待填充` 的部分需要你提供具体信息：

- `register/3-quota.md` — 支付方式、退款发票政策
- `token/index.md` — 14 个分组的定位、模型、倍率
- `token/1-intro.md` — 模型广场页面细节
- `token/2-group.md` — 各分组卡片详情
- `ccswitch/*.md` — CC-Switch 安装与配置详情
- `cli/*.md` — CLI 手动配置（端点、环境变量、模型 ID）
- `faq/*.md` — 常见问题
- `advanced/*.md` — 各客户端接入步骤
- `paint/*.md` — 绘图模型说明
- `tos/*.md` — 服务条款（建议法务确认后填入）
