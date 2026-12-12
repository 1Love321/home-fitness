/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-db-front-squat',
    name: 'Dumbbell Front Squats',
    muscleGroup: 'Quads • Core • Upper Back',
    muscleGroups: ['lower'],
    durations: [15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 7.5,
      count: 2,
      label: '2x 7.5kg Dumbbells • Front Rack',
    },
    animationType: 'db-front-squat',
    active: true,
    steps: [
      'Rack both dumbbells cleanly on the front of your shoulders with elbows lifted forward and your upper back braced tall.',
      'Set your feet shoulder-width apart, brace your abs, and squat down with a vertical torso until thighs reach parallel.',
      'Drive strongly through your mid-foot to stand tall while keeping your elbows high so the dumbbells stay locked on your shoulders.',
    ],
    tip: 'Keep your elbows lifted throughout the descent to prevent your chest from tipping forward.',
  },
];
