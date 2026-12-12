/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-goblet-squat',
    name: 'Dumbbell Goblet Squats',
    muscleGroup: 'Quads • Glutes • Upright Core',
    muscleGroups: ['lower'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 7.5,
      count: 1,
      label: '1x 7.5kg Dumbbell • Chest Hold',
    },
    animationType: 'goblet-squat',
    active: true,
    steps: [
      'Hold a single dumbbell vertically against your upper chest with both hands cupped under the top head and elbows tucked close.',
      'Set your feet just outside hip-width with toes slightly turned out, brace your core, and sit your hips down between your knees while keeping your chest tall.',
      'Drive through your mid-foot and heels to stand tall, squeezing your glutes at the top without rounding your lower back.',
    ],
    tip: 'Keep the dumbbell close to your sternum and let your elbows track inside your knees at the bottom.',
  },
];
