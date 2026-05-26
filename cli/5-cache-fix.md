---
title: 缓存与故障排查
---

# 缓存与故障排查

收集 CLI 配置过程中常见的"配了没生效"、"切了端点还是连旧的"、网络问题等故障的排查思路。

## 配置不生效类

### shell 配置文件没 source

新加的 `export` 写到 `~/.zshrc` / `~/.bashrc` 后，必须重新 `source` 或重开终端：

```bash
source ~/.zshrc
```

或彻底关闭终端窗口再开新窗口。

### 多个 shell rc 文件互相覆盖

zsh 的加载顺序是 `~/.zshenv` → `~/.zprofile` → `~/.zshrc` → `~/.zlogin`，bash 是 `~/.bash_profile` 优先 `~/.bashrc`。如果同一个变量在多处被 export 不同的值，后加载的覆盖先加载的。

排查：

```bash
grep -r "ANTHROPIC_BASE_URL" ~/.zshrc ~/.zshenv ~/.zprofile ~/.bashrc ~/.bash_profile 2>/dev/null
grep -r "OPENAI_BASE_URL" ~/.zshrc ~/.zshenv ~/.zprofile ~/.bashrc ~/.bash_profile 2>/dev/null
```

确保每个变量只在一个文件中 export。

### CLI 自带配置文件覆盖了环境变量

部分 CLI 工具会把配置写在 JSON 文件里，优先级高于环境变量。常见位置：

| CLI | 配置文件 |
| --- | --- |
| Claude Code | `~/.claude/config.json` 或 `~/.config/claude/` |
| Codex CLI | `~/.codex/config.json` |
| Gemini CLI | `~/.gemini/settings.json` |

打开看是否有 `baseUrl` / `apiKey` 字段写死了旧端点，按需删除或改值。

### IDE 自带的环境变量

VS Code / JetBrains 启动终端时可能注入额外环境变量（来自 `launch.json` / IDE Settings）。在 IDE 终端执行：

```bash
echo $ANTHROPIC_BASE_URL
echo $OPENAI_BASE_URL
```

如果值与系统终端不一致，去 IDE 设置里清掉对应注入。

### macOS launchd 系统级变量

macOS 上通过 `launchctl setenv` 设置的全局变量，优先级最高。检查：

```bash
launchctl getenv ANTHROPIC_BASE_URL
launchctl getenv OPENAI_BASE_URL
```

清除：

```bash
launchctl unsetenv ANTHROPIC_BASE_URL
```

## 缓存类

### npm 包缓存

升级后行为没变，可能 npm 缓存了旧版本：

```bash
npm cache clean --force
npm install -g @anthropic-ai/claude-code@latest
```

### CLI 工具自身的会话缓存

部分 CLI 会缓存上次会话上下文（`~/.claude/sessions/`、`~/.codex/history/`）。配置端点改了之后，删除缓存重新开始可以避免旧对话引发的怪异行为：

```bash
rm -rf ~/.claude/sessions
rm -rf ~/.codex/history
```

::: warning 删除前确认
上面命令会清掉本地对话历史。重要内容先备份。
:::

## 网络类

### 代理冲突

本机开了代理（HTTP_PROXY / HTTPS_PROXY）时，CLI 可能走代理而代理无法访问 `2api.cloud`：

```bash
echo $HTTP_PROXY $HTTPS_PROXY $ALL_PROXY
```

临时禁用代理跑一次：

```bash
HTTPS_PROXY="" HTTP_PROXY="" claude
```

### 本机 DNS 异常

```bash
ping -c 3 2api.cloud
nslookup 2api.cloud
```

如果解析失败，换 DNS（8.8.8.8 / 1.1.1.1）或检查本机 `/etc/hosts`。

### 防火墙 / 公司网络限制

部分公司网络会拦截 `*.cloud` 域名或非 80/443 端口的 HTTPS 流量。换网络（个人热点）测试一次确认。

## 鉴权类

### 401 / `Invalid API key`

- API Key 复制完整且带 `sk-` 前缀
- 令牌没被禁用（[令牌管理](https://2api.cloud/console/token) 检查状态列）
- 令牌额度没用完
- 令牌的 IP 白名单没限制你当前 IP

### 403 / 模型不可用

令牌分组与请求模型不匹配。回到 [令牌管理](https://2api.cloud/console/token) 把令牌分组改成包含目标模型的分组（详见 [模型分组介绍](/token/2-group)）。

## 仍然解决不了

收集以下信息后联系客服：

- 你的 CLI 工具与版本（`claude --version` / `codex --version` / `gemini --version`）
- 操作系统与版本
- 完整报错文本
- `echo $ANTHROPIC_BASE_URL $OPENAI_BASE_URL` 的输出（**API Key 不要外发**）
- 失败请求的时间点（方便后端查日志）
