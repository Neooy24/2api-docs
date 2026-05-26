---
title: OpenCode 接入
---

# OpenCode 接入

[OpenCode](https://github.com/sst/opencode) 是 sst 团队开源的命令行代码助手，支持多 Provider，原生兼容 OpenAI / Anthropic / Gemini 协议。

## 安装

```bash
# 方式一：npm
npm install -g opencode-ai

# 方式二：脚本安装（macOS/Linux）
curl -fsSL https://opencode.ai/install | bash
```

验证：

```bash
opencode --version
```

## 配置

OpenCode 通过 `~/.config/opencode/config.json` 或环境变量识别 Provider。原力API 推荐用 OpenAI 兼容协议接入：

### 通过环境变量

```bash
export OPENAI_BASE_URL="https://2api.cloud/v1"
export OPENAI_API_KEY="sk-xxxxxxxxxxxxxxxxxxxxxx"
```

### 通过配置文件

`~/.config/opencode/config.json`：

```json
{
  "providers": {
    "2api": {
      "type": "openai",
      "baseURL": "https://2api.cloud/v1",
      "apiKey": "sk-xxxxxxxxxxxxxxxxxxxxxx"
    }
  },
  "defaultProvider": "2api",
  "defaultModel": "claude-opus-4-7"
}
```

::: info 字段名以官方文档为准
不同版本 OpenCode 配置字段名可能调整，最新写法以 [opencode 仓库](https://github.com/sst/opencode) 为准。
:::

## 启动

```bash
opencode
```

第一次启动会询问 Provider 与模型，按 CC-Switch 或环境变量已配置的来选。

## 推荐分组

OpenCode 支持调任意模型，分组按你常用模型选：

| 主要用什么 | 推荐分组 |
| --- | --- |
| Claude 系 | `cc` / `xiaoxiao` / `Claude纯max满血` |
| GPT 系 | `default` |
| 多种混用 | `default` |

详见 [模型分组介绍](/token/2-group)。

## 常见问题

### 模型列表里看不到 Claude

OpenCode 会从 Provider 拉模型列表。如果你 Key 的分组没暴露 Claude 模型，列表里就不会显示。换分组或在配置文件里手动指定模型 ID。

### 报「Unsupported provider」

检查 `config.json` 的 `type` 字段是否是 `openai`（OpenCode 不识别 `original-api` 这种自定义类型）。

### 与 Claude Code 体验对比

OpenCode 的会话工作流接近 Claude Code，但生态更多样（支持 Anthropic / OpenAI / Gemini 三协议切换）。如果你已经习惯 Claude Code，可以保留 Claude Code 跑 Anthropic，再用 OpenCode 跑其他厂商模型。
