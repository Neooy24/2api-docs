---
title: CLI 配置教程
---

# CLI 配置教程

不使用 CC-Switch 时的手动配置方式：直接修改 CLI 工具的环境变量或配置文件，把端点和 Key 指向原力API。

## 适用场景

- 服务器 / Docker / CI 环境，没有 GUI
- 想精细控制配置文件位置
- 排查 CC-Switch 改了什么配置

如果你只是日常使用，更推荐 [CC-Switch](/ccswitch/) 一键切换。

## 阅读顺序

1. [环境与安装](./1-env) — 安装 Node.js、Claude Code、Codex、Gemini CLI
2. [Claude Code 配置](./2-claude) — Anthropic 协议端点配置
3. [Codex 配置](./3-codex) — OpenAI 兼容协议端点配置
4. [Gemini 配置](./4-gemini) — Gemini 协议端点配置
5. [缓存与故障排查](./5-cache-fix) — 配置不生效、缓存失效等

## 通用约定

| 协议 | Base URL | 适用 CLI |
| --- | --- | --- |
| Anthropic | `https://2api.cloud` | Claude Code、Claude Desktop |
| OpenAI 兼容 | `https://2api.cloud/v1` | Codex、OpenAI SDK、Cherry Studio 等 |
| Gemini | `https://2api.cloud` | Gemini CLI（原生协议） |

API Key 统一从 [令牌管理](https://2api.cloud/console/token) 创建后使用。
