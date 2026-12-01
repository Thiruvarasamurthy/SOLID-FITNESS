import { gymConfig } from '@/content/gym-config';
import { isPreview } from '@/lib/preview';

// Approval covers the person's identity, role, photograph and permission to publish.
export const approvedTrainers = gymConfig.trainers.filter(
  (trainer) => trainer.approved === true,
);
export const showTrainers = approvedTrainers.length > 0 || isPreview;
