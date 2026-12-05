"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { FOOTER_CONTENT, type FooterSocialLink } from "@/data/siteContent";
import styles from "./SiteFooter.module.css";

function EnvelopeIcon() {
  return (
    <svg viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="1.5" y="1.5" width="17" height="13" rx="2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M2.5 3L10 9.2L17.5 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LotusMark() {
  return (
    <svg viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 3C20.6 7.6 20.6 12.8 18 16.8C15.4 12.8 15.4 7.6 18 3Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M18 16.8C13.6 14.8 10.8 11 11.2 6.8C14.6 8.6 16.8 12 18 16.8Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M18 16.8C22.4 14.8 25.2 11 24.8 6.8C21.4 8.6 19.2 12 18 16.8Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M18 17.4C12 17 7.2 14.6 5.2 11C9.2 10.8 13.6 13 18 17.4Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M18 17.4C24 17 28.8 14.6 30.8 11C26.8 10.8 22.4 13 18 17.4Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M9.5 20C14.5 21 21.5 21 26.5 20" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function SocialIcon({ platform }: { platform: FooterSocialLink["platform"] }) {
  switch (platform) {
    case "instagram":
      return (
        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="3" y="3" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="10" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="14.2" cy="5.8" r="0.9" fill="currentColor" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="2.5" y="4.5" width="15" height="11" rx="3" stroke="currentColor" strokeWidth="1.3" />
          <path d="M8.5 7.8L13 10L8.5 12.2V7.8Z" fill="currentColor" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M11.5 17V10.8H13.6L14 8.3H11.5V6.7C11.5 6 11.8 5.5 12.8 5.5H14.1V3.3C13.8 3.2 13 3.1 12.1 3.1C10.1 3.1 8.8 4.3 8.8 6.5V8.3H6.7V10.8H8.8V17H11.5Z"
            fill="currentColor"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="5.5" cy="5.5" r="1.1" fill="currentColor" />
          <path d="M4.5 8.5V15.5M8.5 15.5V8.5M8.5 11C8.5 9.4 9.7 8.4 11.2 8.4C12.8 8.4 13.8 9.4 13.8 11.2V15.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "error" | "info";
    message: string;
  } | null>(null);

  const currentYear = new Date().getFullYear();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setFeedback({ type: "error", message: "Please enter an email address." });
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setFeedback({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    // No mailing list backend is configured in this repository yet
    setFeedback({
      type: "info",
      message:
        "Mailing list integration is not yet connected. Please reach out via Visit & Connect for updates.",
    });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.topGrid}>
          {/* Brand Column */}
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.brandLockup}>
              <span className={styles.brandName}>{FOOTER_CONTENT.brand}</span>
              <span className={styles.brandLocation}>{FOOTER_CONTENT.location}</span>
            </Link>
            <p className={styles.brandDesc}>{FOOTER_CONTENT.description}</p>
          </div>

          {/* Navigation Columns */}
          <div className={styles.navColumns}>
            {FOOTER_CONTENT.columns.map((col) => (
              <nav key={col.heading} aria-label={`${col.heading} links`} className={styles.navCol}>
                <h2 className={styles.colHeading}>{col.heading}</h2>
                <span className={styles.colRule} aria-hidden="true" />
                <ul className={styles.colList}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={styles.colLink}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Stay Connected Column */}
          <div className={styles.connectColumn}>
            <h2 className={styles.colHeading}>{FOOTER_CONTENT.newsletter.heading}</h2>
            <span className={styles.colRule} aria-hidden="true" />
            <p className={styles.connectDesc}>{FOOTER_CONTENT.newsletter.description}</p>

            <form onSubmit={handleSubmit} className={styles.newsletterForm} noValidate>
              <label htmlFor="footer-email" className={styles.srOnly}>
                Email address
              </label>
              <span className={styles.inputIcon} aria-hidden="true">
                <EnvelopeIcon />
              </span>
              <input
                id="footer-email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (feedback) setFeedback(null);
                }}
                placeholder={FOOTER_CONTENT.newsletter.placeholder}
                className={styles.emailInput}
                autoComplete="email"
              />
              <button
                type="submit"
                className={styles.submitBtn}
                aria-label="Subscribe to updates"
              >
                <span aria-hidden="true">→</span>
              </button>
            </form>

            {feedback && (
              <p
                role="status"
                className={
                  feedback.type === "error" ? styles.feedbackError : styles.feedbackInfo
                }
              >
                {feedback.message}
              </p>
            )}

            {FOOTER_CONTENT.socialLinks.length > 0 && (
              <div className={styles.socialRow} aria-label="Social media">
                {FOOTER_CONTENT.socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={styles.socialPill}
                  >
                    <SocialIcon platform={social.platform} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Centered Copyright Area */}
        <div className={styles.copyrightArea}>
          <div className={styles.lotusDivider} aria-hidden="true">
            <span className={styles.dividerLine} />
            <span className={styles.lotusWrap}>
              <LotusMark />
            </span>
            <span className={styles.dividerLine} />
          </div>

          <p className={styles.copyrightText}>
            &copy; {currentYear} Tara Aranya. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Existing Hand-Drawn Jawai Landscape Closing Illustration */}
      <div className={styles.landscapeBackdrop} aria-hidden="true">
        <Image
          src="/images/artwork/jawai-landscape.webp"
          alt=""
          width={1600}
          height={640}
          sizes="100vw"
          className={styles.landscapeImage}
        />
      </div>
    </footer>
  );
}
