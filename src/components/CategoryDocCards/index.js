import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {filterDocCardListItems, useCurrentSidebarCategory} from '@docusaurus/theme-common';
import {useDocById} from '@docusaurus/theme-common/internal';
import DocCard from '@theme/DocCard';
import CommunityCards from './CommunityCards';
import './overview.css';

const sectionIcons = {
  products: 'sidebar-products',
  'getting-start': 'sidebar-start',
  'interface-usage': 'sidebar-interfaces',
  'advanced-manual': 'sidebar-manual',
  'build-system-image': 'sidebar-build',
  accessories: 'sidebar-accessories',
  community: 'sidebar-community',
};

const thumbnails = new Set([
  'sige1', 'sige3', 'sige5', 'sige6', 'sige7', 'sige7s', 'aim3', 'aim5', 'aim7',
  'cm1', 'cm3', 'cm5', 'cm7s', 'lm7', 'w3', 'forge1', 'kvm', 'p2pro',
  'camera-module1', 'camera-module2', 'display-10-hd', 'display-7-hd',
  'sige-active-cooling-kit', 'sige-diy-case1', 'emmc-module',
]);

function DirectoryLink({item, showHardware}) {
  const doc = useDocById(item.docId);
  const id = item.docId?.split('/').pop();
  const hasPhoto = showHardware && thumbnails.has(id);
  const imageRoot = useBaseUrl('/img/catalog/');
  const description = item.description ?? doc?.description;

  return (
    <Link href={item.href} className={`directory-card${hasPhoto ? ' directory-card--hardware' : ''}`}>
      {hasPhoto ? (
        <span className="directory-card__photo">
          <img src={`${imageRoot}${id}.webp`} alt="" width="144" height="96" loading="lazy" decoding="async" />
        </span>
      ) : (
        <span className="directory-card__icon" aria-hidden="true" />
      )}
      <h3 className="directory-card__title">{item.label}</h3>
      <span className="directory-card__arrow" aria-hidden="true" />
      {description && <p className="directory-card__description" title={description}>{description}</p>}
    </Link>
  );
}

// Keep titles, descriptions, links and order in the sidebar/document metadata.
// Unclassified entries appear in the last group so new documents stay visible.
const groups = {
  products: {
    sige: /^sige/,
    aim: /^aim/,
    modules: /^(cm|lm)/,
    other: /.*/,
  },
  'getting-start': {
    setup: /^(cloud-disk|flash-img|name|board-startup)$/,
    connection: /^(startup-network|vnc-connect|file-cross-trans)$/,
    system: /^(apt-update-sourcelist|apt-update-kernel-packet|armbian-config-tool|config-file_and_device-tree|check-board-information|overlay|ubuntu-rockchip)$/,
    development: /.*/,
  },
  'interface-usage': {
    buses: /^(1_40pin|gpio|I2c|can|uart|pwm|spi)$/,
    multimedia: /^(hp|camera|screen|hdmi-in)$/,
    storage: /^(ethernet|pcie|sdcard)$/,
    management: /.*/,
  },
  'advanced-manual': {
    system: /^(rockchip-boot|armsom-camera)$/,
    ai: /^(rknn-llm|rknn)$/,
    multimedia: /^(ffmpeg|opencv-mpp-preview|rockchip-video-codec)$/,
    applications: /.*/,
  },
  'build-system-image': {
    sdk: /^(armsom-sdk|android-sdk)$/,
    deployment: /.*/,
  },
  accessories: {
    imaging: /^(camera-module\d+|display-10-hd|display-7-hd)$/,
    cooling: /^(sige-active-cooling-kit|sige-diy-case1)$/,
    storage: /.*/,
  },
  community: {
    news: /^https:\/\/(www|blog)\.armsom\.org\//,
    support: /^https:\/\/(forum\.armsom\.org|discord\.com|github\.com)\//,
    social: /.*/,
  },
};

export default function CategoryDocCards({section, group}) {
  const {items} = useCurrentSidebarCategory();
  const rules = Object.entries(groups[section]);
  const selected = items.filter(item => {
    const key = item.docId?.split('/').pop() ?? item.href ?? '';
    return rules.find(([, pattern]) => pattern.test(key))?.[0] === group;
  });
  return (
    <div className={`armsom-category-overview ${sectionIcons[section]}`}>
      {section === 'community' ? <CommunityCards items={selected} /> : (
        <ul className="directory-grid" role="list">
          {filterDocCardListItems(selected).map(item => (
            <li key={item.href ?? item.label}>
              {item.type === 'link'
                ? <DirectoryLink item={item} showHardware={section === 'products' || section === 'accessories'} />
                : <DocCard item={item} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
