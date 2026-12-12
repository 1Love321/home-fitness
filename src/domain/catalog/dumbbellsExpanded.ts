/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-calf-raise',
    name: 'Dumbbell Calf Raises',
    muscleGroup: 'Calves • Ankle Stability',
    muscleGroups: ['lower'],
    durations: [15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 7.5,
      count: 2,
      label: '2x 7.5kg Dumbbells • Standing',
    },
    animationType: 'calf-raise',
    active: true,
    steps: [
      'Stand tall with feet hip-width apart and toes pointing straight ahead, holding both dumbbells cleanly at your sides.',
      'Press through the balls of both feet to lift your heels as high as possible, keeping your knees straight and ankles aligned.',
      'Pause briefly at the top to squeeze your calves, then lower your heels back to the floor over a controlled 2-second count.',
    ],
    tip: 'Drive straight up through your big-toe mound rather than letting your ankles roll outward at the top.',
  },
];
