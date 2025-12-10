<script setup lang="ts">
import { NAV_ITEMS } from '@/utils/constants/navigation';
import { cn } from '@/utils/lib/utils';

const route = useRoute();
</script>

<template>
  <nav>
    <NuxtLink
      v-for="item in NAV_ITEMS"
      :key="item.name"
      :to="item.url"
      :class="
        cn(
          'mb-2 flex w-full items-center rounded-lg px-3 py-2 transition-all hover:bg-gray-700 hover:shadow',
          route.path === item.url && 'bg-primary/20 hover:bg-primary/20'
        )
      "
    >
      <Icon :name="item.icon" class="mr-3" />
      <span>{{ item.name }}</span>
    </NuxtLink>
  </nav>
</template>
