/** Site-wide constants. */
export const SITE = {
  name: 'Crustline',
  tagline: 'Open protocol for game server discovery',
  description:
    'List your game server on many independent hubs at once. No platform can delist you, and you keep your engine, your launcher and your players.',
  sourceUrl: 'https://github.com/crustline-org',
} as const;

export const MAIN_NAV = [
  { label: 'For server owners', href: '/#compare' },
  { label: 'Docs', href: '/docs/' },
  { label: 'Source code', href: SITE.sourceUrl },
] as const;

export interface DocsGroup {
  title: string;
  items: { label: string; href: string }[];
}

/** Sidebar of the documentation. The order here is also the previous/next order. */
export const DOCS_NAV: DocsGroup[] = [
  {
    title: 'Getting started',
    items: [
      { label: 'Introduction', href: '/docs/' },
      { label: 'Connect your server', href: '/docs/connect-your-server/' },
      { label: 'First start', href: '/docs/first-start/' },
    ],
  },
  {
    title: 'Concepts',
    items: [
      { label: 'Visibility modes', href: '/docs/visibility-modes/' },
      { label: 'Node roles', href: '/docs/node-roles/' },
    ],
  },
];
