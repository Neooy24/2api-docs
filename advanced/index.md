---
title: 进阶客户端
---

# 进阶客户端

CLI 之外的客户端接入方式。原力API 兼容 OpenAI、Anthropic、Gemini 三种主流协议，理论上所有支持自定义 Base URL 的客户端都能接入。

## 已配置一键导入

下列客户端已在 2api.cloud 控制台预置一键导入按钮（登录后可在控制台首页或令牌管理页找到）：

- Cherry Studio
- AionUI
- DeepChat
- Lobe Chat
- AI as Workspace
- AMA 问天
- OpenCat
- 流畅阅读
- CC Switch

点击对应按钮会唤起客户端，自动把 Base URL 与 API Key 写入。

## 手动接入指南

下面整理了几款常见客户端的手动配置步骤：

- [AionUI 接入](./aionui)
- [Claude Desktop 接入](./claude-desktop)
- [ChatGPT 客户端接 Claude Code](./chatgpt-cc)
- [DeepSeek 客户端接 Claude Code](./deepseek-cc)
- [OpenClaw 接入](./openclaw)
- [OpenCode 接入](./opencode)

## 通用约定

| 字段 | 推荐值 |
| --- | --- |
| Base URL（OpenAI 兼容） | `https://2api.cloud/v1` |
| Base URL（Anthropic） | `https://2api.cloud` |
| Base URL（Gemini 原生） | `https://2api.cloud` |
| API Key | 在 [令牌管理](https://2api.cloud/console/token) 创建 |

API Key 的分组建议参考 [模型分组介绍](/token/2-group)。
