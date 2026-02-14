"use client";

import { createContext, useContext, useCallback, ReactNode } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ServiceToken } from "./types";
import { listServiceTokens, revokeServiceToken } from "./api/account";
import { useAuth } from "./context/auth-context";
import { toast } from "sonner";

interface AppState {
  serviceTokens: ServiceToken[];
  isLoadingTokens: boolean;
  revokeApp: (servicetoken: string) => void;
  refetchTokens: () => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuth();

  const { data, isLoading: isLoadingTokens, refetch: refetchTokens } = useQuery({
    queryKey: ["serviceTokens"],
    queryFn: async () => {
      const result = await listServiceTokens();
      return (result.tokens || []) as ServiceToken[];
    },
    enabled: isAuthenticated,
  });

  const serviceTokens = data || [];

  const revokeMutation = useMutation({
    mutationFn: revokeServiceToken,
    onMutate: async (tokenToRevoke) => {
      await queryClient.cancelQueries({ queryKey: ["serviceTokens"] });
      const previous = queryClient.getQueryData<ServiceToken[]>(["serviceTokens"]);
      queryClient.setQueryData<ServiceToken[]>(["serviceTokens"], (old) =>
        (old || []).filter((t) => t.token !== tokenToRevoke)
      );
      return { previous };
    },
    onError: (_err, _token, context) => {
      queryClient.setQueryData(["serviceTokens"], context?.previous);
      toast.error("Failed to revoke access");
    },
    onSuccess: () => {
      toast.success("Access revoked successfully");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["serviceTokens"] });
    },
  });

  const revokeApp = useCallback(
    (servicetoken: string) => {
      revokeMutation.mutate(servicetoken);
    },
    [revokeMutation]
  );

  return (
    <AppContext.Provider
      value={{
        serviceTokens,
        isLoadingTokens,
        revokeApp,
        refetchTokens: () => refetchTokens(),
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppState must be used within an AppProvider");
  }
  return context;
}
