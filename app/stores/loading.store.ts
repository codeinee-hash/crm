import { defineStore } from 'pinia';

export const useIsLoadingStore = defineStore('isLoading', {
  state: () => ({ isLoading: true }),
  actions: {
    set(value: boolean) {
      this.$patch({ isLoading: value });
    },
  },
});
