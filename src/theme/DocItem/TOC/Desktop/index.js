import React from 'react';
import {useThemeConfig} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/theme-common/internal';
import CollapsibleDocTOC from '@site/src/components/CollapsibleDocTOC';

export default function DesktopTOC() {
  const {frontMatter, toc, metadata} = useDoc();
  const {tableOfContents} = useThemeConfig();
  const collapsible = Boolean(frontMatter.toc_collapsible);
  return (
    <CollapsibleDocTOC
      key={metadata.id}
      toc={toc}
      collapsible={collapsible}
      minHeadingLevel={frontMatter.toc_min_heading_level ?? (collapsible ? 2 : tableOfContents.minHeadingLevel)}
      maxHeadingLevel={frontMatter.toc_max_heading_level ?? (collapsible ? 4 : tableOfContents.maxHeadingLevel)}
    />
  );
}
