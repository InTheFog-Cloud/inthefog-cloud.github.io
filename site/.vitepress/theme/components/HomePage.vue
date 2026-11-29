<script setup lang="ts">
import ItfLink from './ItfLink.vue';
import ProjectCard from './ProjectCard.vue';
import PlatformCard from './PlatformCard.vue';
import {projects, byName} from '../data/catalog';
import {corePlatforms, crossPlatforms, journey} from '../data/platforms';

const featured = projects.filter(p => p.featured);
const toolCount = (tag: string) => projects.filter(t => t.platformTags.includes(tag)).length;
const chips = (names: string[]) => names.flatMap(n => { const t = byName(n); return t ? [t] : []; });
</script>

<template>
  <main class="itf">
    <section class="home-hero"><div class="container hero-in">
      <div>
        <p class="eyebrow">Private and hybrid cloud engineering</p>
        <h1>Private cloud, out of the fog.</h1>
        <p class="lead">Guides, tools and labs for private clouds powered by <b>Hyper-V</b> and <b>Azure Local</b>, with Azure Arc and hybrid operations across both: from the first discovery session to day 2.</p>
        <div class="cta"><a class="btn primary" href="/hyper-v/">◫ Hyper-V private cloud</a><a class="btn primary" href="/azure-local/">▦ Azure Local</a><a class="btn" href="/compare/">Compare them</a></div>
      </div>
      <div class="hero-art" aria-hidden="true"><div class="fog f1"/><div class="fog f2"/><div class="fog f3"/>
        <div class="layers"><span class="l-top">Day 2 · Azure Arc · Monitoring · Automation</span><div class="l-mid"><span>Hyper-V<small>Windows Server</small></span><span>Azure Local<small>Managed from Azure</small></span></div><span class="l-base">Your hardware: servers, network, storage</span></div>
      </div>
    </div></section>

    <section class="container block"><div class="block-head"><h2>Choose your private cloud</h2><a href="/compare/">Compare Hyper-V and Azure Local →</a></div>
      <div class="grid g2">
        <div v-for="p in corePlatforms" :key="p.id" class="choose-card">
          <div class="choose-head"><span class="pi big" aria-hidden="true">{{ p.icon }}</span><div><h3>{{ p.name }}</h3><span class="kicker">{{ p.kicker }}</span></div></div>
          <p>{{ p.summary }}</p>
          <ul class="ticks"><li v-for="x in p.points" :key="x">{{ x }}</li></ul>
          <div class="cta"><a class="btn primary" :href="p.route">Explore {{ p.name }}</a><ItfLink class="btn" :to="p.guides[0].to">{{ p.guides[0].title }}</ItfLink></div>
          <small class="muted">{{ toolCount(p.tag) }} tools</small>
        </div>
      </div>
    </section>

    <section class="container block"><div class="block-head"><h2>Across both</h2></div>
      <div class="grid g2"><PlatformCard v-for="p in crossPlatforms" :key="p.id" :platform="p"/></div>
    </section>

    <section class="container block"><div class="block-head"><h2>One journey, two platforms</h2><span class="muted">The same stages, with the tools for each</span></div>
      <ol class="journey">
        <li v-for="(s, i) in journey" :key="s.stage"><span class="jn">{{ i + 1 }}</span><b>{{ s.stage }}</b>
          <div class="jrow"><small>◫ Hyper-V</small><template v-if="s.hyperV.length"><ItfLink v-for="t in chips(s.hyperV)" :key="t.name" class="chip-link" :to="t.projectUrl">{{ t.name }}</ItfLink></template><em v-else>Guide</em></div>
          <div class="jrow"><small>▦ Azure Local</small><template v-if="s.azureLocal.length"><ItfLink v-for="t in chips(s.azureLocal)" :key="t.name" class="chip-link" :to="t.projectUrl">{{ t.name }}</ItfLink></template><em v-else>Guide</em></div>
        </li>
      </ol>
    </section>

    <section class="container block"><div class="block-head"><h2>Featured tools</h2><a href="/tools/">All {{ projects.length }} tools →</a></div>
      <div class="grid g3"><ProjectCard v-for="p in featured" :key="p.name" :project="p"/></div>
    </section>
  </main>
</template>
