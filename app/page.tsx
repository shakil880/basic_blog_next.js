import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/app/lib/posts";

export const metadata: Metadata = {
  title: "Home",
  description: "A minimal blog built with the Next.js App Router.",
};

export const dynamic = "force-dynamic";

export default async function Home() {
  const latestPosts = (await getAllPosts()).slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight">Simple Blog</h1>
        <p className="max-w-2xl text-base leading-7 text-zinc-700">
          This is a small Next.js blog starter made for learning. It uses the
          App Router, shared layout components, and static blog routes.
        </p>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link className="underline underline-offset-4" href="/posts">
            View all posts
          </Link>
          <Link className="underline underline-offset-4" href="/about">
            About
          </Link>
          <Link className="underline underline-offset-4" href="/contact">
            Contact
          </Link>
        </div>
      </section>

      <section className="mt-12 space-y-4">
        <h2 className="text-xl font-semibold">Latest posts</h2>
        <ul className="space-y-4">
          {latestPosts.map((post) => (
            <li key={post.slug} className="space-y-1">
              <Link className="text-lg font-medium underline underline-offset-4" href={`/posts/${post.slug}`}>
                {post.title}
              </Link>
              <p className="text-sm text-zinc-600">{post.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
