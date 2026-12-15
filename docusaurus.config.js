// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');
const translatedLocales = ['zh', 'de', 'ja', 'ru', 'ko', 'es', 'pt', 'fr'];

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'ArmSoM Documentation | Rockchip SBC, SoM & Embedded Linux',
  tagline: 'Documentation, hardware resources, and tutorials for ArmSoM Rockchip SBCs and system-on-modules.',
  favicon: 'img/armsom-a-logo.png',

  // Set the production url of your site here
  url: 'https://docs.armsom.org',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'ArmSoM',
  projectName: 'documentation',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ['en', ...translatedLocales],
    localeConfigs: {
      en: {
        htmlLang: "en-US",
      },
      zh: {
        htmlLang: "zh-CN",
      },
      de: {label: 'Deutsch', htmlLang: 'de'},
      ja: {label: '日本語', htmlLang: 'ja'},
      ru: {label: 'Русский', htmlLang: 'ru'},
      ko: {label: '한국어', htmlLang: 'ko'},
      es: {label: 'Español', htmlLang: 'es'},
      pt: {label: 'Português', htmlLang: 'pt'},
      fr: {label: 'Français', htmlLang: 'fr'},
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/',
          editUrl: 'https://github.com/ArmSoM/documentation/tree/main/',
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/ArmSoM/documentation/tree/main/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        sitemap: {
          // lastmod: '2024-10-29T10:22:05+00:00',
          // changefreq: 'weekly',
          // priority: 0.5,
          ignorePatterns: ['**/tags/**', '**/board-heatsinks', '**/board-heatsinks/', '**/armsom-cm1-io', '**/armsom-cm1-io/', '**/armsom-cm5-io', '**/armsom-cm5-io/', '**/armsom-aimio', '**/armsom-aimio/'],
          filename: 'sitemap.xml',
          // createSitemapItems: async (params) => {
          //   const {defaultCreateSitemapItems, ...rest} = params;
          //   const items = await defaultCreateSitemapItems(rest);
          //   return items.filter((item) => !item.url.includes('/page/'));
          // },
        },
        gtag: {
            trackingID: 'G-QQ44YV4TM6',
            anonymizeIP: true,
          },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      metadata: [
        {
          name: 'description',
          content:
            'Official ArmSoM documentation for Rockchip single-board computers, system-on-modules, embedded Linux, AI and hardware development.',
        },
        {name: 'keywords', content: 'ArmSoM, Rockchip SBC, system on module, RK3588, RK3576, embedded Linux, RKNN'},
        {name: 'twitter:card', content: 'summary_large_image'},
      ],
      // Replace with your project's social card
      image: 'img/armsom-docs-social-v2.png',
      docs: {
        sidebar: {autoCollapseCategories: false, hideable: true},
      },
      navbar: {
        title: '',
        logo: {
          alt: 'ArmSoM',
          src: 'img/armsom-wordmark-optimized.webp',
          width: 150,
          height: 50,
        },
        items: [
          {href: 'https://www.armsom.org/', label: 'Website', position: 'left', target: '_blank', rel: 'noopener noreferrer'},
          {
            to: '/',
            activeBaseRegex: `^/(?:(?:${translatedLocales.join('|')})/?)?$`,
            position: 'left',
            label: 'Docs',
          }, 
          {
            label: 'Products',
            position: 'left',
            items: [
              {to: '/armsom-sige7', label: 'Sige7 · RK3588'},
              {to: '/armsom-sige5', label: 'Sige5 · RK3576'},
              {to: '/armsom-cm5', label: 'CM5 · RK3576'},
              {to: '/armsom-aim7', label: 'AIM7 · RK3588'},
              {to: '/products', label: 'All Products'},
            ],
          },
          {
            label: 'Get Started',
            position: 'left',
            items: [
              {to: '/getting-start/cloud-disk', label: 'Downloads'},
              {to: '/getting-start/flash-img', label: 'Flash an Image'},
              {to: '/getting-start/startup', label: 'Boot & Login'},
              {to: '/sige-family-started', label: 'Sige Quick Start'},
              {to: '/aim-family-started', label: 'AIM Quick Start'},
            ],
          },
          {to: '/getting-start/cloud-disk', label: 'Downloads', position: 'left'},
          {href: 'https://blog.armsom.org/', label: 'Blog', position: 'left', target: '_blank', rel: 'noopener noreferrer'},
          
          {
            type: "localeDropdown",
            position: "right",
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {title: 'Documentation', items: [
            {label: 'Documentation Home', to: '/'},
            {label: 'Downloads', to: '/getting-start/cloud-disk'},
            {label: 'Flash an Image', to: '/getting-start/flash-img'},
            {label: 'FAQ', to: '/armsom-faqs'},
          ]},
          {
            title: 'About',
            items: [
              {
                label: "Home",
                to: "https://www.armsom.org/",
                target: "_blank",
              },
              {
                label: "Products",
                to: "https://www.armsom.org/category/all-products",
                target: "_blank",
              },
              {
                label: "News",
                to: "https://www.armsom.org/news",
                target: "_blank",
              },
              {
                label: "ODM",
                to: "https://www.armsom.org/odm",
                target: "_blank",
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Blog',
                href: 'https://blog.armsom.org/',
                target: '_blank',
                rel: 'noopener noreferrer',
              },
              {
                label: 'Twitter',
                to: 'https://twitter.com/ArmSoM_Global',
                target: "_blank",
              },
              {
                label: 'YouTube',
                to: 'https://www.youtube.com/channel/UCVJQJTAx11UBYwOVD-1r94w',
                target: "_blank",
              },
              {
                label: 'bilibili',
                to: 'https://space.bilibili.com/101696800',
                target: "_blank",
              }, {
                label: 'CSDN',
                to: 'https://blog.csdn.net/nb124667390',
                target: "_blank",
              }
            ],
          },
          {
            title: 'Support',
            items: [
              {
                label: 'Forum',
                to: 'https://forum.armsom.org/',
                target: "_blank",
              },
              {
                label: 'Github',
                to: 'https://github.com/armsom',
                target: "_blank",
              },
            ],
          },
        ],
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ["bash"],
      },
      typography: {
        fontFamily: [
          "Helvetica",
          "pingFangSC",
          "Microsoft YaHei",
          "微软雅黑",
          "Arial",
          "sans-serif",
        ],
      },
      algolia: {
        // The application ID provided by Algolia
        appId: 'DGDM5Q007G',
  
        // Public API key: it is safe to commit it
        apiKey: '88a93752eefff9f567bcfffca4b326c6',
  
        indexName: 'armsom',
  
        // Optional: see doc section below
        contextualSearch: true,
  
        // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
        // externalUrlRegex: 'external\\.com|domain\\.com',
  
        // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
        // replaceSearchResultPathname: {
        //   from: '/docs/', // or as RegExp: /\/docs\//
        //   to: '/',
        // },
  
        // Optional: Algolia search parameters
        // searchParameters: {},
  
        // Optional: path for search page that enabled by default (`false` to disable it)
        // searchPagePath: 'search',
  
        //... other Algolia params
      },
    }),
};

module.exports = config;
