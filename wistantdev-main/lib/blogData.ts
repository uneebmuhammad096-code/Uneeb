export interface BlogPost {
    id: number;
    slug: string;
    title: string;
    metaTitle: string;
    excerpt: string;
    metaDescription: string;
    content: string;
    category: string;
    author: string;
    publishedAt: string;
    image: string;
    imageAlt: string;
    tags: string[];
    readingTime?: number;
    featured?: boolean;
    status: 'published' | 'draft' | 'archived';
}

import {additionalBlogPosts} from './additionalBlogPosts';

export const blogPosts: BlogPost[] = additionalBlogPosts;
