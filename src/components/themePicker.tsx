"use client";

import { usePathname } from "next/navigation";
import { modeHref } from "@/app/_reading/links";
import { readingModes } from "@/app/_reading/options";
import styles from "@/app/page.module.css";
import linkStyles from "./links.module.css";
import { isPaperPath } from "./siteLink";

export default function ThemePicker({ paperHeader = false }: { paperHeader?: boolean }) {
    const pathname = usePathname();
    const paper = isPaperPath(pathname);
    if (paperHeader && !paper) return null;

    const defaultPath = paper ? pathname.slice("/paper".length) || "/" : pathname;
    const linkClass = `${styles.bottomLink} ${linkStyles.link}`;

    return (
        <details className={`${styles.themePicker}${paperHeader ? ` ${styles.headerThemePicker}` : ""}`}>
            <summary className={linkClass}>
                <span className={styles.themeLabel}>Theme</span>
            </summary>
            <ul className={styles.themeOptions}>
                {readingModes.map(({ mode, title }) => (
                    <li key={mode}>
                        <a className={linkClass} href={modeHref(mode, defaultPath)} aria-current={mode === "paper" && paper ? "page" : undefined}>
                            <span aria-hidden="true" className={styles.themeCaret}>
                                &gt;
                            </span>
                            <span className={styles[mode]}>{title}</span>
                        </a>
                    </li>
                ))}
                {paper && (
                    <li>
                        <a className={linkClass} href={defaultPath}>
                            <span aria-hidden="true" className={styles.themeCaret}>
                                &gt;
                            </span>
                            Default mode
                        </a>
                    </li>
                )}
            </ul>
        </details>
    );
}
