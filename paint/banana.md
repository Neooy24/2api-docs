---
title: Nano Banana 使用
---

# Nano Banana 使用

"Nano Banana" 是社区对 Google **Gemini Flash Image** 系列绘图模型的昵称。原力API 当前提供：

- 模型 ID：`gemini-3.1-flash-image`
- 计费：**按次 $0.05 / 张**
- 协议：OpenAI 兼容
- 可用分组：`default` / `taotao`（详见 [模型广场](https://2api.cloud/pricing)）

## 调用方式

### cURL

```bash
curl https://2api.cloud/v1/images/generations \
  -H "Authorization: Bearer sk-xxx" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-3.1-flash-image",
    "prompt": "霓虹光下的赛博朋克城市街道，雨夜，电影感",
    "n": 1,
    "size": "1024x1024"
  }'
```

返回示例：

```json
{
  "created": 1779600000,
  "data": [
    { "url": "https://..." }
  ]
}
```

### Python (OpenAI SDK)

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://2api.cloud/v1",
    api_key="sk-xxxxxxxxxxxxxxxxxxxxxx",
)

resp = client.images.generate(
    model="gemini-3.1-flash-image",
    prompt="霓虹光下的赛博朋克城市街道，雨夜，电影感",
    n=1,
    size="1024x1024",
)
print(resp.data[0].url)
```

## 参数说明

| 参数 | 说明 |
| --- | --- |
| `prompt` | 文字描述，建议中文 / 英文都可 |
| `n` | 生成数量（按次计费，每张独立扣费） |
| `size` | 生成尺寸，常见 `512x512` / `1024x1024` / `1024x1792` |
| `quality` | 部分客户端支持，原力API 透传给上游 |

## Prompt 写作建议

- **主体 + 风格 + 光线 + 视角**：例如 "一只柴犬，皮克斯 3D 渲染风格，柔和侧光，俯视特写"
- **加修饰词**：`电影感`、`高细节`、`8K`、`摄影风格`、`极简`
- **避免长句**：模型对短语的响应通常比一大段叙述更稳定
- **想风格统一**：把同一组关键词写在多次 prompt 的开头

## 常见问题

### 报「按次计费模型不支持当前接口」

部分客户端仅支持按 token 计费。换用支持 OpenAI Images API 的客户端（Cherry Studio / 自写脚本），或改用 [GPT Image](./gpt-image)。

### 生成的图片链接打不开

返回的 URL 通常带签名时效。下载下来本地保存：

```bash
curl -o output.png "https://..."
```

### 想做图生图（Image-to-Image）

`gemini-3.1-flash-image` 当前主要支持文本生图。图生图能力以上游为准，部分版本支持在 prompt 中传入图片 URL，请实测确认。
