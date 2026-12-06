import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/lib/blogData";

export default function BlogRelatedPosts({ posts }: { posts: BlogPost[] }) {
  return <section className="mt-10"><h2 className="mb-5 text-2xl font-bold text-text-primary">Related posts</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">{posts.map(post => <article key={post.id} className="overflow-hidden rounded-xl border border-border-light bg-gradient-card"><Link href={`/blog/${post.slug}`} className="group"><div className="relative aspect-[16/9]"><Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" /></div><div className="p-4"><span className="mb-2 block text-xs font-semibold text-primary">{post.category}</span><span className="font-semibold text-text-primary group-hover:text-primary">{post.title}</span></div></Link></article>)}</div></section>;
}
