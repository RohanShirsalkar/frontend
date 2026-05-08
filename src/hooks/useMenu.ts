import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/axios';

export interface MenuItemData {
  _id: string;
  name: string;
  categoryId: { _id: string; name: string }; // Populated category object
  price: number;
  type: 'veg' | 'non-veg';
  isAvailable: boolean;
}

export const useMenuItems = () => {
  return useQuery({
    queryKey: ['menuItems'],
    queryFn: async (): Promise<MenuItemData[]> => {
      const { data } = await apiClient.get('/menu');
      return data.data;
    }
  });
};

export const useCreateMenuItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newItem: { name: string; categoryId: string; price: number; type: string }) => {
      const { data } = await apiClient.post('/menu', newItem);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menuItems'] });
    }
  });
};

export const useUpdateMenuItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<MenuItemData> }) => {
      const { data } = await apiClient.patch(`/menu/${id}`, updates);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menuItems'] });
    }
  });
};


export const useDeleteMenuItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await apiClient.delete(`/menu/${id}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menuItems'] });
    }
  });
};