<script setup lang="ts">
import type {Platform} from '../data/platforms';

defineProps<{platform: Platform}>();
</script>

<template>
  <a class="card-link plat-card" :href="platform.route">
    <span class="pi big" aria-hidden="true">{{ platform.icon }}</span>
    <h3>{{ platform.name }}</h3><span class="kicker">{{ platform.kicker }}</span>
    <p>{{ platform.summary }}</p>
  </a>
</template>
