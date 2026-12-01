"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import styles from "./ProjectGallery.module.css";

interface ProjectGalleryProps {
  images: string[];
  /** Portrait screenshots (mobile app) are laid out as a row of phones. */
  portrait: boolean;
  alt: (index: number) => string;
  labels: { prev: string; next: string; close: string; zoomIn: string; zoomOut: string };
}

/** Served through the Next.js image optimizer so full-size originals are never downloaded. */
const optimized = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1920&q=80`;

export default function ProjectGallery({ images, portrait, alt, labels }: ProjectGalleryProps) {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <>
      <div className={styles.grid} data-portrait={portrait}>
        {images.map((src, i) => (
          <motion.button
            key={src}
            type="button"
            className={styles.item}
            onClick={() => setOpenIndex(i)}
            aria-label={alt(i)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
          >
            <Image
              src={src}
              alt={alt(i)}
              fill
              sizes={portrait ? "(max-width: 768px) 50vw, 280px" : "(max-width: 768px) 100vw, 600px"}
              className={styles.image}
            />
            <span className={styles.zoomHint} aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </motion.button>
        ))}
      </div>

      <Lightbox
        open={openIndex >= 0}
        index={Math.max(openIndex, 0)}
        close={() => setOpenIndex(-1)}
        slides={images.map((src, i) => ({ src: optimized(src), alt: alt(i) }))}
        plugins={[Zoom]}
        labels={{
          Previous: labels.prev,
          Next: labels.next,
          Close: labels.close,
          "Zoom in": labels.zoomIn,
          "Zoom out": labels.zoomOut,
        }}
        controller={{ closeOnBackdropClick: true }}
        styles={{ container: { backgroundColor: "rgba(5, 5, 10, 0.94)" } }}
      />
    </>
  );
}
