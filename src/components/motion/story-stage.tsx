'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { useScroll } from 'framer-motion';
import { canPinStory, storyIndex } from '@/lib/scroll-story';

type StoryPanel = { id: string; label: string; content: ReactNode };

export function StoryStage({
  panels,
  heading,
}: {
  panels: StoryPanel[];
  heading: string;
}) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const enhanced = useRef(false);
  const reduced = useRef(true);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const root = section.current;
    const target = track.current;
    if (!root || !target) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const measure = () => {
      reduced.current = preference.matches;
      const panelNodes = [
        ...target.querySelectorAll<HTMLElement>('.story-panel'),
      ];
      panelNodes.forEach((node) => {
        node.style.minHeight = '0';
      });
      const height = Math.max(
        560,
        ...panelNodes.map((node) => node.scrollHeight),
        target.querySelector<HTMLElement>('.story-nav')?.scrollHeight ?? 0,
      );
      panelNodes.forEach((node) => {
        node.style.removeProperty('min-height');
      });
      const enabled =
        !preference.matches &&
        height <= 560 &&
        canPinStory(innerWidth, innerHeight, height);
      // Select the focused panel in the same React batch that enables pinning.
      // Otherwise resize/hydration can make its controls inert before scroll runs.
      if (enabled) {
        const focusedIndex = panelNodes.findIndex((node) =>
          node.contains(document.activeElement),
        );
        if (focusedIndex !== -1) setActive(focusedIndex);
      }
      enhanced.current = enabled;
      setPinned(enabled);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    const resize = new ResizeObserver(schedule);
    target
      .querySelectorAll('.story-panel, .story-nav')
      .forEach((node) => resize.observe(node));
    const unsubscribe = scrollYProgress.on('change', (progress) => {
      // Never let scrolling hide a keyboard-focused radio, CTA or navigation
      // choice. Mouse clicks leave focus without :focus-visible, so scrolling
      // continues to advance panels after a pointer interaction.
      const focused = document.activeElement;
      const keyboardFocusInside =
        focused instanceof HTMLElement &&
        root.contains(focused) &&
        focused.matches(':focus-visible');
      if (enhanced.current && !keyboardFocusInside)
        setActive(storyIndex(progress, panels.length));
    });
    schedule();
    window.addEventListener('resize', schedule);
    preference.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      unsubscribe();
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', schedule);
    };
  }, [panels.length, scrollYProgress]);

  return (
    <section
      ref={section}
      className="scroll-story" data-bg-section="story"
      aria-labelledby="story-title"
    >
      <h2 id="story-title">{heading}</h2>
      <div
        ref={track}
        className="story-track"
        data-pinned={pinned}
        style={{ '--story-count': panels.length } as CSSProperties}
      >
        <div className="story-stage">
          <nav className="story-nav" aria-label={heading}>
            {panels.map((panel, index) => (
              <a
                key={panel.id}
                href={`#${panel.id}`}
                aria-current={pinned && active === index ? 'step' : undefined}
                onClick={(event) => {
                  if (!pinned) return;
                  event.preventDefault();
                  setActive(index);
                }}
              >
                {panel.label}
              </a>
            ))}
          </nav>
          <div className="story-panels">
            {panels.map((panel, index) => (
              <section
                key={panel.id}
                id={panel.id}
                className="story-panel"
                data-active={active === index}
                aria-label={panel.label}
                inert={pinned && active !== index ? true : undefined}
              >
                {panel.content}
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
