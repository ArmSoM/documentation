import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {navigation, productTypes} from './labels';
import products from './products.zh';
import styles from './styles.module.css';

const icons = {
  intro: 'M12 2 3 7v10l9 5 9-5V7l-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  flash: 'M13.5 2 4 14h7l-.5 8L20 10h-7l.5-8Z',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  hardware: 'M5 5h14v14H5z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14 0h3m-3-6h3M9 9h6v6H9z',
  reference: 'M12 6Q9 3 2 5v14q7-2 10 1 3-3 10-1V5q-7-2-10 1v14',
};

export default function ProductIntro({model, title}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const zh = currentLocale === 'zh';
  const product = products[model];
  const {name, type, chip} = product;
  const category = zh ? type : productTypes[type][currentLocale] ?? productTypes[type].en;
  const heading = title ?? (zh ? product.title ?? `${name} 产品简介` : name);
  const [quickLinks, intro, hardware, resources, flash, manual] = navigation[currentLocale] ?? navigation.en;
  const flashTarget = model === 'aim5' || model === 'aim7'
    ? (zh ? '#aim-io-烧录方式选择' : '#aim-io-image-burning-options')
    : '/getting-start/flash-img';
  // Preserve existing Chinese heading links. Translated headings use stable IDs.
  const links = [
    [intro, zh ? product.intro ?? '#简介' : '#product-introduction', 'intro'],
    [hardware, zh ? product.hardware ?? '#硬件信息' : '#product-hardware', 'hardware'],
    [resources, zh ? product.resources ?? '#开发资料' :
      model === 'cm3' ? '/getting-start/cloud-disk' : '#product-resources', 'download'],
    [flash, flashTarget, 'flash'],
    [manual, zh ? product.manual ?? '#使用手册' : '#product-manual', 'reference'],
  ];
  return (
    <header className={styles.intro} aria-labelledby="product-title">
      <p className={styles.chip}>{category}<span aria-hidden="true"> · </span>{!zh && model === 'sige6' ? 'Allwinner A733' : chip}</p>
      <h1 id="product-title">{heading}</h1>
      <nav className={styles.tasks} aria-label={`${name} ${quickLinks}`}>
        {links.map(([label, to, icon]) => (
          <Link key={icon} to={to}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={icons[icon]} />
            </svg>
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </header>
  );
}
