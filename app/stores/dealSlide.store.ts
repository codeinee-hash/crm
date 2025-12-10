import { defineStore } from 'pinia';
import type { ICard } from '@/types/kanban.types';

const initialState: { isOpen: boolean; card: ICard | null } = {
  isOpen: false,
  card: null,
};

export const useDealSlideStore = defineStore('deal-slide', {
  state: () => initialState,
  getters: {
    isOpen: state => state.isOpen,
    card: state => state.card,
  },
  actions: {
    toggle() {
      this.$patch({ isOpen: !this.isOpen });
    },
    setDeal(card: ICard) {
      this.$patch({ card, isOpen: true });
    },
    clear() {
      this.$patch(initialState);
    },
  },
});
