"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { getToken, login as apiLogin, register as apiRegister, logout as apiLogout } from "@/lib/api/auth";
import { getDetails } from "@/lib/api/account";
import { AccountData } from "@/lib/types";
import { toast } from "sonner";

interface AuthContextType {
  user: AccountData | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AccountData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const token = getToken();
      if (!token) {
        setUser(null);
        return;
      }
      const data = await getDetails();
      setUser(data);
    } catch {
      setUser(null);
      apiLogout();
    }
  }, []);

  // On mount: check cookie and hydrate user
  useEffect(() => {
    const token = getToken();
    if (token) {
      refreshUser().finally(() => setIsLoading(false));

      // Token expiration check: decode JWT exp claim
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        if (payload.exp) {
          const expiresAt = payload.exp * 1000;
          const warningTime = expiresAt - 5 * 60 * 1000; // 5 min before
          const now = Date.now();

          if (now >= expiresAt) {
            apiLogout();
            setUser(null);
            setIsLoading(false);
            return;
          }

          if (warningTime > now) {
            const warnTimer = setTimeout(() => {
              toast.warning("Session expiring soon", {
                description: "Your session will expire in 5 minutes. Please save your work.",
                duration: 30000,
              });
            }, warningTime - now);

            const expireTimer = setTimeout(() => {
              apiLogout();
              setUser(null);
              toast.error("Session expired", { description: "Please log in again." });
              window.location.href = "/login";
            }, expiresAt - now);

            return () => {
              clearTimeout(warnTimer);
              clearTimeout(expireTimer);
            };
          }
        }
      } catch {
        // ignore JWT decode errors
      }
    } else {
      setIsLoading(false);
    }
  }, [refreshUser]);

  const login = useCallback(async (username: string, password: string) => {
    const result = await apiLogin(username, password);
    if (result.success) {
      await refreshUser();
    }
  }, [refreshUser]);

  const register = useCallback(async (username: string, password: string) => {
    await apiRegister(username, password);
  }, []);

  const logout = useCallback(() => {
    apiLogout();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
