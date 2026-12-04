<script setup lang="ts">
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import BroadcastScrollTools from '@/components/BroadcastScrollTools.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#FBF7F0] text-[#181326]">
    <BroadcastScrollTools />
    <SiteHeader />
    <main class="flex-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
