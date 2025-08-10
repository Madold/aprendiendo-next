"use client";

import { useAuthSuscription } from "@/hooks/useAuthSuscription";
import { useAuthStore, AuthStatus } from "@/store/auth/authStore";
import { hasAuthCookies } from "@/lib/cookies";
import { useEffect } from "react";

export const AuthWrapper = ({ children }: { children: React.ReactNode }) => {
  const { status, checkAuthStatus } = useAuthStore();
  
  useAuthSuscription();

  // Verificar cookies al cargar la aplicación
  useEffect(() => {
    if (status === AuthStatus.UNAUTHENTICATED && hasAuthCookies()) {
      console.log("Cookies encontradas, verificando autenticación...");
      checkAuthStatus();
    }
  }, [status, checkAuthStatus]);

  return <>{children}</>;
};
