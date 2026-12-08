import type { ReactNode } from "react";
import "./paper.css";

export default function PaperLayout({ children }: { children: ReactNode }) {
    return <div data-site-theme="paper">{children}</div>;
}
