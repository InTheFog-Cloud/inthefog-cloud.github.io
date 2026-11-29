<script setup lang="ts">
import {computed, ref} from 'vue';
import PageHero from './PageHero.vue';
import ProjectCard from './ProjectCard.vue';
import {projects, platforms, maturities} from '../data/catalog';

const query = ref('');
const platform = ref('All platforms');
const maturity = ref('Any maturity');
const visible = computed(() => projects.filter(p =>
  (platform.value === 'All platforms' || p.platformTags.includes(platform.value)) &&
  (maturity.value === 'Any maturity' || p.maturity === maturity.value) &&
  `${p.name} ${p.summary} ${p.platformTags.join(' ')}`.toLowerCase().includes(query.value.trim().toLowerCase())));
const reset = () => { query.value = ''; platform.value = 'All platforms'; maturity.value = 'Any maturity'; };
</script>

<template>
  <main class="itf">
    <PageHero crumb="Tools" title="Tools" lead="Every tool for both private clouds and across them, with its docs and source."/>
    <section class="container block">
      <div class="catalog-controls">
        <div><label for="tool-search">Search tools</label><input id="tool-search" v-model="query" type="search" placeholder="Name, platform, or purpose…"></div>
        <div><label for="platform-filter">Platform</label><select id="platform-filter" v-model="platform"><option v-for="o in ['All platforms', ...platforms]" :key="o">{{ o }}</option></select></div>
        <div><label for="maturity-filter">Maturity</label><select id="maturity-filter" v-model="maturity"><option v-for="o in ['Any maturity', ...maturities]" :key="o">{{ o }}</option></select></div>
      </div>
      <p class="result-count" role="status" aria-live="polite">{{ visible.length }} {{ visible.length === 1 ? 'tool' : 'tools' }} found</p>
      <div v-if="visible.length" class="grid g3"><ProjectCard v-for="p in visible" :key="p.name" :project="p"/></div>
      <div v-else class="empty-state"><h2>No tools match yet.</h2><p>Try another search or show all platforms.</p><button class="btn primary" type="button" @click="reset">Reset filters</button></div>
    </section>
  </main>
</template>
