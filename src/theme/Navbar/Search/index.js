import React, {useEffect, useRef} from 'react';
import clsx from 'clsx';
import NavbarSearch from '@theme-original/Navbar/Search';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ContactDock from '@site/src/components/ContactDock';
import localizeText from '@site/src/utils/localizeText';

export default function SearchWithContact({className, children}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const label = localizeText(currentLocale, 'Contact us', '联系我们');
  const contact = useRef(null);
  useEffect(() => {
    const panel = contact.current;
    const outside = event => {
      if (panel.open && !panel.contains(event.target)) panel.open = false;
    };
    const escape = event => {
      if (event.key === 'Escape' && panel.open && !panel.querySelector('#armsom-wechat-card')) {
        panel.open = false;
        panel.querySelector('summary').focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  return (
    <NavbarSearch className={clsx(className, 'docs-tools')}>
      <details className="preview-contact" ref={contact}>
        <summary aria-label={label} title={label}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-6 3v-3a3 3 0 0 1-2-3V7a3 3 0 0 1 3-3Z"/>
            <path d="M8 10.8h.1m3.9 0h.1m3.9 0h.1" strokeWidth="2.5"/>
          </svg>
          <span>{label} ↗</span>
        </summary>
        <ContactDock />
      </details>
      {children}
    </NavbarSearch>
  );
}
