import type { MDXComponents } from "mdx/types";
import { MdxLink } from "@/components/siteLink";

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return {
        // TODO: ??? why no worky
        // wrapper: ({ children }) => <article className="mdx-content">{children}</article>,
        a: MdxLink,
        ...components,
    };
}
