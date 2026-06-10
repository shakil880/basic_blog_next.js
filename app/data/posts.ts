import type { Post } from "@/app/lib/posts";

const posts: Post[] = [
  {
    slug: "getting-started-with-next-js",
    title: "Getting started with Next.js",
    description: "A short introduction to the App Router and file-based routing.",
    date: "2026-04-25",
    content: [
      "Next.js gives you a simple way to build full-stack React apps.",
      "In the App Router, pages are files and folders. That makes routes easy to understand because the URL matches the file structure.",
      "Start with a shared layout, then add pages for content you want users to visit directly.",
    ],
  },
  {
    slug: "shared-layouts-and-components",
    title: "Shared layouts and components",
    description: "Use a layout for common UI like headers and footers.",
    date: "2026-04-24",
    content: [
      "When several pages share the same structure, put that structure in the root layout or a nested layout.",
      "This keeps your pages focused on their content and makes the app easier to maintain.",
      "Small reusable components are usually better than repeating the same markup on every page.",
    ],
  },
  {
    slug: "dynamic-blog-pages",
    title: "Dynamic blog pages",
    description: "Create one route and render a post based on its slug.",
    date: "2026-04-23",
    content: [
      "Dynamic routes let you reuse one page component for many blog posts.",
      "For a blog, a slug like /posts/getting-started-with-next-js is a standard pattern.",
      "If the posts are known ahead of time, generate the routes at build time for a simple and fast experience.",
    ],
  },
];

export function getPostsFromBackend() {
  return [...posts].sort((firstPost, secondPost) => {
    if (firstPost.date < secondPost.date) {
      return 1;
    }

    if (firstPost.date > secondPost.date) {
      return -1;
    }

    return 0;
  });
}

export function getPostFromBackend(slug: string) {
  return posts.find((post) => post.slug === slug) ?? null;
}