import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/app/lib/posts";

export const metadata: Metadata = {
  title: "Posts",
  description: "All blog posts in one place.",
};

export const dynamic = "force-dynamic";

export default async function PostsPage() {
  const posts = await getAllPosts();

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight">Posts</h1>
      <p className="mt-4 text-base leading-7 text-zinc-700">
        All published blog posts appear here.
      </p>

      <ul className="mt-8 space-y-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <article className="space-y-2">
              <h2 className="text-xl font-medium">
                <Link className="underline underline-offset-4" href={`/posts/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm text-zinc-500">{post.date}</p>
              <p className="text-zinc-700">{post.description}</p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}