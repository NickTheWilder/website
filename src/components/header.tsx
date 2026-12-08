import SiteLink from "@/components/siteLink";
import ThemePicker from "./themePicker";
import type { JSX } from "react";
import styles from "./header.module.css";
import Links from "./links";

export default function Header(): JSX.Element {
    return (
        <header className={styles.header}>
            <SiteLink className={styles.name} href="/">
                Home
            </SiteLink>
            <Links />
            <ThemePicker paperHeader />
        </header>
    );
}
