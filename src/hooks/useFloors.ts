import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/axios';

export interface FloorData {
  _id: string;
  name: string;
  floorNumber: number;
  totalTables: number;
  activeTables: number; // Injected by backend
}

export const useFloors = () => {
  return useQuery({
    queryKey: ['floors'],
    queryFn: async (): Promise<FloorData[]> => {
      const { data } = await apiClient.get('/floors');
      return data.data;
    }
  });
};

export const useCreateFloor = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newFloor: Partial<FloorData>) => {
      const { data } = await apiClient.post('/floors', newFloor);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['floors'] });
    }
  });
};

export const useDeleteFloor = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/floors/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['floors'] });
    }
  });
};