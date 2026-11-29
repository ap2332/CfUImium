<script setup lang="ts">
withDefaults(defineProps<{ size?: number | string }>(), { size: 24 })
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3 L21 3 L18 7 L7 7 L7 11 L3 15 Z M8 11 L20 11 L17 15 L11 15 L11 21 L7 21 L7 12 Z" fill="currentColor" /></svg>
</template>
