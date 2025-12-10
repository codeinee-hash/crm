<script setup lang="ts">
import {
  type ICustomerFormState,
  useCustomerEditForm,
} from './useCustomerEditForm';
import { useUpdateCustomer } from '@/composables/customer/useUpdateCustomer';

const props = defineProps<{
  customerId: string;
  initialData?: ICustomerFormState;
}>();

const emit = defineEmits<{ success: [] }>();

const {
  name,
  nameAttrs,
  email,
  emailAttrs,
  fromSource,
  avatarUrl,
  fromSourceAttrs,
  values,
  handleSubmit,
} = useCustomerEditForm(props.initialData);
const { mutate, isPending } = useUpdateCustomer(props.customerId);

const onSubmit = handleSubmit(formValues => {
  mutate(formValues, { onSuccess: () => emit('success') });
});
</script>

<template>
  <form @submit="onSubmit" class="space-y-4">
    <UiInput
      placeholder="Наименование"
      v-model="name"
      v-bind="nameAttrs"
      type="text"
      class="focus:border-border border-[#161c26] transition-colors placeholder:text-[#748092]"
    />

    <UiInput
      placeholder="Email"
      v-model="email"
      v-bind="emailAttrs"
      type="text"
      class="focus:border-border border-[#161c26] transition-colors placeholder:text-[#748092]"
    />

    <UiInput
      placeholder="Откуда пришел?"
      v-model="fromSource"
      v-bind="fromSourceAttrs"
      type="text"
      class="focus:border-border border-[#161c26] transition-colors placeholder:text-[#748092]"
    />

    <CustomerAvatarUploader v-model="avatarUrl" :is-pending="isPending" />

    <UiButton :disabled="isPending" type="submit">
      {{ isPending ? 'Сохранение...' : 'Сохранить' }}
    </UiButton>
  </form>
</template>
