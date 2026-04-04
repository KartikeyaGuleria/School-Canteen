"use client";

import { useSnacks } from "@/hooks/useSnacks";
import { useUiStore } from "@/store/uiStore";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import SnackCard from "@/components/SnackCard";
import OrderModal from "@/components/OrderModal";
import { Snack } from "@/types";

export default function SnacksPage() {
  const { snacks, loading, error } = useSnacks();
  const { openModal } = useUiStore();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Today&apos;s Menu</h1>
      </div>

      {loading && <LoadingSpinner message="Loading delicious snacks..." />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {snacks.map((snack: Snack) => (
            <SnackCard 
              key={snack.id} 
              snack={snack} 
              onOrder={openModal} 
            />
          ))}
        </div>
      )}
      
      <OrderModal />
    </div>
  );
}
