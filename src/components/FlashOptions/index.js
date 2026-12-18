import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import labels from './labels';
import styles from './styles.module.css';

const guide = '/getting-start/flash-img';
const paths = {
  sd: 'M8 2h9a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9l3-3V2ZM10.5 5v3m3-3v3m3-3v3M9 18h6',
  chip: 'M5 5h14v14H5zM9 9h6v6H9zM8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3',
  terminal: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM6 9l3 3-3 3m6 0h5',
  image: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  tools: 'M14 6a5 5 0 0 0-1 5l-9 8a1.5 1.5 0 1 0 2 2l8-9a5 5 0 0 0 7-6l-4 4-3-3 4-4a5 5 0 0 0-4 3Z',
  erase: 'M3 15 14 4a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3L11 21H8l-5-5v-1ZM8 10l7 7M10 21h11',
  next: 'M9 6l6 6-6 6',
};

function Icon({name, size = 20}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

// The two storage media use different sections even for the same image family.
const imageFamilies = {
  cm5: ['Ubuntu / Debian / Android', 'Armbian'],
  cm7s: ['Ubuntu / Debian / Android', 'Armbian'],
  p2pro: ['Debian', 'OpenWrt'],
};

function methodCards(model, text, zh) {
  // Keep board-specific instructions local. Existing Chinese links are public bookmarks.
  const images = zh ? '#官方镜像' : '#flash-images';
  if (model === 'sige6') {
    return [
      ['sd', text.sd, text.reader + ' · PhoenixCard', zh ? '#222-读卡器烧录到mirosd' : '#flash-sd'],
      ['chip', text.emmc, text.usb + ' · PhoenixSuit', zh ? '#221-usb线烧录到emmc' : '#flash-emmc'],
      ['image', text.images, null, images],
      ['tools', text.tools, null, zh ? '#21-烧录工具' : '#flash-tools'],
    ];
  }
  if (model === 'sige7s') {
    return [
      ['sd', text.sd, text.reader + ' · SDDiskTool', zh ? '#22-将固件烧录到sd卡' : '#flash-sd'],
      ['chip', text.emmc, text.usbA + ' · RKDevTool', zh ? '#21-将固件烧录到emmc' : '#flash-emmc'],
      ['image', text.images, null, images],
      ['erase', text.erase, null, zh ? '#23-擦除spiflash' : '#flash-erase'],
    ];
  }
  if (model === 'cm1' || model === 'forge1') {
    return [
      ['sd', text.card, text.requirements, zh ? '#工具准备' : '#flash-tools'],
      ['chip', text.nand, text.buildroot, images],
    ];
  }
  if (model === 'aim5' || model === 'aim7') {
    // The AIM-IO guides repeat the two media headings under Debian (the -1 IDs).
    const community = zh ? 'Armbian / OpenWrt' : 'Ubuntu / Armbian / OpenWrt';
    return [
      ['sd', text.sd, text.useReader, [
        ['Debian', zh ? '#aim-io-读卡器烧录到microsd-1' : '#aim-io-using-a-card-reader-to-burn-to-microsd-1'],
        [community, zh ? '#aim-io-读卡器烧录到microsd' : '#flash-community-sd'],
      ]],
      ['chip', text.emmc, text.useUsb, [
        ['Debian', zh ? '#aim-io-usb线烧录到emmc-1' : '#aim-io-using-usb-cable-to-burn-to-emmc-1'],
        [community, zh ? '#aim-io-usb线烧录到emmc' : '#flash-community-emmc'],
      ]],
      ['image', text.images, null, zh ? '#aim-io-获取系统镜像' : '#aim-io-obtaining-the-system-image'],
    ];
  }
  const [official, community] = imageFamilies[model] || ['Ubuntu / Debian / Android', 'Armbian / OpenWrt'];
  const emmcHint = model === 'p2pro' ? text.optionalEmmc + ' · ' + text.usb : text.useUsb;
  return [
    ['sd', text.sd, text.useReader, [
      [official, guide + (zh ? '#221-读卡器烧录到microsd' : '#flash-official-sd')],
      [community, guide + (zh ? '#231-读卡器烧录到microsd' : '#flash-community-sd')],
    ]],
    ['chip', text.emmc, emmcHint, [
      [official, guide + (zh ? '#222-usb线烧录到emmc' : '#flash-official-emmc')],
      [community, guide + (zh ? '#232-usb线烧录到emmc' : '#flash-community-emmc')],
    ]],
    ['image', text.images, null, guide + (zh ? '#21-获取系统镜像' : '#flash-images')],
    ['terminal', text.linux, null, guide + (zh ? '#24-linux主机烧录系统' : '#flash-linux')],
  ];
}

export default function FlashOptions({model}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const text = labels[currentLocale] ?? labels.en;
  return (
    <nav className={styles.options} aria-label={text.nav}>
      {methodCards(model, text, currentLocale === 'zh').map(([icon, label, hint, destination]) => {
        const heading = (
          <>
            <span className={styles.icon}><Icon name={icon} size={hint ? 26 : 19} /></span>
            <span className={styles.text}>
              <strong>{label}</strong>
              {hint && <span className={styles.hint}>{hint}</span>}
            </span>
          </>
        );
        return Array.isArray(destination) ? (
          <div key={icon} className={styles.panel} role="group" aria-label={label}>
            <div className={styles.heading}>{heading}</div>
            {destination.map(([system, href]) => (
              <Link key={href} className={styles.row} to={href} aria-label={label + ' · ' + system}>
                {system}<Icon name="next" size={16} />
              </Link>
            ))}
          </div>
        ) : (
          <Link key={icon} className={hint ? styles.method : styles.shortcut} to={destination}>
            {heading}<Icon name="next" size={16} />
          </Link>
        );
      })}
    </nav>
  );
}
