import React, {type ReactNode} from 'react';
import {teddyDamageUrl} from '@site/src/components/TeddyDamage/art';
import styles from './hero.module.css';

function TeddyDamage() {
  return (
    <div className={styles.bear} aria-hidden="true">
      <div className={styles.bearDark} style={{backgroundImage: `url("${teddyDamageUrl(true, true)}")`}} />
      <div className={styles.bearLight} style={{backgroundImage: `url("${teddyDamageUrl(false, true)}")`}} />
    </div>
  );
}

function RuntimeSwitch() {
  return (
    <p className={styles.switch}>
      <span className={styles.chipOld}>quickshell</span>
      <svg className={styles.switchArrow} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M4 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={styles.chipNew}>dux-qt-runtime</span>
    </p>
  );
}

export default function ReleaseHero() {
  return (
    <div className={styles.hero}>
      <TeddyDamage />
      <div className={styles.content}>
        <p className={styles.title}>
          Dux Desktop <span className={styles.accent}>2.2</span>
        </p>
        <p className={styles.codename}>Teddy Bear</p>
        <RuntimeSwitch />
      </div>
    </div>
  );
}

export function ReleaseThankYou({children}: {children: ReactNode}) {
  return (
    <div className={`${styles.hero} ${styles.thankYou}`}>
      <TeddyDamage />
      <div className={styles.content}>{children}</div>
    </div>
  );
}

export const heroStyles = styles;
