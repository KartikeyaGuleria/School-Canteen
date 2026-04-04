"use client";

import { useUiStore, UIState, Toast } from "@/store/uiStore";

export default function ToastContainer() {
  const toasts = useUiStore((state: UIState) => state.toasts);
  const removeToast = useUiStore((state: UIState) => state.removeToast);

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2">
      {toasts.map((toast: Toast) => (
        <div
          key={toast.id}
          className={`flex items-center justify-between min-w-[300px] p-4 rounded-lg shadow-lg text-white font-medium animate-in slide-in-from-right-8 fade-in duration-300 ${
            toast.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          <span>{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            className="ml-4 hover:opacity-80 transition-opacity"
            aria-label="Close toast"
          >
            &times;
          </button>
        </div>
      ))}
    </div>
  );
}
