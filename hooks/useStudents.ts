import { useEffect } from 'react';
import { useStudentStore } from '@/store/studentStore';

export function useStudents() {
  const { students, loading, error, fetchStudents } = useStudentStore();
  
  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);
  
  return { students, loading, error };
}
