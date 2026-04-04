import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Order, OrderPayload } from '@/types';
import { placeOrder as placeOrderApi } from '@/lib/api';
import { useStudentStore } from './studentStore';

interface OrderState {
  orders: Order[];
  placeOrder: (payload: OrderPayload) => Promise<Order>;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set: any, get: any): OrderState => ({
      orders: [],
      placeOrder: async (payload: OrderPayload) => {
        const newOrder = await placeOrderApi(payload);
        set((state: OrderState) => ({ orders: [...state.orders, newOrder] }));
        
        // Refresh selected student if this order was for them
        const { selectedStudent, fetchStudentById } = useStudentStore.getState();
        if (selectedStudent?.id === payload.studentId) {
          await fetchStudentById(payload.studentId);
        }
        
        return newOrder;
      },
    }),
    {
      name: 'canteen_orders',
    }
  )
);
