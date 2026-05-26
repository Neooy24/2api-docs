---
title: Claude Code 配置
---

# Claude Code 配置

通过环境变量手动把 Claude Code 接入原力API（不使用 CC-Switch）。

## 前置条件

- 已完成 [环境与安装](./1-env)
- 已在 [令牌管理](https://2api.cloud/console/token) 创建好 Key，分组建议选 `cc` / `Claude纯max满血` / `xiaoxiao`

## 配置环境变量

Claude Code 通过两个环境变量识别端点和鉴权：

| 变量名 | 推荐值 |
| --- | --- |
| `ANTHROPIC_BASE_URL` | `https://2api.cloud` |
| `ANTHROPIC_AUTH_TOKEN` | 你的 API Key（`sk-...`） |

::: info `ANTHROPIC_API_KEY` vs `ANTHROPIC_AUTH_TOKEN`
Claude Code 同时支持这两个变量；优先级以 CLI 自身实现为准。当前实践推荐使用 `ANTHROPIC_AUTH_TOKEN`，避免与 SDK 默认读 `ANTHROPIC_API_KEY` 的逻辑冲突。
:::

### macOS / Linux（zsh / bash）

把以下两行加到 `~/.zshrc` 或 `~/.bashrc`：

```bash
export ANTHROPIC_BASE_URL="https://2api.cloud"
export ANTHROPIC_AUTH_TOKEN="sk-xxxxxxxxxxxxxxxxxxxxxx"
```

让配置立即生效：

```bash
source ~/.zshrc   # 或 source ~/.bashrc
```

### Windows（PowerShell）

```powershell
$env:ANTHROPIC_BASE_URL = "https://2api.cloud"
$env:ANTHROPIC_AUTH_TOKEN = "sk-xxxxxxxxxxxxxxxxxxxxxx"
```

永久写入用户环境变量：

```powershell
[System.Environment]::SetEnvironmentVariable("ANTHROPIC_BASE_URL", "https://2api.cloud", "User")
[System.Environment]::SetEnvironmentVariable("ANTHROPIC_AUTH_TOKEN", "sk-xxx", "User")
```

### Windows（CMD）

```cmd
setx ANTHROPIC_BASE_URL "https://2api.cloud"
setx ANTHROPIC_AUTH_TOKEN "sk-xxxxxxxxxxxxxxxxxxxxxx"
```

`setx` 设置后需要重新打开终端才能生效。

## 验证

```bash
claude --version
claude
```

第一次启动会进入对话界面。任意发一条消息看是否有正常返回。

## 选择默认模型

Claude Code 默认会使用 `claude-sonnet-4-6` / `claude-opus-4-7`。如需指定其他模型，可在 Claude Code 设置（`/model`）中切换，或通过环境变量：

```bash
export ANTHROPIC_MODEL="claude-opus-4-7"
```

## 常见问题

### 401 / `Invalid API key`

- API Key 是否带 `sk-` 前缀且复制完整
- 令牌是否被禁用 / 额度耗尽
- 是否同时设置了 `ANTHROPIC_API_KEY` 与 `ANTHROPIC_AUTH_TOKEN` 导致互相覆盖

### `model not found`

令牌分组里没有 Claude Code 默认模型。改令牌分组为 `cc` / `xiaoxiao` 等，详见 [模型分组介绍](/token/2-group)。

### Base URL 设置后还是连官方端点

- 检查 shell rc 文件是否真的 source 了
- 检查是否有更高优先级的环境（IDE 自带的环境变量、`launchd` 系统级变量）覆盖
- 终端执行 `echo $ANTHROPIC_BASE_URL` 确认值
