---
title: 登录账号
---

# 登录账号

## 登录入口

- 地址：[https://2api.cloud/login](https://2api.cloud/login)

## 使用用户名 / 邮箱登录

1. 输入用户名或邮箱地址。
2. 输入账号密码。
3. 点击「登录」完成登录。

## 使用 Passkey 登录

1. 在登录页点击「Passkey 登录」。
2. 通过设备的指纹、Face ID 或安全密钥完成验证即可登录。

::: info 设备登录说明
浏览器会保持登录状态；在新设备上需要重新登录。
:::

## 登录异常排查

登录时出现页面卡住、Cookie 错误等异常，通常是浏览器缓存或 Cookie 状态异常导致。

### 清空浏览器缓存

- Windows / Linux Chrome：按 `Ctrl + Shift + Delete` 打开清除浏览数据页面
- macOS Chrome：按 `Command + Shift + Delete` 打开清除浏览数据页面

### 手动删除 Cookie

如果清理缓存后仍然无效：

1. 在登录页按 `F12` 打开开发者工具
2. 进入「应用 / Application」面板
3. 在左侧依次选择「存储」→「Cookie」→ `https://2api.cloud`
4. 删除 `session` 等站点 Cookie 后刷新页面，再重新登录

## 下一步

- [购买额度](./3-quota)
- [创建 API 令牌](./4-token)
