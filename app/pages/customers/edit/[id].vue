<script setup lang="ts">
import { useRouter } from 'nuxt/app';
import { ROUTES } from '@/utils/constants/navigation';
import { useCustomerQuery } from '@/composables/customer/useCustomerQuery';

const route = useRoute();
const router = useRouter();
const customerId = route.params.id as string;

const { data: customer, isLoading, isSuccess } = useCustomerQuery(customerId);

const handleSuccess = () => router.push(ROUTES.CUSTOMERS);
</script>

<template>
  <div class="p-10">
    <h1 class="mb-10 text-2xl font-bold">
      Редактирование {{ customer?.name }}
    </h1>

    <div v-if="isLoading">Загрузка...</div>
    <CustomerEditForm
      v-else-if="isSuccess"
      :customer-id="customerId"
      :initial-data="customer"
      @success="handleSuccess"
    />
  </div>
</template>
