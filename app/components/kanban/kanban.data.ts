import { EnumStatus } from '@/types/deals.types';
import type { IColumn } from '@/types/kanban.types';

export const kanbanData: IColumn[] = [
  {
    id: EnumStatus.todo,
    name: 'ToDo',
    items: [],
  },
  {
    id: EnumStatus['to-be-agreed'],
    name: 'Under approval',
    items: [],
  },
  {
    id: EnumStatus['in-progress'],
    name: 'In progress',
    items: [],
  },
  {
    id: EnumStatus.produced,
    name: 'Produced',
    items: [],
  },
  {
    id: EnumStatus.done,
    name: 'Done',
    items: [],
  },
];
