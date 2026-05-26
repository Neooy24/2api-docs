---
title: Claude Code 配置
---

# Claude Code 配置

用 CC-Switch 把 Claude Code 切到原力API 端点。

## 前置条件

- 已安装 [CC-Switch](./1-common#安装)
- 已安装 Claude Code（参考 [CLI 环境与安装](/cli/1-env)）
- 在 [令牌管理](https://2api.cloud/console/token) 创建好 Key，建议分组选 `cc` / `Claude纯max满血` / `xiaoxiao` 之一

## 配置步骤

1. 打开 CC-Switch，切到「Claude Code」Tab
2. 点击「添加配置」/「+」
3. 填写字段：

| 字段 | 推荐值 | 说明 |
| --- | --- | --- |
| 名称 | `2api-cc` | 任意，用于识别 |
| API Base URL | `https://2api.cloud` | 原力API 主站，**不要加 `/v1`**（Claude Code 用 Anthropic 协议） |
| API Key | `sk-...` | 从 [令牌管理](https://2api.cloud/console/token) 复制 |
| Anthropic Version | 留空 / `2023-06-01` | 一般无需修改 |

4. 保存
5. 在 CC-Switch 主界面点击该配置卡片，激活

## 选择分组建议

| 场景 | 推荐分组 | 倍率 |
| --- | --- | --- |
| 想低成本跑 Claude Code | `xiaoxiao` | 0.15x |
| 价格 / 稳定折中 | `bluefuture` | 0.3x |
| 生产级稳定调用 | `cc` | 1.5x |
| 顶配最稳 | `Claude纯max满血` | 1.8x |

详见 [模型分组介绍](/token/2-group)。

## 验证

激活配置后，在终端执行：

```bash
claude --help
```

看到 Claude Code 的帮助输出说明 CLI 本身可用，再尝试发起一次对话：

```bash
claude
```

第一次启动会引导登录或选择 Provider，这一步选择 CC-Switch 当前激活的端点即可。

::: tip 推荐模型
Claude Code 默认会用 `claude-sonnet-4-6` 或 `claude-opus-4-7`。在原力API 这两个模型在多数分组下都可用，详见 [模型广场](https://2api.cloud/pricing)。
:::

## 常见问题

### 调用时报「模型不存在」

通常是令牌分组里没有 Claude Code 默认请求的模型。回到 [令牌管理](https://2api.cloud/console/token) 把令牌分组改成 `cc` / `xiaoxiao` 等含 Claude Opus/Sonnet 的分组。

### 切换后 Claude Code 还是连旧端点

退出 Claude Code 进程（`Ctrl+C` 或关闭终端窗口），然后重新打开终端再启动。CC-Switch 修改的是配置文件，已运行的进程不会动态生效。

### 401 / 403 错误

- 检查 API Key 是否复制完整（带 `sk-` 前缀）
- 检查令牌是否被禁用或额度用完
- 检查令牌的「IP 白名单」是否限制了你当前的出口 IP
