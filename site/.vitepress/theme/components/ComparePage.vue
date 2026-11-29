<script setup lang="ts">
import ItfLink from './ItfLink.vue';
import PageHero from './PageHero.vue';
import PlatformCard from './PlatformCard.vue';
import {comparison, crossPlatforms} from '../data/platforms';
</script>

<template>
  <main class="itf">
    <PageHero crumb="Compare" eyebrow="Private cloud" title="Hyper-V or Azure Local?" lead="Both run your VMs on your own hardware with failover clustering. They differ in how they are licensed, managed, updated and connected to Azure."/>
    <section class="container block"><div class="table-wrap"><table class="compare-table">
      <thead><tr><th scope="col"><span class="sr-only">Topic</span></th><th scope="col"><span class="pi" aria-hidden="true">◫</span> Hyper-V</th><th scope="col"><span class="pi" aria-hidden="true">▦</span> Azure Local</th></tr></thead>
      <tbody><tr v-for="r in comparison" :key="r[0]"><th scope="row">{{ r[0] }}</th><td>{{ r[1] }}</td><td>{{ r[2] }}</td></tr></tbody>
      <tfoot><tr><td/><td><a class="btn primary" href="/hyper-v/">Explore Hyper-V</a></td><td><a class="btn primary" href="/azure-local/">Explore Azure Local</a></td></tr></tfoot>
    </table></div>
    <p class="muted">A summary. For current requirements, see <ItfLink to="https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/overview">Hyper-V</ItfLink> and <ItfLink to="https://learn.microsoft.com/en-us/azure/azure-local/overview">Azure Local</ItfLink> on Microsoft Learn.</p></section>
    <section class="container block"><div class="block-head"><h2>Across both</h2></div><div class="grid g2"><PlatformCard v-for="p in crossPlatforms" :key="p.id" :platform="p"/></div></section>
  </main>
</template>
