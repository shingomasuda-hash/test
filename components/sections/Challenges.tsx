import { challenges } from "@/content/site-copy";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./Challenges.module.css";

export function Challenges() {
  return (
    <section className={styles.section} aria-label="よくある相談">
      <div className="container">
        <div className={styles.head}>
          <p className={styles.kicker}>{challenges.kicker}</p>
          <h2 className={styles.title}>{challenges.title}</h2>
        </div>

        <ul className={styles.list}>
          {challenges.items.map((item, i) => (
            <Reveal as="li" key={item} delay={i * 40} className={styles.item}>
              <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
              <span>{item}</span>
            </Reveal>
          ))}
        </ul>

        <p className={styles.footnote}>{challenges.footnote}</p>
      </div>
    </section>
  );
}
