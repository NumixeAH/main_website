import Image from "next/image";
import type { Project } from "@/lib/projects";
import styles from "./ProjectCover.module.css";

interface ProjectCoverProps {
  project: Project;
  /** Large label shown on the "abstract" cover when the project has no screenshots. */
  label: string;
}

function hostname(url?: string) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

function BrowserCover({ project }: { project: Project }) {
  const [main, secondary] = project.images ?? [];
  const domain = hostname(project.links?.find((l) => l.url)?.url) ?? "sparkixe.com";

  const windowFor = (src: string, className: string) => (
    <div className={`${styles.browser} ${className}`}>
      <div className={styles.browserBar}>
        <span />
        <span />
        <span />
        <span className={styles.browserUrl}>{domain}</span>
      </div>
      <div className={styles.browserScreen}>
        <Image
          src={src}
          alt=""
          fill
          sizes="(max-width: 900px) 90vw, 560px"
          className={styles.screenshot}
        />
      </div>
    </div>
  );

  return (
    <>
      {secondary && windowFor(secondary, styles.browserBack)}
      {main && windowFor(main, secondary ? styles.browserFront : styles.browserSolo)}
    </>
  );
}

const PHONE_SLOTS = [styles.phoneCenter, styles.phoneLeft, styles.phoneRight];

function PhonesCover({ project }: { project: Project }) {
  const shots = (project.images ?? []).slice(0, 3);

  return (
    <>
      {shots.map((src, i) => (
        <div key={src} className={`${styles.phone} ${PHONE_SLOTS[i]}`}>
          <div className={styles.phoneScreen}>
            <Image src={src} alt="" fill sizes="220px" className={styles.screenshot} />
          </div>
        </div>
      ))}
    </>
  );
}

function AbstractCover({ project, label }: ProjectCoverProps) {
  return (
    <>
      <div className={styles.orb} />
      <div className={`${styles.orb} ${styles.orbAlt}`} />
      <span className={styles.abstractLabel}>{label}</span>
      <ul className={styles.chips}>
        {project.tech.map((tech, i) => (
          <li key={tech} style={{ animationDelay: `${i * -1.3}s` }}>
            {tech}
          </li>
        ))}
      </ul>
    </>
  );
}

export default function ProjectCover({ project, label }: ProjectCoverProps) {
  const hasImages = (project.images?.length ?? 0) > 0;
  const cover = hasImages ? project.cover : "abstract";

  return (
    <div className={styles.cover} data-cover={cover}>
      <div className={styles.grid} />
      {cover === "browser" && <BrowserCover project={project} />}
      {cover === "phones" && <PhonesCover project={project} />}
      {cover === "abstract" && <AbstractCover project={project} label={label} />}
    </div>
  );
}
