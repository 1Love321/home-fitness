/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-split-squat',
    name: 'Dumbbell Split Squats',
    muscleGroup: 'Quads • Glutes • Hip Stability',
    muscleGroups: ['lower'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Split Stance',
    },
    animationType: 'split-squat',
    active: true,
    steps: [
      'Set up in a stationary split stance with your front foot flat, back heel lifted, and dumbbells hanging straight down at your sides.',
      'Drop your hips straight down like an elevator until both knees approach 90° and your back knee hovers cleanly above the floor.',
      'Drive straight up through your front heel to extend both legs without shifting your feet; switch legs halfway through the interval.',
    ],
    tip: 'Keep 70–80% of your weight over your front foot and maintain a tall, stacked torso from top to bottom.',
  },
];
