import { blogPosts } from "../blog/data";
import type { ReadingMode } from "./options";

export function modeHref(mode: ReadingMode, href: string): string {
    if (href.startsWith("#")) return href;
    const url = new URL(href, "https://nickthewilder.com");
    if (url.origin !== "https://nickthewilder.com") return href;

    const path = url.pathname.replace(/\/$/, "") || "/";
    if (path === "/") return `/${mode}` + (mode === "paper" ? url.search + url.hash : "");
    if (mode === "paper" && (path === "/blog" || path === "/books")) return "/paper" + path + url.search + url.hash;
    if (path === "/blog") return `/${mode}#blog`;
    if (path === "/books") return `/${mode}#books`;
    if (blogPosts.some((post) => post.route === path)) return `/${mode}` + path + url.search + url.hash;
    return href;
}
