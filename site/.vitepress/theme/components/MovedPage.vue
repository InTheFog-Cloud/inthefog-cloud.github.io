<script setup lang="ts">
import {onMounted} from 'vue';

// A page that moved: the static HTML carries a meta refresh (frontmatter head); in the app the router goes there too.
const props = defineProps<{to: string; title: string; label: string}>();
onMounted(() => window.location.replace(props.to));
</script>

<template>
  <main class="itf container block"><h1>{{ title }}</h1><p><a :href="to">{{ label }}</a></p></main>
</template>
