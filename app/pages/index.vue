<script setup lang="ts">
import { generateColumnStyle } from '@/utils/helpers';
import { useKanbanQuery } from '@/composables/kanban/useKanbanQuery';
import { useDragAndDrop } from '@/composables/kanban/useDragAndDrop';

useSeoMeta({ title: 'Home' });

const { data, isLoading, refetch } = useKanbanQuery();
const { handleDragStart, handleDragEnd, handleDrop } = useDragAndDrop(refetch);
</script>

<template>
  <div class="mb-6 flex items-center gap-4">
    <h1 class="text-2xl font-bold">CRM System</h1>
    <KanbanCreateDeal :refetch="refetch" />
  </div>
  <div v-if="isLoading">Loading...</div>
  <div v-else class="grid grid-cols-5 gap-16">
    <div
      v-for="(col, idx) in data"
      :key="col.id"
      @dragover="handleDragEnd"
      @drop="() => handleDrop(col)"
      class="min-h-screen"
    >
      <div
        class="mb-4 rounded bg-slate-700 px-5 py-2 text-center"
        :style="generateColumnStyle(idx, data?.length)"
      >
        {{ col.name }}
      </div>

      <UiCard
        v-for="card in col.items"
        :key="card.id"
        draggable="true"
        @dragstart="() => handleDragStart(card, col)"
        class="mb-3 transition-colors hover:border-[#a252c83d]"
      >
        <KanbanSlideover :deal="card" />
      </UiCard>
    </div>
  </div>
</template>
