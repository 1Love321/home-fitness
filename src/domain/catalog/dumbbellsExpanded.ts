/**
 * Expanded Dumbbell built-in exercise catalog entries (Freeletics-style roadmap).
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-tricep-kickback',
    name: 'Dumbbell Tricep Kickbacks',
    muscleGroup: 'Triceps • Rear Delts',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Standing Hinge',
    },
    animationType: 'tricep-kickback',
    active: true,
    steps: [
      'Hinge forward from your hips with a flat back and draw both elbows up tight beside your ribs, forearms hanging straight down.',
      'Keeping your upper arms completely still, extend both forearms smoothly straight back until your arms lock out.',
      'Squeeze your triceps at the top, then bend your elbows with control back to 90 degrees.',
    ],
    tip: 'Pin your upper arms parallel to your torso—only your elbows should hinge so the triceps do all the work.',
  },
];
