import { gymConfig } from '@/content/gym-config';
import { Reveal } from '@/components/motion/reveal';
import { createPlanWhatsAppLink } from '@/lib/contact-links';
import { formatRupees } from '@/lib/format';
import { durationLabel } from '@/lib/plans';
import { PlanEnquiryLink } from '@/components/ui/plan-enquiry-link';

export function Pricing() {
  return (
    <section
      id="pricing"
      data-bg-section="pricing"
      className="pricing"
      aria-labelledby="pricing-title"
      tabIndex={-1}
    >
      <Reveal as="h2" id="pricing-title">
        {gymConfig.pricing.heading}
      </Reveal>
      <div className="pricing-grid">
        {gymConfig.plans.map((plan, index) => {
          const whatsapp = createPlanWhatsAppLink(plan.months);
          return (
            <Reveal
              as="article"
              delay={index * 0.02}
              key={plan.id}
              className={`plan-card${index % 2 === 0 ? ' plan-card-light' : ''}`}
              labelledBy={`${plan.id}-title`}
            >
              <h3 id={`${plan.id}-title`}>{durationLabel(plan.months)}</h3>
              <p className="plan-price">{formatRupees(plan.price)}</p>
              <ul className="plan-facts">
                <li>
                  <span aria-hidden="true">✓</span> {gymConfig.story.total}
                </li>
              </ul>
              <PlanEnquiryLink planId={plan.id}>
                {gymConfig.story.enquire}
                <span className="sr-only"> — {durationLabel(plan.months)}</span>
              </PlanEnquiryLink>
              {whatsapp && (
                <a className="plan-whatsapp" href={whatsapp}>
                  {gymConfig.closing.whatsapp}
                  <span className="sr-only">
                    {' '}
                    — {durationLabel(plan.months)}
                  </span>
                </a>
              )}
            </Reveal>
          );
        })}
      </div>
      <p className="pricing-note">{gymConfig.pricing.note}</p>
    </section>
  );
}
