import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.open-trading.dev',
  integrations: [
    starlight({
      title: 'OpenTrading Docs',
      description:
        'Reference docs for OpenTrading: get started, develop, security, releasing, and MCP.',
      favicon: '/brand/app-icon-ot.svg',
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
      sidebar: [
        {
          label: 'Guides',
          items: [
            { label: 'Overview', slug: 'index' },
            { label: 'Get started', slug: 'get-started' },
            { label: 'Develop', slug: 'develop' },
            { label: 'MCP', slug: 'mcp' },
            { label: 'Security', slug: 'security' },
            { label: 'Releasing', slug: 'releasing' },
          ],
        },
      ],
      head: [
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            content: '#131722',
          },
        },
      ],
    }),
  ],
});
