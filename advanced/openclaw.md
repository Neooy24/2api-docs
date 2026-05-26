---
title: OpenClaw 接入
---

# OpenClaw 接入

OpenClaw 是社区里类 Claude Code 的开源代码助手项目，支持自定义 Anthropic 协议端点。

::: info 待补充
请告诉我你推荐的 OpenClaw 项目地址（GitHub 链接），以及它的安装方式。下面的内容按"支持自定义 Anthropic Base URL 的客户端"通用模板写。
:::

## 安装

::: info 待补充
建议补充：

- npm / brew / 二进制下载方式
- 推荐版本
:::

## 配置

填入以下两项即可：

| 字段 | 值 |
| --- | --- |
| Base URL | `https://2api.cloud` |
| API Key | 在 [令牌管理](https://2api.cloud/console/token) 创建 |

如果是命令行工具，环境变量与 [Claude Code 配置](/cli/2-claude) 一致：

```bash
export ANTHROPIC_BASE_URL="https://2api.cloud"
export ANTHROPIC_AUTH_TOKEN="sk-xxxxxxxxxxxxxxxxxxxxxx"
```

## 推荐分组

| 场景 | 推荐分组 |
| --- | --- |
| 日常省钱 | `xiaoxiao` (0.15x) / `bluefuture` (0.3x) |
| 生产稳定 | `cc` (1.5x) / `Claude纯max满血` (1.8x) |

## 常见问题

参考 [Claude Code FAQ](/faq/cc) 和 [缓存与故障排查](/cli/5-cache-fix)。
