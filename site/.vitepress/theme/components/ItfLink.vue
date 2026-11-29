<script setup lang="ts">
import {computed} from 'vue';

// An internal link stays in the site (the router handles it); an external one opens in a new tab, as before.
const props = defineProps<{to: string}>();
const external = computed(() => /^https?:\/\//.test(props.to));
</script>

<template>
  <a v-if="external" :href="to" target="_blank" rel="noopener noreferrer"><slot/></a>
  <a v-else :href="to"><slot/></a>
</template>
