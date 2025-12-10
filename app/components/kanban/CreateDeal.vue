<script setup lang="ts">
import { defineProps, ref } from 'vue';
import { useCreateDealForm } from '@/composables/kanban/useCreateDealForm';
import { kanbanData } from './kanban.data';

const { refetch } = defineProps({
  refetch: { type: Function },
});

const open = ref(false);

const {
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
} = useCreateDealForm(refetch, () => (open.value = false));
</script>

<template>
  <UiDialog v-model:open="open">
    <UiDialogTrigger as-child>
      <button
        class="flex items-center gap-1.5 text-white opacity-50 transition-all hover:text-[#a252c8] hover:opacity-100"
      >
        <Icon
          name="radix-icons:plus-circled"
          class="fade-in-100 fade-out-0"
          size="25"
        />
        Add new deal
      </button>
    </UiDialogTrigger>
    <UiDialogContent class="sm:max-w-[425px]" side="center">
      <form @submit="onSubmit">
        <UiDialogHeader class="mb-4 border-b pb-4">
          <UiDialogTitle>Create Deal</UiDialogTitle>
          <UiDialogDescription>Creating a new deal</UiDialogDescription>
        </UiDialogHeader>
        <div class="mb-4 grid gap-4">
          <div class="grid gap-3">
            <UiLabel for="status">Status</UiLabel>
            <UiSelect
              id="status"
              name="status"
              v-model="status"
              v-bind="statusAttrs"
            >
              <UiSelectTrigger class="w-[180px]">
                <UiSelectValue placeholder="Select a status" />
              </UiSelectTrigger>
              <UiSelectContent>
                <UiSelectGroup>
                  <UiSelectLabel>Status</UiSelectLabel>
                  <UiSelectItem
                    v-for="col in kanbanData"
                    :key="col.id"
                    :value="col.id"
                  >
                    {{ col.name }}
                  </UiSelectItem>
                </UiSelectGroup>
              </UiSelectContent>
            </UiSelect>
          </div>
          <div class="grid gap-3">
            <UiLabel for="name">Name</UiLabel>
            <UiInput
              id="name"
              placeholder="Name"
              v-model="name"
              v-bind="nameAttrs"
              type="text"
              class="focus:border-border border-[#161c26] transition-colors placeholder:text-[#748092]"
            />
          </div>
          <div class="grid gap-3">
            <UiLabel for="price">Price</UiLabel>
            <UiInput
              id="price"
              placeholder="Price"
              v-model="price"
              v-bind="priceAttrs"
              type="text"
              class="focus:border-border border-[#161c26] transition-colors placeholder:text-[#748092]"
            />
          </div>
          <div class="grid gap-3">
            <UiLabel for="email">Email</UiLabel>
            <UiInput
              id="email"
              placeholder="Email"
              v-model="customerEmail"
              v-bind="customerEmailAttrs"
              type="text"
              class="focus:border-border border-[#161c26] transition-colors placeholder:text-[#748092]"
            />
          </div>
          <div class="grid gap-3">
            <UiLabel for="company">Company</UiLabel>
            <UiInput
              id="company"
              placeholder="Company"
              v-model="customerName"
              v-bind="customerNameAttrs"
              type="text"
              class="focus:border-border border-[#161c26] transition-colors placeholder:text-[#748092]"
            />
          </div>
        </div>
        <UiDialogFooter>
          <UiDialogClose as-child>
            <UiButton variant="outline"> Cancel </UiButton>
          </UiDialogClose>
          <UiButton type="submit" :disabled="isPending">
            {{ isPending ? 'Creating...' : 'Create' }}
          </UiButton>
        </UiDialogFooter>
      </form>
    </UiDialogContent>
  </UiDialog>
</template>
