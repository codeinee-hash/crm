import { useQuery } from '@tanstack/vue-query';
import { useNuxtApp } from 'nuxt/app';
import { kanbanData } from '../../components/kanban/kanban.data';
import type { IDeal } from '@/types/deals.types';

export function useKanbanQuery() {
  const { $appwrite, $appConfig } = useNuxtApp();

  return useQuery({
    queryKey: ['deals'],
    queryFn: () =>
      $appwrite.DB.listDocuments($appConfig.dbId, $appConfig.dealsId),
    select(data) {
      const newBoard = kanbanData.map(col => ({
        ...col,
        items: [],
      }));

      const deals = data.documents as unknown as IDeal[];

      for (const deal of deals) {
        const column = newBoard.find(col => col.id === deal.status);
        if (column) {
          column.items.push({
            id: deal.$id,
            name: deal.name,
            status: deal.status,
            customerId: deal.customer,
            comments: deal.comments,
            price: deal.price,
            createdAt: deal.$createdAt,
          });
        }
      }

      return newBoard;
    },
  });
}
