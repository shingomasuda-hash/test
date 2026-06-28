import Link from "next/link";
import { contactTeaser } from "@/content/site-copy";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./ContactTeaser.module.css";

export function ContactTeaser() {
  return (
    <section className={styles.section} aria-label="お問い合わせ">
      <div className="container">
        <Reveal className={styles.head}>
          <p className={styles.kicker}>{contactTeaser.kicker}</p>
          <h2 className={styles.title}>{contactTeaser.title}</h2>
          <p className={styles.body}>{contactTeaser.body}</p>
        </Reveal>

        <ul className={styles.list}>
          {contactTeaser.categories.map((category, i) => (
            <Reveal as="li" key={category.href} delay={i * 30} className={styles.item}>
              <Link href={category.href} className={styles.link}>
                {category.label}
                <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
