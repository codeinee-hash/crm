<script lang="ts" setup>
import { onMounted } from 'vue';
import { Toaster } from 'vue-sonner';
import 'vue-sonner/style.css';
import { useAuthStore } from '@/stores/auth.store';
import { useIsLoadingStore } from '@/stores/loading.store';
import { useAuthCheck } from '@/composables/auth/useAuthCheck';

const authStore = useAuthStore();
const isLoadingStore = useIsLoadingStore();
const { checkAuth } = useAuthCheck();

onMounted(() => checkAuth());
</script>

<template>
  <LayoutLoader v-if="isLoadingStore.isLoading" />
  <section
    v-else
    :class="{ 'grid min-h-screen grid-cols-[1fr_5fr]': authStore.isAuth }"
  >
    <LayoutSidebar v-if="authStore.isAuth" />
    <div class="p-6">
      <slot />
    </div>
    <Toaster position="top-right" />
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1fr 5fr;
  min-height: 100vh;
}
</style>
