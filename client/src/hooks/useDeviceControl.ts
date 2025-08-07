import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeviceControl() {
  const queryClient = useQueryClient();

  const toggleDevice = useMutation({
    mutationFn: async (deviceId: string) => {
      const response = await fetch(`/api/device/${deviceId}/toggle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (!response.ok) {
        throw new Error('Failed to toggle device');
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      console.log('Device toggled:', data);
      // Invalidate home data to refetch updated values
      queryClient.invalidateQueries({ queryKey: ['/api/home'] });
    },
    onError: (error) => {
      console.error('Device toggle error:', error);
    }
  });

  return { toggleDevice };
}