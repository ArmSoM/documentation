import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const variants = {
  'usb-c-5v-3a': {output: 'USB-C 5 V / 3 A', cn: 'XSD-0503000NCND', eu: 'XSD-0503000NEUD'},
  'usb-c-5v-4a': {output: 'USB-C 5 V / 4 A', cn: 'XSG-0504000HCN', eu: 'XSG-0504000HEU'},
  'dc-12v-2a': {output: 'DC 12 V / 2 A', cn: 'XSEG-1202000NCN', eu: 'XSEG-1202000NEU'},
};

export default function PowerSupplyPhotos({model, cn, eu}) {
  const base = useBaseUrl('/img/accessories/power-supply/');
  const variant = variants[model];

  return (
    <div className={styles.pair}>
      {Object.entries({cn, eu}).map(([plug, label]) => {
        const src = `${base}${model}-${plug}.webp`;
        return (
          <figure key={plug}>
            <img src={src} alt={`${variant.output} · ${label} · ${variant[plug]}`}
              width="1254" height="1254" loading="lazy" decoding="async" />
            <figcaption>{label} <span>{variant[plug]}</span></figcaption>
          </figure>
        );
      })}
    </div>
  );
}
