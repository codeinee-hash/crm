<script setup lang="ts">
import { useAuthForm } from '@/composables/auth/useAuthForm';

const { nameRef, emailRef, passwordRef, register, login } = useAuthForm();
</script>

<template>
  <form>
    <UiInput placeholder="Email" type="email" class="mb-3" v-model="emailRef" />
    <UiInput placeholder="Name" type="text" class="mb-3" v-model="nameRef" />
    <UiInput
      placeholder="Password"
      type="password"
      class="mb-3"
      v-model="passwordRef"
    />

    <div class="flex items-center justify-end gap-3">
      <UiButton type="button" @click="login">Sign In</UiButton>
      <UiButton type="button" @click="register">Sign Up</UiButton>
    </div>
  </form>
</template>
