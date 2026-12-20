import PageIntro from '../components/ui/PageIntro';
import { pages } from '../data/pages';
import { takes } from '../data/takes';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './TakePage.module.css';

function TakeRow({ num, film, meta, href }) {
  const content = (
    <>
      <span className={styles.num}>{num}</span>
      <span className={styles.heading}>
        <span className={styles.label}>The XY Take on</span>
        <span className={styles.film}>{film}</span>
      </span>
      <span className={styles.meta}>{href ? meta : `${meta} · Coming soon`}</span>
      <span className={styles.arrow} aria-hidden="true">
        {href ? '↗' : ''}
      </span>
    </>
  );

  // Takes are PDFs, docs or videos rather than site pages, so they open in a new tab.
  return href ? (
    <a href={href} className={`${styles.row} ${styles.live}`} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <div className={styles.row}>{content}</div>
  );
}

export default function TakePage() {
  const { kicker, title, body, seoTitle, description } = pages.take;
  usePageMeta(seoTitle, description);

  return (
    <div className={styles.page}>
      <PageIntro kicker={kicker}>{title}</PageIntro>
      <section className={styles.body}>
        <p className={styles.lede}>{body}</p>
        <ul className={styles.list}>
          {takes.map((take, i) => (
            <li key={take.film}>
              <TakeRow num={String(i + 1).padStart(2, '0')} {...take} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
