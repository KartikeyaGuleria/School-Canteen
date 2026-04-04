"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStudents } from "@/hooks/useStudents";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import StudentListItem from "@/components/StudentListItem";

export default function StudentsPage() {
  const { students, loading, error } = useStudents();
  const router = useRouter();

  const handleView = (id: string) => {
    router.push(`/students/${id}`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Students</h1>
        <Link 
          href="/students/new"
          className="bg-green-600 text-white font-bold py-2.5 px-5 rounded-lg hover:bg-green-700 transition-colors shadow-sm inline-block"
        >
          + New Student
        </Link>
      </div>

      {loading && <LoadingSpinner message="Loading students..." />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <div className="flex flex-col gap-3">
          {students.map((student) => (
            <StudentListItem 
              key={student.id} 
              student={student} 
              onView={handleView} 
            />
          ))}
          {students.length === 0 && (
            <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-500">No students found. Add one to get started!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
