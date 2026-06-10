import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn what this simple blog is for.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-700">
        This blog is a small Next.js learning project. It uses standard App
        Router patterns so you can explore layouts, route pages, and dynamic
        blog posts without extra complexity.
      </p>
    </div>
  );
}