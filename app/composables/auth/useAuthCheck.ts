import { useIsLoadingStore } from '@/stores/loading.store';
import { useAuthStore } from '@/stores/auth.store';
import { useNuxtApp, useRouter } from 'nuxt/app';
import { ROUTES } from '@/utils/constants/navigation';

export function useAuthCheck() {
  const isLoadingStore = useIsLoadingStore();
  const authStore = useAuthStore();
  const router = useRouter();
  const { $appwrite } = useNuxtApp();

  const checkAuth = async () => {
    isLoadingStore.set(true);

    try {
      const user = await $appwrite.account.get();
      if (user) authStore.set(user);
    } catch (err) {
      authStore.clear();
      await router.push(ROUTES.AUTH);
    } finally {
      isLoadingStore.set(false);
    }
  };

  return {
    checkAuth,
  };
}
