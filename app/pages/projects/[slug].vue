<template>
  <article v-if="project" class="mx-auto max-w-3xl">
    <NuxtLink to="/" class="text-sm">← Stewart Morris</NuxtLink>

    <header class="mt-8 border-b border-ctp-surface0 pb-4">
      <h1 class="text-3xl font-semibold text-ctp-text">{{ project.title }}</h1>
      <p class="mt-1 text-sm italic text-ctp-subtext0">
        {{ project.tech }}<template v-if="project.collaborators"> · {{ project.collaborators }}</template>
      </p>
      <p v-if="project.links.length" class="link-row mt-2 text-sm">
        <a
          v-for="link in project.links"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener"
        >{{ link.label }}</a>
      </p>
    </header>

    <figure v-if="project.image" class="mt-8">
      <img
        :src="project.image.src"
        :alt="project.image.caption"
        class="w-full rounded border border-ctp-surface0"
      >
      <figcaption class="mt-2 text-center text-sm text-ctp-overlay1">{{ project.image.caption }}</figcaption>
    </figure>

    <ContentRenderer :value="project" class="prose-content mt-8" />
  </article>
</template>

<script setup lang="ts">
const route = useRoute()

const { data: project } = await useAsyncData(`project-${route.params.slug}`, () =>
  queryCollection('projects').path(`/projects/${route.params.slug}`).first()
)

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

useSeoMeta({
  title: () => `${project.value?.title} · Stewart Morris`,
  description: () => project.value?.description
})
</script>
