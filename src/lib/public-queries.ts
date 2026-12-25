import { QueryClient, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (count, error) => {
        const status = (error as { status?: number }).status;
        return count < 1 && (error instanceof TypeError || (status !== undefined && status >= 500));
      },
      refetchOnWindowFocus: false,
    },
    mutations: { retry: false },
  },
});

export const publicKeys = {
  services: ["public", "services"] as const,
  specialists: ["public", "specialists"] as const,
  clinic: ["public", "clinic"] as const,
  availability: ["public", "availability"] as const,
};

export type ClinicInfo = { clinic_name?: string; phone?: string; address?: string };
export function useClinicInfo() {
  return useQuery({
    queryKey: publicKeys.clinic,
    queryFn: ({ signal }) => apiRequest<ClinicInfo>("/public/clinic", { signal }),
    staleTime: 15 * 60_000,
    gcTime: 30 * 60_000,
  });
}

export function invalidateCatalog() {
  void queryClient.invalidateQueries({ queryKey: publicKeys.services });
  void queryClient.invalidateQueries({ queryKey: publicKeys.specialists });
  void queryClient.invalidateQueries({ queryKey: publicKeys.availability });
}

export function invalidateAvailability() {
  void queryClient.invalidateQueries({ queryKey: publicKeys.availability });
}
