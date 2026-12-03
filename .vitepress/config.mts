import { defineConfig, type DefaultTheme } from 'vitepress';

const SITE_URL = 'https://docs.isharkfly.com/';
const FORUM_URL = 'https://www.isharkfly.com';
const REPO_URL = 'https://src.sharkdat.com/iSharkFly-Docs/docs-isharkfly-com';

// iSharkFly links shown as a dropdown at the end of the nav bar.
function isharkflyNav(zh: boolean): DefaultTheme.NavItem {
  return {
    text: 'iSharkFly',
    items: [
      { text: zh ? 'iSharkFly' : 'iSharkFly', link: FORUM_URL },
      { text: zh ? '文档导航' : 'Docs Portal', link: SITE_URL },
      { text: zh ? '本站源码' : 'Source Code', link: REPO_URL },
    ],
  };
}

const zhThemeText: DefaultTheme.Config = {
  outline: { level: [2, 3], label: '本页目录' },
  docFooter: { prev: '上一页', next: '下一页' },
  darkModeSwitchLabel: '外观',
  lightModeSwitchTitle: '切换到浅色模式',
  darkModeSwitchTitle: '切换到深色模式',
  sidebarMenuLabel: '菜单',
  returnToTopLabel: '回到顶部',
  langMenuLabel: '切换语言',
  skipToContentLabel: '跳到正文',
  notFound: {
    title: '页面未找到',
    quote: '你要找的页面不存在，或者已经被移动。',
    linkLabel: '返回首页',
    linkText: '返回首页',
  },
  footer: {
    message: '基于 MIT 许可证发布。',
    copyright: `版权所有 © 2025-${new Date().getFullYear()} iSharkFly.com`,
  },
};

const zhSearchText = {
  button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
  modal: {
    displayDetails: '显示详细列表',
    resetButtonTitle: '清除查询',
    backButtonTitle: '关闭搜索',
    noResultsText: '没有找到结果',
    footer: {
      selectText: '选择',
      selectKeyAriaLabel: '回车',
      navigateText: '切换',
      navigateUpKeyAriaLabel: '向上',
      navigateDownKeyAriaLabel: '向下',
      closeText: '关闭',
      closeKeyAriaLabel: 'Esc',
    },
  },
};

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: 'docs',
  lang: 'zh-CN',
  title: 'iSharkFly 文档和手册',
  description: 'iSharkFly - Docs',
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: true,
  sitemap: {
    hostname: SITE_URL,
  },
  head: [
    // Google Tag Manager
    ['script', {}, `(function (w, d, s, l, i) {
        w[l] = w[l] || [];
        w[l].push({
            'gtm.start':
                new Date().getTime(), event: 'gtm.js'
        });
        var f = d.getElementsByTagName(s)[0],
            j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
        j.async = true;
        j.src =
            'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
        f.parentNode.insertBefore(j, f);
    })(window, document, 'script', 'dataLayer', 'GTM-W3NL9V');`],
    // End Google Tag Manager
    // Matomo Tag Manager
    ['script', {}, `var _mtm = window._mtm = window._mtm || [];
    _mtm.push({'mtm.startTime': (new Date().getTime()), 'event': 'mtm.Start'});
    (function() {
      var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
      g.async=true; g.src='https://analytics.sharkdat.com/js/container_yMtZdGlf.js'; s.parentNode.insertBefore(g,s);
    })();`],
    // End Matomo Tag Manager
    // Google AdSense
    ['script', {
      async: '',
      src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4797644559430915',
      crossorigin: 'anonymous',
    }],
  ],
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
  },
  themeConfig: {
    ...zhThemeText,
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '主页', link: '/' },
      isharkflyNav(true),
    ],
    search: {
      provider: 'local',
      options: {
        translations: zhSearchText,
      },
    },
    sidebar: [
        {
            text: '计算机相关技术',
            items: [
                {
                    text: '程序语言',
                    collapsed: true,
                    items: [
                        {
                            text: 'Java', link: '/programming-language/java/', collapsed: true,
                            items: [
                                {text: '核心编程', link: '/programming-language/java/core/'},

                            ]
                        },
                        {text: 'Python', link: '/programming-language/python/'},
                        {text: 'TypeScript', link: '/programming-language/typescript/'},
                        {text: 'Mumps', link: '/programming-language/mumps/'}
                    ]
                },
                {
                    text: '框架和库',
                    collapsed: true,
                    link: '/framework/',
                    items: [
                        {
                            text: 'Spring',
                            collapsed: true,
                            items: [
                                {
                                    text: 'Java', link: '/programming-language/java/', collapsed: true,
                                    items: [
                                        {text: '核心编程', link: '/programming-language/java/core/'},

                                    ]
                                },
                                {text: 'Python', link: '/programming-language/python/'},
                                {text: 'Mumps', link: '/programming-language/mumps/'}
                            ]
                        },
                        {
                            text: 'Node',
                            collapsed: true,
                            items: [
                                {text: 'Yarn', link: '/framework/node/yarn', collapsed: true,},
                            ]
                        },
                    ]
                },
                {
                    text: 'DevOps',
                    collapsed: true,
                    link: '/dev-ops/',
                    items: [
                        {text: 'OS', link: '/dev-ops/os/linux'},
                        {
                            text: '数据库', link: '/dev-ops/database/',
                            items: [
                                {text: 'PostgreSQL', link: '/dev-ops/database/postgresql.md'},
                                {text: 'MariaDB/MySQL', link: '/dev-ops/database/mariadb.md'},
                            ]
                        },
                        {text: 'Docker', link: '/dev-ops/container/docker.md'},

                    ]
                },
                {  text: 'AI', collapsed: true, link: '/ai/'}
            ]
        },
        {
            text: '面试和职场',
            collapsed: true,
            link: '/work/',
            items: [
                {text: '面试', link: '/work/interview/'},
                {text: '职场', link: '/work/workplace/'},
                {text: '认证', link: '/work/certifications/'}
            ]
        },
        {
            text: '人文随笔',
            collapsed: true,
            link: '/misc/',
            items: [
                {text: '人文', link: '/misc/culture/',
                    items: [
                        {text: '湘南地区村落', link: '/misc/culture/yong-zhou'}
                    ]
                },
                {text: '随笔', link: '/misc/essay/'}
            ]
        },
        {
            text: '站点导航',
            collapsed: true,
            link: '/navigation/'
        }
    ],
    socialLinks: [
      { icon: 'git', link: `${REPO_URL}.git` },
    ],
    editLink: undefined,
  } as DefaultTheme.Config,
  vite: {
    build: { chunkSizeWarningLimit: 4096 },
  },
});
