import { NextResponse } from "next/server";
import { getPostsFromBackend } from "@/app/data/posts";

export async function GET() {
  return NextResponse.json(getPostsFromBackend());
}