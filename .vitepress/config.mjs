import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '原力API 文档',
  description: '原力API（2api.cloud）使用文档与教程',
  lastUpdated: true,
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#3c8772' }],
  ],

  themeConfig: {
    logo: '/logo.png',
    siteTitle: '原力API 文档',

    nav: [
      { text: '首页', link: 'https://2api.cloud' },
      { text: '控制台', link: 'https://2api.cloud/console' },
      { text: '模型广场', link: 'https://2api.cloud/pricing' },
      { text: '快速开始', link: '/register/' },
      { text: 'FAQ', link: '/faq/' },
    ],

    sidebar: {
      '/register/': [
        {
          text: '快速开始',
          items: [
            { text: '总览', link: '/register/' },
            { text: '（1）注册账号', link: '/register/1-register' },
            { text: '（2）登录账号', link: '/register/2-login' },
            { text: '（3）购买额度', link: '/register/3-quota' },
            { text: '（4）创建 API 令牌', link: '/register/4-token' },
            { text: '（5）环境检查', link: '/register/5-env' },
            { text: '（6）配置 CLI 工具', link: '/register/6-cli' },
          ],
        },
      ],
      '/token/': [
        {
          text: '模型分组介绍',
          items: [
            { text: '总览', link: '/token/' },
            { text: '模型广场使用说明', link: '/token/1-intro' },
            { text: '令牌分组介绍', link: '/token/2-group' },
          ],
        },
      ],
      '/ccswitch/': [
        {
          text: 'CC-Switch 使用',
          items: [
            { text: '总览', link: '/ccswitch/' },
            { text: '通用步骤', link: '/ccswitch/1-common' },
            { text: 'Claude Code 配置', link: '/ccswitch/2-claude' },
            { text: 'Codex 配置', link: '/ccswitch/3-codex' },
            { text: 'Gemini 配置', link: '/ccswitch/4-gemini' },
            { text: 'CC-Switch CLI 使用', link: '/ccswitch/5-cli' },
          ],
        },
      ],
      '/cli/': [
        {
          text: 'CLI 配置教程',
          items: [
            { text: '总览', link: '/cli/' },
            { text: '环境与安装', link: '/cli/1-env' },
            { text: 'Claude Code 配置', link: '/cli/2-claude' },
            { text: 'Codex 配置', link: '/cli/3-codex' },
            { text: 'Gemini 配置', link: '/cli/4-gemini' },
            { text: '缓存与故障排查', link: '/cli/5-cache-fix' },
          ],
        },
      ],
      '/faq/': [
        {
          text: '常见问题',
          items: [
            { text: '总览', link: '/faq/' },
            { text: 'Claude Code FAQ', link: '/faq/cc' },
            { text: 'Codex FAQ', link: '/faq/codex' },
            { text: 'Gemini FAQ', link: '/faq/gemini' },
          ],
        },
      ],
      '/advanced/': [
        {
          text: '进阶客户端',
          items: [
            { text: '总览', link: '/advanced/' },
            { text: 'AionUI 接入', link: '/advanced/aionui' },
            { text: 'Claude Desktop 接入', link: '/advanced/claude-desktop' },
            { text: 'ChatGPT 接 Claude Code', link: '/advanced/chatgpt-cc' },
            { text: 'DeepSeek 接 Claude Code', link: '/advanced/deepseek-cc' },
            { text: 'OpenClaw 接入', link: '/advanced/openclaw' },
            { text: 'OpenCode 接入', link: '/advanced/opencode' },
          ],
        },
      ],
      '/paint/': [
        {
          text: '绘图模型',
          items: [
            { text: '总览', link: '/paint/' },
            { text: 'Nano Banana 使用', link: '/paint/banana' },
            { text: 'GPT Image 使用', link: '/paint/gpt-image' },
          ],
        },
      ],
      '/tos/': [
        {
          text: '服务条款',
          items: [
            { text: '总览', link: '/tos/' },
            { text: '服务条款 (TOS)', link: '/tos/tos' },
            { text: '可接受使用政策 (AUP)', link: '/tos/aup' },
            { text: '使用须知', link: '/tos/use' },
            { text: '特定服务条款', link: '/tos/service-specific' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/farion1231/cc-switch' },
    ],

    footer: {
      message: '原力API · 大模型 API 中转服务',
      copyright: 'Copyright © 2026 2api.cloud',
    },

    search: {
      provider: 'local',
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    lastUpdatedText: '最近更新',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
  },

  markdown: {
    lineNumbers: false,
    image: {
      lazyLoading: true,
    },
  },
})
