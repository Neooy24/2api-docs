---
title: Gemini FAQ
---

# Gemini FAQ

## 安装与启动

### `gemini: command not found`

Gemini CLI 没装上或全局 npm 目录没在 `$PATH`。参考 [环境与安装](/cli/1-env)。

### 启动后报「Project ID required」

原力API 不需要真实 GCP Project，填任意字符串（如 `2api`）或在 `~/.gemini/settings.json` 中删除该字段。

## 端点与协议

### 报「未找到模型」/「unsupported model」

部分 Gemini 模型仅在原生协议下可用，OpenAI 兼容协议下未暴露。改回原生协议（详见 [Gemini 配置 → 方式一](/cli/4-gemini#方式一-原生-gemini-协议)）。

### 不知道用哪个 Base URL

| 客户端类型 | Base URL |
| --- | --- |
| Gemini CLI（原生协议） | `https://2api.cloud` |
| OpenAI 兼容工具 | `https://2api.cloud/v1` |

详见 [Gemini 配置](/cli/4-gemini)。

## 鉴权

### 401 `API key not valid`

- API Key 是否完整带 `sk-` 前缀
- 是否同时设置了 `GEMINI_API_KEY` / `GOOGLE_API_KEY` / `GOOGLE_GENERATIVE_AI_API_KEY`，但值不一致

最稳的做法是三个变量都设成同一个值。

## 模型相关

### `gemini-3.1-pro-low` 调用报错

`gemini-3.1-pro-low` 是按次计费模型（$0.04 / 次）。某些 CLI 不支持按次计费模型，建议改用 `gemini-3.1-pro-high` 或 `gemini-3.1-pro-preview`。

### 想用 Gemini 绘图

`gemini-3.1-flash-image` 是绘图模型（按次 $0.05），需要支持图像生成的客户端调用。详见 [绘图模型](/paint/)。

### 长上下文表现下降

Gemini 长上下文（百万 token 级别）名义上支持，但实际接近上限时质量明显下降。建议：

- 控制 prompt 在 100K token 以内
- 大文档先用其他工具做摘要再喂给 Gemini

## 流式与响应

### 流式输出乱码

确认终端字符集是 UTF-8：

- macOS / Linux：`echo $LANG`，应包含 `UTF-8`
- Windows CMD：`chcp 65001`

### 响应慢

Gemini 不同分组走不同上游通道。`default` 是统一通道，`taotao` 偏低价但响应可能稍慢。生产环境建议优先 `default`。
