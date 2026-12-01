"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import Tilt from "react-parallax-tilt";
import type { Project } from "@/lib/projects";
import ProjectCover from "./ui/ProjectCover";
import ArrowIcon from "./ui/ArrowIcon";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
  /** Enables the 3D tilt (desktop pointer, no reduced motion). */
  interactive: boolean;
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function ProjectCard({ project, index, total, interactive }: ProjectCardProps) {
  const t = useTranslations("projects");
  const locale = useLocale();
  const key = project.translationKey;
  const href = `/${locale}/projects/${project.slug}`;
  const title = t(`${key}.title`);
  const summary = t.has(`${key}.tagline`) ? t(`${key}.tagline`) : t(`${key}.description`);

  return (
    <article
      data-cover-scope
      className={styles.card}
      style={{ "--project-color": project.color } as CSSProperties}
    >
      <div className={styles.info}>
        <div className={styles.meta}>
          <span className={styles.index}>
            {pad(index + 1)}
            <span>/{pad(total)}</span>
          </span>
          <span className={styles.category}>{t(`category_${project.category}`)}</span>
          <span
            className={`${styles.status} ${project.status === "completed" ? styles.statusCompleted : styles.statusProgress}`}
          >
            <span className={styles.statusDot} />
            {project.status === "completed" ? t("status_completed") : t("status_in_progress")}
          </span>
        </div>

        <h3 className={styles.title}>
          <Link href={href}>{title}</Link>
        </h3>

        <p className={styles.summary}>{summary}</p>

        <ul className={styles.tech}>
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Link href={href} className={styles.primary}>
            {t("view_project")}
            <ArrowIcon />
          </Link>
          {project.links?.map((link) =>
            link.comingSoon ? (
              <span key={link.labelKey} className={styles.comingSoon}>
                {t(link.labelKey)}
              </span>
            ) : (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondary}
              >
                {t(link.labelKey)} ↗
              </a>
            )
          )}
        </div>
      </div>

      <div className={styles.visual}>
        <Link href={href} className={styles.visualLink} tabIndex={-1} aria-hidden="true">
          <Tilt
            className={styles.tilt}
            tiltEnable={interactive}
            tiltMaxAngleX={6}
            tiltMaxAngleY={8}
            perspective={1200}
            scale={1.02}
            transitionSpeed={1500}
            glareEnable={interactive}
            glareMaxOpacity={0.18}
            glareColor="#ffffff"
            glarePosition="all"
            glareBorderRadius="20px"
          >
            <ProjectCover project={project} label={t.has(`${key}.short`) ? t(`${key}.short`) : title} />
          </Tilt>
        </Link>
      </div>
    </article>
  );
}
