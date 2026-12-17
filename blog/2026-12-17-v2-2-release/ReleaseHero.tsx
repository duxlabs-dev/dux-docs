import React, {type CSSProperties, type ReactNode} from 'react';
import {AcUnit} from 'material-symbols/rounded';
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

const flakes = [
  {x: 2, y: 4, size: 2.6, turn: 12, alpha: 0.3},
  {x: 9, y: 22, size: 1.1, turn: -20, alpha: 0.22},
  {x: 22, y: 3, size: 1.3, turn: 30, alpha: 0.25},
  {x: 38, y: 6, size: 0.9, turn: 5, alpha: 0.2},
  {x: 54, y: 2, size: 1.6, turn: -10, alpha: 0.24},
  {x: 68, y: 8, size: 1, turn: 18, alpha: 0.2},
  {x: 86, y: 3, size: 1.8, turn: -25, alpha: 0.26},
  {x: 94, y: 18, size: 1.1, turn: 40, alpha: 0.2},
  {x: 3, y: 86, size: 1.4, turn: -15, alpha: 0.2},
  {x: 50, y: 88, size: 1.1, turn: 22, alpha: 0.18},
  {x: 92, y: 80, size: 2.8, turn: 8, alpha: 0.28},
];

function Frost() {
  return (
    <div className={styles.frost} aria-hidden="true">
      {flakes.map((flake) => (
        <AcUnit
          key={`${flake.x}-${flake.y}`}
          className={styles.flake}
          style={
            {
              left: `${flake.x}%`,
              top: `${flake.y}%`,
              fontSize: `${flake.size}rem`,
              opacity: flake.alpha,
              rotate: `${flake.turn}deg`,
            } as CSSProperties
          }
        />
      ))}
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
      <Frost />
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
      <Frost />
      <TeddyDamage />
      <div className={styles.content}>{children}</div>
    </div>
  );
}

export const heroStyles = styles;
