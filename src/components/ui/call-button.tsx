import { ContactAction } from './contact-action';
import { contactLinks } from '@/lib/contact-links';
import { gymConfig } from '@/content/gym-config';

export function CallButton({ className = '' }: { className?: string }) {
  return (
    <ContactAction
      channel="call"
      href={contactLinks.call}
      className={`button button-secondary ${className}`}
    >
      {gymConfig.contactSection.call} <span aria-hidden="true">↗</span>
    </ContactAction>
  );
}
