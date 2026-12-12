/**
 * Expanded Dumbbell built-in exercise catalog entries (Freeletics-style roadmap).
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-db-shrug',
    name: 'Dumbbell Shrugs',
    muscleGroup: 'Upper Traps • Neck Support',
    muscleGroups: ['upper'],
    durations: [15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Standing',
    },
    animationType: 'db-shrug',
    active: true,
    steps: [
      'Stand tall with feet hip-width apart and hold both 5kg dumbbells straight down at your sides, palms facing inward.',
      'Elevate your shoulders straight up toward your ears without bending your elbows or rolling your shoulders forward.',
      'Hold the top trap squeeze for a full beat, then lower your shoulders all the way down with control.',
    ],
    tip: 'Move strictly straight up and straight down—skip circular shoulder rolls to keep tension cleanly on the upper traps.',
  },
];
