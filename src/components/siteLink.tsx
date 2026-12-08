"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { modeHref } from "@/app/_reading/links";

export function isPaperPath(pathname: string): boolean {
    return pathname === "/paper" || pathname.startsWith("/paper/");
}

export default function SiteLink({ href, ...props }: ComponentProps<typeof Link>) {
    const pathname = usePathname();
    return <Link {...props} href={isPaperPath(pathname) && typeof href === "string" ? modeHref("paper", href) : href} />;
}

export function MdxLink({ href, ...props }: ComponentProps<"a">) {
    const pathname = usePathname();
    return <a {...props} href={isPaperPath(pathname) && href ? modeHref("paper", href) : href} />;
}
