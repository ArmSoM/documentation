import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import labels from './labels';

const github = 'https://github.com/ArmSoM/';
const kernel = github + 'rockchip-kernel';
const linux61 = kernel + '/blob/linux-6.1-stan-rkr6.1/arch/arm64/';
const rockchip = 'boot/dts/rockchip/';
const mainline = 'https://github.com/torvalds/linux/blob/master/arch/arm64/' + rockchip;
const rk3506 = github + 'rk3506-rkr4.2-sdk';
const p2 = github + 'armsom-p2pro-bsp';
const allwinner = 'https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8';

// Use board-specific files from the BSP when the board has its own SDK.
const boards = {
  sige1: {name: 'Sige1', chip: 'RK3528', dts: 'rk3528-armsom-sige1.dts', upstream: true},
  sige5: {name: 'Sige5', chip: 'RK3576', dts: 'rk3576-armsom-sige5.dts', upstream: true, android: true, llm: true},
  sige7: {name: 'Sige7', chip: 'RK3588', dts: 'rk3588-armsom-sige7.dts', upstream: true, llm: true},
  sige7s: {name: 'Sige7s', chip: 'RK3588S', dts: 'rk3588s-armsom-sige7s.dts', llm: true},
  aim5: {name: 'AIM5', chip: 'RK3576', carrier: 'AIM5-IO', dts: 'rk3576-armsom-aim5-io.dts', llm: true},
  aim7: {name: 'AIM7', chip: 'RK3588', carrier: 'AIM7-IO', dts: 'rk3588-armsom-aim7-io.dts', llm: true},
  cm5: {name: 'CM5', chip: 'RK3576', dts: 'rk3576-armsom-cm5.dtsi', ioDts: 'rk3576-armsom-cm5-io.dts', upstream: true, android: true, llm: true},
  cm7s: {name: 'CM7s', chip: 'RK3588S', dts: 'rk3588s-armsom-cm7s.dtsi', ioDts: 'rk3588s-armsom-cm7s-io.dts', llm: true},
  lm7: {name: 'LM7', chip: 'RK3588', carrier: 'W3', dts: 'rk3588-armsom-w3.dts', upstream: 'rk3588-armsom-lm7.dtsi', llm: true},
  w3: {name: 'W3', chip: 'RK3588', dts: 'rk3588-armsom-w3.dts', upstream: true, llm: true},
  forge1: {name: 'Forge1', chip: 'RK3506J', sdk: rk3506, dts: 'rk3506-armsom-forge1-sd.dts'},
  cm1: {name: 'CM1', chip: 'RK3506J', sdk: rk3506, carrier: 'CM1-IO', dts: 'rk3506-armsom-cm1io-sd.dts', armbian: false},
  p2pro: {name: 'P2pro', chip: 'RK3308B-S', sdk: p2, armbian: false},
  sige6: {name: 'Sige6', chip: 'A733', sdk: allwinner},
  sige3: {name: 'Sige3', chip: 'RK3568'},
  aim3: {name: 'AIM3', chip: 'RK3568'},
  cm3: {name: 'CM3', chip: 'RK3568', armbian: false},
  kvm: {name: 'KVM', chip: 'RK3568', armbian: false},
};

function sources(board, t) {
  const {name, chip, carrier, sdk, dts, ioDts, upstream, android, llm, armbian} = board;
  const cards = [];
  const add = (url, icon, title, text) => cards.push({url, icon, title, text});
  const title = (pattern, model = name) => pattern.replace('{board}', model);

  if (chip !== 'RK3568') {
    const sdkName = sdk === allwinner ? 'Allwinner Linux SDK' : sdk ? name + ' Linux SDK' : 'ArmSoM Linux SDK';
    add(sdk || github + 'manifests', '📚', sdkName, sdk ? chip + ' · ' + t.build : t.linux);
  }
  if (armbian !== false) {
    add('https://github.com/armbian/build', '📚', 'Armbian', t.armbian);
  }
  if (android) {
    add(github + 'rk3576-andriod-sdk', '📚', 'Android 14 SDK', t.android);
  }
  if (chip === 'RK3568') {
    // These are platform references, not a board-specific build target.
    add(linux61 + 'configs/rk3568.config', '📗', t.config, t.platform);
    add(github + 'u-boot/blob/main/configs/rk3568_defconfig', '📘', 'RK3568 U-Boot', t.evb);
    add(linux61 + rockchip + 'rk3568.dtsi', '📘', t.soc, t.shared);
    return cards;
  }

  let kernelUrl = kernel;
  let bootUrl = github + 'u-boot';
  let treeUrl;
  let treeInfo = t.kernelVersion.replace('{version}', '6.1');
  if (sdk === rk3506) {
    kernelUrl = sdk + '/tree/main/kernel-6.1';
    bootUrl = sdk + '/tree/main/u-boot';
    treeUrl = sdk + '/blob/main/kernel-6.1/arch/arm/boot/dts/' + dts;
    treeInfo = t.sd;
  } else if (sdk === p2) {
    kernelUrl = sdk + '/tree/main/kernel';
    bootUrl = sdk + '/tree/main/u-boot';
    treeUrl = sdk + '/blob/main/kernel/arch/arm64/' + rockchip + 'rk3308-bpi-p2_pro.dts';
    treeInfo = t.bsp;
  } else if (sdk === allwinner) {
    kernelUrl = sdk + '/-/tree/master/kernel/linux-5.15';
    bootUrl = sdk + '/-/tree/master/brandy/brandy-2.0/u-boot-2018';
    treeUrl = sdk + '/-/blob/master/device/config/chips/a733/configs/armsom_sige6/linux-5.15/board.dts';
    treeInfo = t.kernelVersion.replace('{version}', '5.15');
  } else {
    treeUrl = linux61 + rockchip + dts;
  }
  add(kernelUrl, '📗', title(t.kernel), t.kernelSource);
  add(bootUrl, '📘', name + ' U-Boot', t.boot);
  add(treeUrl, '📘', title(t.tree, carrier || name), chip + ' · ' + treeInfo);
  if (ioDts) {
    add(linux61 + rockchip + ioDts, '📘', title(t.tree, name + '-IO'), chip + ' · ' + treeInfo);
  }
  if (upstream) {
    const file = upstream === true ? dts : upstream;
    if (ioDts) {
      add(mainline + file, '📘', name + ' · ' + t.mainline, chip);
      add(mainline + ioDts, '📘', name + '-IO · ' + t.mainline, chip);
    } else {
      add(mainline + file, '📘', t.mainline, name + ' · ' + chip);
    }
  }
  if (llm) {
    add('/advanced-manual/rknn-llm', '📕', t.llm, t.deploy);
  }
  return cards;
}

export default function SdkSourceCards({model}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const t = labels[currentLocale] || labels.en;
  const board = boards[model];
  return (
    <>
      {board.chip === 'RK3568' && <p>{t.reference.replace('{board}', board.name)}</p>}
      <div className="cards">
        {sources(board, t).map(({url, icon, title, text}) => (
          <Link key={url} to={url} className="card-link">
            <div className="card">
              <div className="icon" aria-hidden="true"><i>{icon}</i></div>
              <div className="content">
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
