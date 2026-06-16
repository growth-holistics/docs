import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

// A self-contained link button. Avoids Infima's .button cascade and wraps
// the label in a span so it is an explicit flex child (anonymous text flex
// items render their line box inconsistently across browsers, which
// mis-centers the label).
export default function Button({href, variant = 'primary', icon, children}) {
  return (
    <a
      className={clsx(styles.button, styles[variant])}
      href={href}
      target="_blank"
      rel="noopener noreferrer">
      {icon ? <span className={styles.icon}>{icon}</span> : null}
      <span className={styles.label}>{children}</span>
    </a>
  );
}
