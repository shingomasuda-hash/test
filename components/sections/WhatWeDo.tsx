import Link from "next/link";
import { whatWeDo } from "@/content/site-copy";
import { Reveal } from "@/components/motion/Reveal";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import styles from "./WhatWeDo.module.css";

const photoByPillarId: Record<string, { id: string; description: string }> = {
  "integrated-marketing": {
    id: "P-03",
    description: "Web・SNS制作の企画会議の様子",
  },
  "food-operation": {
    id: "P-04",
    description: "自社店舗の営業風景、メニュー開発の様子",
  },
};

const accentByPillarId: Record<string, string> = {
  "integrated-marketing": styles.accentMarketing,
  "food-operation": styles.accentFood,
};

export function WhatWeDo() {
  return (
    <section className={styles.section} aria-label="事業内容">
      <div className="container">
        <Reveal className={styles.head}>
          <p className={styles.kicker}>{whatWeDo.kicker}</p>
          <h2 className={styles.title}>{whatWeDo.title}</h2>
          <p className={styles.shared}>{whatWeDo.shared}</p>
        </Reveal>
      </div>

      {whatWeDo.pillars.map((pillar) => {
        const photo = photoByPillarId[pillar.id];
        const accent = accentByPillarId[pillar.id];
        return (
          <div className={styles.pillar} key={pillar.id}>
            <div className="container">
              <div className={styles.pillarInner}>
                <Reveal>
                  <PhotoPlaceholder
                    id={photo.id}
                    description={photo.description}
                    ratio="4x3"
                  />
                </Reveal>
                <Reveal delay={80}>
                  <p className={`${styles.label} ${accent}`}>{pillar.label}</p>
                  <h3 className={styles.name}>{pillar.name}</h3>
                  <p className={styles.nameJa}>{pillar.nameJa}</p>
                  <p className={styles.role}>{pillar.role}</p>

                  <p className={styles.subhead}>こんな相談が多い領域です</p>
                  <ul className={styles.tags}>
                    {pillar.challenges.map((challenge) => (
                      <li className={styles.tag} key={challenge}>
                        {challenge}
                      </li>
                    ))}
                  </ul>

                  <p className={styles.subhead}>支援内容</p>
                  <ul className={styles.services}>
                    {pillar.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>

                  <Link href={pillar.href} className={styles.link}>
                    {pillar.nameJa}の詳細を見る
                    <span aria-hidden="true">→</span>
                  </Link>
                </Reveal>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
