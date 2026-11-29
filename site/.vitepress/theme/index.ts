import {h} from 'vue';
import type {Theme} from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import PlatformBar from './components/PlatformBar.vue';
import SiteFooter from './components/SiteFooter.vue';
import HomePage from './components/HomePage.vue';
import ToolsCatalog from './components/ToolsCatalog.vue';
import ComparePage from './components/ComparePage.vue';
import PlatformPage from './components/PlatformPage.vue';
import AboutPage from './components/AboutPage.vue';
import MovedPage from './components/MovedPage.vue';
import './style.css';

export default {
  extends: DefaultTheme,
  // The platform bar is the second tier of the header: it sits in the nav (after the skip link and the main menu, so the
  // keyboard order follows the screen) and style.css fixes it under the nav. The footer is on every page.
  Layout: () => h(DefaultTheme.Layout, null, {
    'nav-bar-content-after': () => h(PlatformBar),
    'layout-bottom': () => h(SiteFooter),
  }),
  enhanceApp({app}) {
    app.component('HomePage', HomePage);
    app.component('ToolsCatalog', ToolsCatalog);
    app.component('ComparePage', ComparePage);
    app.component('PlatformPage', PlatformPage);
    app.component('AboutPage', AboutPage);
    app.component('MovedPage', MovedPage);
  },
} satisfies Theme;
