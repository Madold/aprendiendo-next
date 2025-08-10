"use client";
import { useSuspenseQuery } from "@tanstack/react-query";
import styles from "./blog.module.css";

interface Post {
  id: number;
  title: string;
  body: string;
}

export const PostsList = () => {
  const getPosts = async ({
    signal,
  }: {
    signal: AbortSignal;
  }): Promise<Post[]> => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      signal,
    });
    const data = await response.json();
    return data;
  };

  const { data } = useSuspenseQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  });

  return (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(310px,1fr))] gap-4">
      {data.map((post) => (
        <li className={styles.article} key={post.id}>
          {post.title}
        </li>
      ))}
    </ul>
  );
};
