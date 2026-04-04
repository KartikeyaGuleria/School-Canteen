import { Order } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";

interface OrderHistoryItemProps {
  order: Order;
}

export default function OrderHistoryItem({ order }: OrderHistoryItemProps) {
  return (
    <tr className="border-b border-gray-100 pb-2 hover:bg-gray-50 transition-colors last:border-0 align-middle">
      <td className="py-4 px-4 font-medium text-gray-800">{order.snackName}</td>
      <td className="py-4 px-4 text-center text-gray-600">{order.quantity}</td>
      <td className="py-4 px-4 text-right text-green-600 font-bold">{formatCurrency(order.payableAmount)}</td>
      <td className="py-4 px-4 text-right text-gray-500 text-sm">{formatDate(order.createdAt)}</td>
    </tr>
  );
}
