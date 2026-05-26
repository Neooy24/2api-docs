---
title: ChatGPT 客户端接 Claude Code
---

# ChatGPT 客户端接 Claude Code

在 OpenAI ChatGPT 兼容客户端里调用 Claude 模型的接入方式。原力API 把 Claude 模型同时暴露在 OpenAI 兼容协议下，所以任何"看起来像 ChatGPT"的客户端都可以直接选 `claude-*` 系列模型对话。

## 适用客户端

支持自定义 OpenAI Base URL 的客户端，例如：

- ChatGPT-Next-Web
- NextChat
- Open WebUI
- ChatBox
- 任何"OpenAI 兼容"模式的工具

## 配置步骤

1. 打开客户端设置
2. 找到「OpenAI 接口设置」/「自定义端点」
3. 填写：

| 字段 | 值 |
| --- | --- |
| Base URL / API Endpoint | `https://2api.cloud/v1` |
| API Key | 在 [令牌管理](https://2api.cloud/console/token) 创建 |
| 默认模型 | `claude-opus-4-7` / `claude-sonnet-4-6` 等 |

4. 保存

## 推荐分组

| 想用什么 | 推荐分组 |
| --- | --- |
| Claude 系全开 | `cc` / `Claude纯max满血` |
| 省钱跑 Claude | `xiaoxiao` (0.15x) / `bluefuture` (0.3x) |
| 同时用 GPT + Claude | `default` |

详见 [模型分组介绍](/token/2-group)。

## 常见问题

### 模型列表只显示 GPT，不显示 Claude

部分客户端会从 `/v1/models` 拉取，但默认只展示已知 OpenAI 模型。在客户端的「自定义模型」里手动添加 `claude-opus-4-7` 等模型 ID。

### 调用 Claude 模型报错 / 输出异常

OpenAI 兼容协议下的 Claude 模型，部分高级特性（系统提示分段、tool_use）可能与原生 Anthropic 协议有差异。如果遇到问题，建议改用 [Claude Code](/cli/2-claude) 或其他原生 Anthropic 客户端。

### 想用 Claude 但客户端只支持 OpenAI 协议

完全可以。原力API 在 OpenAI 协议下把 Claude 模型映射成 `chat.completions` 接口，对客户端透明。
