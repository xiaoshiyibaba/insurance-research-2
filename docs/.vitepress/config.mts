import { defineConfig } from 'vitepress'
import { resolve } from 'path'

export default defineConfig({
  title: "保险行业研究",
  description: "保险股投资逻辑、核心概念、个股分析、行业趋势",
  
  appearance: 'light', // 默认为浅色（学术风）
  
  themeConfig: {
    // 站点Logo
    logo: '/logo.svg',
    
    // 导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '核心概念', link: '/concepts/intro' },
      { text: '产品分析', link: '/products/intro' },
      { text: '个股研究', link: '/stocks/intro' },
      { text: '投资策略', link: '/strategy/intro' },
      { text: '行业报告', link: '/reports/intro' },
    ],

    // 侧边栏 - 按章节分类
    sidebar: {
      '/concepts/': [
        {
          text: '核心概念',
          items: [
            { text: '保险股投资逻辑', link: '/concepts/intro' },
            { text: '内在价值EV', link: '/concepts/内在价值EV' },
            { text: 'NBV新业务价值', link: '/concepts/NBV Margin (新业务价值率)' },
            { text: 'PVFP有效业务现值', link: '/concepts/保险公司的主要险种是如何影响PVFP的' },
            { text: '分红险', link: '/concepts/分红' },
            { text: '长端利率与保险', link: '/concepts/长端利率为什么对保险重要' },
            { text: '利差死差费差', link: '/concepts/有效业务现值PVFP&NBV的差别（死差、利差、费差）' },
          ]
        }
      ],
      '/products/': [
        {
          text: '产品分析',
          items: [
            { text: '产品类型概述', link: '/products/intro' },
            { text: '分红险', link: '/products/分红' },
            { text: '万能险', link: '/products/万能险VS分红险' },
            { text: '重疾险', link: '/products/重疾险' },
            { text: '增额终身寿', link: '/products/增额终身寿' },
          ]
        }
      ],
      '/stocks/': [
        {
          text: '个股研究',
          items: [
            { text: '个股概述', link: '/stocks/intro' },
            { text: '中国平安', link: '/stocks/中国平安' },
            { text: '中国人寿', link: '/stocks/中国人寿' },
            { text: '中国太平', link: '/stocks/中国太平' },
            { text: '新华保险', link: '/stocks/新华保险' },
            { text: '友邦保险', link: '/stocks/友邦保险为什么有更高的估值' },
          ]
        }
      ],
      '/strategy/': [
        {
          text: '投资策略',
          items: [
            { text: '估值方法', link: '/strategy/intro' },
            { text: '准备金折现率', link: '/strategy/准备金折现率&EV的贴现率' },
            { text: 'PVFP与NBV差别', link: '/strategy/有效业务现值PVFP&NBV的差别（死差、利差、费差）' },
          ]
        }
      ],
      '/reports/': [
        {
          text: '行业报告',
          items: [
            { text: '2025保险业5大剧变', link: '/reports/2025年中国保险业的5大意外剧变' },
            { text: '利差损分析', link: '/reports/求解寿险业利差损' },
            { text: '分红险崛起', link: '/reports/分红险崛起对权益市场的影响' },
            { text: '分红险转型', link: '/reports/分红险转型提速，有望再度崛起' },
          ]
        }
      ]
    },

    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/' }
    ],

    // 搜索
    search: {
      provider: 'local'
    },

    // 底部
    footer: {
      message: '保险行业研究学习网站',
      copyright: '© 2026 保险行业研究'
    },

    // -outline（右侧大纲）
    outline: {
      level: [2, 3],
      label: '目录'
    }
  },

  // Markdown 配置
  markdown: {
    lineNumbers: true
  },

  // 忽略死链检查
  ignoreDeadLinks: true
})
