/**
 * Expanded Dumbbell built-in exercise catalog entries (Freeletics-style roadmap).
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-floor-fly',
    name: 'Dumbbell Floor Chest Fly',
    muscleGroup: 'Chest • Anterior Delts',
    muscleGroups: ['upper'],
    durations: [15, 20],
    requiredEquipment: ['dumbbells', 'floor'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Floor / Mat',
    },
    animationType: 'floor-fly',
    active: true,
    steps: [
      'Lie flat on your back with knees bent, feet planted flat on the floor, and hold both 5kg dumbbells directly over your chest with palms facing each other.',
      'Maintaining a soft bend in your elbows, open both arms wide in a smooth arc until your upper arms lightly kiss the floor.',
      'Exhale and hug the dumbbells back together over your chest, squeezing your pecs at the top.',
    ],
    tip: 'Keep the same slight elbow angle throughout—imagine hugging a large tree rather than turning the move into a press.',
  },
];
