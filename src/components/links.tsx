import SiteLink from "@/components/siteLink";
import type { JSX } from "react";
import styles from "./links.module.css";
import { profileLinks } from "./profileLinks";

export default function Links(): JSX.Element {
    return (
        <>
            <SiteLink className={styles.link} href="/blog">
                <span className={styles.blo}>Blo</span>
                <span className={styles.g}>g</span>
            </SiteLink>
            <SiteLink className={`${styles.link} ${styles.github}`} href={profileLinks.GitHub}>
                GitHub
            </SiteLink>
            <SiteLink className={`${styles.link} ${styles.books}`} href="/books">
                Books
            </SiteLink>
            <SiteLink className={styles.link} href={profileLinks.Spotify}>
                <span className={styles.s}>S</span>p<span className={styles.otif}>otif</span>
                <span className={styles.y}>y</span>
            </SiteLink>
            <SiteLink className={`${styles.link} ${styles.linkedIn}`} href={profileLinks.LinkedIn}>
                LinkedIn
            </SiteLink>
        </>
    );
}
