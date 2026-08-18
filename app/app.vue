<template>
  <div class="mocha min-h-screen bg-ctp-base text-ctp-text">
    <NuxtRouteAnnouncer />

    <div class="mx-auto max-w-2xl px-6 py-20">
      <header>
        <h1 class="text-2xl font-medium text-ctp-text">Your Name</h1>
        <p class="mt-3 leading-relaxed text-ctp-subtext0">
          I build small things for fun. This is a collection of personal
          projects I've made over the years.
        </p>
        <nav class="mt-4 flex gap-4 text-sm text-ctp-subtext0">
          <a href="mailto:you@example.com" class="hover:text-ctp-blue">Email</a>
          <a href="https://github.com/" class="hover:text-ctp-blue">GitHub</a>
        </nav>
      </header>

      <main class="mt-16">
        <h2 class="text-sm font-medium uppercase tracking-wide text-ctp-overlay1">
          Projects
        </h2>

        <ul class="mt-6 divide-y divide-ctp-surface0">
          <li v-for="project in projects" :key="project.name" class="py-5">
            <a
              :href="project.link"
              class="text-base font-medium text-ctp-text hover:text-ctp-blue"
            >
              {{ project.name }}
            </a>
            <p class="mt-1 text-sm leading-relaxed text-ctp-subtext0">
              {{ project.description }}
            </p>
          </li>
        </ul>
      </main>

      <footer class="mt-20 text-sm text-ctp-overlay0">
        © {{ new Date().getFullYear() }} Your Name
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
const projects = [
  {
    name: 'Project One',
    description: 'A short description of what this project does and why you built it.',
    link: '#'
  },
  {
    name: 'Project Two',
    description: 'A short description of what this project does and why you built it.',
    link: '#'
  },
  {
    name: 'Project Three',
    description: 'A short description of what this project does and why you built it.',
    link: '#'
  }
]
</script>
