import localizeText from '@site/src/utils/localizeText';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  useFilteredAndTreeifiedTOC,
  useTOCHighlight,
} from '@docusaurus/theme-common/internal';
import styles from './styles.module.css';

const linkClass = 'armsom-collapsible-toc-link';
const activeClass = 'table-of-contents__link--active';

export default function CollapsibleDocTOC({toc, minHeadingLevel, maxHeadingLevel, collapsible}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();

  const tree = useFilteredAndTreeifiedTOC({toc, minHeadingLevel, maxHeadingLevel});
  const navRef = useRef(null);
  const lastActive = useRef(null);
  const {ancestors, branches} = useMemo(() => {
    const ancestors = new Map();
    const branches = [];
    function visit(nodes, parents = []) {
      nodes.forEach(node => {
        ancestors.set(node.id, parents);
        if (node.children.length) branches.push(node.id);
        visit(node.children, [...parents, node.id]);
      });
    }
    if (collapsible) visit(tree);
    return {ancestors, branches};
  }, [tree, collapsible]);
  const [expanded, setExpanded] = useState(() => new Set(branches));

  // Keep hidden links mounted so Docusaurus can identify the active heading.
  // Open its ancestors only when the active heading changes, allowing manual collapse.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !branches.length || typeof MutationObserver === 'undefined') return;
    function revealActive() {
      const active = nav.querySelector(`.${activeClass}`);
      const id = active?.dataset.headingId;
      if (!id || id === lastActive.current) return;
      lastActive.current = id;
      setExpanded(previous => {
        const next = new Set(previous);
        (ancestors.get(id) || []).forEach(parent => next.add(parent));
        return next.size === previous.size ? previous : next;
      });
    }
    const observer = new MutationObserver(revealActive);
    observer.observe(nav, {attributes: true, attributeFilter: ['class'], subtree: true});
    revealActive();
    return () => observer.disconnect();
  }, [ancestors, branches]);

  const highlightConfig = useMemo(() => ({
    linkClassName: linkClass,
    linkActiveClassName: activeClass,
    minHeadingLevel,
    maxHeadingLevel,
  }), [minHeadingLevel, maxHeadingLevel]);
  useTOCHighlight(tree.length ? highlightConfig : undefined);

  function toggle(id) {
    setExpanded(previous => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function renderTree(nodes, nested = false, parentId) {
    return (
      <ul
        id={collapsible && nested ? `doc-toc-${parentId}` : undefined}
        className={nested ? styles.branch : `${styles.tree} thin-scrollbar`}
        hidden={collapsible && nested && !expanded.has(parentId)}>
        {nodes.map(node => (
          <li key={node.id}>
            <div className={styles.row}>
              <a
                href={`#${node.id}`}
                data-heading-id={node.id}
                className={`table-of-contents__link ${linkClass} ${styles.link}`}
                onClick={collapsible && node.children.length > 0 ? () => {
                  setExpanded(previous => new Set([...previous, node.id]));
                } : undefined}
                dangerouslySetInnerHTML={{__html: node.value}}
              />
              {collapsible && node.children.length > 0 && (
                <button
                  type="button"
                  className={styles.toggle}
                  aria-expanded={expanded.has(node.id)}
                  aria-controls={`doc-toc-${node.id}`}
                  aria-label={`${expanded.has(node.id) ? localizeText(currentLocale, 'Collapse', '收起') : localizeText(currentLocale, 'Expand', '展开')} ${node.value.replace(/<[^>]*>/g, '')}`}
                  onClick={() => toggle(node.id)}>
                  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                    <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </button>
              )}
            </div>
            {node.children.length > 0 && renderTree(node.children, true, node.id)}
          </li>
        ))}
      </ul>
    );
  }

  if (!tree.length) return null;
  const title = localizeText(currentLocale, "On this page", "本页目录");
  return (
    <nav ref={navRef} className={`${styles.toc} theme-doc-toc-desktop thin-scrollbar`} aria-label={title}>
      <div className={styles.header}>
        <div className={styles.title}>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" focusable="false">
            <path d="M3.5 5h1m3 0h9M3.5 10h1m3 0h9M3.5 15h1m3 0h9" />
          </svg>
          <strong>{title}</strong>
        </div>
        {branches.length > 0 && (
          <div className={styles.actions}>
            <button type="button" disabled={expanded.size === branches.length} onClick={() => setExpanded(new Set(branches))}>{localizeText(currentLocale, "Expand all", "全部展开")}</button>
            <button type="button" disabled={expanded.size === 0} onClick={() => setExpanded(new Set())}>{localizeText(currentLocale, "Collapse all", "全部收起")}</button>
          </div>
        )}
      </div>
      {renderTree(tree)}
    </nav>
  );
}
