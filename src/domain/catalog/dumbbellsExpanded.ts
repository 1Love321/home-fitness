/**
 * Expanded Dumbbell built-in exercise catalog entries (Freeletics-style roadmap).
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-upright-row',
    name: 'Dumbbell Upright Rows',
    muscleGroup: 'Side Delts • Upper Traps',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Standing',
    },
    animationType: 'upright-row',
    active: true,
    steps: [
      'Stand tall holding both 5kg dumbbells in front of your thighs with palms facing your body.',
      'Lead with your elbows and pull the dumbbells straight up close to your torso until your elbows reach shoulder height.',
      'Pause briefly at upper-chest height, then lower the dumbbells back down smoothly under control.',
    ],
    tip: 'Keep the dumbbells close to your body and stop your elbows at shoulder height to keep your shoulders comfortable.',
  },
];
