import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.open-trading.dev',
  integrations: [
    starlight({
      title: 'OpenTrading Docs',
      description:
        'Install OpenTrading, develop the workstation, connect MCP tools, and run your own stack.',
      favicon: '/favicon.svg',
      logo: {
        src: './public/brand/app-icon-ot.svg',
        alt: 'OpenTrading',
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/open-trading-ai/OpenTrading',
        },
      ],
      editLink: {
        baseUrl:
          'https://github.com/open-trading-ai/open-trading.dev/edit/dev/apps/docs/',
      },
      customCss: ['./src/styles/custom.css'],
      components: {
        Hero: './src/components/DocsHero.astro',
        Footer: './src/components/DocsFooter.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      expressiveCode: {
        themes: ['github-dark', 'github-light'],
        useStarlightUiThemeColors: true,
        styleOverrides: {
          borderRadius: '0.375rem',
          codeBackground: 'var(--ot-panel)',
          codeSelectionBackground: 'var(--sl-color-gray-5)',
          codeFontFamily: 'var(--sl-font-mono)',
          codeFontSize: '0.8125rem',
          codeLineHeight: '1.8',
          focusBorder: 'var(--sl-color-white)',
        },
      },
      sidebar: [
        {
          label: 'Start',
          items: [
            { label: 'Overview', slug: 'index' },
            { label: 'Get started', slug: 'get-started' },
            { label: 'Desktop', slug: 'desktop' },
          ],
        },
        {
          label: 'Develop',
          items: [
            { label: 'Local development', slug: 'develop' },
            { label: 'Make commands', slug: 'make' },
            { label: 'Architecture', slug: 'architecture' },
          ],
        },
        {
          label: 'Integrate',
          items: [{ label: 'MCP tools', slug: 'mcp' }],
        },
        {
          label: 'Operate',
          items: [
            { label: 'Deployment', slug: 'deployment' },
            { label: 'Configuration', slug: 'configuration' },
            { label: 'Database & persistence', slug: 'database' },
            { label: 'Troubleshooting', slug: 'troubleshooting' },
          ],
        },
        {
          label: 'Project',
          items: [
            { label: 'Contributing', slug: 'contributing' },
            { label: 'Security', slug: 'security' },
            { label: 'Releasing', slug: 'releasing' },
          ],
        },
      ],
      head: [
        {
          tag: 'script',
          attrs: { src: '/ga-consent.js' },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            content: '#111316',
          },
        },
      ],
    }),
  ],
});
