"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { AuthUser } from "@/services/auth.service";

export interface AuthState {
  isAuthenticated: boolean;
  role: "viewer" | "technician";
  routePrefix: string;
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<string | null>;
  logout: () => Promise<void>;
  getToken: () => string | null;
}

const AuthContext = createContext<AuthState | null>(null);

const TOKEN_KEY = "auth_token";
const ROLE_KEY = "auth_role";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<"viewer" | "technician">("viewer");
  const [user, setUser] = useState<AuthUser | null>(null);

  // 🔥 FIX QUAN TRỌNG: luôn start true
  const [isLoading, setIsLoading] = useState(true);

  // 🔥 FIX: tránh flash auth sai
  const isAuthenticated = !!token && !isLoading;

  /** INIT AUTH */
  useEffect(() => {
    const t = localStorage.getItem(TOKEN_KEY);
    const r = localStorage.getItem(ROLE_KEY) as
      | "viewer"
      | "technician"
      | null;

    if (t) {
      setToken(t);
    }

    if (r) {
      setRole(r);
    }

    setIsLoading(false);
  }, []);

  /** Save token */
  const saveToken = useCallback((t: string, r: "viewer" | "technician") => {
    localStorage.setItem(TOKEN_KEY, t);
    localStorage.setItem(ROLE_KEY, r);
    setToken(t);
    setRole(r);
  }, []);

  /** Clear auth */
  const clearAuth = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
    setToken(null);
    setRole("viewer");
    setUser(null);
  }, []);

  /** login mock */
  const login = useCallback(
    async (email: string, password: string) => {
      const mockToken = "mock-tech-token-" + Date.now();

      const mockUser: AuthUser = {
        id: "1",
        email,
        full_name: "Mock User",
        role: "technician",
      };

      saveToken(mockToken, "technician");
      setUser(mockUser);

      return null;
    },
    [saveToken]
  );

  /** logout */
  const logout = useCallback(async () => {
    clearAuth();
  }, [clearAuth]);

  const getToken = useCallback(() => token, [token]);

  const routePrefix = "";

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        role,
        routePrefix,
        user,
        token,
        isLoading,
        login,
        logout,
        getToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth phải dùng bên trong AuthProvider");
  return ctx;
}