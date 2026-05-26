---
title: CC-Switch CLI 使用
---

# CC-Switch CLI 使用

CC-Switch 除了 GUI 版本，还提供命令行（`ccs`）版本，便于在 SSH 远程服务器、CI、或纯键盘工作流中切换配置。

## 安装

::: info 待补充
建议安装方式（择一）：

```bash
# npm 全局安装
npm install -g cc-switch-cli

# 或从 Releases 下载二进制
# https://github.com/farion1231/cc-switch/releases
```
安装后 `ccs --version` 应输出版本号。
:::

## 常用命令

::: info 待补充
建议梳理的命令清单：

| 命令 | 说明 |
| --- | --- |
| `ccs list` | 列出已保存的所有配置 |
| `ccs add <name>` | 添加一个新配置（交互式填写） |
| `ccs use <name>` | 激活某个配置 |
| `ccs current` | 查看当前激活的配置 |
| `ccs remove <name>` | 删除配置 |
| `ccs export` | 导出为 JSON |
| `ccs import <file>` | 从 JSON 导入 |

具体子命令以 `ccs --help` 为准。
:::

## 添加原力API 配置（示例）

```bash
ccs add 2api-cc \
  --type claude \
  --base-url https://2api.cloud \
  --api-key sk-xxxxxxxx
```

```bash
ccs add 2api-codex \
  --type codex \
  --base-url https://2api.cloud/v1 \
  --api-key sk-xxxxxxxx
```

```bash
ccs add 2api-gemini \
  --type gemini \
  --base-url https://2api.cloud \
  --api-key sk-xxxxxxxx
```

激活：

```bash
ccs use 2api-cc
```

## 与 GUI 数据同步

CC-Switch GUI 与 CLI 共用同一份配置文件（一般在 `~/.config/cc-switch/` 或 `~/Library/Application Support/cc-switch/`），任一端修改对另一端立即可见。

## 常见问题

### `ccs: command not found`

- 检查 `npm bin -g` 路径是否在 `$PATH` 中
- macOS 用 nvm 管理 Node 时，记得 `nvm use` 后再装

### CLI 切换后，已运行的 Claude Code / Codex 没生效

CC-Switch 修改的是 CLI 工具的配置文件 / 环境变量。已运行的进程不会动态读取，需要重启对应 CLI。
