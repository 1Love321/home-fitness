/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-db-thruster',
    name: 'Dumbbell Thrusters',
    muscleGroup: 'Quads • Glutes • Shoulders',
    muscleGroups: ['lower', 'upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Squat to Press',
    },
    animationType: 'db-thruster',
    active: true,
    steps: [
      'Hold both dumbbells racked cleanly at shoulder height with elbows slightly forward and feet shoulder-width apart.',
      'Lower into a controlled front squat with your chest tall until thighs approach parallel.',
      'Drive explosively out of the bottom through your legs and use that momentum to press both dumbbells straight overhead to full lockout, then smoothly return to the rack.',
    ],
    tip: 'Link the squat drive and overhead press into one fluid breath so your legs power the first half of the press.',
  },
];
