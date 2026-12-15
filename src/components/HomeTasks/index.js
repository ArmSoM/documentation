import React from 'react';
import Link from '@docusaurus/Link';

// Keep the five destinations and icons in sync across localized home pages.
const tasks = [
  {
    id: 'products',
    to: '/products',
    icon: (
      <>
        <rect x="5" y="5" width="14" height="14" rx="2" />
        <path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9z" />
      </>
    ),
  },
  {
    id: 'start',
    to: '/getting-start',
    icon: (
      <>
        <path d="M9 15l-3-3C9 6 14 3 21 3c0 7-3 12-9 15l-3-3Zm-1-6H4l-2 4 5-.5M15 16v4l-4 2 .5-5M6 16c-2.5.5-3.5 2-4 6 4-.5 5.5-1.5 6-4" />
        <circle cx="15" cy="9" r="2" />
      </>
    ),
  },
  {
    id: 'interfaces',
    to: '/interface-usage',
    icon: <path d="M8 3v5m8-5v5M5 8h14v3a7 7 0 0 1-14 0V8Zm7 10v4M3 8h18" />,
  },
  {
    id: 'projects',
    to: '/advanced-manual',
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m6 9 3 3-3 3m7 0h5" />
      </>
    ),
  },
  {
    id: 'community',
    to: '/community',
    icon: <path d="M5 4h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8l-5 4V6a2 2 0 0 1 2-2Zm12 5h2a2 2 0 0 1 2 2v10l-5-3h-4a2 2 0 0 1-2-2v-2M7 9h6" />,
  },
];

export default function HomeTasks({label, ...copy}) {
  return (
    <nav className="docs-tasks" aria-label={label}>
      {tasks.map(({id, to, icon}) => {
        const [title, description] = copy[id];
        return (
          <Link key={id} to={to}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
            <strong>{title}</strong>
            <small>{description}</small>
          </Link>
        );
      })}
    </nav>
  );
}
