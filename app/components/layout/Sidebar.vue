<script setup lang="ts">
import { useLogout } from '@/composables/auth/useLogout';

const { logout } = useLogout();
</script>

<template>
  <aside class="bg-sidebar relative h-full w-full px-5 py-8">
    <NuxtLink to="/" class="mb-10 block">
      <NuxtImg src="/logo.svg" alt="Logo" width="100px" class="mx-auto" />
    </NuxtLink>

    <LayoutMenu />

    <UiAlertDialog>
      <UiAlertDialogTrigger as-child>
        <button
          class="hover:bg-destructive/10 hover:text-destructive mt-10 flex w-full items-center rounded-lg px-3 py-2 transition-all hover:shadow"
        >
          <Icon name="line-md:logout" class="mr-3" />
          Logout
        </button>
      </UiAlertDialogTrigger>
      <UiAlertDialogContent>
        <UiAlertDialogHeader>
          <UiAlertDialogTitle>Logout</UiAlertDialogTitle>
          <UiAlertDialogDescription>
            Do you want to get out? You will need to re-log in to continue
          </UiAlertDialogDescription>
        </UiAlertDialogHeader>
        <UiAlertDialogFooter>
          <UiAlertDialogCancel>Cancel</UiAlertDialogCancel>
          <UiAlertDialogAction @click="logout">Logout</UiAlertDialogAction>
        </UiAlertDialogFooter>
      </UiAlertDialogContent>
    </UiAlertDialog>
  </aside>
</template>
