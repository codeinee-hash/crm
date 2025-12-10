import type { ICustomer } from '@/types/deals.types';

export interface ICustomerFormState extends Pick<
  ICustomer,
  'name' | 'email' | 'from_source' | 'avatar_url'
> {}

export function useCustomerEditForm(initialData?: ICustomerFormState) {
  const { handleSubmit, defineField, setValues, values } =
    useForm<ICustomerFormState>({
      initialValues: initialData,
    });

  const [name, nameAttrs] = defineField('name');
  const [email, emailAttrs] = defineField('email');
  const [fromSource, fromSourceAttrs] = defineField('from_source');
  const [avatarUrl] = defineField('avatar_url');

  return {
    handleSubmit,
    defineField,
    setValues,
    values,
    name,
    nameAttrs,
    email,
    emailAttrs,
    fromSource,
    fromSourceAttrs,
    avatarUrl,
  };
}
