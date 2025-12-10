<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '@/utils/lib/utils';

const props = defineProps<{
  class?: HTMLAttributes['class'];
}>();
</script>

<template>
  <div :class="cn('p-4 pt-0 text-xs italic opacity-70', props.class)">
    <slot />
  </div>
</template>
