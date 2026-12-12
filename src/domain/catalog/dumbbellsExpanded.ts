/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-side-lunge',
    name: 'Dumbbell Side Lunges',
    muscleGroup: 'Adductors • Glutes • Quads',
    muscleGroups: ['lower'],
    durations: [15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Lateral Stance',
    },
    animationType: 'side-lunge',
    active: true,
    steps: [
      'Take a wide lateral stance with both feet pointing forward and hold the dumbbells cleanly in front of your thighs with shoulders set back.',
      'Shift your hips back and sideways over your working leg, bending that knee while keeping your opposite trailing leg straight.',
      'Frame the lunging thigh lightly with the dumbbells while keeping your chest lifted, then drive strongly off the bent leg back to center.',
    ],
    tip: 'Keep both feet flat on the floor and sit your hip back into the working glute rather than letting your knee shoot past your toes.',
  },
];
