import type { ReactNode } from 'react';
import { Info, ShieldCheck } from 'lucide-react';

interface DemoNoticeProps {
  title?: string;
  children: ReactNode;
  tone?: 'info' | 'warning';
}

export function DemoNotice({
  title = 'Demonstration content',
  children,
  tone = 'warning',
}: DemoNoticeProps) {
  const Icon = tone === 'warning' ? Info : ShieldCheck;
  return (
    <div className={`notice${tone === 'warning' ? ' notice--warning' : ''}`}>
      <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
      <div>
        <strong>{title}</strong>{' '}
        <span>{children}</span>
      </div>
    </div>
  );
}
