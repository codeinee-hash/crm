import { useNuxtApp, useRouter } from 'nuxt/app';
import { useMutation } from '@tanstack/vue-query';
import { ROUTES } from '@/utils/constants/navigation';
import { toast } from 'vue-sonner';

export function useUpdateCustomer(customerId: string) {
  const router = useRouter();
  const { $appwrite, $appConfig } = useNuxtApp();

  const { mutate, isPending } = useMutation({
    mutationKey: ['update-customer', customerId],
    mutationFn: (data: ICustomerFormState) =>
      $appwrite.DB.updateDocument(
        $appConfig.dbId,
        $appConfig.customersId,
        customerId,
        data
      ),
    onSuccess: async () => {
      await router.push(ROUTES.CUSTOMERS);
      toast.success('Customer updated successfully');
    },
  });

  return {
    mutate,
    isPending,
  };
}
