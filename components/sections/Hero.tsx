"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { hero } from "@/content/site-copy";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import styles from "./Hero.module.css";

export function Hero() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let ctx: { revert: () => void } | undefined;

    (async () => {
      const { gsap } = await import("gsap");

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.to(root.querySelectorAll(`.${styles.kicker}`), {
          opacity: 1,
          y: 0,
          duration: 0.5,
        })
          .to(
            root.querySelectorAll(`.${styles.lineInner}`),
            { y: "0%", opacity: 1, duration: 0.7, stagger: 0.09 },
            "-=0.2"
          )
          .to(root.querySelectorAll(`.${styles.support}`), { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
          .to(root.querySelectorAll(`.${styles.photoWrap}`), { opacity: 1, scale: 1, duration: 0.8 }, "-=0.5")
          .to(root.querySelectorAll(`.${styles.ctaRow}`), { opacity: 1, y: 0, duration: 0.5 }, "-=0.4")
          .to(root.querySelectorAll(`.${styles.scrollHint}`), { opacity: 1, duration: 0.4 }, "-=0.2");
      }, root);
    })();

    return () => ctx?.revert();
  }, []);

  return (
    <section ref={rootRef} className={`container-wide ${styles.hero}`} aria-label="AnyWareの紹介">
      <div className={styles.grid}>
        <div className={styles.left}>
          <p className={styles.kicker}>{hero.kicker}</p>
          <h1 className={styles.headline}>
            {hero.headlineLines.map((line, i) => (
              <span key={i} className={styles.line}>
                <span className={styles.lineInner}>{line}</span>
              </span>
            ))}
          </h1>
          <p className={styles.support}>{hero.support}</p>
          <div className={styles.ctaRow}>
            <Link href={hero.primaryCta.href} className={styles.ctaPrimary}>
              {hero.primaryCta.label}
            </Link>
            <Link href={hero.secondaryCta.href} className={styles.ctaSecondary}>
              {hero.secondaryCta.label}
            </Link>
          </div>
          <div className={styles.scrollHint}>
            <span className={styles.scrollLine} aria-hidden="true" />
            {hero.scrollHint}
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.photoWrap}>
            <PhotoPlaceholder
              id="P-01"
              description="クライアントとの打ち合わせ風景"
              ratio="4x5"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
