import { useQuery } from '@tanstack/vue-query';
import { useNuxtApp } from 'nuxt/app';
import type { ICustomer } from '@/types/deals.types';

export function useCustomerQuery(id: string) {
  const { $appwrite, $appConfig } = useNuxtApp();

  return useQuery({
    queryKey: ['customer', id],
    queryFn: async () => {
      const response = await $appwrite.DB.getDocument(
        $appConfig.dbId,
        $appConfig.customersId,
        id
      );
      return response as unknown as ICustomer;
    },
    enabled: !!id,
  });
}
