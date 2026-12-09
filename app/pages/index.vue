<template>
  <div class="grid gap-10 md:grid-cols-[220px_1fr] md:gap-14">
    <aside class="md:sticky md:top-12 md:self-start">
      <img
        src="/headshot.jpg"
        alt="Stewart Morris"
        width="220"
        height="220"
        class="aspect-square w-40 rounded object-cover md:w-full"
      >
      <h1 class="mt-5 text-2xl font-semibold text-ctp-text">Stewart Morris</h1>

      <ul class="mt-4 space-y-1 text-sm">
        <li><a href="mailto:you@example.com">Email</a></li>
        <li><a href="https://github.com/stew2003">GitHub</a></li>
      </ul>
    </aside>

    <main class="space-y-14">
      <section>
        <h2 class="section-heading">About</h2>
        <p>
          I build small things for fun. This is a collection of research and
          personal projects I've worked on over the years.
        </p>
      </section>

      <section>
        <h2 class="section-heading">Publications</h2>

        <ul class="space-y-6">
          <li v-for="pub in publications" :key="pub.id">
            <a :href="pub.link" class="font-semibold">{{ pub.title }}</a>
            <p class="text-sm text-ctp-subtext1">
              <template v-for="(author, i) in pub.authors" :key="author">
                <strong v-if="author === 'S. Morris'" class="font-semibold text-ctp-text">{{ author }}</strong>
                <span v-else>{{ author }}</span><span v-if="i < pub.authors.length - 1">, </span>
              </template>
            </p>
            <p class="text-sm italic text-ctp-subtext0">{{ pub.venue }}</p>
            <p class="link-row mt-0.5 text-sm">
              <a :href="pub.link">paper</a>
            </p>
          </li>
        </ul>
      </section>

      <section>
        <h2 class="section-heading">Projects</h2>

        <ul class="space-y-8">
          <li
            v-for="project in projects"
            :key="project.path"
            class="flex flex-col gap-4 sm:flex-row"
          >
            <NuxtLink
              :to="project.path"
              class="block shrink-0 sm:w-44"
            >
              <img
                v-if="project.image"
                :src="project.image.src"
                :alt="project.image.caption"
                loading="lazy"
                class="aspect-[4/3] w-full rounded border border-ctp-surface0 object-cover"
              >
              <div
                v-else
                aria-hidden="true"
                class="hidden aspect-[4/3] w-full flex-col justify-end rounded border border-ctp-surface0 bg-ctp-mantle p-3 text-xs text-ctp-overlay1 sm:flex"
              >
                <span><span class="text-ctp-green">$</span> {{ project.path.split('/').pop() }}<span class="text-ctp-text">▍</span></span>
              </div>
            </NuxtLink>
            <div>
              <NuxtLink :to="project.path" class="font-semibold">
                {{ project.title }}
              </NuxtLink>
              <p class="text-sm italic text-ctp-subtext0">{{ project.tech }}</p>
              <p class="mt-1 text-sm text-ctp-subtext1">{{ project.description }}</p>
              <p class="link-row mt-1 text-sm">
                <NuxtLink :to="project.path">details</NuxtLink>
                <a
                  v-for="link in project.links"
                  :key="link.href"
                  :href="link.href"
                  target="_blank"
                  rel="noopener"
                >{{ linkLabel(link.label) }}</a>
              </p>
            </div>
          </li>
        </ul>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Stewart Morris' })

const { data: projects } = await useAsyncData('projects', () =>
  queryCollection('projects').order('order', 'ASC').all()
)

const { data: publications } = await useAsyncData('publications', () =>
  queryCollection('publications').order('order', 'ASC').all()
)

/** Shorten "View the code on GitHub" style labels to the reference's terse "code" / "website". */
function linkLabel(label: string) {
  const l = label.toLowerCase()
  if (l.includes('code') || l.includes('github')) return 'code'
  if (l.includes('site') || l.includes('visit')) return 'website'
  return l
}
</script>
