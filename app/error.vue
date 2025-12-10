<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{ error: NuxtError }>();
const router = useRouter();
</script>

<template>
  <div class="flex h-screen w-screen items-center justify-center">
    <div class="flex flex-col items-center gap-4">
      <h1 class="text-3xl font-bold">{{ error.statusCode }}</h1>
      <p class="text-2xl italic">{{ error.message }}</p>
      <UiButton @click="() => router.push('/')">На главную</UiButton>
    </div>
  </div>
</template>
