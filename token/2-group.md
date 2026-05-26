---
title: 令牌分组介绍
---

# 令牌分组介绍

下面按倍率从低到高介绍每个分组。所有数据来自站点配置（`/api/option/` 与 `/api/pricing`），随业务调整可能变动，最终请以 [模型广场](https://2api.cloud/pricing) 实时显示为准。

## 字段说明

每张分组卡片包含：

- **分组倍率**：在模型基础倍率之上的整体折扣或溢价
- **模型清单**：该分组目前对外暴露的模型 ID
- **可用端点**：支持的协议（OpenAI 兼容 / Anthropic / Gemini）
- **建议场景**：根据倍率与模型集合给的选择建议

::: info 关于「站点描述」字段
部分分组在控制台「令牌创建」弹窗中会显示一行说明文字，下面的卡片若有这一栏即为站方提供的官方描述；没有则代表该分组未填写说明。
:::

---

## `default` — 默认分组

- **分组倍率**：`1.0x`
- **站点描述**：默认分组
- **模型数**：22 个，覆盖最广
- **包含**：Claude Opus 4.6/4.7 全系、Sonnet 4.6、Haiku 4.5、cc-4-6/4-7、Gemini 2.5/3.1、GPT 5.3-codex / 5.4 / 5.5、Grok 4.20
- **可用端点**：`openai`、`openai-response`、`anthropic`、`gemini`
- **适合**：新手 / 想统一一个 Key 调多种模型 / 临时测试不同厂商
- **不适合**：追求 Claude 极致低价（看下面带折扣的分组）

## `xiaoxiao` — 全站最低价 Claude

- **分组倍率**：`0.15x`（站内最低）
- **模型数**：11 个，Claude 全系（Opus 4.6/4.7、Sonnet 4.6、Haiku 4.5、cc-4-6/4-7）
- **可用端点**：`openai`、`anthropic`
- **适合**：大量跑 Claude Code、Codex 适配、批量任务，对成本敏感
- **注意**：低价分组通常意味着渠道并发或稳定性会有取舍，重要任务建议同时配一个高倍率分组的备份令牌

## `bluefuture` — 低价 Claude 套餐

- **分组倍率**：`0.3x`
- **模型数**：11 个 Claude（与 `xiaoxiao` 相同列表）
- **可用端点**：`openai`、`anthropic`
- **适合**：日常 Claude Code 使用，价格在 `xiaoxiao` 与正价之间，稳定性更平衡
- **不适合**：需要 GPT / Gemini / Grok 的场景（本组只有 Claude）

## `Codex纯Plus` — Codex Plus 账户专用

- **分组倍率**：`0.4x`
- **站点描述**：Codex纯Plus
- **模型清单**：模型广场未公开列出，通常只暴露 `gpt-5.3-codex` 等 Codex 系模型
- **适合**：用 OpenAI Codex CLI、且对成本敏感
- **不适合**：调 Claude / Gemini

## `channel_0_5` — 半价渠道

- **分组倍率**：`0.5x`
- **模型清单**：模型广场未公开列出，可能仅特定渠道开放
- **适合**：站方指定使用此分组时
- **不适合**：自行选择新手分组（首选 `default` 或带描述的分组）

## `taotao` — 中低价 Claude + 绘图

- **分组倍率**：`0.5x`
- **模型数**：12 个，Claude 全系 + `gemini-3.1-flash-image` 绘图
- **可用端点**：`openai`、`anthropic`
- **适合**：既要跑 Claude 又偶尔做图的用户
- **不适合**：需要 GPT 文本模型

## `1487888887` — 渠道商专属

- **分组倍率**：`0.6x`
- **站点描述**：（无）
- **模型数**：11 个 Claude
- **可用端点**：`openai`、`anthropic`
- **适合**：站方指定的特定渠道用户
- **说明**：默认不向普通用户开放，按需联系客服

## `ClaudeKiro` — 适配 Kiro 客户端

- **分组倍率**：`0.8x`
- **站点描述**：ClaudeKiro
- **模型数**：11 个 Claude
- **可用端点**：`openai`、`anthropic`
- **适合**：使用 Kiro 等 IDE 客户端跑 Claude Code 的用户
- **不适合**：调 GPT / Gemini

## `CursoCaude` — Cursor 专用 Haiku

- **分组倍率**：`0.8x`
- **站点描述**：CursoCaude
- **模型数**：1 个，仅 `claude-haiku-4-5-20251001`
- **可用端点**：`openai`、`anthropic`
- **适合**：在 Cursor 里把"小模型补全"切成 Haiku 的场景
- **不适合**：需要 Opus / Sonnet 的复杂任务

## `Codex纯Pro满血` — Codex Pro 账户专用

- **分组倍率**：`0.8x`
- **站点描述**：Codex纯Pro满血
- **模型清单**：模型广场未公开列出，通常对应 OpenAI Pro 账户的 Codex 模型
- **适合**：使用 Codex 高配（满血）模型且不愿降配的用户
- **不适合**：成本敏感（同样是 Codex 推荐看 `Codex纯Plus`）

## `AwsClaude` — AWS Bedrock 满血

- **分组倍率**：`1.2x`
- **站点描述**：AwsClaude满血，不限制客户端
- **模型清单**：模型广场未公开列出，对应 AWS Bedrock 通道的 Claude 满血模型
- **适合**：对客户端限制敏感、或需要更高可用性的生产场景
- **不适合**：极致省成本（看 `xiaoxiao` / `bluefuture`）

## `cc` — Claude Code 通用

- **分组倍率**：`1.5x`
- **模型数**：11 个 Claude
- **可用端点**：`openai`、`anthropic`
- **适合**：使用 Claude Code、对调用质量要求高
- **不适合**：成本敏感

## `dockerqi` — 高质量 Claude 渠道

- **分组倍率**：`1.7x`
- **模型数**：8 个 Claude（Opus 4.6/4.7、Sonnet 4.5/4.6、Haiku 4.5、cc-4-6）
- **可用端点**：`openai`、`anthropic`
- **适合**：对调用稳定性、并发表现要求严苛
- **不适合**：成本敏感

## `Claude纯max满血` — 顶配 Claude Max

- **分组倍率**：`1.8x`（全站最高）
- **站点描述**：Claude纯max满血，建议Claude客户端使用
- **模型数**：8 个，主打 Opus 4.6/4.7 + Sonnet 4.5/4.6 + Haiku 4.5 + cc-4-6
- **可用端点**：`openai`、`openai-response`、`anthropic`
- **适合**：追求最高调用质量、长上下文连贯性，建议配合 Claude 官方客户端使用
- **不适合**：成本敏感场景

---

## 快速选择速查

| 你的需求 | 推荐分组 |
| --- | --- |
| 第一次用，想试各种模型 | `default` |
| 主要跑 Claude Code，省钱 | `xiaoxiao` (0.15x) → `bluefuture` (0.3x) |
| 主要跑 Claude Code，要稳 | `cc` (1.5x) → `Claude纯max满血` (1.8x) |
| 跑 Cursor 补全 | `CursoCaude` |
| 跑 OpenAI Codex CLI | `Codex纯Plus` (0.4x) → `Codex纯Pro满血` (0.8x) |
| 需要 Gemini / GPT / Grok | `default` 或 `taotao`（含绘图） |
| 生产环境不想被客户端限制 | `AwsClaude` |

::: tip 同时使用多个分组
你可以在一个账号下创建多个不同分组的令牌，按场景在 CLI 工具里切换。例如：
- `cc-prod`（分组 `Claude纯max满血`）跑生产
- `cc-dev` （分组 `xiaoxiao`）跑实验

[CC-Switch](/ccswitch/) 工具能让多分组切换更顺手。
:::
