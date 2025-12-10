import { defineStore } from 'pinia';

interface User {
  email: string;
  name: string;
  isAuth: boolean;
}

const initialState: { user: User } = {
  user: {
    email: '',
    name: '',
    isAuth: false,
  } satisfies User,
};

export const useAuthStore = defineStore('auth', {
  state: () => initialState,
  getters: {
    isAuth: (state): boolean => state.user.isAuth,
  },
  actions: {
    set(input: Partial<User>) {
      this.$patch({
        user: {
          ...this.user,
          ...input,
          isAuth: !!input.email,
        },
      });
    },
    clear() {
      this.$patch(initialState);
    },
  },
});
