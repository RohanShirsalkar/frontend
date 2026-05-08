import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/axios';

export interface Category {
  _id: string;
  name: string;
  type: 'veg' | 'non-veg' | 'both';
  isActive: boolean;
}

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async (): Promise<Category[]> => {
      const { data } = await apiClient.get('/categories');
      return data.data;
    }
  });
};

export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newCategory: Partial<Category>) => {
      const { data } = await apiClient.post('/categories', newCategory);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    }
  });
};