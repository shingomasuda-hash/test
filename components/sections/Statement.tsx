import { statement } from "@/content/site-copy";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./Statement.module.css";

export function Statement() {
  return (
    <section className={`container ${styles.section}`} aria-label="AnyWareの考え方">
      <div className={styles.grid}>
        <Reveal>
          <p className={styles.kicker}>{statement.kicker}</p>
          <p className={styles.lines}>
            {statement.lines.map((line, i) => (
              <span key={i}>
                {line}
                <br />
              </span>
            ))}
          </p>
        </Reveal>
        <Reveal delay={120}>
          <p className={styles.body}>{statement.body}</p>
          <p className={styles.caption}>{statement.caption}</p>
        </Reveal>
      </div>
    </section>
  );
}
