// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Odoo Docs',
  tagline: 'Documentation for our custom Odoo modules',
  favicon: 'img/nebero-favicon.png?v=1',

  headTags: [
    {
      tagName: 'link',
      attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap',
      },
    },
  ],

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // TODO: replace with the real production domain before going live.
  url: 'https://docs.nebero.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: '/',

  organizationName: 'nebero-systems',
  projectName: 'odoo-docs',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Once you have a real repo, set this to get "Edit this page" links, e.g.:
          // editUrl: 'https://github.com/<org>/<repo>/tree/main/',
          // The docs in `docs/` are the stable, released version. They are served
          // directly at `/docs/` (there is no /docs/next/ layer) and are labelled 19.0.
          // The version badge (styled in src/css/custom.css) makes the release visible.
          // Two separate doc sets, shown as a version picker in the navbar:
          //   Nebero -> versioned_docs/version-nebero  (served at /docs)
          //   Client -> versioned_docs/version-client  (served at /docs/client)
          // There is no `docs/` folder; edit the files inside versioned_docs/.
          includeCurrentVersion: false,
          lastVersion: 'nebero',
          versions: {
            nebero: { label: 'Nebero', path: '', badge: false, banner: 'none' },
            client: { label: 'Client', path: 'client', badge: false, banner: 'none' },
          },
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        // Index the docs client-side; no external service/account needed.
        hashed: true,
        language: ['en'],
        indexDocs: true,
        indexBlog: false,
        indexPages: false,
        docsRouteBasePath: '/docs',
        docsDir: ['versioned_docs/version-nebero', 'versioned_docs/version-client'],
        // No Ctrl/Cmd+K shortcut and no keyboard hint in the search box.
        searchBarShortcut: false,
        searchBarShortcutHint: false,
      },
    ],
    '@docusaurus/theme-mermaid',
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/nebero-logo.png',
      metadata: [
        {
          name: 'description',
          content:
            'Documentation for our custom Odoo modules — payroll, employees, sales, helpdesk, and administration.',
        },
      ],
      colorMode: {
        respectPrefersColorScheme: true,
      },
      mermaid: {
        theme: { light: 'neutral', dark: 'dark' },
      },
      navbar: {
        title: 'Odoo Docs',
        logo: {
          alt: 'Nebero Systems',
          src: 'img/nebero-logo.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Docs',
          },
          // Nebero | Client docs picker
          { type: 'docsVersionDropdown', position: 'right' },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Introduction',
                to: '/docs/',
              },
              {
                label: 'Helpdesk Support',
                to: '/docs/helpdesk-support',
              },
              {
                label: 'HRMS',
                to: '/docs/hrms',
              },
              {
                label: 'Sales',
                to: '/docs/sales',
              },
              {
                label: 'Administration',
                to: '/docs/administration',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Nebero. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
