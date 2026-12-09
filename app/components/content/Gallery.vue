<!--
  Lays images out in a two-column grid. In Markdown:

  ::gallery
  ![First caption](/projects/x/a.png)

  ![Second caption](/projects/x/b.png)
  ::
-->
<template>
  <div class="gallery my-6 grid gap-6 sm:grid-cols-2">
    <slot />
  </div>
</template>
