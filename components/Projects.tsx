"use client";

import { useCallback, useEffect, useState, type CSSProperties, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import Marquee from "react-fast-marquee";
import { projects } from "@/lib/projects";
import { useMediaQuery } from "@/lib/use-media-query";
import AnimatedText from "./ui/AnimatedText";
import ArrowIcon from "./ui/ArrowIcon";
import MagneticButton from "./ui/MagneticButton";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

const allTech = Array.from(new Set(projects.flatMap((p) => p.tech)));

export default function Projects() {
  const t = useTranslations("projects");
  const reduceMotion = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: "start", containScroll: "trimSnaps", duration: reduceMotion ? 0 : 30 },
    [WheelGesturesPlugin()]
  );
  const [selected, setSelected] = useState(0);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  const syncProgress = useCallback(() => {
    if (!emblaApi) return;
    setProgress(Math.min(1, Math.max(0, emblaApi.scrollProgress())));
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    syncProgress();
    emblaApi.on("select", sync).on("reInit", sync).on("scroll", syncProgress).on("reInit", syncProgress);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync).off("scroll", syncProgress).off("reInit", syncProgress);
    };
  }, [emblaApi, sync, syncProgress]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      emblaApi?.scrollPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      emblaApi?.scrollNext();
    }
  };

  return (
    <section id="projects" className={`section ${styles.section}`}>
      <div className={styles.header}>
        <div>
          <motion.span
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {t("eyebrow")}
          </motion.span>
          <AnimatedText as="h2" className="section-title">
            {t("title")}
          </AnimatedText>
          <motion.p
            className={`section-subtitle ${styles.subtitle}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {t("subtitle")}
          </motion.p>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.navButton}
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canPrev}
            aria-label={t("carousel_prev")}
          >
            <ArrowIcon direction="left" size={20} />
          </button>
          <button
            type="button"
            className={styles.navButton}
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canNext}
            aria-label={t("carousel_next")}
          >
            <ArrowIcon size={20} />
          </button>
        </div>
      </div>

      <div className={styles.marquee} aria-hidden="true">
        <Marquee speed={35} pauseOnHover autoFill play={!reduceMotion}>
          {allTech.map((tech) => (
            <span key={tech} className={styles.marqueeItem}>
              {tech}
              <span className={styles.marqueeSeparator}>✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={styles.viewport}
          ref={emblaRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={t("title")}
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          <div className={styles.track}>
            {projects.map((project, i) => (
              <div
                key={project.slug}
                className={styles.slide}
                data-active={i === selected}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${projects.length}`}
              >
                <ProjectCard
                  project={project}
                  index={i}
                  total={projects.length}
                  interactive={finePointer && !reduceMotion}
                />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.pager}>
          <div className={styles.chips}>
            {projects.map((project, i) => (
              <button
                key={project.slug}
                type="button"
                className={styles.chip}
                data-active={i === selected}
                aria-current={i === selected ? "true" : undefined}
                onClick={() => emblaApi?.scrollTo(i)}
                style={{ "--project-color": project.color } as CSSProperties}
              >
                <span className={styles.chipDot} />
                {t(`${project.translationKey}.short`)}
              </button>
            ))}
          </div>
          <div className={styles.progress} aria-hidden="true">
            <span style={{ transform: `scaleX(${Math.max(progress, 1 / projects.length)})` }} />
          </div>
        </div>
      </motion.div>

      <motion.div
        className={styles.cta}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <h3 className={styles.ctaTitle}>{t("cta_title")}</h3>
          <p className={styles.ctaText}>{t("cta_text")}</p>
        </div>
        <MagneticButton as="a" href="#contact" className={styles.ctaButton}>
          {t("cta_button")} →
        </MagneticButton>
      </motion.div>
    </section>
  );
}
