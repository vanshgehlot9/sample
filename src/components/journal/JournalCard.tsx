import Image from "next/image";
import Link from "next/link";
import type { JournalStory } from "@/data/siteContent";
import styles from "./JournalSection.module.css";

interface JournalCardProps {
  story: JournalStory;
}

export function JournalCard({ story }: JournalCardProps) {
  return (
    <article className={styles.card}>
      <Link
        href={`/journal/${story.slug}`}
        className={styles.cardLink}
        aria-label={`${story.title} — ${story.category}, ${story.date}`}
      >
        <div className={styles.imageFrame}>
          <Image
            src={story.imageSrc}
            alt={story.imageAlt}
            fill
            sizes="(max-width: 767px) 94vw, (max-width: 1023px) 46vw, 31vw"
            className={styles.image}
            style={{ objectPosition: story.objectPosition ?? "center center" }}
          />
        </div>

        <div className={styles.cardBody}>
          <div className={styles.metaRow}>
            <span className={styles.category}>{story.category}</span>
            <span className={styles.metaDot} aria-hidden="true">
              ·
            </span>
            <time className={styles.date} dateTime={story.date}>
              {story.date}
            </time>
          </div>

          <h3 className={styles.cardTitle}>{story.title}</h3>

          <span className={styles.readMore} aria-hidden="true">
            <span className={styles.readMoreText}>Read letter</span>
            <span className={styles.readMoreArrow}>→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
