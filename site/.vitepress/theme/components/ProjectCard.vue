<script setup lang="ts">
import ItfLink from './ItfLink.vue';
import type {Project} from '../data/catalog';

defineProps<{project: Project}>();
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
</script>

<template>
  <article class="tool-card">
    <div class="tool-head">
      <span class="tool-icon" aria-hidden="true">{{ project.name[0] }}</span>
      <div><h3><ItfLink :to="project.projectUrl">{{ project.name }}</ItfLink></h3><small>{{ project.platformTags.join(' · ') }}</small></div>
      <span :class="['badge', `m-${slug(project.maturity)}`]">{{ project.maturity }}</span>
    </div>
    <p>{{ project.summary }}</p>
    <div class="card-links">
      <ItfLink :to="project.documentationUrl">Docs <span aria-hidden="true">↗</span></ItfLink>
      <ItfLink v-if="project.sourceUrl" :to="project.sourceUrl">Source <span aria-hidden="true">↗</span></ItfLink>
    </div>
  </article>
</template>
