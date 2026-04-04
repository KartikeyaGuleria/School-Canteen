"use client";

import { useEffect, useRef } from "react";
import { useUiStore } from "@/store/uiStore";
import { useOrderStore } from "@/store/orderStore";
import OrderForm from "./OrderForm";
import { OrderPayload } from "@/types";

export default function OrderModal() {
  const { modalOpen, activeSnack, closeModal, addToast } = useUiStore();
  const { placeOrder } = useOrderStore();
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };

    if (modalOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [modalOpen, closeModal]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      closeModal();
    }
  };

  if (!modalOpen || !activeSnack) return null;

  const handleSubmitOrder = async (data: { studentId: string; quantity: number }) => {
    try {
      const payload: OrderPayload = {
        snackId: activeSnack.id,
        snackName: activeSnack.name,
        snackPrice: activeSnack.price,
        studentId: data.studentId,
        studentName: "", // In a real app we'd get this robustly, or server side
        quantity: data.quantity
      };
      
      await placeOrder(payload);
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const handleSuccess = () => {
    addToast(`Successfully ordered ${activeSnack.name}!`, "success");
    closeModal();
  };

  return (
    <div 
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={handleOverlayClick}
      aria-modal="true"
      role="dialog"
    >
      <div 
        ref={modalRef}
        className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 tracking-tight">
            Order {activeSnack.name}
          </h2>
          <button 
            onClick={closeModal}
            className="text-gray-400 hover:text-gray-600 transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
            aria-label="Close modal"
          >
            <span className="text-2xl leading-none">&times;</span>
          </button>
        </div>
        
        <div className="p-6">
          <OrderForm 
            snack={activeSnack} 
            onSuccess={handleSuccess} 
            onCancel={closeModal}
            onSubmitOrder={handleSubmitOrder}
          />
        </div>
      </div>
    </div>
  );
}
