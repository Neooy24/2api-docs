---
title: Gemini 配置
---

# Gemini 配置

通过环境变量手动把 Gemini CLI 接入原力API（不使用 CC-Switch）。

## 前置条件

- 已完成 [环境与安装](./1-env)
- 已在 [令牌管理](https://2api.cloud/console/token) 创建好 Key，分组建议选 `default` / `taotao`

## 协议选择

Gemini CLI 支持两种调用方式：

| 协议 | Base URL | 备注 |
| --- | --- | --- |
| 原生 Gemini 协议 | `https://2api.cloud` | 推荐，对应 `models.generateContent` 路由 |
| OpenAI 兼容协议 | `https://2api.cloud/v1` | 用 OpenAI Chat Completions 调 Gemini 模型 |

下面分别给出两种配置方式。

## 方式一：原生 Gemini 协议

### 环境变量

| 变量名 | 推荐值 |
| --- | --- |
| `GOOGLE_GENERATIVE_AI_API_KEY` | 你的 API Key（`sk-...`） |
| `GEMINI_API_KEY` | 同上（部分版本读这个） |
| `GOOGLE_GEMINI_BASE_URL` | `https://2api.cloud` |

::: info 变量名以 CLI 版本为准
不同 Gemini CLI 版本读取的环境变量名不一致，常见的有 `GOOGLE_API_KEY` / `GEMINI_API_KEY` / `GOOGLE_GENERATIVE_AI_API_KEY`。最稳的做法是三个都设上同一个值。
:::

### macOS / Linux

```bash
export GEMINI_API_KEY="sk-xxxxxxxxxxxxxxxxxxxxxx"
export GOOGLE_API_KEY="sk-xxxxxxxxxxxxxxxxxxxxxx"
export GOOGLE_GENERATIVE_AI_API_KEY="sk-xxxxxxxxxxxxxxxxxxxxxx"
export GOOGLE_GEMINI_BASE_URL="https://2api.cloud"
```

### Windows（PowerShell）

```powershell
[System.Environment]::SetEnvironmentVariable("GEMINI_API_KEY", "sk-xxx", "User")
[System.Environment]::SetEnvironmentVariable("GOOGLE_API_KEY", "sk-xxx", "User")
[System.Environment]::SetEnvironmentVariable("GOOGLE_GEMINI_BASE_URL", "https://2api.cloud", "User")
```

## 方式二：OpenAI 兼容协议

如果你的工具不支持自定义 Gemini Base URL，可以走 OpenAI 兼容路由：

```bash
export OPENAI_BASE_URL="https://2api.cloud/v1"
export OPENAI_API_KEY="sk-xxxxxxxxxxxxxxxxxxxxxx"
```

然后把模型名指定为 Gemini 系列（如 `gemini-3.1-pro-high`）即可。

## 是否需要 GCP Project ID

不需要。原力API 不校验 GCP Project，CLI 提示 Project ID 时填任意字符串（如 `2api`）或留空。

## 选择默认模型

| 模型 | 用途 |
| --- | --- |
| `gemini-3.1-pro-high` | 主力推理 |
| `gemini-3.1-pro-preview` | 预览版 |
| `gemini-2.5-pro` | 上一代通用 |
| `gemini-2.5-flash` | 快速响应 |
| `gemini-3.1-flash-image` | 绘图（按次 $0.05） |

详见 [模型分组介绍](/token/2-group) 中 `default` / `taotao` 分组的可用 Gemini 模型。

## 验证

```bash
gemini --version
gemini "Hello, who are you?"
```

## 常见问题

### 报「Project ID required」

填任意字符串（例如 `2api`），或在配置文件中删除该字段。

### 报「unsupported model」

部分 Gemini 模型仅在原生协议下可用，如果用 OpenAI 兼容协议遇到此错，改回原生协议（[方式一](#方式一-原生-gemini-协议)）。

### 流式输出乱码

确认终端字符集是 UTF-8。Windows CMD 可执行 `chcp 65001` 切换。
