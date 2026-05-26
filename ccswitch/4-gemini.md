---
title: Gemini 配置
---

# Gemini 配置

用 CC-Switch 把 Gemini CLI 切到原力API 端点。

## 前置条件

- 已安装 [CC-Switch](./1-common#安装)
- 已安装 Gemini CLI（参考 [CLI 环境与安装](/cli/1-env)）
- 在 [令牌管理](https://2api.cloud/console/token) 创建好 Key，建议分组选 `default` / `taotao`

## 配置步骤

1. 打开 CC-Switch，切到「Gemini」Tab
2. 点击「添加配置」/「+」
3. 填写字段：

| 字段 | 推荐值 | 说明 |
| --- | --- | --- |
| 名称 | `2api-gemini` | 任意 |
| API Base URL | `https://2api.cloud` | 走 Gemini 协议时无需 `/v1` |
| API Key | `sk-...` | 从 [令牌管理](https://2api.cloud/console/token) 复制 |
| 默认模型 | `gemini-3.1-pro-high` | 见下方分组建议 |

4. 保存并激活

## 选择分组建议

| 场景 | 推荐分组 | 可用 Gemini 模型 |
| --- | --- | --- |
| 通用，全模型可用 | `default` (1.0x) | 2.5-flash / 2.5-pro / 3.1-pro / 3.1-pro-high / 3.1-pro-low / 3.1-pro-preview / 3.1-flash-image |
| 含 Gemini + 绘图 + Claude | `taotao` (0.5x) | 3.1-flash-image（绘图） |

详见 [模型分组介绍](/token/2-group)。

## 验证

```bash
gemini --help
gemini "Hello"
```

::: tip 协议选择
Gemini CLI 支持两种协议：
- **原生 Gemini 协议**：Base URL 用 `https://2api.cloud`
- **OpenAI 兼容协议**：Base URL 用 `https://2api.cloud/v1`

CC-Switch 默认按原生协议配置；如果你切到 OpenAI 兼容模式，记得把 `/v1` 加上。
:::

## 常见问题

### 报「Project ID required」

部分 Gemini CLI 版本会要求 GCP Project ID。原力API 不需要真实的 GCP Project，可在 CC-Switch 中把 Project ID 字段填为任意字符串（如 `2api`），或在 `~/.gemini/settings.json` 中删除该字段。

### 调用 `gemini-3.1-pro-low` 报错

`gemini-3.1-pro-low` 是按次计费模型（$0.04 / 次）。某些 CLI 不支持按次计费模型，建议改用 `gemini-3.1-pro-high` 或 `gemini-3.1-pro-preview`。

### 绘图模型如何使用

`gemini-3.1-flash-image` 是绘图模型（$0.05 / 张），需用支持图像生成的客户端调用。详见 [绘图模型](/paint/)。
