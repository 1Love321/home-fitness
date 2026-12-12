/**
 * Expanded Dumbbell built-in exercise catalog entries (Freeletics-style roadmap).
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-db-pullover',
    name: 'Dumbbell Floor Pullover',
    muscleGroup: 'Lats • Chest • Serratus',
    muscleGroups: ['upper'],
    durations: [15, 20],
    requiredEquipment: ['dumbbells', 'floor'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 1,
      label: '1x 5kg Dumbbell • Floor / Mat',
    },
    animationType: 'db-pullover',
    active: true,
    steps: [
      'Lie on your back with knees bent and feet planted flat, holding one 5kg dumbbell with both hands straight over your chest.',
      'Brace your ribs down and lower the dumbbell in a smooth arc behind your head with a soft bend in your elbows until your hands hover just above the floor.',
      'Exhale and pull the dumbbell back over your chest using your lats and upper chest without flaring your lower back.',
    ],
    tip: 'Keep your lower back gently pressed toward the mat as your arms reach overhead to maximize lat engagement.',
  },
];
