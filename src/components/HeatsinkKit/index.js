import React from 'react';
import aim7Front from '@site/static/img/accessories/heatsinks/aim7-front-optimized.webp';
import aim7Back from '@site/static/img/accessories/heatsinks/aim7-back-optimized.webp';
import aim7Kit from '@site/static/img/accessories/heatsinks/aim7-kit-optimized.webp';
import cmFront from '@site/static/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp';
import cmBack from '@site/static/img/accessories/heatsinks/cm5-cm7s-back-optimized.webp';
import cmKit from '@site/static/img/accessories/heatsinks/cm5-cm7s-kit-optimized.webp';
import sige6Front from '@site/static/img/accessories/heatsinks/sige6-front-optimized.webp';
import sige6Back from '@site/static/img/accessories/heatsinks/sige6-back-optimized.webp';
import sige6Kit from '@site/static/img/accessories/heatsinks/sige6-kit-optimized.webp';

// Scale by the heatsink body, not by the cable or the accessories. Each value
// gives the body width and the alignment point on the 1448 x 1086 canvas.
const kits = {
  aim7: [
    [aim7Front, 984, 724, 702],
    [aim7Back, 855, 724, 660],
    [aim7Kit, 612, 724, 624],
  ],
  'cm5-cm7s': [
    [cmFront, 952, 736, 484],
    [cmBack, 603, 749, 502],
    [cmKit, 630, 724, 534],
  ],
  sige6: [
    [sige6Front, 937, 752, 547],
    [sige6Back, 823, 768, 520],
    [sige6Kit, 630, 724, 541],
  ],
};

export default function HeatsinkKit({model, frontLabel, backLabel, kitLabel}) {
  const labels = [frontLabel, backLabel, kitLabel];

  return (
    <div className="armsom-heatsink-views" data-model={model}>
      <div className="armsom-heatsink-grid">
        {kits[model].map(([src, bodyWidth, x, y], index) => (
          <figure key={src}>
            <div className="armsom-heatsink-photo">
              <img src={src} alt={labels[index]} loading="lazy" width={1448} height={1086}
                style={{
                  '--scale': 1448 / bodyWidth,
                  '--offset-x': (-100 * x / 1448) + '%',
                  '--offset-y': (-100 * y / 1086) + '%',
                }}
              />
            </div>
            <figcaption>{labels[index]}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
