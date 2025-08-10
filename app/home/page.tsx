"use client";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth/authStore";

export default function Home() {
  const { logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div>
      <h1>Home</h1>
      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
}
