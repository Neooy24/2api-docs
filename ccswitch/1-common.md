---
title: 通用步骤
---

# 通用步骤

## 关于 CC-Switch

[CC-Switch](https://github.com/farion1231/cc-switch) 是一款开源工具，用于在多个 AI 中转站 / API 端点之间一键切换 Claude Code、Codex、Gemini CLI 的配置。它会自动改写对应 CLI 工具的环境变量或配置文件，避免手动维护 `~/.zshrc` / `~/.bashrc`。

## 安装

### macOS

::: info 待补充
推荐安装方式（建议优先 brew，其次 DMG）：

```bash
brew install --cask cc-switch
```

或从 [Releases 页](https://github.com/farion1231/cc-switch/releases) 下载 DMG 安装包。
:::

### Windows

::: info 待补充
从 [Releases 页](https://github.com/farion1231/cc-switch/releases) 下载 `.exe` 或 `.msi` 安装包，双击安装。
:::

### Linux

::: info 待补充
下载对应架构的 `.AppImage` 或 `.deb`：

```bash
# Debian / Ubuntu
sudo dpkg -i cc-switch_x.y.z_amd64.deb

# AppImage（无需安装）
chmod +x cc-switch.AppImage
./cc-switch.AppImage
```
:::

## 首次启动

::: info 待补充
- 启动后是否需要授予权限（macOS Gatekeeper、Windows Defender）
- 主界面布局（顶部 Tab：Claude Code / Codex / Gemini）
- 是否会自动检测已安装的 CLI 工具
:::

## 添加原力API 配置

通用步骤（具体字段以各 CLI 子页为准）：

1. 打开对应 CLI 的 Tab（Claude Code / Codex / Gemini）
2. 点击「添加配置」或「+」按钮
3. 填写：
   - **Provider Name**：自定义名字，例如 `原力API` / `2api.cloud`
   - **API Base URL**：`https://2api.cloud`（或带 `/v1` 视协议而定）
   - **API Key**：在 [令牌管理](https://2api.cloud/console/token) 中创建的 Key
4. 保存

## 切换配置

CC-Switch 主界面里点击对应配置卡片即生效，下次启动 CLI 时会使用切换后的端点和 Key。

## 验证

切换后在终端执行对应 CLI 的简单命令（详见 [Claude Code 配置](./2-claude)、[Codex 配置](./3-codex)、[Gemini 配置](./4-gemini)），看是否能正常返回。

## 常见问题

### 切换后 CLI 仍然指向旧端点

::: info 待补充
排查方向：
- 是否需要重启终端 / 关闭 CLI 进程后重新启动
- 是否环境变量被 shell rc 文件硬编码覆盖
:::

### CC-Switch 启动后 CLI 工具列表为空

::: info 待补充
通常因为对应 CLI 还没安装。先按 [CLI 配置教程](/cli/) 安装 Claude Code / Codex / Gemini CLI。
:::
