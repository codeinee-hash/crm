import { useNuxtApp, useRouter } from 'nuxt/app';
import { useAuthStore } from '@/stores/auth.store';
import { useIsLoadingStore } from '@/stores/loading.store';
import { ROUTES } from '@/utils/constants/navigation';

export function useLogout() {
  const authStore = useAuthStore();
  const isLoadingStore = useIsLoadingStore();
  const router = useRouter();
  const { $appwrite } = useNuxtApp();

  const logout = async () => {
    isLoadingStore.set(true);
    await $appwrite.account.deleteSession('current');
    authStore.clear();
    await router.push(ROUTES.AUTH);
    isLoadingStore.set(false);
  };

  return {
    logout,
  };
}
