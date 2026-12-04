import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JOURNAL_STORIES } from "@/data/siteContent";
import styles from "@/components/journal/JournalSection.module.css";

interface JournalArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return JOURNAL_STORIES.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: JournalArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = JOURNAL_STORIES.find((item) => item.slug === slug);
  if (!story) {
    return { title: "Journal | TARA ARANYA" };
  }
  return {
    title: `${story.title} — Journal | TARA ARANYA`,
    description: story.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: JournalArticlePageProps) {
  const { slug } = await params;
  const story = JOURNAL_STORIES.find((item) => item.slug === slug);

  if (!story) {
    notFound();
  }

  return (
    <main>
      <article className={styles.section}>
        <div className={styles.inner} style={{ maxWidth: 880 }}>
          <div style={{ marginBottom: 28 }}>
            <Link href="/journal" className={styles.readMore}>
              <span aria-hidden="true">←</span>
              <span>All Letters</span>
            </Link>
          </div>

          <div className={styles.metaRow}>
            <span className={styles.category}>{story.category}</span>
            <span className={styles.metaDot} aria-hidden="true">
              ·
            </span>
            <time className={styles.date} dateTime={story.date}>
              {story.date}
            </time>
          </div>

          <h1 className={styles.heading} style={{ marginBottom: 28 }}>
            {story.title}
          </h1>

          <div className={styles.imageFrame} style={{ marginBottom: 32 }}>
            <Image
              src={story.imageSrc}
              alt={story.imageAlt}
              fill
              priority
              sizes="(max-width: 920px) 94vw, 880px"
              className={styles.image}
              style={{ objectPosition: story.objectPosition ?? "center center" }}
            />
          </div>

          <p className={styles.intro} style={{ maxWidth: "100%" }}>
            {story.excerpt}
          </p>
        </div>
      </article>
    </main>
  );
}
