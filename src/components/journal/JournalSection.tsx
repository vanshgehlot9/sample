import Link from "next/link";
import {
  JOURNAL_STORIES,
  LETTERS_SECTION_CONTENT,
  type JournalStory,
} from "@/data/siteContent";
import { JournalCard } from "./JournalCard";
import styles from "./JournalSection.module.css";

interface JournalSectionProps {
  stories?: JournalStory[];
}

export function JournalSection({ stories = JOURNAL_STORIES }: JournalSectionProps) {
  const featuredStories = stories.slice(0, 3);

  return (
    <section
      id="letters"
      className={styles.section}
      aria-labelledby="letters-heading"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.headingCol}>
            <p className={styles.eyebrow}>{LETTERS_SECTION_CONTENT.eyebrow}</p>
            <h2 id="letters-heading" className={styles.heading}>
              {LETTERS_SECTION_CONTENT.headingLine1}
              <br />
              <span className={styles.headingItalic}>
                {LETTERS_SECTION_CONTENT.headingItalic}
              </span>
            </h2>
          </div>

          <div className={styles.introCol}>
            <p className={styles.intro}>{LETTERS_SECTION_CONTENT.intro}</p>
          </div>
        </header>

        {featuredStories.length > 0 ? (
          <div className={styles.grid}>
            {featuredStories.map((story) => (
              <JournalCard key={story.slug} story={story} />
            ))}
          </div>
        ) : (
          <p className={styles.emptyState}>
            Recent letters from Tara Aranya will appear here soon.
          </p>
        )}

        <div className={styles.actions}>
          <Link href={LETTERS_SECTION_CONTENT.cta.href} className={styles.cta}>
            <span>{LETTERS_SECTION_CONTENT.cta.label}</span>
            <span className={styles.ctaArrow} aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
