import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import labels from './labels';
import styles from './styles.module.css';

const sige = ['camera1', 'display10', 'case', 'blower', 'usb'];
const cmKit = ['display10', 'camera1', 'camera2', 'cmFan', 'dc'];
const w3Kit = ['display10', 'camera1', 'w3Power'];

const accessories = {
  sige1: sige,
  sige3: sige,
  sige5: sige,
  sige6: ['display10', 'camera1', 'camera2', 'sige6Fan', 'usb'],
  sige7: sige,
  sige7s: ['camera2', 'emmc', 'usb'],
  aim3: ['dc'],
  aim5: ['display10', 'camera1', 'camera2', 'dc'],
  aim7: ['display7', 'display10', 'camera1', 'camera2', 'aim7Fan', 'dc'],
  cm1: ['display7', 'usb', 'dc'],
  cm3: ['selection'],
  cm5: cmKit,
  cm7s: cmKit,
  lm7: w3Kit,
  w3: w3Kit,
  forge1: ['display7', 'usb', 'dc'],
  kvm: ['dc'],
  p2pro: ['usb'],
};

const dcTargets = {
  aim3: 'AIM-IO', aim5: 'AIM-IO', aim7: 'AIM-IO',
  cm1: 'CM1-IO', cm5: 'CM5-IO', cm7s: 'CM7s-IO',
};

function cards(model, t, locale) {
  const carrier = dcTargets[model];
  const plug = locale === 'zh' ? 'cn' : 'eu';
  const cooling = (id, image, boards) => ({
    to: '/sige-active-cooling-kit#' + id, image: 'accessories/' + image,
    title: t.cooling, detail: boards,
  });
  const dcImage = 'accessories/power-supply/dc-12v-2a-' + plug + '.webp';
  return {
    display10: {to: '/armsom-display-10-hd', image: 'catalog/display-10-hd.webp', title: 'Display 10 HD', detail: '10.1″ · 1200 × 1920'},
    display7: {to: '/armsom-display-7-hd', image: 'catalog/display-7-hd.webp', title: 'Display 7 HD', detail: '7″ · 800 × 1280'},
    camera1: {to: '/armsom-camera-module1', image: 'catalog/camera-module1.webp', title: 'Camera Module 1', detail: 'OV13850 · 13 MP'},
    camera2: {to: '/armsom-camera-module2', image: 'catalog/camera-module2.webp', title: 'Camera Module 2', detail: 'IMX219 · 8 MP'},
    emmc: {to: '/armsom-emmc-module', image: 'catalog/emmc-module.webp', title: t.emmc, detail: '64 GB · Sige7S'},
    case: {to: '/sige-diy-case1', image: 'catalog/sige-diy-case1.webp', title: 'Sige DIY Case 1', detail: t.case},
    blower: cooling('sige-blower', 'sige-active-cooling-fan-real.png', 'Sige1 / Sige3 / Sige5 / Sige7'),
    cmFan: cooling('cm5-cm7s', 'heatsinks/cm5-cm7s-front-optimized.webp', 'CM5 / CM7s'),
    sige6Fan: cooling('sige6', 'heatsinks/sige6-front-optimized.webp', 'Sige6'),
    aim7Fan: cooling('aim7', 'heatsinks/aim7-front-optimized.webp', 'AIM7'),
    usb: {
      to: '/power-supply#usb-c-3a', image: 'accessories/power-supply/usb-c-5v-3a-' + plug + '.webp',
      title: t.usb, detail: model === 'cm1' ? 'CM1 · 5 V · 3 A / 4 A' : '5 V / 3 A · 5 V / 4 A',
    },
    dc: {
      to: '/power-supply#dc-12v', image: dcImage,
      title: t.dc, detail: (carrier ? carrier + ' · ' : '') + '12 V / 2 A',
    },
    w3Power: {to: '/power-supply#selection', image: dcImage, title: t.selection, detail: 'W3 · 12 V DC'},
    selection: {to: '/power-supply#selection', image: 'catalog/power-supply.webp', title: t.selection, detail: t.carrier},
  };
}

export default function ProductAccessories({model}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const imageBase = useBaseUrl('/img/');
  const items = cards(model, labels[currentLocale] || labels.en, currentLocale);
  return (
    <div className={styles.container}>
      <ul className={styles.grid} role="list">
        {accessories[model].map(id => {
          const {to, image, title, detail} = items[id];
          return (
            <li key={id}>
              <Link to={to} className={styles.item}>
                <img className={styles.photo} src={imageBase + image} alt="" loading="lazy" decoding="async" />
                <strong className={styles.name}>{title}</strong>
                <span className={styles.detail}>{detail}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
