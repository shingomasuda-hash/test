import { people } from "@/content/site-copy";
import { Reveal } from "@/components/motion/Reveal";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import styles from "./People.module.css";

export function People() {
  return (
    <section className={styles.section} aria-label="メンバー紹介">
      <div className="container">
        <Reveal className={styles.head}>
          <p className={styles.kicker}>{people.kicker}</p>
          <h2 className={styles.title}>{people.title}</h2>
          <p className={styles.intro}>{people.intro}</p>
        </Reveal>

        <ul className={styles.list}>
          {people.roles.map((person, i) => (
            <Reveal as="li" key={person.role} delay={i * 60}>
              <PhotoPlaceholder
                id={`P-06-${i + 1}`}
                description={`${person.role}の現場での様子`}
                ratio="1x1"
              />
              <h3 className={styles.role}>{person.role}</h3>
              <p className={styles.summary}>{person.summary}</p>
            </Reveal>
          ))}
        </ul>

        <p className={styles.note}>{people.note}</p>
      </div>
    </section>
  );
}
