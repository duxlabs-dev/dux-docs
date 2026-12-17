import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type { PrismTheme } from 'prism-react-renderer';
import path from 'path';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// Custom Dank Purple Prism themes. Token hues are split so keys, values, types
// and keywords read differently; every token is >= 4.5:1 on its code background.
// Light code bg is deliberately off the page bg (#f8f7fb) so blocks have a surface.
const dankPurple: PrismTheme = {
  plain: {
    color: '#e4e4e7',
    backgroundColor: '#2e2a3d',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: {color: '#a09cb8', fontStyle: 'italic'},
    },
    {
      types: ['punctuation', 'operator'],
      style: {color: '#bdb9d2'},
    },
    {
      types: ['namespace'],
      style: {color: '#4fd9c0'},
    },
    {
      types: ['keyword', 'atrule'],
      style: {color: '#c99bff'},
    },
    {
      types: ['function'],
      style: {color: '#a3adff'},
    },
    {
      types: ['property', 'attr-name'],
      style: {color: '#6fc3ff'},
    },
    {
      types: ['string', 'char', 'attr-value', 'inserted'],
      style: {color: '#a6e38c'},
    },
    {
      types: ['number', 'boolean', 'constant', 'symbol'],
      style: {color: '#ffc86b'},
    },
    {
      types: ['tag', 'deleted'],
      style: {color: '#ff8aa3'},
    },
    {
      types: ['class-name', 'builtin', 'selector'],
      style: {color: '#4fd9c0'},
    },
    {
      types: ['variable', 'entity', 'url'],
      style: {color: '#86d9ee'},
    },
    {
      types: ['regex', 'important'],
      style: {color: '#ff9d72'},
    },
    {
      types: ['important', 'bold'],
      style: {fontWeight: 'bold'},
    },
    {
      types: ['italic'],
      style: {fontStyle: 'italic'},
    },
  ],
};

const dankPurpleLight: PrismTheme = {
  plain: {
    color: '#2e2a3d',
    backgroundColor: '#ece6f4',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: {color: '#5d5873', fontStyle: 'italic'},
    },
    {
      types: ['punctuation', 'operator'],
      style: {color: '#4c4763'},
    },
    {
      types: ['namespace'],
      style: {color: '#066f63'},
    },
    {
      types: ['keyword', 'atrule'],
      style: {color: '#6f3fcf'},
    },
    {
      types: ['function'],
      style: {color: '#3f4fd0'},
    },
    {
      types: ['property', 'attr-name'],
      style: {color: '#0a5ca8'},
    },
    {
      types: ['string', 'char', 'attr-value', 'inserted'],
      style: {color: '#25703a'},
    },
    {
      types: ['number', 'boolean', 'constant', 'symbol'],
      style: {color: '#8a4b00'},
    },
    {
      types: ['tag', 'deleted'],
      style: {color: '#b01f4a'},
    },
    {
      types: ['class-name', 'builtin', 'selector'],
      style: {color: '#066f63'},
    },
    {
      types: ['variable', 'entity', 'url'],
      style: {color: '#006b86'},
    },
    {
      types: ['regex', 'important'],
      style: {color: '#ad3f0a'},
    },
    {
      types: ['important', 'bold'],
      style: {fontWeight: 'bold'},
    },
    {
      types: ['italic'],
      style: {fontStyle: 'italic'},
    },
  ],
};

const proseOnly = (content: string) =>
  content
    .replace(/^export const[\s\S]*?^};$/gm, '')
    .replace(/^import .*$/gm, '')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/<details\b[\s\S]*?<\/details>/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/^\s*(light|dark|sources|style|alt)[:=].*$/gm, '')
    .replace(/^\|.*$/gm, '')
    .replace(/```[\s\S]*?```/g, '');

const config: Config = {
  title: 'Dux',
  tagline: 'Dux Modular Shell and tools for any Wayland compositor with layer-shell support.',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    faster: {
      // SWC HTML minifier strips optional <main>/<div> tags on blog pages and
      // breaks the three-column layout (content appears unformatted below footer).
      swcHtmlMinimizer: false,
    },
  },

  // Add favicon, icons, and Open Graph meta tags
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/img/favicon-16x16.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/img/favicon-32x32.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/png',
        sizes: '48x48',
        href: '/img/favicon-48x48.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/img/apple-touch-icon.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'manifest',
        href: '/img/site.webmanifest',
      },
    },
    // Open Graph meta tags for social media previews (fallback - per-page images override this)
    {
      tagName: 'meta',
      attributes: {
        property: 'og:type',
        content: 'website',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        property: 'og:site_name',
        content: 'Dux',
      },
    },
    // Twitter Card meta tags
    {
      tagName: 'meta',
      attributes: {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'twitter:site',
        content: '@DuxLabsDev',
      },
    },
    // Mastodon: profile link verification and link-preview author attribution
    {
      tagName: 'link',
      attributes: {
        rel: 'me',
        href: 'https://mastodon.social/@DuxLabs',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'fediverse:creator',
        content: '@DuxLabs@mastodon.social',
      },
    },
    // Organization structured data linking the official profiles
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Dux Labs',
        url: 'https://duxlabs.dev',
        logo: 'https://duxlabs.dev/img/dux-logo.png',
        sameAs: [
          'https://github.com/duxlabs-dev',
          'https://x.com/DuxLabsDev',
          'https://mastodon.social/@DuxLabs',
          'https://www.reddit.com/r/duxlabs',
          'https://discord.gg/ppWTpKmPgT',
        ],
      }),
    },
  ],

  // Set the production url of your site here
  url: 'https://duxlabs.dev',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'duxlabs-dev', // Usually your GitHub org/user name.
  projectName: 'dux-docs', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/duxlabs-dev/dux-docs/tree/master',
          // Needs git history at build time; see Dockerfile (git must be installed).
          showLastUpdateTime: true,
          lastVersion: '2.2',
          versions: {
            current: {
              label: '2.3',
              path: '2.3',
              banner: 'unreleased',
            },
            '2.2': {
              label: '2.2',
              path: '',
            },
            '2.1': {
              label: '2.1',
              path: '2.1',
            },
            '2.0': {
              label: '2.0',
              path: '2.0',
            },
          },
        },
        blog: {
          showReadingTime: true,
          readingTime: ({content, locale, defaultReadingTime}) =>
            defaultReadingTime({content: proseOnly(content), locale}),
          blogTitle: 'Dux Updates',
          blogDescription: 'News, releases, and updates from the Dux project.',
          blogSidebarTitle: 'Recent Posts',
          blogSidebarCount: 5,
          feedOptions: {
            type: ['rss', 'atom'],
            copyright: `Copyright © ${new Date().getFullYear()} Dux Labs`,
          },
        },
        theme: {
          customCss: ['./src/css/m3e.css', './src/css/custom.css'],
        },
      } satisfies Preset.Options,
    ],
  ],

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  plugins: [
    () => ({
      name: 'm3e',
      configurePostCss(options) {
        options.plugins.push(require('@tailwindcss/postcss'));
        return options;
      },
      configureWebpack() {
        return {resolve: {alias: {'@': path.resolve(__dirname, 'src')}}};
      },
    }),
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
    [
      require.resolve('plugin-image-zoom'),
      {
        id: 'image-zoom-fullscreen',
      },
    ],
    [
      require.resolve('@actinc/docusaurus-plugin-panzoom'),
      {
        id: 'mermaid-panzoom',
      },
    ],
    [
      '@dipakparmar/docusaurus-plugin-umami',
      {
        websiteID: 'b79205dd-087a-4fbd-b7d7-c60650c76414',
        analyticsDomain: 'umami.duxlabs.dev',
        dataAutoTrack: true,
        dataDomains: 'duxlabs.dev,danklinux.com',
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [{from: '/blog/v1-7-release', to: '/blog/v2-0-release'}],
        createRedirects(existingPath: string) {
          const qtRuntime = existingPath.match(/^(\/docs\/(?:[\d.]+\/)?)qtruntime(\/.*)?$/);
          if (qtRuntime) {
            return [`${qtRuntime[1]}qtbase${qtRuntime[2] ?? ''}`];
          }
          const map: [string, string[]][] = [
            ['/docs/dms/', ['/docs/dankmaterialshell/']],
            ['/docs/dms-greeter/', ['/docs/dankgreeter/']],
            ['/docs/dsearch/', ['/docs/danksearch/']],
            ['/docs/dcal/', ['/docs/dankcalendar/']],
            ['/docs/repo/', ['/docs/packaging/', '/docs/danklinux/']],
            ['/docs/dms', ['/docs/dankmaterialshell']],
            ['/docs/dms-greeter', ['/docs/dankgreeter']],
            ['/docs/dsearch', ['/docs/danksearch']],
            ['/docs/dcal', ['/docs/dankcalendar']],
            ['/docs/repo', ['/docs/packaging', '/docs/danklinux']],
            ['/docs/duxinstall', ['/docs/dankinstall']],
          ];
          for (const [neu, olds] of map) {
            if (existingPath === neu || existingPath.startsWith(neu.endsWith('/') ? neu : neu + '/')) {
              return olds.map((old) => existingPath.replace(neu, old));
            }
          }
          return undefined;
        },
      },
    ],
    [
      '@acid-info/docusaurus-og',
      {
        path: './preview-images',
        imageRenderers: {
          'docusaurus-plugin-content-docs': require('./lib/ImageRenderers').docs,
          'docusaurus-plugin-content-pages': require('./lib/ImageRenderers').pages,
          'docusaurus-plugin-content-blog': require('./lib/ImageRenderers').blog,
        },
      },
    ],
  ],

  themeConfig: {
    // Replace with your project's social card (fallback for pages without images)
    image: 'img/homepage/dux-preview.png',
    announcementBar: {
      id: 'v2-2-release',
      content:
        '<b>Dux Desktop 2.2 Teddy Bear.</b> <span class="announcement-detail">New runtime, redesigned control center, config profiles, Dux Edit, and Dux Icons.</span> <a class="announcement-cta" href="/blog/v2-2-release">Read the announcement</a>',
      backgroundColor: '#6B46C1',
      textColor: '#ffffff',
      isCloseable: true,
    },
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    // Panzoom configuration for Mermaid diagrams only (images use fullscreen zoom)
    zoom: {
      selectors: [
        'div.mermaid[data-processed="true"]',
        'div.docusaurus-mermaid-container',
      ],
      wrap: true,
      timeout: 1000,
    },
    navbar: {
      logo: {
        alt: 'Dux Labs Logo',
        src: 'img/dux-labs-logo-light.svg',
        srcDark: 'img/dux-labs-logo-dark.svg',
      },
      items: [
        {
          to: '/docs/getting-started',
          label: 'Install',
          position: 'right',
          activeBasePath: '/docs/getting-started',
          className: 'navbar-install-link',
        },
        {
          to: '/docs/',
          label: 'Docs',
          position: 'right',
          activeBaseRegex: '^/docs(?!/getting-started|/dms/plugins-overview).*',
        },
        {
          to: '/plugins',
          label: 'Plugins',
          position: 'right',
          activeBasePath: '/plugins',
        },
        {
          href: 'https://wallpaper.duxlabs.dev',
          label: 'Wallpaper',
          position: 'right',
          className: 'navbar-wallpaper-link',
        },
        {
          to: '/blog',
          label: 'Updates',
          position: 'right',
        },
        {
          type: 'search',
          position: 'right',
        },
        {
          type: 'docsVersionDropdown',
          position: 'right',
          className: 'navbar-version-dropdown',
        },
        {
          href: 'https://github.com/duxlabs-dev/dux-shell',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },
        {
          href: 'https://discord.gg/ppWTpKmPgT',
          position: 'right',
          className: 'navbar-discord-link',
          'aria-label': 'Discord community',
        },
        {
          href: 'https://ko-fi.com/duxlabs',
          position: 'right',
          className: 'navbar-kofi-link',
          'aria-label': 'Support on Ko-fi',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          items: [
            {
              label: 'Install',
              to: '/docs/getting-started',
            },
            {
              label: 'Docs',
              to: '/docs/',
            },
            {
              label: 'Contributing',
              to: '/docs/contributing',
            },
            {
              label: 'Sponsors',
              to: '/sponsors',
            },
            {
              label: 'Contributors',
              to: '/contributors',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Dux Labs • MIT License`,
    },
    prism: {
      theme: dankPurpleLight,
      darkTheme: dankPurple,
      // Prism components only. kdl/conf/pam/cron have none: they are registered by
      // src/theme/prism-include-languages.ts (conf aliases ini).
      additionalLanguages: ['bash', 'shell-session', 'json', 'yaml', 'toml', 'ini', 'properties', 'lua', 'diff', 'rust', 'python', 'ruby', 'javascript', 'typescript', 'qml', 'nix'],
    },
  },
};

export default config;
