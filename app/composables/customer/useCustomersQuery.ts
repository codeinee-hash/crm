import { useAsyncData, useNuxtApp } from 'nuxt/app';

export function useCustomersQuery() {
  const { $appwrite, $appConfig } = useNuxtApp();

  return useAsyncData(
    'customers',
    async () => {
      return await $appwrite.DB.listDocuments(
        $appConfig.dbId,
        $appConfig.customersId
      );
    },
    { server: true }
  );
}
