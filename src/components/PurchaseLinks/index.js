import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import labels from './labels';
import products from './products';
import styles from './styles.module.css';

const marks = {taobao: '淘', aliexpress: 'AE', crowdsupply: 'CS'};

function LinkIcon({email}) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {email ? (
        <>
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <path d="m3 6 9 7 9-7" />
        </>
      ) : <path d="M5 19 19 5M6 5h13v13" />}
    </svg>
  );
}

export default function PurchaseLinks({product, channels}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const t = labels[currentLocale] || labels.en;
  const logo = useBaseUrl('/img/armsom-a-logo.png');
  const links = Object.entries(products[product])
    .filter(([channel]) => !channels || channels.includes(channel));
  return (
    <div className={links.length === 3 ? styles.triple : styles.links}>
      {links.map(([channel, url]) => {
        const email = channel === 'sales';
        return (
          <a key={channel} className={styles[channel]} href={url}
            target={email ? undefined : '_blank'} rel={email ? undefined : 'noopener noreferrer'}>
            {marks[channel] ? (
              <span className={styles.mark} aria-hidden="true">{marks[channel]}</span>
            ) : (
              <img src={logo} alt="" width="38" height="38" />
            )}
            <span>{t[channel]}</span>
            <LinkIcon email={email} />
          </a>
        );
      })}
    </div>
  );
}
