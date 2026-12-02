import React from "react";
import { blogData } from "@/data/blog";
import BlogPostClient from "./BlogPostClient";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const slugs = new Set<string>();
    Object.values(blogData).forEach(posts => {
        posts.forEach(post => slugs.add(post.slug));
    });
    return Array.from(slugs).map((slug) => ({
        slug,
    }));
}

export default async function BlogPostPage({ params }: PageProps) {
    const { slug } = await params;

    return <BlogPostClient slug={slug} />;
}
