import Link from "next/link";
import { foodOperationLab } from "@/content/site-copy";
import { Reveal } from "@/components/motion/Reveal";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import styles from "./FoodOperationLab.module.css";

export function FoodOperationLab() {
  return (
    <section className={styles.section} aria-label="自社飲食事業">
      <div className="container">
        <div className={styles.inner}>
          <Reveal>
            <PhotoPlaceholder
              id="P-05"
              description="自社店舗の店内、調理・接客の様子"
              ratio="4x3"
            />
          </Reveal>
          <Reveal delay={80}>
            <p className={styles.kicker}>{foodOperationLab.kicker}</p>
            <h2 className={styles.title}>{foodOperationLab.title}</h2>
            <p className={styles.body}>{foodOperationLab.body}</p>
            <Link href={foodOperationLab.href} className={styles.link}>
              {foodOperationLab.linkLabel}
              <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
