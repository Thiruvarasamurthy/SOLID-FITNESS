'use client';

import Link from 'next/link';
import { BrandLogo } from '@/components/ui/brand-logo';
import { useRef, useState } from 'react';
import { CallButton } from '@/components/ui/call-button';
import { gymConfig, type NavigationItem } from '@/content/gym-config';
import { showTraining } from '@/lib/training';
import { showTrainers } from '@/lib/trainers';
import { showGallery } from '@/lib/gallery';
import { showTestimonials } from '@/lib/testimonials';

const visible: Record<NavigationItem['id'], boolean> = {
  training: showTraining,
  plans: true,
  trainers: showTrainers,
  facility: showGallery,
  stories: showTestimonials,
  visit: true,
};
const navigation = gymConfig.navigation.filter((item) => visible[item.id]);
const copy = gymConfig.navigationLabels;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="container nav-row">
        <Link
          href="/#main"
          className="brand"
          aria-label={`${gymConfig.identity.name} ${copy.home}`}
        >
          <span className="brand-identity">
            <BrandLogo eager />
            <small>
              {gymConfig.identity.branch} / {gymConfig.identity.city}
            </small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label={copy.primary}>
          {navigation.map((item) => (
            <Link key={item.id} href={`/${item.href}`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <CallButton className="navbar-call" />
        <Link className="button trial-button" href="/#contact">
          {copy.trial} <span aria-hidden="true">↗</span>
        </Link>
        <button
          ref={trigger}
          className="menu-button"
          aria-expanded={open}
          aria-controls={open ? 'mobile-navigation' : undefined}
          onClick={() => setOpen(!open)}
        >
          {open ? copy.close : copy.menu}{' '}
          <span aria-hidden="true">{open ? '−' : '+'}</span>
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav container"
          aria-label={copy.mobile}
        >
          <p>{copy.explore}</p>
          <CallButton />
          {navigation.map((item, index) => (
            <Link
              key={item.id}
              href={`/${item.href}`}
              className="mobile-nav-link"
              onClick={() => setOpen(false)}
            >
              <small>{String(index + 1).padStart(2, '0')}</small>
              {item.label}
              <small aria-hidden="true">↗</small>
            </Link>
          ))}
          <Link
            className="button"
            href="/#contact"
            onClick={() => setOpen(false)}
          >
            {copy.trial} <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      )}
    </header>
  );
}
