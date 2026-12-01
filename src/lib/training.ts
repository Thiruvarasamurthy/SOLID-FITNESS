import { gymConfig } from '@/content/gym-config';
import { isPreview } from '@/lib/preview';

// Share the same visibility rule between the section and both navigation layouts.
export const showTraining = gymConfig.programs.length > 0 || isPreview;
