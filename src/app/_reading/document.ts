import { escapeHtml } from "./html";
import { readingModes, type ReadingMode } from "./options";

export function linkItem(title: string, href: string, current = false): string {
    return `<li><a href="${escapeHtml(href)}"${current ? ' aria-current="page"' : ""}>${escapeHtml(title)}</a></li>`;
}

export function readingDocument(mode: ReadingMode, title: string, path: string, body: string): Response {
    const themes = readingModes.map((option) => linkItem(option.title, `/${option.mode}${path === "/" ? "" : path}`, option.mode === mode)).join("\n");

    return new Response(
        `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)} — Nick Wilder</title>
</head>
<body>
<nav aria-label="Theme picker">
<details>
<summary>Theme</summary>
<ul>
${themes}
${linkItem("Default mode", path)}
</ul>
</details>
</nav>
${body}
</body>
</html>`,
        { headers: { "Content-Type": "text/html; charset=utf-8" } }
    );
}
