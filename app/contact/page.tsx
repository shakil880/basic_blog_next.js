import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to get in touch with the site owner.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-700">
        Email:{" "}
        <a className="underline underline-offset-4" href="mailto:hello@example.com">
          hello@example.com
        </a>
      </p>
    </div>
  );
}