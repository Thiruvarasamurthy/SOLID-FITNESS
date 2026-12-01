import { cacheLife } from 'next/cache';
import { BrandLogo } from '@/components/ui/brand-logo';
import { gymConfig } from '@/content/gym-config';
import { showTraining } from '@/lib/training';
import { showTrainers } from '@/lib/trainers';
import { showGallery } from '@/lib/gallery';
import { showTestimonials } from '@/lib/testimonials';
import { contactLinks } from '@/lib/contact-links';
import { httpsUrl } from '@/lib/format';
import { isPreview } from '@/lib/preview';
import { ContactAction } from '@/components/ui/contact-action';
import { CallButton } from '@/components/ui/call-button';

// Cached in the static shell and refreshed daily, instead of rendering per request.
async function Copyright() {
  'use cache';
  cacheLife('days');
  return (
    <>
      © {new Date().getFullYear()} {gymConfig.identity.name}
    </>
  );
}

export function Footer() {
  const links = [
    { label: gymConfig.footer.home, href: '#home', show: true },
    { label: gymConfig.training.heading, href: '#classes', show: showTraining },
    {
      label: gymConfig.gallerySection.heading,
      href: '#gallery',
      show: showGallery,
    },
    {
      label: gymConfig.trainersSection.heading,
      href: '#trainers',
      show: showTrainers,
    },
    {
      label: gymConfig.testimonialsSection.heading,
      href: '#testimonials',
      show: showTestimonials,
    },
    { label: gymConfig.story.plans, href: '#pricing', show: true },
    {
      label: gymConfig.footer.faq,
      href: '#faq',
      show: gymConfig.faq.some(
        (item) => item.status === 'confirmed' || isPreview,
      ),
    },
    { label: gymConfig.footer.contactLink, href: '#contact', show: true },
    { label: gymConfig.footer.visit, href: '#location', show: true },
  ].filter((link) => link.show);
  const instagram = httpsUrl(gymConfig.social.instagramUrl);
  const instagramUrl =
    instagram &&
    ['instagram.com', 'www.instagram.com'].includes(new URL(instagram).hostname)
      ? instagram
      : null;
  return (
    <footer className="site-footer" data-bg-section="closing">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandLogo className="footer-brand" />
            <p>
              {gymConfig.identity.branch} / {gymConfig.identity.city}
            </p>
            <address>{gymConfig.address}</address>
          </div>
          <nav aria-label={gymConfig.footer.explore} className="footer-links">
            <h2>{gymConfig.footer.explore}</h2>
            {links.map((link) => (
              <a key={link.href} href={`/${link.href}`}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="footer-contact">
            <h2>{gymConfig.footer.contact}</h2>
            <div className="contact-actions">
              <CallButton />
              <ContactAction href={contactLinks.whatsapp}>
                {gymConfig.footer.whatsapp}
              </ContactAction>
            </div>
            {instagramUrl && (
              <a className="footer-text-link" href={instagramUrl}>
                {gymConfig.footer.instagram}
              </a>
            )}
            <a className="footer-text-link" href="/privacy">
              {gymConfig.footer.privacy}
            </a>
          </div>
        </div>
        <p className="footer-copyright">
          <Copyright />
        </p>
      </div>
    </footer>
  );
}
