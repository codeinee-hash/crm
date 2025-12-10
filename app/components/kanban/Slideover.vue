<script setup lang="ts">
import dayjs from 'dayjs';
import { useCustomerQuery } from '@/composables/customer/useCustomerQuery';
import { convertCurrency } from '@/utils/helpers';
import type { ICard } from '@/types/kanban.types';

const { deal } = defineProps<{ deal: ICard }>();

const { data } = useCustomerQuery(deal.customerId);
</script>

<template>
  <UiSheet>
    <UiSheetTrigger as-child>
      <div role="button" class="block w-full">
        <UiCardHeader>
          <UiCardTitle>{{ deal.name }}</UiCardTitle>
          <UiCardDescription>{{
            convertCurrency(deal.price)
          }}</UiCardDescription>
        </UiCardHeader>
        <UiCardContent class="text-xs">
          <p>Компания:</p>
          {{ data?.name }}
        </UiCardContent>
        <UiCardFooter>{{
          dayjs(deal.createdAt).format('DD MMMM YYYY')
        }}</UiCardFooter>
      </div>
    </UiSheetTrigger>
    <UiSheetContent side="right">
      <UiCard class="flex flex-col gap-4 p-4">
        <UiCardTitle class="mb-2 text-2xl">{{ deal.name }}</UiCardTitle>
        <KanbanSlideoverLabel label-text="Company:">{{
          data?.name
        }}</KanbanSlideoverLabel>
        <KanbanSlideoverLabel label-text="Price:">{{
          convertCurrency(deal.price)
        }}</KanbanSlideoverLabel>
        <KanbanSlideoverLabel label-text="Status:">
          <UiBadge variant="outline" class="text-white/80">{{
            deal?.status
          }}</UiBadge>
        </KanbanSlideoverLabel>
        <KanbanSlideoverLabel label-text="Created at:">
          {{ dayjs(deal.createdAt).format('DD MMMM YYYY') }}
        </KanbanSlideoverLabel>
      </UiCard>

      <KanbanSlideoverComment :deal-id="deal.id" />
    </UiSheetContent>
  </UiSheet>
</template>
