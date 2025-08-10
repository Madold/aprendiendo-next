"use client";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { HashLoader } from "react-spinners";
import { useLogin } from "../hooks/useLogin";

export const LoginForm = () => {
  const { form, loading, onSubmit } = useLogin();

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-2"
      >
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Usuario</FormLabel>
              <FormControl>
                <Input placeholder="Usuario" {...field} />
              </FormControl>
              <FormMessage />
              <FormDescription>
                El email es el email de tu cuenta
              </FormDescription>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Password" {...field} />
              </FormControl>
              <FormMessage />
              <FormDescription>
                La contraseña es la contraseña de tu cuenta
              </FormDescription>
            </FormItem>
          )}
        />
        <Button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2"
        >
          {loading ? "Cargando..." : "Iniciar sesión"}
          {loading && <HashLoader size={20} color="#fff" loading={loading} />}
        </Button>
      </form>
    </Form>
  );
};
