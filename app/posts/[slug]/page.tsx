import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/app/lib/posts";

type PostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post not found",
    };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-sm text-zinc-500">{post.date}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">{post.title}</h1>
      <p className="mt-4 text-base leading-7 text-zinc-700">{post.description}</p>

      <div className="mt-8 space-y-4 text-base leading-7 text-zinc-800">
        {post.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}