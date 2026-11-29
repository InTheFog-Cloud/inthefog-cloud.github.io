import {defineConfig, type DefaultTheme} from 'vitepress';

const site = 'https://inthefog.cloud';

export default defineConfig({
  title: 'InTheFog',
  description: 'Guides, tools and labs for private clouds powered by Hyper-V and Azure Local, with Azure Arc and hybrid operations across both.',
  lang: 'en',
  outDir: '../build',
  cleanUrls: false,
  lastUpdated: false,
  // Daylight is light by default, also when the visitor's system prefers dark; the toggle still switches.
  appearance: {initialValue: 'light'} as unknown as true,
  sitemap: {hostname: site},
  head: [
    ['link', {rel: 'icon', href: '/img/fog-mark.svg', type: 'image/svg+xml'}],
    ['meta', {name: 'theme-color', content: '#4338ca'}],
    ['meta', {property: 'og:type', content: 'website'}],
    ['meta', {property: 'og:site_name', content: 'InTheFog'}],
    ['meta', {property: 'og:image', content: `${site}/img/social-card.svg`}],
    ['meta', {name: 'twitter:card', content: 'summary_large_image'}],
    ['meta', {name: 'twitter:image', content: `${site}/img/social-card.svg`}],
  ],
  transformPageData(pageData) {
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '/');
    const canonical = typeof pageData.frontmatter.canonical === 'string' ? `${site}${pageData.frontmatter.canonical}` : `${site}/${path}`;
    pageData.frontmatter.head ??= [];
    pageData.frontmatter.head.push(
      ['link', {rel: 'canonical', href: canonical}],
      ['meta', {property: 'og:url', content: `${site}/${path}`}],
      ['meta', {property: 'og:title', content: pageData.title ? `${pageData.title} | InTheFog` : 'InTheFog'}],
      ['meta', {property: 'og:description', content: pageData.description || 'Private cloud, out of the fog.'}],
    );
  },
  themeConfig: {
    logo: {src: '/img/fog-mark.svg', alt: ''},
    siteTitle: 'InTheFog',
    nav: [
      {text: 'Platforms', items: [
        {text: 'Hyper-V', link: '/hyper-v/'},
        {text: 'Azure Local', link: '/azure-local/'},
        {text: 'Azure Arc', link: '/azure-arc/'},
        {text: 'Hybrid operations', link: '/operations/'},
        {text: 'Compare', link: '/compare/'},
      ]},
      {text: 'Tools', link: '/tools/'},
      {text: 'Documentation', link: '/docs/', activeMatch: '^/docs/'},
      {text: 'About', link: '/about/'},
    ] satisfies DefaultTheme.NavItem[],
    socialLinks: [{icon: 'github', link: 'https://github.com/InTheFog-Cloud', ariaLabel: 'InTheFog on GitHub'}],
    sidebar: {
      '/docs/': [{text: 'Guide', items: [
        {text: 'A clearer starting point', link: '/docs/'},
        {text: 'Hyper-V private clouds', link: '/docs/hyper-v/'},
        {text: 'Azure Local', link: '/docs/azure-local/'},
        {text: 'Azure Arc', link: '/docs/azure-arc/'},
        {text: 'Hybrid operations', link: '/docs/hybrid-operations/'},
      ]}],
    },
    search: {provider: 'local'},
    outline: {level: [2, 3], label: 'On this page'},
    docFooter: {prev: 'Previous', next: 'Next'},
    externalLinkIcon: true,
    notFound: {
      title: 'Page Not Found',
      quote: 'This page is lost in the fog. The tools catalog and the platform pages are a good place to start again.',
      linkText: 'Back to the home page',
      linkLabel: 'Go to the home page',
    },
  },
});
