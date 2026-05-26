---
title: 环境检查
---

# 环境检查

在配置 Claude Code、Codex 或 Gemini CLI 之前，请先确认本机已经正确安装 Node.js 与 npm。

## 验证命令

在 Windows、macOS 或 Linux 终端中执行：

```bash
npm list -g --depth-0
```

如果命令可以正常执行，说明 Node.js 与 npm 已经可用。即使输出中没有任何全局包，也不影响后续配置。

## 命令未找到

提示「命令未找到」或类似错误时，说明当前环境还没有安装 Node.js，或安装后没有正确加入系统环境变量。

::: tip 推荐安装方式
- macOS：使用 [Homebrew](https://brew.sh) 安装 `brew install node`
- Windows：从 [Node.js 官网](https://nodejs.org/zh-cn) 下载 LTS 安装包
- Linux：使用 [nvm](https://github.com/nvm-sh/nvm) 管理多版本 Node.js
:::

安装完成后，重新打开终端再次执行上面的命令确认。

## 推荐版本

::: info 本页待填充
告诉我你站推荐的 Node.js 最低版本（Claude Code 当前要求 Node 18+，Codex 16+，Gemini 18+，统一推荐 20.x LTS？）
:::
