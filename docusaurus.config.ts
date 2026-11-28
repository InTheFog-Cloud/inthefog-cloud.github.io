import type {Config} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';

const config: Config = {
  title: 'InTheFog',
  tagline: 'Private cloud, out of the fog.',
  favicon: 'img/fog-mark.svg',
  url: 'https://inthefog.cloud',
  baseUrl: '/',
  organizationName: 'InTheFog-Cloud',
  projectName: 'inthefog-cloud.github.io',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'en', locales: ['en']},
  presets: [['classic', {
    docs: {sidebarPath: './sidebars.ts', routeBasePath: 'docs'},
    blog: false,
    theme: {customCss: './src/css/custom.css'},
  } satisfies Options]],
  themeConfig: {
    image: 'img/social-card.svg',
    colorMode: {defaultMode: 'light', respectPrefersColorScheme: false},
    navbar: {
      title: 'InTheFog',
      logo: {alt: '', src: 'img/fog-mark.svg'},
      items: [
        {type: 'dropdown', label: 'Platforms', position: 'left', className: 'navbar-platforms', items: [
          {to: '/hyper-v/', label: 'Hyper-V'},
          {to: '/azure-local/', label: 'Azure Local'},
          {to: '/azure-arc/', label: 'Azure Arc'},
          {to: '/operations/', label: 'Hybrid operations'},
          {to: '/compare/', label: 'Compare'},
        ]},
        {to: '/tools/', label: 'Tools', position: 'left'},
        {to: '/docs/', label: 'Documentation', position: 'left'},
        {to: '/about/', label: 'About', position: 'left'},
        {href: 'https://github.com/InTheFog-Cloud', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      links: [
        {title: 'Private cloud', items: [{label: 'Hyper-V', to: '/hyper-v/'}, {label: 'Azure Local', to: '/azure-local/'}, {label: 'Compare', to: '/compare/'}]},
        {title: 'Across both', items: [{label: 'Azure Arc', to: '/azure-arc/'}, {label: 'Hybrid operations', to: '/operations/'}]},
        {title: 'Explore', items: [{label: 'Tools', to: '/tools/'}, {label: 'Documentation', to: '/docs/'}, {label: 'azurelocal.cloud', href: 'https://azurelocal.cloud'}, {label: 'HCS Labs', href: 'https://labs.hybridsolutions.cloud'}]},
        {title: 'InTheFog', items: [{label: 'About', to: '/about/'}, {label: 'GitHub', href: 'https://github.com/InTheFog-Cloud'}]},
      ],
      copyright: `© ${new Date().getFullYear()} InTheFog · A Hybrid Cloud Solutions project.`,
    },
  } satisfies ThemeConfig,
};
export default config;