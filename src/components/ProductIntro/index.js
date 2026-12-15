import React from 'react';
import Link from '@docusaurus/Link';
import products from './products.zh';
import styles from './styles.module.css';

const icons = {
  intro: 'M12 2 3 7v10l9 5 9-5V7l-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  flash: 'M13.5 2 4 14h7l-.5 8L20 10h-7l.5-8Z',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  hardware: 'M5 5h14v14H5z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14 0h3m-3-6h3M9 9h6v6H9z',
  reference: 'M12 6Q9 3 2 5v14q7-2 10 1 3-3 10-1V5q-7-2-10 1v14',
};

export default function ProductIntro({model}) {
  const {
    name, title = `${name} 产品简介`, type, chip,
    intro = '#简介', hardware = '#硬件信息',
    resources = '#开发资料', manual = '#使用手册',
  } = products[model];
  const links = [
    ['产品简介', intro, 'intro'],
    ['硬件信息', hardware, 'hardware'],
    ['开发资料', resources, 'download'],
    ['系统烧录', '/getting-start/flash-img', 'flash'],
    ['使用手册', manual, 'reference'],
  ];
  return (
    <header className={styles.intro} aria-labelledby="product-title">
      <p className={styles.chip}>{type}<span aria-hidden="true"> · </span>{chip}</p>
      <h1 id="product-title">{title}</h1>
      <nav className={styles.tasks} aria-label={`${name} 常用入口`}>
        {links.map(([label, to, icon]) => (
          <Link key={label} to={to}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={icons[icon]} />
            </svg>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
