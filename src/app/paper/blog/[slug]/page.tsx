import { notFound } from "next/navigation";
import { createBlogMetadata } from "../../../blog/blogMetadata";
import { blogPosts } from "../../../blog/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return blogPosts.map((post) => ({ slug: post.route.slice("/blog/".length) }));
}

export async function generateMetadata({ params }: Props) {
    return createBlogMetadata(`/blog/${(await params).slug}`);
}

export default async function PaperPost({ params }: Props) {
    const { slug } = await params;
    if (!blogPosts.some(({ route }) => route === `/blog/${slug}`)) notFound();

    const { default: Post } = await import(`../../../blog/${slug}/page`);
    return <Post />;
}
