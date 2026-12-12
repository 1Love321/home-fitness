/**
 * Expanded Bodyweight & Floor / Mat Exercise Catalog (Roadmap Section 2).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-wide-pushup',
    name: 'Wide Pushups',
    muscleGroup: 'Outer Chest • Front Delts',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: {
      kind: 'bodyweight',
      label: 'Bodyweight • Floor / Mat',
    },
    animationType: 'wide-pushup',
    active: true,
    steps: [
      'Set up in a strong high plank with your hands planted noticeably wider than shoulder-width and fingers turned slightly outward.',
      'Brace your abs and glutes to hold a rigid plank line as you bend your elbows wide to lower your chest smoothly toward the mat.',
      'Press through the heels of both palms to drive back to straight arms while squeezing your outer chest together at the top.',
    ],
    tip: 'Keep your shoulders pulled down away from your ears so your pecs do the pressing instead of your upper traps.',
  },
];
