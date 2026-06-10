import { headers } from "next/headers";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  content: string[];
};

async function getBaseUrl() {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");

  if (!host) {
    throw new Error("Unable to determine request host");
  }

  const protocol = requestHeaders.get("x-forwarded-proto") ?? "http";
  return `${protocol}://${host}`;
}

async function fetchApi<T>(path: string): Promise<T> {
  const baseUrl = await getBaseUrl();
  const response = await fetch(`${baseUrl}${path}`, {
    method: "GET",
    headers: {
      "content-type": "application/json",
    },
    next: {
      revalidate: 60,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${path}`);
  }

  return response.json() as Promise<T>;
}

export async function getAllPosts() {
  return fetchApi<Post[]>("/api/posts");
}

export async function getPostBySlug(slug: string) {
  try {
    return await fetchApi<Post>(`/api/posts/${slug}`);
  } catch {
    return null;
  }
}