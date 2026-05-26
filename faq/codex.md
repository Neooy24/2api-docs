---
title: Codex FAQ
---

# Codex FAQ

## 安装与启动

### `codex: command not found`

Codex CLI 没装上或全局 npm 目录没在 `$PATH`。参考 [环境与安装](/cli/1-env)。

### 启动后无响应

Base URL 配置错或网络不通。先用 `curl` 测试：

```bash
curl -H "Authorization: Bearer sk-xxx" https://2api.cloud/v1/models | head -c 500
```

返回模型列表 JSON 即正常。

## 端点配置

### 404 `Unknown route` / `Cannot POST /chat/completions`

`OPENAI_BASE_URL` 末尾少了 `/v1`。改为：

```bash
export OPENAI_BASE_URL="https://2api.cloud/v1"
```

### 401 `Invalid API key`

- 检查 `OPENAI_API_KEY` 是否带 `sk-` 前缀且完整
- 是否在多处 export 同名变量被覆盖
- 是否设置了 `OPENAI_ORG` / `OPENAI_PROJECT` 导致请求头额外校验

详见 [缓存与故障排查](/cli/5-cache-fix)。

## 模型相关

### `该模型在当前分组不可用`

令牌分组与请求模型不匹配。Codex 默认会用 `gpt-5.3-codex` 或类似 Codex 模型，需要 `Codex纯Plus` / `Codex纯Pro满血` / `default` 分组。

### 想换模型怎么办

Codex 启动时可加参数指定模型：

```bash
codex --model gpt-5.4
```

或在配置中设默认。可用模型列表见 [模型广场](https://2api.cloud/pricing)。

## 流式与响应

### 输出中断 / 流式数据丢失

升级到最新 Codex CLI：

```bash
npm install -g @openai/codex@latest
```

老版本对 SSE 解析有 bug。

### 响应明显比官方慢

不同分组走不同上游渠道，速度有差异。换分组（如从 `Codex纯Plus` 换到 `Codex纯Pro满血`）测试。

## 工具与代码生成

### Codex 写出来的代码总是不完整

输出被截断。可以：

- 在 prompt 中明确要求"完整代码不省略"
- 减少 prompt 中的上下文，把更多 token 留给输出
- 切换到 `gpt-5.5` / `claude-opus-4-7` 等长输出友好的模型

### 想让 Codex 执行命令

Codex CLI 在交互模式下会请求执行 shell 命令，按提示授权即可。详见 Codex 官方文档的 `auto-approve` 选项。
