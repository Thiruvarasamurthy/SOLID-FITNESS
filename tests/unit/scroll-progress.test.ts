import { describe, expect, it } from 'vitest';
import { boundedProgress, revealedWordCount } from '@/lib/scroll-progress';
import { gymConfig } from '@/content/gym-config';

describe('statement reveal progress math', () => {
  it('clamps invalid and out-of-range progress', () => {
    expect(boundedProgress(NaN)).toBe(0);
    expect(boundedProgress(-1)).toBe(0);
    expect(boundedProgress(3)).toBe(1);
  });
  it('bounds word emphasis without removing text', () => {
    expect(revealedWordCount(0, 4)).toBe(0);
    expect(revealedWordCount(0.5, 4)).toBe(2);
    expect(revealedWordCount(2, 4)).toBe(4);
  });
  it('does not insert an unapproved statement or programs', () => {
    expect(gymConfig.statement).toBeNull();
    expect(gymConfig.programs).toEqual([]);
  });
});

// SSR checks exercise the actual components without claiming browser interaction.
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StatementReveal } from '@/components/motion/statement-reveal';

describe('statement server fallback', () => {  it('renders a supplied statement fully readable before effects execute', () => {
    const html = renderToStaticMarkup(
      createElement(StatementReveal, { text: 'Statement test fixture' }),
    );
    expect(html).toContain('class="sr-only">Statement test fixture');
    expect(html.match(/data-word=/g)).toHaveLength(3);
    expect(html).not.toContain('opacity:0');
    expect(html).not.toContain('visibility:hidden');
  });
});
