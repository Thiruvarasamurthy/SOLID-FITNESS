type BackgroundKey = 'hero' | 'plans' | 'questions' | 'closing';
type BackgroundSection = 'home' | 'pricing' | 'faq' | 'closing';

function background(key: BackgroundKey, section: BackgroundSection) {
  return {
    key,
    src: `/images/bg/${key}.webp`,
    width: 1672,
    height: 941,
    kind: 'ai-generated',
    position: 'right center',
    mobilePosition: '75% center',
    section,
  } as const;
}

export const backgrounds = [
  // Few, long stretches: FAQ + Contact share one image; Location, the closing
  // CTA and the footer share the last, so the bottom of the page stays calm.
  background('hero', 'home'),
  background('plans', 'pricing'),
  background('questions', 'faq'),
  background('closing', 'closing'),
] as const;
