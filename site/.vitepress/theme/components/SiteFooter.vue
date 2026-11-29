<script setup lang="ts">
import ItfLink from './ItfLink.vue';

const columns: {title: string; links: {label: string; to: string}[]}[] = [
  {title: 'Private cloud', links: [{label: 'Hyper-V', to: '/hyper-v/'}, {label: 'Azure Local', to: '/azure-local/'}, {label: 'Compare', to: '/compare/'}]},
  {title: 'Across both', links: [{label: 'Azure Arc', to: '/azure-arc/'}, {label: 'Hybrid operations', to: '/operations/'}]},
  {title: 'Explore', links: [{label: 'Tools', to: '/tools/'}, {label: 'Documentation', to: '/docs/'}, {label: 'azurelocal.cloud', to: 'https://azurelocal.cloud'}, {label: 'HCS Labs', to: 'https://labs.hybridsolutions.cloud'}]},
  {title: 'InTheFog', links: [{label: 'About', to: '/about/'}, {label: 'GitHub', to: 'https://github.com/InTheFog-Cloud'}]},
];
const year = new Date().getFullYear();
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-cols">
        <div v-for="c in columns" :key="c.title"><p class="footer-title">{{ c.title }}</p>
          <ul><li v-for="l in c.links" :key="l.label"><ItfLink :to="l.to">{{ l.label }}<span v-if="l.to.startsWith('http')" class="ext" aria-hidden="true"> ↗</span></ItfLink></li></ul>
        </div>
      </div>
      <p class="copyright">© {{ year }} InTheFog · A Hybrid Cloud Solutions project.</p>
    </div>
  </footer>
</template>
