import Link from "next/link";
import { journalTeaser } from "@/content/site-copy";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./JournalTeaser.module.css";

export function JournalTeaser() {
  return (
    <section className={styles.section} aria-label="ジャーナル">
      <div className="container">
        <Reveal className={styles.inner}>
          <div>
            <p className={styles.kicker}>{journalTeaser.kicker}</p>
            <h2 className={styles.title}>{journalTeaser.title}</h2>
            <p className={styles.body}>{journalTeaser.body}</p>
          </div>
          <Link href={journalTeaser.href} className={styles.link}>
            ジャーナルを見る
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
