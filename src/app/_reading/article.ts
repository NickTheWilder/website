import { createElement, type ComponentProps } from "react";
import { renderToReadableStream } from "react-dom/server.edge";
import { blogPosts } from "../blog/data";
import { readingDocument } from "./document";
import { modeHref } from "./links";
import type { ReadingMode } from "./options";

export function readingBlogParams() {
    return blogPosts.map((post) => ({ slug: post.route.slice("/blog/".length) }));
}

export async function readingArticle(mode: ReadingMode, slug: string): Promise<Response> {
    function readingLink({ href, children, ...props }: ComponentProps<"a">) {
        return createElement("a", { ...props, href: href ? modeHref(mode, href) : href }, children);
    }

    const post = blogPosts.find((post) => post.route === `/blog/${slug}`);
    if (!post) return new Response("Not found", { status: 404 });

    const { default: Content } = await import(`../blog/${slug}/content.mdx`);
    const stream = await renderToReadableStream(
        createElement(Content, {
            components: {
                a: readingLink,
                TicTacToe: () => createElement("a", { href: post.route }, "Play Tic Tac Toe in easy mode"),
            },
        })
    );
    await stream.allReady;
    const article = (await new Response(stream).text()).replace(/ style="[^"]*"/g, "");

    return readingDocument(
        mode,
        post.title,
        post.route,
        `<a href="/${mode}">../</a>
<hr>
<main>${article}</main>
<hr>
<a href="/${mode}">../</a>`
    );
}
