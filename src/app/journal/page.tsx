import type { Metadata } from "next";
import { JOURNAL_STORIES, LETTERS_SECTION_CONTENT } from "@/data/siteContent";
import { JournalCard } from "@/components/journal/JournalCard";
import styles from "@/components/journal/JournalSection.module.css";

export const metadata: Metadata = {
  title: "Letters from Tara Aranya — Journal | TARA ARANYA",
  description:
    "Recent journal stories from Jawai — on conservation, community, living traditions and life at Tara Aranya.",
};

export default function JournalIndexPage() {
  return (
    <main>
      <section className={styles.section} aria-labelledby="journal-page-heading">
        <div className={styles.inner}>
          <header className={styles.header}>
            <div className={styles.headingCol}>
              <p className={styles.eyebrow}>{LETTERS_SECTION_CONTENT.eyebrow}</p>
              <h1 id="journal-page-heading" className={styles.heading}>
                {LETTERS_SECTION_CONTENT.headingLine1}
                <br />
                <span className={styles.headingItalic}>
                  {LETTERS_SECTION_CONTENT.headingItalic}
                </span>
              </h1>
            </div>

            <div className={styles.introCol}>
              <p className={styles.intro}>{LETTERS_SECTION_CONTENT.intro}</p>
            </div>
          </header>

          <div className={styles.grid}>
            {JOURNAL_STORIES.map((story) => (
              <JournalCard key={story.slug} story={story} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
