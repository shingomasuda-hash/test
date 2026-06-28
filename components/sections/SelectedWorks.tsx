import Link from "next/link";
import { getFeaturedWorks } from "@/lib/cms/works";
import { Reveal } from "@/components/motion/Reveal";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import styles from "./SelectedWorks.module.css";

export async function SelectedWorks() {
  const featuredWorks = (await getFeaturedWorks()).slice(0, 4);

  return (
    <section className={styles.section} aria-label="支援実績">
      <div className="container">
        <Reveal className={styles.head} as="div">
          <div>
            <p className={styles.kicker}>SELECTED WORKS</p>
            <h2 className={styles.title}>支援実績</h2>
          </div>
          <Link href="/works" className={styles.viewAll}>
            支援実績をすべて見る →
          </Link>
        </Reveal>

        <ul className={styles.list}>
          {featuredWorks.map((work, i) => (
            <Reveal as="li" key={work.slug} delay={i * 60} className={styles.item}>
              <PhotoPlaceholder
                id={work.mainImagePlaceholderId}
                description={`${work.clientName}の支援実績イメージ`}
                ratio="4x3"
              />
              <div>
                <p className={styles.client}>{work.clientName}</p>
                <h3 className={styles.itemTitle}>{work.title}</h3>
                <ul className={styles.tags}>
                  {work.services.map((service) => (
                    <li className={styles.tag} key={service}>
                      {service}
                    </li>
                  ))}
                </ul>
                {work.metrics && work.metrics.length > 0 && (
                  <>
                    <div className={styles.metrics}>
                      {work.metrics.map((metric) => (
                        <div className={styles.metric} key={metric.label}>
                          <span className={styles.metricValue}>{metric.value}</span>
                          <span className={styles.metricLabel}>{metric.label}</span>
                        </div>
                      ))}
                    </div>
                    <p className={styles.note}>
                      ※掲載数値は最終照合前の参考値です(公開前に確認します)。
                    </p>
                  </>
                )}
                <Link href={`/works/${work.slug}`} className={styles.link}>
                  詳しく見る
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
