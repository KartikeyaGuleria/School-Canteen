import { useEffect } from 'react';
import { useSnackStore } from '@/store/snackStore';

export function useSnacks() {
  const { snacks, loading, error, fetchSnacks } = useSnackStore();
  
  useEffect(() => {
    fetchSnacks();
  }, [fetchSnacks]);
  
  return { snacks, loading, error };
}
