"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useStudentStore } from "@/store/studentStore";
import { useOrderStore } from "@/store/orderStore";
import { formatCurrency } from "@/lib/utils";
import { Order } from "@/types";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import OrderHistoryItem from "@/components/OrderHistoryItem";

export default function StudentDetailPage() {
  const params = useParams();
  const id = params.id as string;
  
  const { selectedStudent, loading, error, fetchStudentById } = useStudentStore();
  
  // We need to access useOrderStore just to ensure the orders effect dependencies trigger updates correctly 
  // since order history data logic is bound to the latest student state refreshed inside orderStore
  useOrderStore((state: any) => state.orders);

  useEffect(() => {
    if (id) {
      fetchStudentById(id);
    }
  }, [id, fetchStudentById]);

  if (loading && !selectedStudent) {
    return <LoadingSpinner message="Loading student details..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!selectedStudent) {
    return <ErrorMessage message="Student not found" />;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="mb-6">
        <Link href="/students" className="text-green-600 font-medium hover:text-green-800 flex items-center gap-1 w-fit">
          <span aria-hidden="true">&larr;</span> Back to Students
        </Link>
      </div>

      <div className="bg-green-50 border border-green-100 rounded-2xl shadow-sm p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-3">{selectedStudent.name}</h1>
          <span className="bg-yellow-400 text-yellow-900 font-bold px-4 py-1.5 rounded-full inline-block">
            {selectedStudent.referralCode}
          </span>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm min-w-[200px]">
          <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-1">Total Spent</p>
          <p className="text-4xl font-black text-green-600">{formatCurrency(selectedStudent.totalSpent)}</p>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Order History</h2>
          <Link 
            href="/snacks" 
            className="bg-green-600 text-white font-medium py-2 px-5 rounded-lg hover:bg-green-700 transition-colors shadow-sm"
          >
            Place New Order
          </Link>
        </div>

        {selectedStudent.orders.length > 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 text-sm uppercase tracking-wider">
                    <th className="py-4 px-4 font-semibold">Snack</th>
                    <th className="py-4 px-4 font-semibold text-center">Qty</th>
                    <th className="py-4 px-4 font-semibold text-right">Amount</th>
                    <th className="py-4 px-4 font-semibold text-right">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedStudent.orders.map((order: Order) => (
                    <OrderHistoryItem key={order.id} order={order} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-xl border border-dashed border-gray-300 flex flex-col items-center">
            <div className="text-4xl mb-4">🛒</div>
            <p className="text-xl font-medium text-gray-700 mb-2">No orders yet</p>
            <p className="text-gray-500 mb-6">This student hasn&apos;t placed any orders.</p>
            <Link 
              href="/snacks" 
              className="text-green-600 font-bold hover:text-green-800 hover:underline"
            >
              Place their first order!
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
