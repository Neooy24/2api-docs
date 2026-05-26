---
title: Codex 配置
---

# Codex 配置

用 CC-Switch 把 OpenAI Codex CLI 切到原力API 端点。

## 前置条件

- 已安装 [CC-Switch](./1-common#安装)
- 已安装 Codex CLI（参考 [CLI 环境与安装](/cli/1-env)）
- 在 [令牌管理](https://2api.cloud/console/token) 创建好 Key，建议分组选 `Codex纯Plus` / `Codex纯Pro满血` / `default`

## 配置步骤

1. 打开 CC-Switch，切到「Codex」Tab
2. 点击「添加配置」/「+」
3. 填写字段：

| 字段 | 推荐值 | 说明 |
| --- | --- | --- |
| 名称 | `2api-codex` | 任意 |
| API Base URL | `https://2api.cloud/v1` | **必须带 `/v1`**（Codex 走 OpenAI 兼容协议） |
| API Key | `sk-...` | 从 [令牌管理](https://2api.cloud/console/token) 复制 |
| 默认模型 | `gpt-5.3-codex` | 见下方分组建议 |

4. 保存并激活

## 选择分组建议

| 场景 | 推荐分组 | 倍率 |
| --- | --- | --- |
| Codex Plus 账户成本最低 | `Codex纯Plus` | 0.4x |
| Codex Pro 满血、不降配 | `Codex纯Pro满血` | 0.8x |
| 想同时用 GPT 其他模型 | `default` | 1.0x |

详见 [模型分组介绍](/token/2-group)。

## 验证

```bash
codex --help
```

确认 CLI 可用后启动会话：

```bash
codex
```

::: tip 注意
Codex 仅支持 OpenAI 兼容协议，Base URL 末尾必须有 `/v1`，否则会出现 404 / model not found。
:::

## 常见问题

### 报 404 或 `Unknown route`

Base URL 没加 `/v1`。改为 `https://2api.cloud/v1`。

### 报「该模型在当前分组不可用」

切换令牌的分组到 `Codex纯Plus` / `Codex纯Pro满血` / `default` 之一。

### 流式响应中断

少数老版本 Codex CLI 对 SSE 解析不稳定，升级到最新版（`npm i -g @openai/codex`）。
