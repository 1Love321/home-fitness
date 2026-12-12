/**
 * Expanded Dumbbell built-in exercise catalog entries (Freeletics-style roadmap).
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-db-push-press',
    name: 'Dumbbell Push Press',
    muscleGroup: 'Shoulders • Triceps • Leg Drive',
    muscleGroups: ['upper', 'lower'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Standing',
    },
    animationType: 'db-push-press',
    active: true,
    steps: [
      'Stand tall with feet hip-width apart and rack both 5kg dumbbells at shoulder height, elbows slightly forward.',
      'Dip smoothly into a shallow quarter-squat while keeping your torso upright and heels planted.',
      'Drive explosively through your legs to press both dumbbells overhead to lockout, then lower back to your shoulders with control.',
    ],
    tip: 'Keep the dip vertical—think of dropping straight down and driving straight up rather than hinging forward.',
  },
];
