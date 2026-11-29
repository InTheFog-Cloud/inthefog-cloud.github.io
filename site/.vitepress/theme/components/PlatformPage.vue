<script setup lang="ts">
import {computed} from 'vue';
import ItfLink from './ItfLink.vue';
import PageHero from './PageHero.vue';
import ProjectCard from './ProjectCard.vue';
import PlatformCard from './PlatformCard.vue';
import {projects} from '../data/catalog';
import {platformList, corePlatforms, crossPlatforms} from '../data/platforms';

const props = defineProps<{id: string}>();
const p = computed(() => platformList.find(x => x.id === props.id)!);
const tools = computed(() => projects.filter(t => t.platformTags.includes(p.value.tag)));
const other = computed(() => p.value.core ? corePlatforms.find(x => x.id !== p.value.id) : undefined);
const related = computed(() => p.value.core ? crossPlatforms : corePlatforms);
</script>

<template>
  <main class="itf">
    <PageHero :crumb="p.name" :eyebrow="p.kicker" :title="p.name" :lead="p.summary" :icon="p.icon">
      <a v-if="other" class="switch-link" href="/compare/">Compare with {{ other.name }} →</a>
    </PageHero>
    <section v-if="p.points.length" class="container block"><ul class="ticks"><li v-for="x in p.points" :key="x">{{ x }}</li></ul></section>
    <section class="container block"><div class="block-head"><h2>Guides</h2></div>
      <div class="grid g3">
        <ItfLink v-for="g in p.guides" :key="g.title" class="card-link guide-card" :to="g.to"><h3>{{ g.title }}</h3><p>{{ g.detail }}</p><span class="go">Open →</span></ItfLink>
      </div>
      <div v-if="p.next" class="callout"><b>Coming next.</b> {{ p.next }}</div>
    </section>
    <section class="container block"><div class="block-head"><h2>{{ p.name }} tools</h2><a href="/tools/">All tools →</a></div>
      <div v-if="tools.length" class="grid g3"><ProjectCard v-for="t in tools" :key="t.name" :project="t"/></div>
      <p v-else class="muted">Tools for this platform are in the lab.</p>
    </section>
    <section class="container block"><div class="block-head"><h2>{{ p.core ? 'Across both' : 'Works with both private clouds' }}</h2></div>
      <div class="grid g2"><PlatformCard v-for="r in related" :key="r.id" :platform="r"/></div>
    </section>
  </main>
</template>
