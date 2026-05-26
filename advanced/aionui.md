---
title: AionUI 接入
---

# AionUI 接入

[AionUI](https://github.com/iflow-ai/aionui) 是一款本地 AI 客户端，支持通过 deeplink 一键导入 Provider。

## 一键导入（推荐）

1. 登录 [2api.cloud](https://2api.cloud) 控制台
2. 在「令牌管理」或控制台首页找到 **AionUI** 一键导入按钮
3. 点击后浏览器会唤起 AionUI（前提是已安装），自动写入 Base URL 与 API Key

::: tip 协议格式
原力API 给 AionUI 的导入参数对应客户端形如：

```
aionui://provider/add?v=1&data={aionuiConfig}
```

`{aionuiConfig}` 由站点自动生成，包含端点和 Key。
:::

## 手动接入

如果一键导入失败：

1. 打开 AionUI → Settings → Providers → Add
2. 填写：
   - **Provider Type**：OpenAI Compatible
   - **Base URL**：`https://2api.cloud/v1`
   - **API Key**：你在 [令牌管理](https://2api.cloud/console/token) 创建的 Key
3. 保存
4. 在模型列表里勾选你想用的模型（建议先勾 1-2 个测试）

## 推荐分组

按你常用模型选：

| 主要用什么 | 推荐分组 |
| --- | --- |
| Claude 系 | `cc` / `xiaoxiao` / `Claude纯max满血` |
| GPT 系 | `default` |
| Gemini 系 | `default` / `taotao` |

详见 [模型分组介绍](/token/2-group)。

## 常见问题

### 一键导入按钮点击无反应

通常是 AionUI 没安装，或浏览器不允许唤起 deeplink。先安装 AionUI，再回控制台点导入。

### 模型列表空 / 模型调用 404

API Key 对应的令牌分组里没暴露你勾选的模型。换一个含目标模型的分组。
