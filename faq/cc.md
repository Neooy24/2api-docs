---
title: Claude Code FAQ
---

# Claude Code FAQ

## 安装与启动

### `claude: command not found`

Claude Code 没装上，或全局 npm 目录没在 `$PATH`。参考 [环境与安装](/cli/1-env)。

### 启动后卡在 "Loading..."

通常是网络访问慢导致。首先确认 [API 端点](https://2api.cloud) 可访问：

```bash
curl -I https://2api.cloud
```

返回 200 即正常。否则检查代理、DNS、防火墙。

## 鉴权与端点

### 401 / `Invalid API key`

- API Key 是否完整（带 `sk-` 前缀，无多余空格）
- 令牌是否被禁用 / 额度耗尽（[令牌管理](https://2api.cloud/console/token)）
- 是否同时设置了 `ANTHROPIC_API_KEY` 与 `ANTHROPIC_AUTH_TOKEN`，互相覆盖

### Base URL 改了还是连旧端点

- 重启终端 / IDE 重新加载环境变量
- 检查 `~/.claude/config.json` 是否写死了旧的 `baseUrl`
- 检查 `launchctl getenv ANTHROPIC_BASE_URL`（macOS）

详见 [缓存与故障排查](/cli/5-cache-fix)。

## 模型相关

### `model not found` / 模型不存在

令牌分组里没有 Claude Code 默认请求的模型。改令牌分组为含 Claude Opus / Sonnet 的分组（如 `cc` / `Claude纯max满血` / `xiaoxiao`），详见 [模型分组介绍](/token/2-group)。

### 怎么切换模型

在 Claude Code 会话中输入 `/model` 选择，或在启动前设置：

```bash
export ANTHROPIC_MODEL="claude-opus-4-7"
```

### 默认模型用的是哪个

Claude Code 不同版本默认不同，常见为 `claude-sonnet-4-6` / `claude-opus-4-7`。在原力API 这两个在 `default` / `cc` / `xiaoxiao` 等分组都可用。

## 限流与额度

### 429 `Too many requests`

短时间内调用过多触发限流。等待几秒重试，或换一个分组（不同分组的并发上限独立）。

### 调用一次扣费比预期高

Claude 系列普遍输出倍率为 `5x`（输出比输入贵 5 倍）。再叠加分组倍率，长输出会显著扣费。可以在 prompt 中要求模型简洁回答减少输出 token。

## 上下文超限

### `prompt is too long`

Claude Code 单次会话有上下文长度限制（不同模型 200K 左右）。

- 用 `/clear` 清空当前会话重启
- 把大文件拆开分多次发
- 优先选 `claude-haiku-4-5` 处理简单任务（成本低、上下文一致）

### 长会话突然变笨

Claude 在上下文接近上限时质量下降。`/clear` 重新开始，或换更高规格模型。

## 工具与权限

### Claude Code 提示需要授权某个文件 / 命令

Claude Code 默认会询问每个写操作和命令执行的权限。如果想自动允许常用命令，参考 Claude Code 官方文档的 `permissions` 设置。

### 在 IDE 内运行的 Claude Code 报权限错

部分 IDE 限制子进程能力。换到系统终端跑 `claude` 测试一次，确认是 IDE 限制还是 CLI 自身问题。
