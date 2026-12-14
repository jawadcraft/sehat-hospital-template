import { useEffect, useState } from 'react';

interface TocItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TocItem[];
  label?: string;
  title?: string;
}

export function TableOfContents({
  items,
  label = 'On this page',
  title = 'Contents',
}: TableOfContentsProps) {
  const [active, setActive] = useState(items[0]?.id ?? '');

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (headings.length === 0) return;

    const update = () => {
      const offset = 150;
      let current = headings[0]?.id ?? '';
      headings.forEach((heading) => {
        if (heading.getBoundingClientRect().top <= offset) current = heading.id;
      });
      setActive(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav className="toc" aria-label={label}>
      <p className="toc__title">{title}</p>
      <ol>
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : undefined}
              aria-current={active === item.id ? 'location' : undefined}
            >
              <span className="toc__number">{String(index + 1).padStart(2, '0')}</span>
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
