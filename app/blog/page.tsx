"use client";
import { useQuery } from "@tanstack/react-query";
import { useRef } from "react";

interface Post {
  id: number;
  title: string;
  body: string;
}

export default function Blog() {
  const getPosts = async ({ signal }: { signal: AbortSignal }): Promise<Post[]> => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      signal,
    });
    const data = await response.json();
    return data;
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  });

  if (isLoading) return <div>Loading...</div>;

  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold text-center mb-4">Blog</h1>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(310px,1fr))] gap-4">
        {data?.map((post) => (
          <li className="bg-amber-300 p-4 rounded-md" key={post.id}>
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
