import React, { useCallback } from 'react';
import clsx from 'clsx';
import ReactTooltip from 'react-tooltip';
import IconExternalLink from '@theme/Icon/ExternalLink';
import styles from './styles.module.css';

export default function OpenLinkButton({url, className}) {
  const handleOpenLink = useCallback(() => {
    window.open(url, 'blank')
  }, [url]);
  return (
    <>
      <button
        type="button"
        className={clsx(
          'clean-btn',
          className,
          styles.openLinkButton,
        )}
        onClick={handleOpenLink}
        data-tip data-for='open-link'>
        <span className={styles.openLinkButtonIcons} aria-hidden="true">
          <IconExternalLink className={styles.openLinkButtonIcon} />
        </span>
      </button>

      <ReactTooltip id='open-link'>
        <span>Open in AMQL playground</span>
      </ReactTooltip>
    </>
  );
}
