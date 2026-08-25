"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { projects } from "@/lib/projects";
import AnimatedText from "./ui/AnimatedText";
import GlowCard from "./ui/GlowCard";
import { motion } from "framer-motion";
import styles from "./Projects.module.css";
import { useRouter } from "next/navigation";

const GAP = 24;

function useVisibleProjectCount() {
  const [count, setCount] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.matchMedia("(max-width: 640px)").matches) setCount(1);
      else if (window.matchMedia("(max-width: 1024px)").matches) setCount(2);
      else setCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return count;
}

function ChevronLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 18l-6-6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 18l6-6-6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Projects() {
  const t = useTranslations("projects");
  const locale = useLocale();
  const router = useRouter();
  const visibleCount = useVisibleProjectCount();
  const viewportRef = useRef<HTMLDivElement>(null);
  const [startIndex, setStartIndex] = useState(0);
  const [slideStep, setSlideStep] = useState(0);

  const maxIndex = Math.max(0, projects.length - visibleCount);
  const showNav = projects.length > visibleCount;

  useEffect(() => {
    setStartIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const measure = () => {
      const slide = viewport.querySelector<HTMLElement>(`.${styles.carouselSlide}`);
      if (!slide) return;
      setSlideStep(slide.offsetWidth + GAP);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [visibleCount, projects.length]);

  return (
    <section id="projects" className="section" style={{ position: "relative", zIndex: 1 }}>
      <AnimatedText as="h2" className="section-title">
        {t("title")}
      </AnimatedText>
      <motion.p
        className="section-subtitle"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        {t("subtitle")}
      </motion.p>

      <div className={styles.carousel}>
        {showNav && (
          <button
            type="button"
            className={styles.navButton}
            onClick={() => setStartIndex((i) => Math.max(0, i - 1))}
            disabled={startIndex === 0}
            aria-label={t("carousel_prev")}
          >
            <ChevronLeft />
          </button>
        )}

        <div ref={viewportRef} className={styles.carouselViewport}>
          <div
            className={styles.carouselTrack}
            style={{
              transform: `translateX(-${startIndex * slideStep}px)`,
              gap: `${GAP}px`,
            }}
          >
            {projects.map((project) => (
              <div
                key={project.slug}
                className={styles.carouselSlide}
                data-visible={visibleCount}
              >
                <GlowCard
                  className={styles.card}
                  onClick={() => router.push(`/${locale}/projects/${project.slug}`)}
                >
                  <div className={styles.cardHeader}>
                    <span
                      className={`${styles.status} ${project.status === "completed" ? styles.statusCompleted : styles.statusProgress}`}
                    >
                      {project.status === "completed"
                        ? t("status_completed")
                        : t("status_in_progress")}
                    </span>
                  </div>

                  <h3 className={styles.cardTitle}>
                    {t(`${project.translationKey}.title`)}
                  </h3>

                  <p className={styles.cardDescription}>
                    {t(`${project.translationKey}.description`)}
                  </p>

                  <div className={styles.tech}>
                    {project.tech.map((tech) => (
                      <span key={tech} className={styles.tag}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className={styles.note}>
                    {t(`${project.translationKey}.note`)}
                  </p>

                  <div className={styles.cardLinks}>
                    <span className={styles.cardLink}>{t("view_project")} →</span>
                    {project.links?.map((link) =>
                      link.comingSoon ? (
                        <span
                          key={link.labelKey}
                          className={styles.cardLinkComingSoon}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {t(link.labelKey)}
                        </span>
                      ) : (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.cardLinkExternal}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {t(link.labelKey)} ↗
                        </a>
                      )
                    )}
                  </div>
                </GlowCard>
              </div>
            ))}
          </div>
        </div>

        {showNav && (
          <button
            type="button"
            className={styles.navButton}
            onClick={() => setStartIndex((i) => Math.min(maxIndex, i + 1))}
            disabled={startIndex >= maxIndex}
            aria-label={t("carousel_next")}
          >
            <ChevronRight />
          </button>
        )}
      </div>
    </section>
  );
}
