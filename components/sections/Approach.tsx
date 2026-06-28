import { approach } from "@/content/site-copy";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./Approach.module.css";

export function Approach() {
  return (
    <section className={styles.section} aria-label="AnyWareの進め方">
      <div className="container">
        <Reveal className={styles.head}>
          <p className={styles.kicker}>{approach.kicker}</p>
          <h2 className={styles.title}>{approach.title}</h2>
        </Reveal>

        <ul className={styles.list}>
          {approach.steps.map((step, i) => (
            <Reveal as="li" key={step.no} delay={i * 40} className={styles.step}>
              <p className={styles.no}>{step.no}</p>
              <div className={styles.heading}>
                <span className={styles.en}>{step.en}</span>
                <span className={styles.ja}>{step.ja}</span>
              </div>
              <p className={styles.body}>{step.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
