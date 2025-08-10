import { TecnoganApi } from "@/api/TecnoganApi";
import { LoginResponse } from "@/modules/auth/types/login-response.type";
import { Result } from "@/modules/common/types/result.type";
import { create } from "zustand";
import { setAuthCookies, getAuthCookies, clearAuthCookies, hasAuthCookies } from "@/lib/cookies";

interface AuthState {
  status: AuthStatus;
  login: (username: string, password: string) => Promise<Result<void>>;
  logout: () => Promise<void>;
  checkAuthStatus: () => void;
}

export enum AuthStatus {
  AUTHENTICATED = "authenticated",
  UNAUTHENTICATED = "unauthenticated",
  CHECKING = "checking",
}

export const useAuthStore = create<AuthState>((set) => ({
  status: AuthStatus.UNAUTHENTICATED,
  login: async (username: string, password: string): Promise<Result<void>> => {
    set({ status: AuthStatus.CHECKING });
    try {
      const { data } = await TecnoganApi.post<LoginResponse>("/auth/token", {
        username,
        password,
      });
      
      // Guardar en cookies en lugar de localStorage
      setAuthCookies(data.access, data.refresh);
      
      // Mantener localStorage para compatibilidad temporal
      localStorage.setItem("credentials", JSON.stringify(data));
      
      set({ status: AuthStatus.AUTHENTICATED });
      return {
        isSuccess: true,
      };
    } catch (error) {
      console.log(error);
      set({ status: AuthStatus.UNAUTHENTICATED });
      return {
        isSuccess: false,
        errorMessage: "Error al iniciar sesión",
      };
    }
  },
  logout: async () => {
    // Limpiar cookies
    clearAuthCookies();
    
    // Limpiar localStorage para compatibilidad
    localStorage.removeItem("credentials");
    
    set({ status: AuthStatus.UNAUTHENTICATED });
  },
  checkAuthStatus: async () => {
    // Verificar cookies primero
    if (hasAuthCookies()) {
      set({ status: AuthStatus.AUTHENTICATED });
      return;
    }
    
    // Fallback a localStorage para compatibilidad
    const token = JSON.parse(
      localStorage.getItem("credentials") || "{}"
    ) as LoginResponse;
    if (token.access) {
      set({ status: AuthStatus.AUTHENTICATED });
      return;
    }
    
    set({ status: AuthStatus.UNAUTHENTICATED });
  },
}));
