import { create } from 'zustand';
import { Snack } from '@/types';

export interface Toast {
  id: string;
  message: string;
  type: "success" | "error";
}

export interface UIState {
  modalOpen: boolean;
  activeSnack: Snack | null;
  toasts: Toast[];
  openModal: (snack: Snack) => void;
  closeModal: () => void;
  addToast: (message: string, type: "success" | "error") => void;
  removeToast: (id: string) => void;
}

export const useUiStore = create<UIState>()((set: any) => ({
  modalOpen: false,
  activeSnack: null,
  toasts: [],
  openModal: (snack: Snack) => set({ modalOpen: true, activeSnack: snack }),
  closeModal: () => set({ modalOpen: false, activeSnack: null }),
  addToast: (message: string, type: "success" | "error") => {
    const id = Date.now().toString();
    set((state: UIState) => ({
      toasts: [...state.toasts, { id, message, type }]
    }));
    
    setTimeout(() => {
      set((state: UIState) => ({
        toasts: state.toasts.filter((t: Toast) => t.id !== id)
      }));
    }, 3000);
  },
  removeToast: (id: string) => 
    set((state: UIState) => ({
      toasts: state.toasts.filter((t: Toast) => t.id !== id)
    })),
}));
