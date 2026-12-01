'use client';

import Image from 'next/image';
import {
  useEffect,
  useState,
  type CSSProperties,
} from 'react';
import { motion } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';
import { backgrounds } from '@/content/backgrounds';

const SWITCH_DELAY_MS = 250;

export function BackgroundStage() {
  const [mounted, setMounted] = useState<ReadonlySet<string>>(
    () => new Set(['home']),
  );
  const [active, setActive] = useState('home');
  const [capabilities, setCapabilities] = useState<{
    desktop: boolean;
    finePointer: boolean;
    motionAllowed: boolean;
  }>({ desktop: false, finePointer: false, motionAllowed: true });

  const scroll = useScroll();
  const translateY = useTransform(
    scroll.scrollYProgress,
    [0, 1],
    ['0%', '3vh'],
  );

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqPointer = window.matchMedia('(pointer: fine)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Media-query change events cover viewport resizes; no resize listener needed.
    const checkCapabilities = () => {
      setCapabilities({
        desktop: mqDesktop.matches,
        finePointer: mqPointer.matches,
        motionAllowed: !mqMotion.matches,
      });
    };
    checkCapabilities();
    mqDesktop.addEventListener('change', checkCapabilities);
    mqPointer.addEventListener('change', checkCapabilities);
    mqMotion.addEventListener('change', checkCapabilities);
    return () => {
      mqDesktop.removeEventListener('change', checkCapabilities);
      mqPointer.removeEventListener('change', checkCapabilities);
      mqMotion.removeEventListener('change', checkCapabilities);
    };
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections =
      document.querySelectorAll<HTMLElement>('[data-bg-section]');
    // Percentage margins track the viewport, so observers never need rebuilding.
    const near = new IntersectionObserver(
      (entries) => {
        const arriving = entries.filter((entry) => entry.isIntersecting);
        if (!arriving.length) return;
        setMounted(
          (previous) =>
            new Set([
              ...previous,
              ...arriving.map(({ target }) =>
                target.getAttribute('data-bg-section')!,
              ),
            ]),
        );
        arriving.forEach(({ target }) => near.unobserve(target));
      },
      { rootMargin: '150% 0px' },
    );
    // Switch only after a section has held the viewport middle briefly, so
    // scrolling quickly past short sections never flickers through images.
    let pending: ReturnType<typeof setTimeout> | undefined;
    const middle = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          const next = target.getAttribute('data-bg-section')!;
          clearTimeout(pending);
          pending = setTimeout(() => setActive(next), SWITCH_DELAY_MS);
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    sections.forEach((section) => {
      near.observe(section);
      middle.observe(section);
    });
    return () => {
      clearTimeout(pending);
      near.disconnect();
      middle.disconnect();
    };
  }, []);

  const shouldParallax =
    capabilities.desktop &&
    capabilities.finePointer &&
    capabilities.motionAllowed;

  return (
    <div className="background-stage" aria-hidden="true" data-active={active}>
      {backgrounds
        .filter(({ section }) => mounted.has(section))
        .map((image) => {
          const isActive = active === image.section;
          const showParallax = shouldParallax && isActive;
          return (
            <motion.div
              key={image.key}
              style={{
                position: 'absolute',
                inset: 0,
                ...(showParallax && { y: translateY }),
                willChange: showParallax ? 'transform' : undefined,
              }}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="100vw"
                quality={70}
                preload={image.key === 'hero'}
                loading={image.key === 'hero' ? undefined : 'eager'}
                data-active={isActive}
                style={{
                  '--bg-position': image.position,
                  '--bg-mobile-position': image.mobilePosition,
                } as CSSProperties & Record<string, string>}
              />
            </motion.div>
          );
        })}
    </div>
  );
}
