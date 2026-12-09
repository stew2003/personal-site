<template>
  <div class="min-h-screen">
    <NuxtRouteAnnouncer />

    <div class="mx-auto max-w-5xl px-6 py-12 md:py-16">
      <NuxtPage />

      <footer class="mt-20 border-t border-ctp-surface0 pt-6 text-sm text-ctp-overlay1">
        © {{ new Date().getFullYear() }} Stewart Morris
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ htmlAttrs: { class: "mocha" } })
</script>
