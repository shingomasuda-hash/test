import Link from "next/link";
import { recruitTeaser } from "@/content/site-copy";
import { Reveal } from "@/components/motion/Reveal";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import styles from "./RecruitTeaser.module.css";

export function RecruitTeaser() {
  return (
    <section className={styles.section} aria-label="採用情報">
      <div className="container">
        <div className={styles.inner}>
          <Reveal>
            <p className={styles.kicker}>{recruitTeaser.kicker}</p>
            <h2 className={styles.title}>{recruitTeaser.title}</h2>
            <ul className={styles.points}>
              {recruitTeaser.points.map((point) => (
                <li className={styles.point} key={point}>
                  {point}
                </li>
              ))}
            </ul>
            <Link href={recruitTeaser.href} className={styles.link}>
              {recruitTeaser.cta}
              <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <PhotoPlaceholder
              id="P-07"
              description="メンバーが企画会議で議論している様子"
              ratio="4x3"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
