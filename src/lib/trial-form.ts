import { gymConfig } from '@/content/gym-config';
import { fillTemplate } from '@/lib/format';
import { durationLabel } from '@/lib/plans';

export type TrialValues = {
  name: string;
  mobile: string;
  preferredTime: string;
  plan: string;
};
export type TrialErrors = Partial<Record<keyof TrialValues, string>>;

/** Remove separators and one domestic trunk 0, e.g. 079042 69276 → 7904269276. */
export function normalizeMobile(value: string): string {
  const compact = value.replace(/[\s().-]/g, '');
  return /^0[1-9]/.test(compact) ? compact.slice(1) : compact;
}

export function validateTrial(values: TrialValues): TrialErrors {
  const errors: TrialErrors = {};
  const messages = gymConfig.trial.errors;
  if (!values.name.trim() || values.name.trim().length > 80)
    errors.name = messages.name;
  if (!/^\+?[1-9]\d{7,14}$/.test(normalizeMobile(values.mobile)))
    errors.mobile = messages.mobile;
  if (values.preferredTime.trim().length > 120)
    errors.preferredTime = messages.preferredTime;
  if (values.plan && !gymConfig.plans.some((plan) => plan.id === values.plan))
    errors.plan = messages.plan;
  return errors;
}

export function createTrialMessage(values: TrialValues): string | null {
  if (Object.keys(validateTrial(values)).length) return null;
  const plan = gymConfig.plans.find((plan) => plan.id === values.plan);
  const labels = gymConfig.trial.messageLabels;
  return [
    fillTemplate(gymConfig.contact.trialMessage, {
      name: gymConfig.identity.name,
      branch: gymConfig.identity.branch,
    }),
    `${labels.name}: ${values.name.trim()}`,
    `${labels.mobile}: ${normalizeMobile(values.mobile)}`,
    values.preferredTime.trim()
      ? `${labels.preferredTime}: ${values.preferredTime.trim()}`
      : null,
    plan ? `${labels.plan}: ${durationLabel(plan.months)}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}
