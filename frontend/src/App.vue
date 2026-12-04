<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useBroadcasterStore } from '@/stores/useBroadcasterStore'

const { initStore } = useBroadcasterStore()

onMounted(() => {
  initStore()
})
</script>

<template>
  <RouterView v-slot="{ Component }">
    <Transition name="page-fade" mode="out-in">
      <component :is="Component" />
    </Transition>
  </RouterView>
</template>
