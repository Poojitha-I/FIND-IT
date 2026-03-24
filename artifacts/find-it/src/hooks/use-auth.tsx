import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useGetCurrentUser, useLogout, type User } from "@workspace/api-client-react";
import { useLocation } from "wouter";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isGuest: boolean;
  loginAsGuest: () => void;
  logout: () => void;
  checkAuth: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: user, isLoading: isUserLoading, refetch } = useGetCurrentUser({
    query: { 
      retry: false,
      staleTime: 5 * 60 * 1000,
    }
  });
  
  const logoutMutation = useLogout();
  const [, setLocation] = useLocation();
  const [isGuest, setIsGuest] = useState(() => localStorage.getItem("findit_guest") === "true");

  useEffect(() => {
    if (isGuest) {
      localStorage.setItem("findit_guest", "true");
    } else {
      localStorage.removeItem("findit_guest");
    }
  }, [isGuest]);

  const loginAsGuest = () => {
    setIsGuest(true);
    setLocation("/home");
  };

  const logout = async () => {
    if (isGuest) {
      setIsGuest(false);
      setLocation("/login");
      return;
    }
    try {
      await logoutMutation.mutateAsync();
      setIsGuest(false);
      setLocation("/login");
      // Hard reload to clear query cache
      window.location.reload();
    } catch (e) {
      console.error("Logout failed", e);
      setIsGuest(false);
      setLocation("/login");
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user: user || null, 
      isLoading: isUserLoading && !isGuest, 
      isGuest, 
      loginAsGuest, 
      logout,
      checkAuth: refetch
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
