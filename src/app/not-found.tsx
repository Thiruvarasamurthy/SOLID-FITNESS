import Link from 'next/link';
import { ContactAction } from '@/components/ui/contact-action';
import { contactLinks } from '@/lib/contact-links';
import { gymConfig } from '@/content/gym-config';

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="container privacy-page">
      <h1>{gymConfig.notFound.heading}</h1>
      <p>{gymConfig.notFound.text}</p>
      <div className="contact-actions">
        <Link href="/" className="button">
          {gymConfig.notFound.home}
        </Link>
        <ContactAction href={contactLinks.whatsapp}>
          {gymConfig.hero.whatsappCta}
        </ContactAction>
      </div>
    </main>
  );
}
