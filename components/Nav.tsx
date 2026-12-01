"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import ThemeToggle from "./ui/ThemeToggle";
import LangSwitch from "./ui/LangSwitch";
import styles from "./Nav.module.css";

export default function Nav() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const home = `/${locale}`;
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navClassName = [
    styles.nav,
    scrolled && !mobileOpen ? styles.scrolled : "",
    mobileOpen ? styles.menuOpen : "",
  ]
    .filter(Boolean)
    .join(" ");

  const links = [
    { href: "#about", label: t("about") },
    { href: "#projects", label: t("projects") },
    { href: "#stack", label: t("stack") },
    { href: "#agile", label: t("agile") },
    { href: "#contact", label: t("contact") },
  ];

  return (
    <motion.header
      className={navClassName}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className={`${styles.inner} ${mobileOpen ? styles.innerMenuOpen : ""}`}>
        <Link href={home} className={styles.logo}>
          SPARK<span className={styles.logoAccent}>IXE</span>
        </Link>

        <nav className={`${styles.links} ${mobileOpen ? styles.open : ""}`}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={`${home}${link.href}`}
              className={styles.link}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <LangSwitch />
          <ThemeToggle />
          <button
            className={styles.burger}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className={styles.burgerLine}
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className={styles.burgerLine}
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className={styles.burgerLine}
            />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
