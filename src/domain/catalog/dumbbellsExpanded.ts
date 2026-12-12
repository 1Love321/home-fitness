/**
 * Expanded Dumbbell built-in exercise catalog entries (Freeletics-style roadmap).
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-arnold-press',
    name: 'Dumbbell Arnold Press',
    muscleGroup: 'Shoulders • Front/Side Delts',
    muscleGroups: ['upper'],
    durations: [15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Standing',
    },
    animationType: 'arnold-press',
    active: true,
    steps: [
      'Stand tall with core braced and hold both 5kg dumbbells in front of your upper chest, palms facing you.',
      'Open your elbows out to the sides as you rotate your palms forward and press both dumbbells smoothly overhead.',
      'Reverse the motion with control, rotating palms back toward your chest as you lower to the start.',
    ],
    tip: 'Keep your ribs stacked over your pelvis—avoid arching your lower back as the dumbbells press overhead.',
  },
];
