import localizeText from '@site/src/utils/localizeText';
import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const channelIcons = {
  'www.armsom.org': 'globe',
  'blog.armsom.org': 'book',
  'forum.armsom.org': 'chat',
  'discord.com': 'chat',
  'github.com': 'code',
  'twitter.com': 'news',
  'mastodon.social': 'news',
  'space.bilibili.com': 'video',
};
const paths = {
  globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M2 12h20 M12 2c-5 5-5 15 0 20 M12 2c5 5 5 15 0 20',
  book: 'M12 5v15 M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1',
  chat: 'M4 3h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-6 4V4a1 1 0 0 1 1-1 M7 8h10 M7 12h6',
  code: 'm8 6-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18',
  news: 'M4 3h16v18H4z M8 7h8 M8 11h8 M8 15h3 M8 18h8',
  video: 'M3 6h18v15H3z M8 2l4 4 4-4 M10 10l5 3-5 3z',
};

export default function CommunityCards({items, directory}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();

  return (
    <ul className="directory-grid" role="list">
      {items.map(item => {
        const host = new URL(item.href).hostname;
        const channel = directory[host];
        return (
          <li key={item.href}>
            <a className="directory-card directory-card--external" href={item.href} target="_blank" rel="noopener noreferrer">
              <span className="directory-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={paths[channelIcons[host] ?? 'globe']} />
                </svg>
              </span>
              <h3 className="directory-card__title">{channel?.label ?? item.label}</h3>
              <span className="directory-card__arrow" aria-hidden="true" />
              <p className="directory-card__description">{channel?.summary ?? host}</p>
              <span className="sr-only">{localizeText(currentLocale, ' (opens in a new tab)', '（在新标签页打开）')}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
