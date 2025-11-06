import Link from "next/link";
import { blogPosts } from "@/app/blog/blogData";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Blog | MySite",
  description: "Read our latest posts and tutorials on Next.js and Tailwind.",
};

export default async function BlogPage() {
  const posts = blogPosts; 

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6 text-center">Blog</h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="border border-gray-200 rounded-xl p-6 shadow-sm bg-white hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
            <p className="text-gray-500 text-sm mb-3">
              {new Date(post.date).toLocaleDateString()}
            </p>
            <p className="text-gray-700 mb-4">{post.excerpt}</p>
                <Button asChild><Link href={`/blog/${post.slug}`}>Read more</Link></Button>
          </article>
        ))}
      </div>
    </section>
  );
}
