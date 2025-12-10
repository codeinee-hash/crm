<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '@/utils/lib/utils';

const props = defineProps<{
  class?: HTMLAttributes['class'];
}>();
</script>

<template>
  <div
    :class="
      cn('bg-card animation rounded-xl border border-transparent', props.class)
    "
  >
    <slot />
  </div>
</template>

<style scoped>
@keyframes show {
  from {
    border-color: #a252c83d;
    opacity: 0.4;
    transform: scale(0.5) translateY(-30px);
  }

  90% {
    border-color: #a252c83d;
  }

  to {
    border-color: transparent;
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.animation {
  animation: show 0.3s ease-in-out;
}
</style>
