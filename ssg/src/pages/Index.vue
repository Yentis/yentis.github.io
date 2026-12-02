<template>
  <q-page>
    <iframe
      width="560"
      height="315"
      src="https://www.youtube.com/embed/Y5tjtUFL0j4?si=qV6H6dYVYY0_164c&amp;controls=0&amp;autoplay=1&amp;start=44"
      title="YouTube video player"
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    />
  </q-page>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'PageIndex',
})
</script>

<style scoped>
iframe {
  width: 100%;
  height: 100%;
  position: absolute;
}
</style>
