import localizeText from '@site/src/utils/localizeText';
import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ContactDock from '@site/src/components/ContactDock';

export default function Root({children}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  return <>{children}<details className="preview-contact"><summary>{localizeText(currentLocale, "Contact us", "联系我们")} <span aria-hidden="true">↗</span></summary><ContactDock /></details></>;
}