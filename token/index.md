---
title: 模型分组介绍
---

# 模型分组介绍

原力API 通过「**令牌分组**」管理不同模型集合，每个令牌创建时绑定一个分组，决定它能调用哪些模型，以及调用时的计费倍率。

## 分组与计费的关系

```
账号余额 (USD)
   ├── 令牌 A (分组 X) → 调用模型 M
   │                      ↓
   │   实际扣费 = 模型基础倍率 × 输入/输出倍率 × 分组倍率 × Token 数
   └── 令牌 B (分组 Y) → 同样模型 M 但分组倍率不同，价格不同
```

- **分组倍率**：分组层面的整体折扣或溢价（详见下表）
- **模型基础倍率**：每个模型自身的基础单价（详见 [模型广场](https://2api.cloud/pricing)）
- **输入 / 输出 / 缓存倍率**：单次调用按输入 token、输出 token、缓存命中分别计算

## 分组速览

| 分组 | 倍率 | 模型数 | 定位 |
| --- | --- | --- | --- |
| `default` | **1.0x** | 22 | 默认分组，模型最全（含 Gemini、GPT、Grok） |
| `xiaoxiao` | **0.15x** | 11 | 全站最低价 Claude 套餐 |
| `bluefuture` | **0.3x** | 11 | 低价 Claude 套餐 |
| `Codex纯Plus` | **0.4x** | – | Codex Plus 账户专用 |
| `channel_0_5` | **0.5x** | – | 半价渠道（特定模型） |
| `taotao` | **0.5x** | 12 | 中低价 Claude + 绘图 |
| `1487888887` | **0.6x** | 11 | 渠道商专属 |
| `ClaudeKiro` | **0.8x** | 11 | Claude（建议 Kiro 客户端使用） |
| `CursoCaude` | **0.8x** | 1 | 仅 Claude Haiku，适合 Cursor |
| `Codex纯Pro满血` | **0.8x** | – | Codex Pro 账户专用 |
| `AwsClaude` | **1.2x** | – | AWS Bedrock 满血，不限制客户端 |
| `cc` | **1.5x** | 11 | Claude Code 通用 |
| `dockerqi` | **1.7x** | 8 | 高质量 Claude 渠道 |
| `Claude纯max满血` | **1.8x** | 8 | 顶配 Claude Max，建议 Claude 客户端使用 |

::: tip 倍率读法
倍率 < 1 表示打折，倍率 > 1 表示溢价。例如 `xiaoxiao` 分组对所有模型都按 **15%** 单价收费，`Claude纯max满血` 按 **180%** 收费但渠道质量更高。

部分分组（标注 `–` 的）目前在 [模型广场](https://2api.cloud/pricing) 上未公开列出可调用模型，可能是私有渠道或仅特定用户可见。
:::

## 阅读顺序

- [模型广场使用说明](./1-intro) — 在控制台查看每个分组下支持的模型
- [令牌分组介绍](./2-group) — 各分组详细介绍与选择建议

## 选择建议

- **新手 / 临时调用**：用 `default`，模型最全，倍率 1.0x，价格透明
- **追求最低价 Claude**：`xiaoxiao` (0.15x) 或 `bluefuture` (0.3x)
- **生产环境追求稳定**：`Claude纯max满血` (1.8x) 或 `AwsClaude` (1.2x)
- **专门跑 Codex**：`Codex纯Pro满血` 或 `Codex纯Plus`
- **专门跑 Cursor**：`CursoCaude`（仅 Haiku）

::: warning 选错分组的常见症状
- 调用时报「模型不存在」或 `model not found`
- 接入 Claude Code / Codex / Gemini 时连接成功但返回空响应
- 模型可调用但回复明显异常

遇到上述情况，先回到「令牌管理」检查令牌的分组是否选对。
:::
