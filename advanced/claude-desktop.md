---
title: Claude Desktop 接入
---

# Claude Desktop 接入

::: warning 官方版不支持自定义 Endpoint
Anthropic 官方 Claude Desktop 应用**不支持**修改 Base URL，无法直接接入第三方端点。要在桌面端使用原力API，需要走以下两条路之一。
:::

## 方案 A：用第三方包装客户端（推荐）

使用兼容 Anthropic 协议、且支持自定义 Base URL 的第三方桌面客户端，例如：

- [Claude Code](/cli/2-claude)（CLI）
- [Cherry Studio](https://cherry-ai.com)（已在控制台预置一键导入）
- [LobeChat](https://chat-preview.lobehub.com)（已在控制台预置一键导入）
- 其他支持 Anthropic Provider 自定义端点的客户端

这类客户端在设置里直接填：

| 字段 | 值 |
| --- | --- |
| Base URL | `https://2api.cloud` |
| API Key | 你的 `sk-...` |
| Model | `claude-sonnet-4-6` 或 `claude-opus-4-7` |

## 方案 B：劫持 hosts 把官方域名指过来

::: warning 不推荐
此方案可能违反 Anthropic 服务条款，且会破坏官方客户端正常更新与登录流程。仅在你完全清楚后果时使用。原力API 不为此提供官方支持。
:::

总体思路：把官方客户端的请求域名通过本机 hosts 文件指向 `2api.cloud` 的 IP。但 Claude Desktop 启用了证书锁定（Certificate Pinning），简单改 hosts 通常会因为 TLS 验证失败而拒连。绕过证书锁定属于客户端逆向范畴，风险大且收益低，**强烈建议改用方案 A**。

## 推荐分组

| 场景 | 推荐分组 |
| --- | --- |
| 日常对话省钱 | `xiaoxiao` (0.15x) / `bluefuture` (0.3x) |
| 生产 / 重要任务 | `Claude纯max满血` (1.8x) |

详见 [模型分组介绍](/token/2-group)。

## 常见问题

### 第三方客户端登录后看不到模型列表

API Key 对应的令牌分组里模型未暴露。换分组或在客户端里手动指定模型 ID（如 `claude-opus-4-7`）。

### 想要"原汁原味"的 Claude Desktop UI

目前没有开箱即用的解决方案。建议尝试 Cherry Studio / LobeChat，UI 体验已经很接近。
