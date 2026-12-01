import type { ReactNode } from 'react';
import { gymConfig } from '@/content/gym-config';

export function ContactAction({
  href,
  channel = 'whatsapp',
  className = '',
  children,
}: {
  href: string | null;
  channel?: 'whatsapp' | 'call';
  className?: string;
  children: ReactNode;
}) {
  if (!href) {
    return (
      <span
        data-contact-channel={channel}
        className={`button contact-disabled ${className}`}
        aria-disabled="true"
        title={gymConfig.contactSection.unavailableTitle}
      >
        {children}
        <span className="sr-only">
          {' '}
          — {gymConfig.contactSection.unavailable}
        </span>
      </span>
    );
  }
  return (
    <a href={href} data-contact-channel={channel} className={`button ${className}`}>
      {children}
    </a>
  );
}
