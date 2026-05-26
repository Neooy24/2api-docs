---
title: 在 Claude Code 里使用 DeepSeek 模型
---

# 在 Claude Code 里使用 DeepSeek 模型

Claude Code 默认走 Anthropic 协议，而 DeepSeek 模型走 OpenAI 兼容协议。在 Claude Code 里直接调 DeepSeek 不可行，需要用一个适配层把 Claude Code 的请求转换成 OpenAI 协议。

## 思路概述

```
Claude Code (Anthropic 协议)
        ↓
   适配器 / Proxy
        ↓
原力API (OpenAI 兼容路由)
        ↓
   DeepSeek 模型
```

## 方案 A：用 OpenAI 协议客户端代替 Claude Code

如果只是想用 DeepSeek 写代码，不一定非要 Claude Code 这个 UI。直接换支持 OpenAI 协议的代码助手：

- [ChatGPT 客户端接 Claude Code](./chatgpt-cc) 中列举的客户端
- [OpenCode 接入](./opencode) — 类似 Claude Code 的命令行体验，原生支持 OpenAI 协议
- [Codex 配置](/cli/3-codex) — 改默认模型为 `deepseek-chat` / `deepseek-reasoner`

这是最干净的方式。

## 方案 B：用第三方 Anthropic→OpenAI 转换 Proxy

社区有一些把 Anthropic 协议请求转成 OpenAI 协议的开源代理（如 `claude-bridge`、`anthropic-proxy`）。本机起一个代理，把 Claude Code 的 `ANTHROPIC_BASE_URL` 指向本地代理，代理再转发到原力API 的 `/v1` 路由请求 DeepSeek。

::: info 本节细节按你站推荐方案补充
告诉我你站推荐的具体代理项目（GitHub 链接 + 启动命令），这一节我可以写成完整步骤。
:::

## DeepSeek 可用模型

原力API 当前在 `default` 分组下提供：

- `deepseek-chat`
- `deepseek-coder`
- `deepseek-reasoner`
- `deepseek-v4-flash`
- `deepseek-v4-pro`
- `deepseek-ai/DeepSeek-R1` / `DeepSeek-V3.1` 等

详见 [模型广场](https://2api.cloud/pricing)。

## 推荐分组

| 想用什么 | 推荐分组 |
| --- | --- |
| DeepSeek 全模型 | `default` |

如果其他分组也开放 DeepSeek，会在 [模型广场](https://2api.cloud/pricing) 中显示。

## 常见问题

### 在原生 Claude Code 里直接填 DeepSeek 模型 ID 行不行

不行。Claude Code 校验响应是 Anthropic 协议格式，DeepSeek 返回的是 OpenAI 格式，结构不同。

### 想要 Claude Code 一样的工作流但用 DeepSeek

试试 [OpenCode](./opencode) 或社区提供的 `aider` 类工具，原生支持 OpenAI 协议下的 DeepSeek。
