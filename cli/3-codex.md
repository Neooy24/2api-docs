---
title: Codex 配置
---

# Codex 配置

通过环境变量手动把 Codex CLI 接入原力API（不使用 CC-Switch）。

## 前置条件

- 已完成 [环境与安装](./1-env)
- 已在 [令牌管理](https://2api.cloud/console/token) 创建好 Key，分组建议选 `Codex纯Plus` / `Codex纯Pro满血` / `default`

## 配置环境变量

Codex CLI 走 OpenAI 兼容协议，识别以下变量：

| 变量名 | 推荐值 |
| --- | --- |
| `OPENAI_BASE_URL` | `https://2api.cloud/v1` |
| `OPENAI_API_KEY` | 你的 API Key（`sk-...`） |

::: warning Base URL 末尾必须带 `/v1`
OpenAI 兼容路由都挂在 `/v1/chat/completions`、`/v1/responses` 等子路径下。少了 `/v1` 会出现 404 / `Unknown route`。
:::

### macOS / Linux

`~/.zshrc` 或 `~/.bashrc`：

```bash
export OPENAI_BASE_URL="https://2api.cloud/v1"
export OPENAI_API_KEY="sk-xxxxxxxxxxxxxxxxxxxxxx"
```

```bash
source ~/.zshrc
```

### Windows（PowerShell）

```powershell
[System.Environment]::SetEnvironmentVariable("OPENAI_BASE_URL", "https://2api.cloud/v1", "User")
[System.Environment]::SetEnvironmentVariable("OPENAI_API_KEY", "sk-xxx", "User")
```

### Windows（CMD）

```cmd
setx OPENAI_BASE_URL "https://2api.cloud/v1"
setx OPENAI_API_KEY "sk-xxxxxxxxxxxxxxxxxxxxxx"
```

## 是否需要 `OPENAI_ORG` / `OPENAI_PROJECT`

不需要。原力API 不校验 Org / Project Header，留空即可。如果你的 shell 里已经设置了它们，建议在跑 Codex 前 `unset`：

```bash
unset OPENAI_ORG
unset OPENAI_PROJECT
```

## 选择默认模型

Codex 默认模型可由参数或交互菜单切换。建议优先：

| 模型 | 用途 |
| --- | --- |
| `gpt-5.3-codex` | Codex 主力，代码任务表现好 |
| `gpt-5.4` / `gpt-5.4-mini` | 通用对话 |
| `gpt-5.5` | 更新一代通用模型 |

详见 [模型分组介绍](/token/2-group) 中各分组的 Codex 可用模型。

## 验证

```bash
codex --version
codex
```

启动后发一句 `Hello` 看是否有正常返回。

## 常见问题

### 404 `Unknown route` / `Cannot POST /chat/completions`

`OPENAI_BASE_URL` 没带 `/v1`。修正为 `https://2api.cloud/v1`。

### 报「该模型在当前分组不可用」

切换令牌的分组到 `Codex纯Plus` / `Codex纯Pro满血` / `default` 之一。

### 旧版 Codex 流式响应中断

升级到最新版：

```bash
npm install -g @openai/codex@latest
```

### 同时跑 Codex 和 Claude Code 时一方失效

两者用的环境变量互不干扰（Codex 用 `OPENAI_*`，Claude 用 `ANTHROPIC_*`）。如果失效，检查是否在 shell rc 里把同一变量重复 export 成了不同值。
