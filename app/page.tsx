import React from "react";
import Link from "next/link";
import InputBox from "./components/InputBox";

export default async function Home() {
  type Post = {
    id: number;
    title: string;
  };
  const data = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await data.json();
  return (
    <div>
      <h1>Home</h1>
      <Link href="/about">About page</Link> <br />
      {posts.slice(0, 5).map((p) => (
        <Link href={`/blog/${p.id}`} key={p.id}>
          {p.id}
        </Link>
      ))}
      <InputBox />
    </div>
  );
}
