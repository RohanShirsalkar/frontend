import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/axios';

// Polling interval set to 5 seconds for real-time POS feel
const POLLING_INTERVAL = 5000; 

export const useLiveTables = (floorId: number) => {
  return useQuery({
    queryKey: ['tables', 'live', floorId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/tables?floorId=${floorId}`);
      return data.data;
    },
    refetchInterval: POLLING_INTERVAL,
    staleTime: 2000,
  });
};