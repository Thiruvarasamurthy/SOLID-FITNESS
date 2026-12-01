import { gymConfig } from '@/content/gym-config';

export function durationLabel(months: number): string {
  return `${months} ${months === 1 ? gymConfig.story.month : gymConfig.story.months}`;
}
