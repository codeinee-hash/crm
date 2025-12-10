<script setup lang="ts">
const { labelText } = defineProps({
  labelText: {
    type: String,
    default: '',
  },
});
</script>

<template>
  <div>
    <label v-if="labelText" class="mb-0.5 block text-xs opacity-75">
      {{ labelText }}
    </label>
    <div class="text-base">
      <slot />
    </div>
  </div>
</template>
