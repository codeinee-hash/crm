<script setup lang="ts">
useSeoMeta({ title: 'Auth' });
</script>

<template>
  <div class="flex min-h-screen w-full items-center justify-center">
    <div class="bg-sidebar w-1/4 rounded-lg p-5">
      <h1 class="mb-4 text-2xl">Sign In</h1>

      <AuthForm />
    </div>
  </div>
</template>
