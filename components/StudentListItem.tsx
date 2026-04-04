import { Student } from "@/types";
import { formatCurrency } from "@/lib/utils";

interface StudentListItemProps {
  student: Student;
  onView: (id: string) => void;
}

export default function StudentListItem({ student, onView }: StudentListItemProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-gray-50">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <h3 className="text-lg font-bold text-gray-800">{student.name}</h3>
        <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full w-fit">
          {student.referralCode}
        </span>
      </div>
      
      <div className="flex items-center justify-between sm:justify-end gap-6">
        <div className="flex flex-col sm:items-end">
          <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Total Spent</span>
          <span className="text-green-600 font-bold">{formatCurrency(student.totalSpent)}</span>
        </div>
        
        <button
          onClick={() => onView(student.id)}
          className="text-green-600 font-bold hover:text-green-800 transition-colors flex items-center gap-1"
        >
          View <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  );
}
