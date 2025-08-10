import { useAuthStore } from "@/store/auth/authStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const validationSchema = z.object({
  username: z.string().min(1, "El usuario es requerido"),
  password: z.string().min(1, "La contraseña es requerida"),
});

export const useLogin = () => {
  const { login } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const form = useForm({
    defaultValues: {
      username: "",
      password: "",
    },
    resolver: zodResolver(validationSchema),
  });

  const onSubmit = async (values: z.infer<typeof validationSchema>) => {
    setLoading(true);
    const result = await login(values.username, values.password);

    if (result.isSuccess) {
      toast.success("Login exitoso");
      return;
    }
    setLoading(false);
    toast.error(result.errorMessage || "Error al iniciar sesión");
  };

  return {
    form,
    loading,
    onSubmit,
  };
};
