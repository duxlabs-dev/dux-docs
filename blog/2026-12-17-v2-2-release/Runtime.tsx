import React from 'react';
import styles from './runtime.module.css';

function Box({name, detail, accent}: {name: string; detail: string; accent?: boolean}) {
  return (
    <span className={`${styles.box} ${accent ? styles.boxAccent : ''}`}>
      <code>{name}</code>
      <span>{detail}</span>
    </span>
  );
}

function Arrow() {
  return (
    <svg className={styles.arrow} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ProcessDiagram() {
  return (
    <div className={styles.diagram}>
      <div className={styles.lane}>
        <span className={styles.laneTag}>2.1</span>
        <div className={styles.laneBody}>
          <Box name="dms run" detail="backend process" />
          <Arrow />
          <Box name="qs" detail="UI process, from the quickshell package" />
        </div>
      </div>
      <div className={`${styles.lane} ${styles.laneNew}`}>
        <span className={styles.laneTag}>2.2</span>
        <div className={styles.laneBody}>
          <Box name="dms run" detail="backend process" />
          <Arrow />
          <span className={styles.host}>
            <code>dms qs</code>
            <Box name="libdux-qt-runtime.so.0" detail="loaded in the UI process" accent />
          </span>
        </div>
      </div>
    </div>
  );
}
