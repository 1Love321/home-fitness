/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-sumo-squat',
    name: 'Dumbbell Sumo Squats',
    muscleGroup: 'Inner Thighs • Glutes • Quads',
    muscleGroups: ['lower'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 7.5,
      count: 1,
      label: '1x 7.5kg Dumbbell • Wide Stance',
    },
    animationType: 'sumo-squat',
    active: true,
    steps: [
      'Take a wide sumo stance with toes angled out 30–45° and hold one dumbbell with both hands hanging straight down in front of your hips.',
      'Keep your chest tall and shoulders pulled back as you lower your hips straight down, pressing your knees out in line with your toes.',
      'Drive up through your heels and squeeze your inner thighs and glutes strongly at the top of each rep.',
    ],
    tip: 'Keep the dumbbell tracking vertically between your thighs rather than leaning forward over your toes.',
  },
];
