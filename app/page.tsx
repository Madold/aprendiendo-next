"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Link href="/blog">
        <Button>Ir al blog</Button>
      </Link>
    </div>
  );
}
