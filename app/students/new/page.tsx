import CreateStudentForm from "@/components/CreateStudentForm";

export default function NewStudentPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500 pt-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight mb-2">Add New Student</h1>
        <p className="text-gray-500">Register a new student to generate their referral code</p>
      </div>

      <CreateStudentForm />
    </div>
  );
}
