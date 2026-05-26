---
title: 绘图模型
---

# 绘图模型

原力API 支持几款常见的绘图 / 多模态生成模型，按次或按 token 计费。

## 当前可用绘图模型

来自 [模型广场](https://2api.cloud/pricing)：

| 模型 | 计费 | 协议 | 主要用途 |
| --- | --- | --- | --- |
| `gemini-3.1-flash-image` | 按次 $0.05 | OpenAI 兼容 | Gemini 出图，速度快 |
| `gpt-image-1` | 按 token（$ImageRatio = 2x） | OpenAI 兼容 | OpenAI Images 主力，质量高 |

::: info 实际可用以模型广场为准
绘图模型可能随上游变化调整。下单前请在 [模型广场](https://2api.cloud/pricing) 确认价格与可用分组。
:::

## 阅读顺序

- [Nano Banana 使用](./banana) — `gemini-3.1-flash-image`（社区昵称"香蕉"）
- [GPT Image 使用](./gpt-image) — `gpt-image-1`

## 推荐分组

| 想用什么 | 推荐分组 |
| --- | --- |
| Gemini Image | `default` / `taotao` |
| GPT Image | `default` |

详见 [模型分组介绍](/token/2-group)。

## 通用调用方式

绘图模型走 OpenAI 兼容协议（`/v1/images/generations` 或 `/v1/chat/completions` 含图像参数）：

```bash
curl https://2api.cloud/v1/images/generations \
  -H "Authorization: Bearer sk-xxx" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-image-1",
    "prompt": "一只穿着宇航服的橘猫站在火星表面，动漫风格",
    "n": 1,
    "size": "1024x1024"
  }'
```

返回的 JSON 中含图片 URL 或 base64 编码。具体参数差异见各模型子页。
