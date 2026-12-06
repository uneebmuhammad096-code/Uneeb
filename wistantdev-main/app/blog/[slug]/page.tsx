import React from 'react';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {Metadata} from 'next';
import {ArrowLeft, BookOpen, Calendar, User} from 'lucide-react';
import {Badge} from '@/components/ui/badge';
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {blogPosts} from '@/lib/blogData';
import {siteUrl} from '@/lib/siteConfig';
import BlogPostActions from '@/components/blog/BlogPostActions';
import BlogRelatedPosts from '@/components/blog/BlogRelatedPosts';

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return blogPosts.map(post => ({slug: post.slug}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
    const {slug} = await params;
    const post = blogPosts.find(p => p.slug === slug || String(p.id) === slug);

  if (!post) {
      return {
          title: 'Article Not Found',
          robots: {index: false, follow: true},
      };
  }

    const postUrl = `${siteUrl}/blog/${post.slug}`;
    const imageUrl = new URL(post.image || '/og-image.png', siteUrl).toString();

    return {
        title: post.metaTitle,
        description: post.metaDescription,
        authors: [{name: post.author, url: siteUrl}],
        alternates: {
            canonical: postUrl,
        },
        openGraph: {
            title: post.metaTitle,
            description: post.metaDescription,
            url: postUrl,
            type: 'article',
            publishedTime: post.publishedAt,
            authors: [post.author],
            images: [
                {
                    url: imageUrl,
                    alt: post.imageAlt,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.metaTitle,
            description: post.metaDescription,
            images: [imageUrl],
        },
    };
}

const BlogPostPage = async ({params}: Props) => {
    const {slug} = await params;
    const post = blogPosts.find(p => p.slug === slug || String(p.id) === slug);

    if (!post) {
        notFound();
  }

  const formatDate = (dateString: string) => {
      return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
          day: 'numeric',
    });
  };

    const postUrl = `${siteUrl}/blog/${post.slug}`;
    const imageUrl = new URL(post.image || '/og-image.png', siteUrl).toString();
    const headings = [...post.content.matchAll(/<h2>(.*?)<\/h2>/g)].map(([, title], index) => ({title, id: `section-${index + 1}`}));
    const articleContent = post.content.replace(/<h2>(.*?)<\/h2>/g, (_match, title, index) => `<h2 id="section-${index + 1}">${title}</h2>`);
    const related = [...blogPosts.filter(item => item.id !== post.id && item.category === post.category), ...blogPosts.filter(item => item.id !== post.id && item.category !== post.category).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))].slice(0, 3);

    const jsonLd: object = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        name: post.title,
        description: post.metaDescription,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        inLanguage: 'en-US',
        keywords: post.tags.join(', '),
        author: {
            '@type': 'Person',
            name: post.author,
            url: siteUrl,
        },
        image: imageUrl,
        url: postUrl,
        publisher: {
            '@type': 'Person',
            name: 'Muhammad Uneeb',
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': postUrl,
        },
    };

  return (
      <>
          <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, "\\u003c")}}
          />
      <section style={{scrollBehavior: 'smooth'}} className="py-20 bg-background min-h-screen">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-3">
              <Link href="/blog" className="inline-flex items-center text-primary hover:text-primary-glow transition-colors mb-8">
                <ArrowLeft className="w-5 h-5 mr-2" />
                  Back to articles
              </Link>

                {post.image && (
                    <div className="w-full h-80 overflow-hidden rounded-lg mb-8 shadow-lg relative">
                        <Image
                            src={post.image}
                            alt={post.imageAlt}
                            fill
                            sizes="(min-width: 1024px) 75vw, 100vw"
                            className="object-cover"
                            priority
                        />
                </div>
              )}

              <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4 leading-tight">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center text-text-secondary text-sm mb-8 space-x-4">
                  <div className="flex items-center gap-1"><User className="w-4 h-4"/><span>{post.author}</span></div>
                  <div className="flex items-center gap-1"><Calendar
                      className="w-4 h-4"/><span>{formatDate(post.publishedAt)}</span></div>
                  {post.readingTime && <div className="flex items-center gap-1"><BookOpen
                      className="w-4 h-4"/><span>{post.readingTime} min read</span></div>}
                  <Badge variant="secondary" className="text-xs">{post.category}</Badge>
              </div>

                <BlogPostActions postUrl={postUrl} />
                {headings.length > 0 && <nav aria-label="Table of contents" className="my-8 rounded-xl border border-border-light bg-card p-5 lg:hidden"><h2 className="mb-3 font-bold text-text-primary">In this article</h2><ol className="list-decimal space-y-2 pl-5 text-text-secondary">{headings.map(item => <li key={item.id}><a className="hover:text-primary focus-visible:outline focus-visible:outline-2" href={`#${item.id}`}>{item.title}</a></li>)}</ol></nav>}
                <div className="prose prose-invert max-w-none text-text-secondary leading-relaxed" dangerouslySetInnerHTML={{ __html: articleContent }} />

              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-10 border-t border-border pt-6">
                    {post.tags.map((tag) => <Badge key={tag} variant="outline"
                                                   className="text-xs px-3 py-1">#{tag}</Badge>)}
                </div>
              )}

              <Card className="bg-gradient-card border border-border-light mt-10 p-6">
                  <CardHeader className="p-0 mb-4"><CardTitle className="text-xl font-bold text-text-primary">About the Author</CardTitle></CardHeader>
                <CardContent className="p-0 flex items-center">
                    <div className="w-16 h-16 rounded-full mr-4 border-2 border-primary relative overflow-hidden">
                        <div className="w-full h-full bg-primary/10 flex items-center justify-center font-bold text-primary">MU</div>
                    </div>
                  <div>
                    <p className="font-semibold text-text-primary">Muhammad Uneeb</p>
                      <p className="text-sm text-text-secondary">Creative Web Designer & Developer</p>
                      <p className="text-sm text-text-muted mt-1">WordPress development, Figma-to-WordPress design, website audits, and on-page SEO.</p>
                  </div>
                </CardContent>
              </Card>

                <div className="mt-10 rounded-2xl border border-border-light bg-gradient-card p-7"><h2 className="mb-2 text-2xl font-bold text-text-primary">Need help with your WordPress website?</h2><p className="mb-5 text-text-secondary">Let’s discuss how to improve your website.</p><Link href="/contact" className="inline-flex rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground focus-visible:outline focus-visible:outline-2">Let&apos;s Talk</Link></div>
                <BlogRelatedPosts posts={related} />
            </div>
            <div className="lg:col-span-1">
                {headings.length > 0 && <nav aria-label="Table of contents" className="sticky top-8 hidden rounded-xl border border-border-light bg-card p-5 lg:block"><h2 className="mb-3 font-bold text-text-primary">In this article</h2><ol className="list-decimal space-y-3 pl-5 text-sm text-text-secondary">{headings.map(item => <li key={item.id}><a className="hover:text-primary focus-visible:outline focus-visible:outline-2" href={`#${item.id}`}>{item.title}</a></li>)}</ol></nav>}
            </div>
          </div>
        </div>
      </section>
      </>
  );
};

export default BlogPostPage;
