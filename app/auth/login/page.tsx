import { LoginForm } from "@/modules/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="h-screen flex items-center justify-center">
      <main className="w-full max-w-md">
        <LoginForm />
      </main>
    </div>
  );
}
