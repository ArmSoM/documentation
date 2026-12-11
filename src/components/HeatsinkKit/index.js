import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

const imageWidth = 1448;
const imageHeight = 1086;

// Pixel bounds [left, top, right, bottom] in the transparent assets and the 1800px reference photos.
const kits = {
  aim7: {
    referenceBody: [122, 503, 773, 885],
    frontBody: [233, 408, 1217, 996],
    front: [231, 56, 1219, 998],
    accessories: [
      {name: 'pad', asset: [871, 500, 1043, 662], reference: [824, 557, 1002, 739]},
      {name: 'screws', asset: [870, 687, 1048, 788], reference: [823, 772, 1003, 869], axis: 'height'},
      {name: 'driver', asset: [1076, 431, 1130, 838], reference: [1075, 501, 1128, 927], axis: 'height'},
    ],
  },
  'cm5-cm7s': {
    referenceBody: [269, 532, 786, 890],
    frontBody: [340, 151, 1292, 818],
    front: [61, 149, 1295, 902],
    accessories: [
      {name: 'pad', asset: [911, 409, 1073, 562], reference: [835, 539, 1015, 721]},
      {name: 'screws', asset: [920, 592, 1068, 674], reference: [851, 770, 1008, 866], axis: 'height'},
      {name: 'driver', asset: [1112, 366, 1163, 719], reference: [1083, 496, 1136, 910], axis: 'height'},
    ],
  },
  sige6: {
    referenceBody: [227, 487, 814, 986],
    frontBody: [321, 151, 1258, 944],
    front: [165, 144, 1260, 947],
    accessories: [
      {name: 'pad', asset: [966, 329, 1145, 498], reference: [898, 503, 1079, 680]},
      {name: 'screws', asset: [974, 530, 1142, 628], reference: [925, 720, 1066, 816], axis: 'height'},
      {name: 'nuts', asset: [966, 648, 1153, 702], reference: [913, 850, 1082, 901]},
      {name: 'driver', asset: [1202, 329, 1263, 739], reference: [1152, 513, 1205, 938], axis: 'height'},
    ],
  },
};

function rectangle([x, y, right, bottom]) {
  return {x, y, width: right - x, height: bottom - y};
}

function placePhoto(name, src, sourceBounds, assetReference, photoReference, axis = 'width') {
  const crop = rectangle(sourceBounds);
  const from = rectangle(assetReference);
  const to = rectangle(photoReference);
  const scale = to[axis] / from[axis];

  return {
    name, src, crop,
    x: to.x + to.width / 2 + (crop.x - from.x - from.width / 2) * scale,
    y: to.y + to.height / 2 + (crop.y - from.y - from.height / 2) * scale,
    width: crop.width * scale,
    height: crop.height * scale,
  };
}

export default function HeatsinkKit({model, label}) {
  const kit = kits[model];
  const front = useBaseUrl('/img/accessories/heatsinks/' + model + '-front-optimized.webp');
  const tools = useBaseUrl('/img/accessories/heatsinks/' + model + '-kit-optimized.webp');
  const parts = [
    placePhoto('front', front, kit.front, kit.frontBody, kit.referenceBody),
    ...kit.accessories.map(part =>
      placePhoto(part.name, tools, part.asset, part.asset, part.reference, part.axis)),
  ];

  const padding = 12;
  const left = Math.min(...parts.map(part => part.x)) - padding;
  const top = Math.min(...parts.map(part => part.y)) - padding;
  const width = Math.max(...parts.map(part => part.x + part.width)) - left + padding;
  const height = Math.max(...parts.map(part => part.y + part.height)) - top + padding;
  const bodyWidth = rectangle(kit.referenceBody).width;
  const percent = (size, total) => (size / total * 100) + '%';

  return (
    <div className="armsom-heatsink-kit-layout" data-kit={model} role="img" aria-label={label}
      style={{'--kit-span': width / bodyWidth, aspectRatio: width + ' / ' + height}}>
      {parts.map(({name, src, crop, x, y, width: partWidth, height: partHeight}) => (
        <div key={name} className="armsom-heatsink-kit-piece" data-part={name} style={{
          left: percent(x - left, width),
          top: percent(y - top, height),
          width: percent(partWidth, width),
          height: percent(partHeight, height),
        }}>
          <img src={src} alt="" loading="lazy" style={{
            left: percent(-crop.x, crop.width),
            top: percent(-crop.y, crop.height),
            width: percent(imageWidth, crop.width),
            height: percent(imageHeight, crop.height),
          }} />
        </div>
      ))}
    </div>
  );
}
