import { notFound } from "next/navigation";
import { blogPosts } from "@/app/blog/blogData";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Post not found" };

  return {
    title: `${post.title} | MySite Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return notFound();

  return (
    <article className="prose lg:prose-lg max-w-3xl mx-auto">
      <h1 className="mb-2">{post.title}</h1>
      <p className="text-gray-500 text-sm mb-8">
        {new Date(post.date).toLocaleDateString()}
      </p>

      <ReactMarkdown>{post.content}</ReactMarkdown>
    </article>
  );
}
