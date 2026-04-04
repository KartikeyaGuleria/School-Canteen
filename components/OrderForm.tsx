"use client";

import { useForm } from "react-hook-form";
// @ts-ignore
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Snack, Student } from "@/types";
import { useStudents } from "@/hooks/useStudents";
import { formatCurrency } from "@/lib/utils";
import LoadingSpinner from "./LoadingSpinner";

const orderSchema = z.object({
  studentId: z.string().min(1, "Please select a student"),
  quantity: z.number().min(1).max(5),
});

type OrderFormValues = z.infer<typeof orderSchema>;

interface OrderFormProps {
  snack: Snack;
  onSuccess: () => void;
  onCancel: () => void;
  onSubmitOrder: (payload: { studentId: string; quantity: number }) => Promise<void>; 
}

export default function OrderForm({ snack, onSuccess, onCancel, onSubmitOrder }: OrderFormProps) {
  const { students, loading } = useStudents();
  
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      studentId: "",
      quantity: 1,
    },
  });

  const quantity = watch("quantity");
  const totalAmount = snack.price * quantity;

  const handleIncrement = () => {
    if (quantity < 5) setValue("quantity", quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) setValue("quantity", quantity - 1);
  };

  const submitHandler = async (data: OrderFormValues) => {
    await onSubmitOrder(data);
    onSuccess();
  };

  if (loading) {
    return <LoadingSpinner message="Loading students..." />;
  }

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="flex flex-col gap-5">
      <div>
        <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 mb-1">
          Student <span className="text-red-500">*</span>
        </label>
        <select
          id="studentId"
          {...register("studentId")}
          className={`w-full p-2.5 border rounded-lg bg-gray-50 focus:ring-green-500 focus:border-green-500 ${
            errors.studentId ? "border-red-500" : "border-gray-300"
          }`}
        >
          <option value="">Select a student</option>
          {students.map((student: Student) => (
            <option key={student.id} value={student.id}>
              {student.name} ({student.referralCode})
            </option>
          ))}
        </select>
        {errors.studentId && (
          <p className="mt-1 text-sm text-red-500">{errors.studentId.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleDecrement}
            disabled={quantity <= 1}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 text-gray-600 font-bold text-xl hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            &minus;
          </button>
          <span className="text-xl font-bold text-gray-800 w-6 text-center">{quantity}</span>
          <button
            type="button"
            onClick={handleIncrement}
            disabled={quantity >= 5}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 text-gray-600 font-bold text-xl hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            +
          </button>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <p className="text-gray-500 text-sm mb-1">Total</p>
        <p className="text-2xl font-bold text-green-600">{formatCurrency(totalAmount)}</p>
      </div>

      <div className="flex items-center justify-end gap-4 mt-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="text-gray-500 font-medium hover:text-gray-700"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-green-600 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {isSubmitting ? "Placing..." : "Place Order"}
        </button>
      </div>
    </form>
  );
}
