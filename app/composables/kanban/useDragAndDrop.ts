import { useNuxtApp } from 'nuxt/app';
import { ref } from 'vue';
import { useMutation } from '@tanstack/vue-query';
import type { EnumStatus } from '@/types/deals.types';
import type { ICard, IColumn } from '@/types/kanban.types';

export function useDragAndDrop(refetch: () => void) {
  const dragCardRef = ref<ICard | null>(null);
  const sourceColumnRef = ref<IColumn | null>(null);

  const { $appwrite, $appConfig } = useNuxtApp();

  const { mutate } = useMutation({
    mutationKey: ['move card'],
    mutationFn: ({ docId, status }: { docId: string; status?: EnumStatus }) =>
      $appwrite.DB.updateDocument($appConfig.dbId, $appConfig.dealsId, docId, {
        status,
      }),
    onSuccess: () => refetch(),
  });

  const handleDragStart = (card: ICard, column: IColumn) => {
    dragCardRef.value = card;
    sourceColumnRef.value = column;
  };

  const handleDragEnd = (e: DragEvent) => e.preventDefault();

  const handleDrop = (targetColumn: IColumn) => {
    if (dragCardRef.value && sourceColumnRef.value) {
      mutate({
        docId: dragCardRef.value.id,
        status: targetColumn.id,
      });
    }
  };

  return {
    handleDragStart,
    handleDragEnd,
    handleDrop,
  };
}
