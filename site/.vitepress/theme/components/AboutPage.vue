<script setup lang="ts">
import ItfLink from './ItfLink.vue';
import PageHero from './PageHero.vue';
</script>

<template>
  <main class="itf">
    <PageHero crumb="About" eyebrow="About InTheFog" title="A clearer route through private cloud." lead="Private clouds span hardware, platforms and operating models. Their guidance and tools should be easier to find."/>
    <section class="container block prose">
      <h2>Two private clouds, and what runs across both</h2>
      <p>InTheFog is maintained by Kristopher Turner through Hybrid Cloud Solutions. It covers private clouds powered by <a href="/hyper-v/">Hyper-V</a> and by <a href="/azure-local/">Azure Local</a> as equal platforms, with <a href="/azure-arc/">Azure Arc</a> and <a href="/operations/">hybrid operations</a> across both.</p>
      <h2>Useful information, deliberately published</h2>
      <p>Every tool in the catalog is reviewed for relevance, public availability, and a working documentation destination. Maturity labels come from each project. Each project keeps its own source and documentation.</p>
      <h2>Explore</h2>
      <p>Browse the <a href="/tools/">tools</a>, <a href="/compare/">compare the two platforms</a>, read the <a href="/docs/">documentation</a>, or visit <ItfLink to="https://azurelocal.cloud">azurelocal.cloud</ItfLink> and <ItfLink to="https://labs.hybridsolutions.cloud">HCS Labs</ItfLink>.</p>
    </section>
  </main>
</template>
