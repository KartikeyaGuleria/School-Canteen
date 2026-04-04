"use client";

import { useForm } from "react-hook-form";
// @ts-ignore
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { useStudentStore } from "@/store/studentStore";

const createStudentSchema = z.object({
  name: z.string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters")
    .regex(/^[a-zA-Z\s]*$/, "Name can only contain letters and spaces")
});

type FormValues = z.infer<typeof createStudentSchema>;

export default function CreateStudentForm() {
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const { addStudent } = useStudentStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<FormValues>({
    resolver: zodResolver(createStudentSchema)
  });

  const onSubmit = async (data: FormValues) => {
    try {
      const student = await addStudent(data.name);
      setGeneratedCode(student.referralCode);
      reset();
    } catch (error) {
      console.error("Failed to create student", error);
    }
  };

  return (
    <div className="max-w-md mx-auto w-full">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white border text-left border-gray-200 rounded-xl shadow-sm p-6 mb-6">
        <div className="mb-6">
          <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">
            Student Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            type="text"
            placeholder="e.g. Aarav Sharma"
            {...register("name")}
            className={`w-full p-3 border rounded-lg bg-gray-50 focus:ring-green-500 focus:border-green-500 outline-none transition-colors ${
              errors.name ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.name && (
            <p className="mt-2 text-sm text-red-500 font-medium">{errors.name.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Creating..." : "Create Student"}
        </button>
      </form>

      {generatedCode && (
        <div className="bg-green-50 border border-green-200 text-green-800 p-5 rounded-xl shadow-sm animate-in fade-in slide-in-from-bottom-2">
          <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
            <span className="text-xl">✅</span> Student Created Successfully!
          </h3>
          <p className="text-green-700">
            Their auto-generated referral code is:
          </p>
          <div className="mt-3 text-center">
            <span className="inline-block bg-white border-2 border-dashed border-green-300 text-green-800 font-mono font-bold text-2xl py-2 px-6 rounded-lg select-all">
              {generatedCode}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
