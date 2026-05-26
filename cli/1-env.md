---
title: 环境与安装
---

# 环境与安装

## 1. Node.js 与 npm

详见 [快速开始 → 环境检查](/register/5-env)。

确认终端中可正常执行：

```bash
node --version   # 建议 20.x LTS
npm --version
```

## 2. 安装 CLI 工具

### Claude Code

```bash
npm install -g @anthropic-ai/claude-code
claude --version
```

### Codex CLI

```bash
npm install -g @openai/codex
codex --version
```

### Gemini CLI

```bash
npm install -g @google/gemini-cli
gemini --version
```

::: tip 包名以官方文档为准
上面是当前主流的官方包名，未来如有变化请以各 CLI 的 README 为准。如果安装报错（404 / E404 Not Found），可去对应仓库确认最新包名。
:::

## 3. 升级与卸载

升级到最新版：

```bash
npm install -g @anthropic-ai/claude-code@latest
npm install -g @openai/codex@latest
npm install -g @google/gemini-cli@latest
```

卸载：

```bash
npm uninstall -g @anthropic-ai/claude-code
npm uninstall -g @openai/codex
npm uninstall -g @google/gemini-cli
```

## 4. 验证全局包

```bash
npm list -g --depth-0
```

输出中应能看到上面安装的包。

## 常见问题

### 安装时报 `EACCES` 权限错误

不要用 `sudo`，建议用 [nvm](https://github.com/nvm-sh/nvm) 管理 Node 版本，或参考 [npm 权限文档](https://docs.npmjs.com/resolving-eacces-permissions-errors-when-installing-packages-globally) 修改全局目录。

### 安装慢 / 超时

切换 npm 镜像：

```bash
npm config set registry https://registry.npmmirror.com
```

或临时使用：

```bash
npm install -g @openai/codex --registry=https://registry.npmmirror.com
```

### `command not found` 但已安装

`npm bin -g` 给出的目录没在 `$PATH` 里。把它加到 `~/.zshrc` / `~/.bashrc`：

```bash
export PATH="$(npm bin -g):$PATH"
```
