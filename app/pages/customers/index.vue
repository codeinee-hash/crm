<script setup lang="ts">
import type { ICustomer } from '@/types/deals.types';
import { useSeoMeta } from 'nuxt/app';
import { useCustomersQuery } from '@/composables/customer/useCustomersQuery';

useSeoMeta({ title: 'Customers' });

const { data: customers, pending: isLoading } = useCustomersQuery();
</script>

<template>
  <div class="p-10">
    <h1 class="mb-10 text-2xl font-bold">Customers</h1>
    <div v-if="isLoading">Loading...</div>
    <UiTable v-else>
      <UiTableHeader>
        <UiTableRow>
          <UiTableHead class="w-[200px]">Avatar</UiTableHead>
          <UiTableHead class="w-[300px]">Name</UiTableHead>
          <UiTableHead class="w-[200px]">Email</UiTableHead>
          <UiTableHead>From source</UiTableHead>
        </UiTableRow>
      </UiTableHeader>
      <UiTableBody>
        <UiTableRow
          v-for="customer in customers?.documents as unknown as ICustomer[]"
          :key="customer.$id"
        >
          <UiTableCell>
            <NuxtLink :href="`/customers/edit/${customer.$id}`">
              <NuxtImg
                :src="customer.avatar_url"
                :alt="customer.name"
                width="50"
                height="50"
                class="rounded-full"
              />
            </NuxtLink>
          </UiTableCell>
          <UiTableCell class="font-medium">
            {{ customer.name }}
          </UiTableCell>
          <UiTableCell>{{ customer.email }}</UiTableCell>
          <UiTableCell>{{ customer.from_source || '—' }}</UiTableCell>
        </UiTableRow>
      </UiTableBody>
    </UiTable>
  </div>
</template>
