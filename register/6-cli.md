---
title: 配置 CLI 工具
---

# 配置 CLI 工具

原力API 兼容 OpenAI / Anthropic / Google 三种主流协议，可在命令行中接入 Claude Code、Codex、Gemini CLI 等工具。

## 基础条件

开始配置前，请先完成：

- [环境检查](./5-env)：确保 Node.js 与 npm 可用
- 创建好对应分组的 API 令牌（详见 [创建 API 令牌](./4-token) 和 [模型分组介绍](/token/)）

## API 端点

- **主站 Endpoint**：`https://2api.cloud`

::: tip OpenAI 兼容客户端需要 `/v1`
使用 OpenAI 兼容协议的工具（Codex、OpenAI SDK、Cherry Studio 等）时，请在地址末尾加 `/v1`：

```
https://2api.cloud/v1
```

Claude Code、Gemini CLI 等使用专属协议的工具按对应教程填写即可。
:::

## 推荐方式：使用 CC-Switch

我们推荐使用开源工具 [CC-Switch](https://github.com/farion1231/cc-switch) 一键完成 Claude Code、Codex、Gemini CLI 的配置切换，详见 [CC-Switch 使用](/ccswitch/)。

## 手动配置

如果你不使用 CC-Switch，可以参考以下手动配置教程：

- [Claude Code 配置](/cli/2-claude)
- [Codex 配置](/cli/3-codex)
- [Gemini 配置](/cli/4-gemini)
