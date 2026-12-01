import { gymConfig } from '@/content/gym-config';
import { contactLinks } from '@/lib/contact-links';
import { HeroEntrance } from '@/components/motion/hero-entrance';
import { ContactAction } from '@/components/ui/contact-action';
import { CallButton } from '@/components/ui/call-button';

export function Hero() {
  return (
    <section id="home" data-bg-section="home" className="hero" aria-labelledby="hero-title">
      <HeroEntrance>
        <div className="hero-copy">
          <span className="eyebrow">{gymConfig.hero.eyebrow}</span>
          <h1 id="hero-title">
            {gymConfig.identity.name}{' '}
            <span>
              {gymConfig.hero.branchPrefix} {gymConfig.identity.branch}.
            </span>
          </h1>
          <p>{gymConfig.hero.intro}</p>
          <div className="hero-actions">
            <a className="button" href="#contact">
              {gymConfig.hero.trialCta} <span aria-hidden="true">↗</span>
            </a>
            <ContactAction
              href={contactLinks.whatsapp}
              className="button-secondary"
            >
              {gymConfig.hero.whatsappCta} <span aria-hidden="true">↗</span>
            </ContactAction>
            <CallButton />
          </div>
          <p className="hero-note">{gymConfig.hero.trialNote}</p>
          {!contactLinks.whatsapp && (
            <p className="hero-note">{gymConfig.hero.contactUnavailable}</p>
          )}
        </div>
      </HeroEntrance>
    </section>
  );
}
