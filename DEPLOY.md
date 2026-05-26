# 部署到 Cloudflare Pages

本文档说明如何把 `projects/2api-docs` 部署到 Cloudflare Pages，并把子域名 `docs.2api.cloud` 指过去。

## 准备

- GitHub 账号
- Cloudflare 账号（域名 `2api.cloud` 已经托管在 Cloudflare 或 DNS 可指向 Cloudflare）
- 本地已安装 Node.js 18+ 和 npm

## 第一步：本地验证

```bash
cd projects/2api-docs
npm install
npm run build
npm run preview
```

`build` 通过后访问 `npm run preview` 给的本地地址确认无误。

## 第二步：推到 GitHub

新建一个空仓库（建议私有，例如 `2api-docs`），然后：

```bash
cd projects/2api-docs
git init
git add .
git commit -m "init: 2api docs site scaffold"
git branch -M main
git remote add origin git@github.com:<your-github>/2api-docs.git
git push -u origin main
```

## 第三步：连接到 Cloudflare Pages

1. 登录 Cloudflare → 左侧 Workers & Pages → 创建 → Pages → 连接到 Git
2. 授权选择刚才的 `2api-docs` 仓库
3. 构建设置：
   - Framework preset：`VitePress`（如果列表里有；没有就选 `None`）
   - Build command：`npm run build`
   - Build output directory：`.vitepress/dist`
   - Root directory：留空
   - Node version 环境变量：`NODE_VERSION=20`
4. 保存并部署

第一次构建大约 2-3 分钟。完成后会得到一个 `*.pages.dev` 的临时地址，先访问确认页面正常。

## 第四步：绑定自定义域名

1. 在 Pages 项目页面 → Custom domains → Set up a custom domain
2. 输入 `docs.2api.cloud`
3. Cloudflare 会自动添加 CNAME 记录（如果你的域名 DNS 在 Cloudflare 上）

如果 DNS 不在 Cloudflare：

- 在你的 DNS 服务商加一条 CNAME：
  - 名称：`docs`
  - 目标：`<your-project>.pages.dev`
  - 代理：关闭

证书生效 5-15 分钟。

## 第五步：更新 2api.cloud「文档」按钮

文档站可访问后，把主站的「文档」按钮指过去：

```bash
curl -b cookies.txt \
  -H "Content-Type: application/json" \
  -H "New-Api-User: 1" \
  -X PUT \
  -d '{"key":"general_setting.docs_link","value":"https://docs.2api.cloud"}' \
  "https://2api.cloud/api/option/"
```

或在 New-API 后台「设置 → 通用设置 → 文档链接」直接改。

## 后续更新流程

每次改文档：

```bash
git add .
git commit -m "docs: 更新某某页面"
git push
```

Cloudflare Pages 会自动触发新构建并发布。
