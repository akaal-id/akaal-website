"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button/button";
import { SITE_LOGO_NEGATIVE } from "@/lib/constants/brand";
import { JW_EVENT_LOGO, JW_HERO, type PromoPhase } from "@/content/jacoweek";
import { slotText } from "../slot-text";
import styles from "./hero.module.css";

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Hero({
  phase,
  slotsLeft,
}: {
  phase: PromoPhase;
  slotsLeft: number | null;
}) {
  const reduceMotion = useReducedMotion();
  const status =
    phase === "event-day"
      ? JW_HERO.statusEventDay
      : phase === "after"
        ? JW_HERO.statusAfter
        : JW_HERO.statusClosed;
  const slots = slotText(phase, slotsLeft);

  const wordHidden = reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28, filter: "blur(10px)" };
  const wordVisible = reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" };
  const wordTransition = reduceMotion ? { duration: 0.01 } : { duration: 0.55, ease: easeOut };
  const stagger = reduceMotion ? 0 : 0.07;
  const delayChildren = reduceMotion ? 0 : 0.35;

  const line = (
    words: readonly { text: string; emphasize?: boolean }[],
    delay: number,
    key: string
  ) => (
    <motion.span
      className={styles.titleBlock}
      initial="hidden"
      animate="visible"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map(({ text, emphasize }) => (
        <motion.span
          key={`${key}-${text}`}
          className={styles.word}
          variants={{ hidden: wordHidden, visible: { ...wordVisible, transition: wordTransition } }}
        >
          {emphasize ? <em>{text}</em> : text}
        </motion.span>
      ))}
    </motion.span>
  );

  return (
    <section className={styles.hero} aria-label="Akaal goes to Jakarta Coffee Week 2026">
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.ambient} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orb1}`} />
        <div className={`${styles.orb} ${styles.orb2}`} />
        <div className={`${styles.orb} ${styles.orb3}`} />
      </div>

      <div className={styles.inner}>
        <motion.div
          className={styles.lockup}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          <img className={styles.akaalLogo} src={SITE_LOGO_NEGATIVE} alt="Akaal" draggable={false} />
          <span className={styles.goesTo}>goes to</span>
          {JW_EVENT_LOGO ? (
            <img className={styles.eventLogo} src={JW_EVENT_LOGO} alt="Jakarta Coffee Week 2026" draggable={false} />
          ) : (
            <span className={styles.eventWordmark}>
              Jakarta Coffee Week<span className={styles.eventYear}>2026</span>
            </span>
          )}
        </motion.div>

        <span className={styles.label}>{JW_HERO.label}</span>

        <h1 className={styles.title}>
          {line(JW_HERO.titleLine1, delayChildren, "l1")}
          {line(JW_HERO.titleLine2, delayChildren + stagger * JW_HERO.titleLine1.length, "l2")}
        </h1>

        <motion.div
          className={styles.bottom}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { delay: 0.8, duration: 0.65, ease: easeOut }}
        >
          <p className={styles.subtitle}>{JW_HERO.subtitle}</p>
          <div className={styles.actions}>
            <Button href="#brand-check">{JW_HERO.primaryCta}</Button>
            <Button href="#benefit" variant="simple">
              {JW_HERO.secondaryCta}
            </Button>
          </div>
          <div className={styles.meta}>
            <span className={styles.status}>
              <span className={styles.dot} aria-hidden="true" />
              {status}
            </span>
            {slots ? <span className={styles.slots}>{slots}</span> : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
