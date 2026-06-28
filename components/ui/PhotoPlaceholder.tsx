import styles from "./PhotoPlaceholder.module.css";

type Ratio = "16x9" | "4x3" | "4x5" | "1x1";

const ratioClass: Record<Ratio, string> = {
  "16x9": styles.ratio16x9,
  "4x3": styles.ratio4x3,
  "4x5": styles.ratio4x5,
  "1x1": styles.ratio1x1,
};

type PhotoPlaceholderProps = {
  id: string;
  description: string;
  ratio?: Ratio;
  className?: string;
};

/**
 * 実写素材が用意できるまでのレイアウト上の仮置き。
 * AI生成人物・ストックフォトでの代替は行わない方針(/docs/photo-shot-list.md参照)。
 */
export function PhotoPlaceholder({
  id,
  description,
  ratio = "4x3",
  className,
}: PhotoPlaceholderProps) {
  return (
    <div
      className={[styles.frame, ratioClass[ratio], className].filter(Boolean).join(" ")}
      role="img"
      aria-label={`撮影プレースホルダー: ${description}`}
    >
      <span className={styles.caption}>
        <span className={styles.captionId}>{id}</span>
        <span>{description}</span>
      </span>
    </div>
  );
}
