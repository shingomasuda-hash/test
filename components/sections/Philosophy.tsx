import { philosophy } from "@/content/site-copy";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./Philosophy.module.css";

export function Philosophy() {
  return (
    <section className={styles.section} aria-label="AnyWareの考え方">
      <div className="container">
        <Reveal>
          <p className={styles.kicker}>{philosophy.kicker}</p>
        </Reveal>

        <div className={styles.blocks}>
          {philosophy.blocks.map((block, i) => (
            <Reveal key={block.label} delay={i * 60} className={styles.block}>
              <p className={styles.label}>{block.label}</p>
              <p className={styles.text}>{block.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className={styles.statementWrap}>
          <p className={styles.statement}>{philosophy.statement}</p>
          <p className={styles.statementNote}>{philosophy.statementNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
