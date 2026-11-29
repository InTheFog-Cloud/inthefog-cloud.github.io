<script setup lang="ts">
defineProps<{crumb: string; eyebrow?: string; title: string; lead?: string; icon?: string}>();
</script>

<template>
  <section class="page-hero"><div class="container">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><b>{{ crumb }}</b></nav>
    <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
    <h1><span v-if="icon" class="pi big" aria-hidden="true">{{ icon }}</span> {{ title }}</h1>
    <p v-if="lead" class="lead">{{ lead }}</p>
    <slot/>
  </div></section>
</template>
