import { Snack } from "@/types";
import { formatCurrency } from "@/lib/utils";

interface SnackCardProps {
  snack: Snack;
  onOrder: (snack: Snack) => void;
}

export default function SnackCard({ snack, onOrder }: SnackCardProps) {
  return (
    <div className="bg-green-50 border border-gray-200 rounded-xl shadow-sm p-5 flex flex-col justify-between h-full transition-transform hover:scale-[1.02]">
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{snack.name}</h3>
        <div className="flex items-center justify-between mb-4">
          <span className="text-green-600 font-bold text-lg">
            {formatCurrency(snack.price)}
          </span>
          <span className="bg-yellow-400 text-yellow-900 text-xs font-semibold px-2.5 py-0.5 rounded-full">
            {snack.ordersCount} orders
          </span>
        </div>
      </div>
      
      <button
        onClick={() => onOrder(snack)}
        className="w-full bg-green-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-green-700 transition-colors focus:ring-4 focus:ring-green-200"
      >
        Order
      </button>
    </div>
  );
}
