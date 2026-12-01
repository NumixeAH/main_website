"use client";

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import type { Project } from "@/lib/projects";
import { getNextProject } from "@/lib/projects";
import { hasDeleteAccountPage } from "@/lib/delete-account-apps";
import { useMediaQuery } from "@/lib/use-media-query";
import Footer from "@/components/Footer";
import ArrowIcon from "@/components/ui/ArrowIcon";
import MagneticButton from "@/components/ui/MagneticButton";
import ProjectCover from "@/components/ui/ProjectCover";
import ProjectGallery from "@/components/ui/ProjectGallery";
import styles from "./page.module.css";

type Props = {
  project: Project;
  slug: string;
  locale: string;
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7, ease: EASE_OUT },
};

/** Feature strings are written as "Title – description". */
function splitFeature(text: string) {
  const [title, ...rest] = text.split(" – ");
  return rest.length > 0 ? { title, body: rest.join(" – ") } : { title: null, body: text };
}

function Block({ index, title, children }: { index: number; title: string; children: ReactNode }) {
  return (
    <motion.section className={styles.block} {...reveal}>
      <h2 className={styles.blockTitle}>
        <span>{String(index).padStart(2, "0")}</span>
        {title}
      </h2>
      <div className={styles.blockBody}>{children}</div>
    </motion.section>
  );
}

export default function ProjectPageClient({ project, slug, locale }: Props) {
  const pt = useTranslations("projects");
  const pp = useTranslations("project_page");
  const reduceMotion = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const interactive = finePointer && !reduceMotion;

  const key = project.translationKey;
  const title = pt(`${key}.title`);
  const tagline = pt.has(`${key}.tagline`) ? pt(`${key}.tagline`) : null;
  const features = Array.from({ length: project.featuresCount ?? 0 }, (_, i) =>
    splitFeature(pt(`${key}.feature_${i + 1}`))
  );
  const supportEmail = pt.has(`${key}.support_email`) ? pt(`${key}.support_email`).trim() : null;
  const next = getNextProject(slug);

  const blocks: { title: string; content: ReactNode }[] = [
    {
      title: pp("about_project"),
      content: <p className={styles.description}>{pt(`${key}.description`)}</p>,
    },
  ];

  if (features.length > 0) {
    blocks.push({
      title: pp("features_title"),
      content: (
        <ol className={styles.features}>
          {features.map((feature, i) => (
            <motion.li
              key={i}
              className={styles.feature}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1, ease: EASE_OUT }}
            >
              <span className={styles.featureIndex}>{String(i + 1).padStart(2, "0")}</span>
              {feature.title && <h3 className={styles.featureTitle}>{feature.title}</h3>}
              <p className={styles.featureBody}>{feature.body}</p>
            </motion.li>
          ))}
        </ol>
      ),
    });
  }

  if (project.images && project.images.length > 0) {
    blocks.push({
      title: pp("screenshots"),
      content: (
        <>
          <p className={styles.hint}>{pp("gallery_hint")}</p>
          <ProjectGallery
            images={project.images}
            portrait={project.cover === "phones"}
            alt={(i) => `${title} — ${pp("screenshots")} ${i + 1}`}
            labels={{
              prev: pp("lightbox_prev"),
              next: pp("lightbox_next"),
              close: pp("lightbox_close"),
              zoomIn: pp("lightbox_zoom_in"),
              zoomOut: pp("lightbox_zoom_out"),
            }}
          />
        </>
      ),
    });
  }

  if (project.privacySlug || supportEmail) {
    blocks.push({
      title: pp("contact_legal_title"),
      content: (
        <div className={styles.legal}>
          {supportEmail && (
            <a href={`mailto:${supportEmail}`} className={styles.legalLink}>
              {supportEmail}
              <ArrowIcon />
            </a>
          )}
          {project.privacySlug && (
            <Link href={`/${locale}/privacy/${project.privacySlug}`} className={styles.legalLink}>
              {pp("privacy")}
              <ArrowIcon />
            </Link>
          )}
          {project.privacySlug && hasDeleteAccountPage(project.slug) && (
            <Link
              href={`/${locale}/privacy/${project.privacySlug}/delete-account`}
              className={styles.legalLink}
            >
              {pp("delete_account")}
              <ArrowIcon />
            </Link>
          )}
        </div>
      ),
    });
  }

  return (
    <main
      className={styles.container}
      style={{ "--project-color": project.color } as CSSProperties}
    >
      <div className={styles.glow} aria-hidden="true" />

      <section className={`section ${styles.hero}`}>
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link href={`/${locale}/#projects`} className={styles.backLink}>
            <ArrowIcon direction="left" />
            {pp("back")}
          </Link>
        </motion.div>

        <div className={styles.heroGrid}>
          <div className={styles.heroText}>
            <motion.div
              className={styles.badges}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              <span className={styles.category}>{pt(`category_${project.category}`)}</span>
              <span className={styles.status}>
                <span
                  className={`${styles.statusDot} ${project.status === "completed" ? styles.statusCompleted : ""}`}
                />
                {project.status === "completed"
                  ? pt("status_completed")
                  : pt("status_in_progress")}
              </span>
            </motion.div>

            <motion.h1
              className={styles.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT }}
            >
              {title}
            </motion.h1>

            {tagline && (
              <motion.p
                className={styles.tagline}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT }}
              >
                {tagline}
              </motion.p>
            )}

            {project.links && project.links.length > 0 && (
              <motion.div
                className={styles.actions}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT }}
              >
                {project.links.map((link, i) =>
                  link.comingSoon ? (
                    <span key={link.labelKey} className={styles.comingSoon}>
                      {pp(link.labelKey)}
                    </span>
                  ) : (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={i === 0 ? styles.primary : styles.secondary}
                    >
                      {pp(link.labelKey)} ↗
                    </a>
                  )
                )}
              </motion.div>
            )}
          </div>

          <motion.div
            className={styles.heroVisual}
            data-cover-scope
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
          >
            <Tilt
              className={styles.tilt}
              tiltEnable={interactive}
              tiltMaxAngleX={5}
              tiltMaxAngleY={7}
              perspective={1400}
              transitionSpeed={1500}
              glareEnable={interactive}
              glareMaxOpacity={0.15}
              glareColor="#ffffff"
              glarePosition="all"
              glareBorderRadius="24px"
            >
              <ProjectCover
                project={project}
                label={pt.has(`${key}.short`) ? pt(`${key}.short`) : title}
              />
            </Tilt>
          </motion.div>
        </div>

        <motion.dl
          className={styles.facts}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: EASE_OUT }}
        >
          <div>
            <dt>{pp("type")}</dt>
            <dd>{pt(`category_${project.category}`)}</dd>
          </div>
          <div>
            <dt>{pp("status")}</dt>
            <dd>
              {project.status === "completed"
                ? pt("status_completed")
                : pt("status_in_progress")}
            </dd>
          </div>
          <div className={styles.factWide}>
            <dt>{pp("tech")}</dt>
            <dd className={styles.tech}>
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </dd>
          </div>
        </motion.dl>
      </section>

      <div className={`section ${styles.content}`}>
        {blocks.map((block, i) => (
          <Block key={block.title} index={i + 1} title={block.title}>
            {block.content}
          </Block>
        ))}

        <motion.div className={styles.cta} {...reveal}>
          <h2 className={styles.ctaTitle}>{pp("cta_title")}</h2>
          <MagneticButton as="a" href={`/${locale}/#contact`} className={styles.ctaButton}>
            {pp("cta_button")} →
          </MagneticButton>
        </motion.div>

        <motion.div {...reveal}>
          <Link
            href={`/${locale}/projects/${next.slug}`}
            className={styles.next}
            style={{ "--next-color": next.color } as CSSProperties}
          >
            <span className={styles.nextLabel}>{pp("next_project")}</span>
            <span className={styles.nextTitle}>{pt(`${next.translationKey}.title`)}</span>
            <span className={styles.nextArrow}>
              <ArrowIcon size={28} />
            </span>
          </Link>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
