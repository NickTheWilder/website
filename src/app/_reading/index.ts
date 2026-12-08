import { blogPosts } from "../blog/data";
import { booksByYear } from "../books/data";
import { profileLinks } from "../../components/profileLinks";
import { linkItem, readingDocument } from "./document";
import { escapeHtml } from "./html";
import { modeHref } from "./links";
import type { ReadingMode } from "./options";

export function readingIndex(mode: ReadingMode): Response {
    return readingDocument(
        mode,
        "Index of /",
        "/",
        `<main>
<h1>Index of /</h1>
<hr>
<ul>
${linkItem("../ (easy mode)", "/")}
${linkItem("blog/", "#blog")}
${linkItem("books/", "#books")}
</ul>
<h2 id="blog">blog/</h2>
<ul>
${blogPosts.map((post) => linkItem(post.title, modeHref(mode, post.route))).join("\n")}
</ul>
<h2>links/</h2>
<ul>
${Object.entries(profileLinks)
    .map(([title, href]) => linkItem(title, href))
    .join("\n")}
</ul>
<h2 id="books">books, articles, podcasts/</h2>
<ul>
${booksByYear.flatMap(({ books }) => books.map((book) => (book.url ? linkItem(book.title, modeHref(mode, book.url)) : `<li>${escapeHtml(book.title)}</li>`))).join("\n")}
</ul>
<hr>
</main>`
    );
}
