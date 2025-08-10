import { AuthStatus, useAuthStore } from "@/store/auth/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export const useAuthSuscription = () => {
  const router = useRouter();
  const { checkAuthStatus } = useAuthStore();

  useEffect(() => {
    const unsubscribe = useAuthStore.subscribe((state) => {
      if (state.status === AuthStatus.CHECKING) {
        return;
      }

      if (state.status === AuthStatus.AUTHENTICATED) {
        router.push("/home");
      }

      if (state.status === AuthStatus.UNAUTHENTICATED) {
        router.push("/auth/login");
      }
    });

    checkAuthStatus();

    return () => unsubscribe();
  }, []);
};
