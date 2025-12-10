import { useMutation } from '@tanstack/vue-query';
import { v4 as uuid } from 'uuid';
import { useNuxtApp } from 'nuxt/app';
import type { IDeal } from '@/types/deals.types';
import { toast } from 'vue-sonner';

interface IDealFormState extends Pick<IDeal, 'name' | 'price' | 'status'> {
  status: string;
  customer: {
    email: string;
    name: string;
  };
}

export function useCreateDealForm(refetch: () => void, onClose: () => void) {
  const { handleSubmit, defineField, handleReset, errors } =
    useForm<IDealFormState>({
      initialValues: {
        status: '',
        name: '',
        price: '',
        customer: { name: '', email: '' },
      },
    });

  const [name, nameAttrs] = defineField<string>('name');
  const [price, priceAttrs] = defineField<string>('price');
  const [customerName, customerNameAttrs] = defineField('customer.name');
  const [customerEmail, customerEmailAttrs] = defineField('customer.email');
  const [status, statusAttrs] = defineField<string>('status');

  const { $appwrite, $appConfig } = useNuxtApp();

  const { mutate, isPending } = useMutation({
    mutationKey: ['create-deal'],
    mutationFn: (data: IDealFormState) =>
      $appwrite.DB.createDocument($appConfig.dbId, $appConfig.dealsId, uuid(), {
        ...data,
        price: Number(data.price),
      }),
    onSuccess: () => {
      refetch?.();
      handleReset();
      onClose?.();
      toast.success('Successfully created');
    },
    onError: () => toast.error('Failed to create deal'),
  });

  const onSubmit = handleSubmit(values => {
    mutate(values);
  });

  return {
    name,
    nameAttrs,
    price,
    priceAttrs,
    customerName,
    customerNameAttrs,
    customerEmail,
    customerEmailAttrs,
    status,
    statusAttrs,
    onSubmit,
    isPending,
    errors,
  };
}
