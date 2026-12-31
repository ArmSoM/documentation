import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {filterDocCardListItems, useCurrentSidebarCategory} from '@docusaurus/theme-common';
import {useDoc, useDocById} from '@docusaurus/theme-common/internal';
import DocCard from '@theme/DocCard';
import CommunityCards from './CommunityCards';
import products from '../ProductIntro/products.zh';
import './overview.css';

const thumbnails = new Set([
  ...Object.keys(products), 'camera-module1', 'camera-module2', 'camera-module3', 'display-10-hd',
  'display-7-hd', 'sige-active-cooling-kit', 'sige-diy-case1', 'emmc-module', 'power-supply',
]);

const icons = {
  'cloud-disk': 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  'flash-img': 'M12 2v10m-4-4 4 4 4-4M7 7H5L2 15v6h20v-6l-3-8h-2M2 15h20m-4 3h1',
  name: 'M14 14a6 6 0 1 0-4-4l-8 8v4h4v-3h3v-3h3zM17 7h.1',
  'board-startup': 'M12 2v10M6 5a9 9 0 1 0 12 0',
  'armsom-sdk': 'M2 4h20v16H2zM6 8l4 4-4 4m7 0h5',
  'android-sdk': 'M6 2h12v20H6zM11 18h2',
  backup: 'M4 6a8 3 0 0 0 16 0 8 3 0 0 0-16 0v12c0 2 4 3 8 3M4 12c0 2 4 3 8 3M20 6v5m-6 5a4 4 0 1 1 1 5m-1-8v3h3',
  Deploy_application: 'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
};

// The sidebar owns destinations and order. The localized overview owns the short
// card text, so changing a document's search description cannot change the layout.
function DirectoryLink({item, entry, layout, index}) {
  const doc = useDocById(item.docId);
  const id = item.docId?.split('/').pop();
  const imageRoot = useBaseUrl('/img/catalog/');
  const photo = (layout === 'products' || layout === 'accessories') && thumbnails.has(id);
  const chip = layout === 'products' && (entry?.chip ?? products[id]?.chip);
  const summary = entry?.summary ?? item.description ?? doc?.description;

  return (
    <Link to={item.href} className="directory-card">
      {photo && (
        <span className="directory-card__photo">
          <img src={imageRoot + id + '.webp'} alt="" width="144" height="96" loading="lazy" decoding="async" />
        </span>
      )}
      {icons[id] && (
        <span className="directory-card__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d={icons[id]} />
          </svg>
        </span>
      )}
      {layout === 'steps' && <span className="directory-card__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>}
      <h3 className="directory-card__title">
        {entry?.label ?? item.label}
        {chip && <span className="directory-card__chip">{chip}</span>}
      </h3>
      {summary && <p className="directory-card__description">{summary}</p>}
      {layout !== 'steps' && <span className="directory-card__arrow" aria-hidden="true" />}
    </Link>
  );
}

// Unclassified entries appear in the catch-all group so new documents stay visible.
const groups = {
  products: {
    sige: /^sige/,
    aim: /^aim/,
    modules: /^(cm|lm)/,
    other: /.*/,
  },
  'getting-start': {
    // The OS overview is linked in the introduction, before the four setup steps.
    overview: /^armsom-os$/,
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
    system: /^rockchip-boot$/,
    ai: /^(rknn-llm|rknn)$/,
    multimedia: /^(armsom-camera|ffmpeg|opencv-mpp-preview|rockchip-video-codec)$/,
    applications: /.*/,
  },
  'build-system-image': {
    sdk: /^(armsom-sdk|android-sdk)$/,
    deployment: /.*/,
  },
  accessories: {
    cameras: /^camera-module\d+$/,
    displays: /^display-/,
    cooling: /^(sige-active-cooling-kit|sige-diy-case1)$/,
    power: /^power-supply$/,
    storage: /.*/,
  },
  community: {
    news: /^https:\/\/(www|blog)\.armsom\.org\//,
    support: /^https:\/\/(forum\.armsom\.org|discord\.com|github\.com)\//,
    social: /.*/,
  },
};

const layouts = {
  products: 'products',
  accessories: 'accessories',
  'interface-usage': 'rows',
  'getting-start': 'rows',
  'advanced-manual': 'cases',
  'build-system-image': 'build',
  community: 'channels',
};

export default function CategoryDocCards({section, group}) {
  const {items} = useCurrentSidebarCategory();
  const {frontMatter: {directory = {}}} = useDoc();
  const layout = group === 'setup' ? 'steps' : layouts[section];
  const List = layout === 'steps' ? 'ol' : 'ul';
  const rules = Object.entries(groups[section]);
  const selected = items.filter(item => {
    const key = item.docId?.split('/').pop() ?? item.href ?? '';
    return rules.find(([, pattern]) => pattern.test(key))?.[0] === group;
  });

  return (
    <div className="armsom-category-overview" data-layout={layout}>
      {section === 'community' ? <CommunityCards items={selected} directory={directory} /> : (
        <List className="directory-grid" role="list">
          {filterDocCardListItems(selected).map((item, index) => (
            <li key={item.href ?? item.label}>
              {item.type === 'link'
                ? <DirectoryLink item={item} entry={directory[item.docId?.split('/').pop()]} layout={layout} index={index} />
                : <DocCard item={item} />}
            </li>
          ))}
        </List>
      )}
    </div>
  );
}
