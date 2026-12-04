import Image from "next/image";
import Link from "next/link";
import styles from "./FounderSection.module.css";

interface FounderSectionProps {
  isHomepage?: boolean;
}

export function FounderSection({ isHomepage = false }: FounderSectionProps) {
  const HeadingTag = isHomepage ? "h2" : "h1";

  return (
    <article id="founder" className={styles.page}>
      {/* Founder Hero Section */}
      <section className={styles.heroSection} aria-labelledby="founder-heading">
        <div className={styles.heroGrid}>
          <header className={styles.heroHeader}>
            <p className={styles.eyebrow}>THE FOUNDER</p>
            <HeadingTag id="founder-heading" className={styles.heading}>
              R.K. Padmaja Rathore
            </HeadingTag>
            <p className={styles.subtitle}>Founder, Tara Aranya</p>
          </header>

          <div className={styles.heroBody}>
            <p className={styles.description}>
              A life devoted to nature, people and India&apos;s living traditions — Tara
              Aranya is an expression of this commitment.
            </p>

            <div className={styles.actions}>
              <Link
                href={isHomepage ? "/founder" : "#founder-quote"}
                className={styles.cta}
              >
                <span>Her Story</span>
                <span className={styles.ctaArrow} aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>
          </div>

          <div className={styles.heroMedia}>
            <div className={styles.portraitComposition}>
              <div className={styles.mainPortraitFrame}>
                <div className={styles.mainPortraitInner}>
                  <Image
                    src="/images/padmaja-portrait-royal.jpg"
                    alt="Black-and-white portrait of R.K. Padmaja Rathore wearing a sheer veil"
                    fill
                    priority
                    sizes="(max-width: 959px) 88vw, 38vw"
                    className={styles.mainPortrait}
                  />
                </div>
              </div>

              <div className={styles.secondaryPortraitFrame}>
                <div className={styles.secondaryPortraitInner}>
                  <Image
                    src="/images/padmaja-horse.jpg"
                    alt="R.K. Padmaja Rathore interacting warmly with a horse"
                    fill
                    sizes="(max-width: 959px) 42vw, 20vw"
                    className={styles.secondaryPortrait}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Quote Section */}
      <section
        id="founder-quote"
        className={styles.quoteSection}
        aria-label="Founder reflection"
      >
        <div className={styles.quoteInner}>
          <span className={styles.quoteMark} aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className={styles.quote}>
            &ldquo;To live in harmony with the land, its wildlife, and its people is
            the heart of Tara Aranya.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Closing Jawai Landscape Section (dedicated /founder page) */}
      {!isHomepage && (
        <section className={styles.landscapeSection} aria-label="Jawai Landscape">
          <div className={styles.landscapeInner}>
            <figure className={styles.landscapeFigure}>
              <div className={styles.landscapeFrame}>
                <div className={styles.landscapeMedia}>
                  <Image
                    src="/images/jawai-panoramic.webp"
                    alt="Weathered Aravalli granite hills and arid wilderness of Jawai, Rajasthan in warm late-afternoon light"
                    fill
                    sizes="(max-width: 1280px) 94vw, 1240px"
                    className={styles.landscapeImage}
                  />
                </div>
              </div>
              <figcaption className={styles.landscapeCaption}>
                The granite hills and living wilderness of Jawai, Rajasthan
              </figcaption>
            </figure>
          </div>
        </section>
      )}
    </article>
  );
}
