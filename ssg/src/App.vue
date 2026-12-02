<template>
  <router-view />
</template>

<script lang="ts">

import { defineComponent } from 'vue'
import { useAppUrlNavigation } from './composables/useUrlNavigation'
import { useAppSettings } from './composables/useSettings'
import { useAppNotification } from './composables/useNotification'
import { useAppWindowSize } from './composables/useWindowSize'
import { init as initRequestService } from './services/requestService'

export default defineComponent({
  name: 'App',

  setup() {
    initRequestService()

    useAppNotification()
    useAppSettings()
    useAppUrlNavigation()
    useAppWindowSize()
  },
})
</script>
