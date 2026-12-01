import { gymConfig } from '@/content/gym-config';
import { contactLinks } from '@/lib/contact-links';
import { CallButton } from '@/components/ui/call-button';
import { ContactAction } from '@/components/ui/contact-action';
import { TrialForm } from '@/components/sections/trial-form';

export function Contact() {
  const copy = gymConfig.contactSection;
  // Show the number only when its links are enabled: confirmed, or explicit preview.
  const showNumber = Boolean(contactLinks.call);
  return (
    <section
      id="contact" data-bg-section="faq"
      className="contact-section"
      aria-labelledby="contact-title"
      tabIndex={-1}
    >
      <h2 id="contact-title">{gymConfig.trial.heading}</h2>
      <p>{gymConfig.trial.terms}</p>
      <div className="contact-grid">
        <TrialForm />
        <div className="contact-details">
          <h3>{copy.heading}</h3>
          {showNumber && gymConfig.contact.status === 'placeholder' && (
            <p>{gymConfig.contact.previewNote}</p>
          )}
          {showNumber && (
            <p>
              {gymConfig.contact.status === 'confirmed'
                ? gymConfig.contact.phone
                : gymConfig.contact.placeholder}
            </p>
          )}
          <div className="contact-actions">
            <CallButton />
            <ContactAction href={contactLinks.whatsapp}>
              {gymConfig.closing.whatsapp} <span aria-hidden="true">↗</span>
            </ContactAction>
          </div>
          <details id="contact-privacy" className="contact-privacy">
            <summary>{copy.privacySummary}</summary>
            <p>{gymConfig.trial.privacy}</p>
            <a className="privacy-link" href="/privacy">
              {copy.privacyLink}
            </a>
          </details>
        </div>
      </div>
    </section>
  );
}
