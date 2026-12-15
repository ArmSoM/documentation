import React from 'react';
import Link from '@docusaurus/Link';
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

// Keep board-specific instructions on the product page when the tools or storage differ.
const localMethods = {
  sige6: [
    ['sd', 'microSD 卡烧录', '读卡器 · PhoenixCard', '#222-读卡器烧录到mirosd'],
    ['chip', 'eMMC 烧录', 'USB 数据线 · PhoenixSuit', '#221-usb线烧录到emmc'],
    ['image', '获取系统镜像', null, '#官方镜像'],
    ['tools', '烧录工具', null, '#21-烧录工具'],
  ],
  sige7s: [
    ['sd', 'microSD 卡烧录', '读卡器 · SDDiskTool', '#22-将固件烧录到sd卡'],
    ['chip', 'eMMC 烧录', 'USB-A 双公头线 · RKDevTool', '#21-将固件烧录到emmc'],
    ['image', '获取系统镜像', null, '#官方镜像'],
    ['erase', '擦除 SPI Flash', null, '#23-擦除spiflash'],
  ],
};

// The two storage media use different sections even for the same image family.
const imageFamilies = {
  aim5: ['Debian / Android', 'Armbian / OpenWrt'],
  aim7: ['Ubuntu / Debian', 'Armbian / OpenWrt'],
  cm5: ['Ubuntu / Debian / Android', 'Armbian'],
  cm7s: ['Ubuntu / Debian / Android', 'Armbian'],
  p2pro: ['Debian', 'OpenWrt'],
};

function methodCards(model) {
  if (localMethods[model]) return localMethods[model];
  if (model === 'cm1' || model === 'forge1') {
    return [
      ['sd', 'microSD 卡', '查看 SD 卡和读卡器要求', '#工具准备'],
      ['chip', '板载 NAND', '查看 Buildroot 镜像', '#官方镜像'],
    ];
  }
  const [official, community] = imageFamilies[model] || ['Ubuntu / Debian / Android', 'Armbian / OpenWrt'];
  const aim = model === 'aim5' || model === 'aim7';
  return [
    ['sd', 'microSD 卡烧录', '使用读卡器', [
      [official, guide + '#221-读卡器烧录到microsd'],
      [community, aim ? '#aim-io-读卡器烧录到microsd' : guide + '#231-读卡器烧录到microsd'],
    ]],
    ['chip', 'eMMC 烧录', model === 'p2pro' ? '选配 eMMC 模块 · USB 数据线' : '使用 USB 数据线', [
      [official, guide + '#222-usb线烧录到emmc'],
      [community, aim ? '#aim-io-usb线烧录到emmc' : guide + '#232-usb线烧录到emmc'],
    ]],
    ['image', '获取系统镜像', null, guide + '#21-获取系统镜像'],
    ['terminal', 'Linux 主机烧录', null, guide + '#24-linux主机烧录系统'],
  ];
}

export default function FlashOptions({model}) {
  return (
    <nav className={styles.options} aria-label="烧录方式选择">
      {methodCards(model).map(([icon, label, hint, destination]) => {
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
