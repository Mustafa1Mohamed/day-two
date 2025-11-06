// src/lib/blogData.ts
export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "nextjs-tailwind-setup",
    title: "Setting up Next.js with Tailwind CSS",
    date: "2025-10-25",
    excerpt:
      "Learn how to quickly set up a Next.js 15 project integrated with Tailwind CSS for fast, modern UI development.",
    content: `
## Setting up Next.js with Tailwind CSS

Next.js 15 comes with powerful features and the App Router. Tailwind makes styling effortless.

### Steps
1. Create a new project using \`create-next-app\`.
2. Install Tailwind CSS.
3. Add Tailwind directives to your \`globals.css\`.
4. Start building your UI.

That's it — you're ready to design beautiful pages efficiently!
    `,
  },
  {
    slug: "static-generation-in-nextjs",
    title: "Understanding Static Site Generation (SSG) in Next.js",
    date: "2025-10-28",
    excerpt:
      "Static Site Generation (SSG) pre-renders pages at build time for speed and SEO benefits. Here’s how it works.",
    content: `
## Understanding SSG in Next.js

SSG allows you to pre-generate pages during the build process. This results in:
- Faster load times
- Better SEO
- Reduced server load

Use \`generateStaticParams\` and \`generateMetadata\` in the App Router to build static pages.
    `,
  },
];
