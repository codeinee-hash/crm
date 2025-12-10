import { useAuthStore } from '@/stores/auth.store';
import { useIsLoadingStore } from '@/stores/loading.store';
import { useNuxtApp, useRouter } from 'nuxt/app';
import { ROUTES } from '@/utils/constants/navigation';
import { v4 as uuid } from 'uuid';

export function useAuthForm() {
  const emailRef = ref('');
  const nameRef = ref('');
  const passwordRef = ref('');

  const authStore = useAuthStore();
  const isLoadingStore = useIsLoadingStore();
  const router = useRouter();
  const { $appwrite } = useNuxtApp();

  const login = async () => {
    isLoadingStore.set(true);
    await $appwrite.account.createEmailPasswordSession({
      email: emailRef.value,
      password: passwordRef.value,
    });
    const response = await $appwrite.account.get();
    if (response) {
      authStore.set({
        name: response.name,
        email: response.email,
        isAuth: response.status,
      });
    }

    emailRef.value = '';
    nameRef.value = '';
    passwordRef.value = '';

    await router.push(ROUTES.HOME);
    isLoadingStore.set(false);
  };

  const register = async () => {
    isLoadingStore.set(true);
    await $appwrite.account.create({
      userId: uuid(),
      name: nameRef.value,
      email: emailRef.value,
      password: passwordRef.value,
    });

    await login();
  };

  return {
    emailRef,
    nameRef,
    passwordRef,
    login,
    register,
  };
}
