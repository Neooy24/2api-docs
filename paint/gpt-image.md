---
title: GPT Image 使用
---

# GPT Image 使用

`gpt-image-1` 是 OpenAI 主力图像生成模型。原力API 配置：

- 模型 ID：`gpt-image-1`
- 计费：按 token，`ImageRatio = 2x`、`CompletionRatio = 8x`
- 协议：OpenAI 兼容
- 可用分组：见 [模型广场](https://2api.cloud/pricing)

## 调用方式

### cURL

```bash
curl https://2api.cloud/v1/images/generations \
  -H "Authorization: Bearer sk-xxx" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-image-1",
    "prompt": "一杯热气腾腾的咖啡，木桌，柔和晨光，纪实摄影风格",
    "n": 1,
    "size": "1024x1024",
    "quality": "high"
  }'
```

### Python (OpenAI SDK)

```python
from openai import OpenAI
import base64, pathlib

client = OpenAI(
    base_url="https://2api.cloud/v1",
    api_key="sk-xxxxxxxxxxxxxxxxxxxxxx",
)

resp = client.images.generate(
    model="gpt-image-1",
    prompt="一杯热气腾腾的咖啡，木桌，柔和晨光，纪实摄影风格",
    n=1,
    size="1024x1024",
    quality="high",
)

# 返回可能是 url 或 b64_json
img = resp.data[0]
if img.url:
    print("URL:", img.url)
else:
    pathlib.Path("output.png").write_bytes(base64.b64decode(img.b64_json))
```

## 参数说明

| 参数 | 说明 |
| --- | --- |
| `prompt` | 文字描述 |
| `n` | 生成数量 |
| `size` | `1024x1024` / `1024x1792` / `1792x1024` |
| `quality` | `low` / `medium` / `high`（影响 token 用量与价格） |
| `background` | `auto` / `transparent`（透明背景，仅部分场景支持） |
| `response_format` | `url` 或 `b64_json` |

## 与 Nano Banana 对比

| 维度 | `gpt-image-1` | `gemini-3.1-flash-image` |
| --- | --- | --- |
| 计费方式 | 按 token | 按次 $0.05 |
| 单张成本 | 视 quality / size 而定，约 $0.05-0.20 | 固定 $0.05 |
| 写实质感 | 强 | 中等偏快 |
| 中文 prompt | 友好 | 友好 |
| 出图速度 | 中 | 快 |

简单粗暴的选法：

- **预算紧 / 出量大**：`gemini-3.1-flash-image`
- **追求质量**：`gpt-image-1`，把 `quality` 设为 `high`

## 常见问题

### 调用返回 `b64_json` 而不是 URL

`response_format: "b64_json"` 时返回 base64。客户端解码后保存为图片文件。如果想固定拿 URL，传 `"response_format": "url"`。

### 生成图被打码 / 模糊 / 内容审核拒绝

prompt 触发了 OpenAI 内容策略。换更中性的描述重试。

### 想用 `dall-e-3`

`dall-e-3` 是上一代模型。如果 [模型广场](https://2api.cloud/pricing) 中可见，调用方式与 `gpt-image-1` 类似，把 `model` 改为 `dall-e-3` 即可；不可见则当前未提供。
