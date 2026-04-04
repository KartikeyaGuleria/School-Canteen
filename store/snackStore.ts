import { create } from 'zustand';
import { Snack } from '@/types';
import { getSnacks } from '@/lib/api';

interface SnackState {
  snacks: Snack[];
  loading: boolean;
  error: string | null;
  fetchSnacks: () => Promise<void>;
}

export const useSnackStore = create<SnackState>()((set: any) => ({
  snacks: [],
  loading: false,
  error: null,
  fetchSnacks: async () => {
    set({ loading: true, error: null });
    try {
      const snacks = await getSnacks();
      set({ snacks, loading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch snacks', loading: false });
    }
  },
}));
