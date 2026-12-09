<!--
  Every Markdown image, ![caption](src), renders as a captioned figure that opens full size.
  Spans rather than <figure> because Markdown wraps images in a <p>.
-->
<template>
  <span class="my-6 block">
    <a :href="src" target="_blank" rel="noopener" class="block">
      <img
        :src="src"
        :alt="alt"
        loading="lazy"
        class="w-full rounded border border-ctp-surface0 transition hover:border-ctp-blue"
      >
    </a>
    <span v-if="alt" class="mt-2 block text-center text-sm text-ctp-overlay1">{{ alt }}</span>
  </span>
</template>

<script setup lang="ts">
defineProps<{ src: string, alt?: string }>()
</script>
