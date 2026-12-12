/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-forward-lunge',
    name: 'Dumbbell Forward Lunges',
    muscleGroup: 'Quads • Glutes • Deceleration',
    muscleGroups: ['lower'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Standing',
    },
    animationType: 'forward-lunge',
    active: true,
    steps: [
      'Stand tall holding both dumbbells at your sides with shoulders set back and core braced.',
      'Step one foot forward, plant your full foot, and lower smoothly until both knees bend to about 90° while keeping your torso upright.',
      'Push explosively through your front heel and mid-foot to return to standing, then alternate legs on each rep.',
    ],
    tip: 'Control the forward deceleration through your front glute and quad rather than letting your front knee collapse inward.',
  },
];
