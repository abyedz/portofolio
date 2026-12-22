import type { Metadata } from "next";
import { POSTS } from "../posts";
import UpdateShell from "../UpdateShell";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  return { title: `${post?.title.id} · Abid Yasir`, description: post?.excerpt.id };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <UpdateShell slug={slug} />;
}
