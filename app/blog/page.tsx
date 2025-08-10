import { PostsList } from "@/components/blog/PostsList";
import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Blog bacanito",
  description: "Blog de mi sitio",
  openGraph: {
    title: "Blog",
    description: "Blog de mi sitio",
    images: [
      {
        url: "https://static.vecteezy.com/system/resources/thumbnails/003/623/626/small_2x/sunset-lake-landscape-illustration-free-vector.jpg",
      },
    ],
  },
  alternates: {
    canonical: "/blog",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog",
    description: "Blog de mi sitio",
    images: [
      {
        url: "https://static.vecteezy.com/system/resources/thumbnails/003/623/626/small_2x/sunset-lake-landscape-illustration-free-vector.jpg",
      },
    ],
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
  keywords: ["blog", "next.js", "react"],
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  generator: "Next.js",
  applicationName: "Blog",
};

export default function Blog() {
  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold text-center mb-4">Blog</h1>
      <Image
        src="/next.svg"
        alt="Blog"
        width={100}
        height={100}
        className="mx-auto mb-5"
      />
      <Image
        src="https://static.vecteezy.com/system/resources/thumbnails/003/623/626/small_2x/sunset-lake-landscape-illustration-free-vector.jpg"
        alt="Other blog images"
        width={100}
        height={100}
      />
      <Suspense fallback={<div>Loading...</div>}>
        <PostsList />
      </Suspense>
    </div>
  );
}
