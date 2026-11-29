<script setup lang="ts">
import {useRoute} from 'vitepress';
import {corePlatforms, crossPlatforms} from '../data/platforms';

const route = useRoute();
const on = (path: string) => route.path.replace(/index\.html$/, '').startsWith(path) ? 'on' : undefined;
</script>

<template>
  <nav class="platform-bar" aria-label="Platforms"><div class="container">
    <span class="bar-label">Private cloud</span>
    <a v-for="p in corePlatforms" :key="p.id" :class="on(p.route)" :href="p.route">{{ p.name }}</a>
    <span class="bar-sep" aria-hidden="true"/>
    <span class="bar-label">Across both</span>
    <a v-for="p in crossPlatforms" :key="p.id" :class="on(p.route)" :href="p.route">{{ p.name }}</a>
    <span class="bar-sep" aria-hidden="true"/>
    <a :class="on('/compare/')" href="/compare/">Compare</a>
  </div></nav>
</template>
