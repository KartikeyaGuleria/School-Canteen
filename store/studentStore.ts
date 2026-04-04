import { create } from 'zustand';
import { Student } from '@/types';
import { getStudents, getStudentById as fetchStudentByIdApi, createStudent as createStudentApi } from '@/lib/api';

interface StudentState {
  students: Student[];
  selectedStudent: Student | null;
  loading: boolean;
  error: string | null;
  fetchStudents: () => Promise<void>;
  fetchStudentById: (id: string) => Promise<void>;
  addStudent: (name: string) => Promise<Student>;
}

export const useStudentStore = create<StudentState>()((set: any) => ({
  students: [],
  selectedStudent: null,
  loading: false,
  error: null,
  fetchStudents: async () => {
    set({ loading: true, error: null });
    try {
      const students = await getStudents();
      set({ students, loading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch students', loading: false });
    }
  },
  fetchStudentById: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const student = await fetchStudentByIdApi(id);
      set({ selectedStudent: student || null, loading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch student', loading: false });
    }
  },
  addStudent: async (name: string) => {
    set({ loading: true, error: null });
    try {
      const newStudent = await createStudentApi(name);
      set((state: StudentState) => ({ 
        students: [...state.students, newStudent],
        loading: false
      }));
      return newStudent;
    } catch (err: any) {
      set({ error: err.message || 'Failed to create student', loading: false });
      throw err;
    }
  }
}));
