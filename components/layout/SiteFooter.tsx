import Link from "next/link";
import { footerNav } from "@/content/site-copy";
import { companyInfo } from "@/content/company";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container-wide ${styles.top}`}>
        <div>
          <p className={styles.brand}>AnyWare</p>
          <p className={styles.tagline}>
            現場に入り、常識を編集し、人が動く仕組みをつくる。{companyInfo.legalName}
          </p>
        </div>

        <div>
          <p className={styles.heading}>BUSINESS</p>
          <ul className={styles.linkList}>
            {footerNav.business.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={styles.heading}>COMPANY</p>
          <ul className={styles.linkList}>
            {footerNav.company.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={styles.heading}>SUPPORT</p>
          <ul className={styles.linkList}>
            {footerNav.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`container-wide ${styles.bottom}`}>
        <span>
          © {new Date().getFullYear()} {companyInfo.legalName}
        </span>
        <span>{companyInfo.address}</span>
      </div>
    </footer>
  );
}
