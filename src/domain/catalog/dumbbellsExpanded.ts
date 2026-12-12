/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-woodchopper',
    name: 'Dumbbell Woodchoppers',
    muscleGroup: 'Obliques • Rotational Core',
    muscleGroups: ['abs', 'upper'],
    durations: [15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 1,
      label: '1x 5kg Dumbbell • Rotational Chop',
    },
    animationType: 'woodchopper',
    active: true,
    steps: [
      'Stand slightly wider than hip-width holding one dumbbell with both hands outside your lower hip in a soft quarter-squat.',
      'Brace your core and sweep the dumbbell diagonally across your torso and up past your opposite shoulder as you rotate through your obliques and extend your legs.',
      'Control the return back down to the starting hip without letting your lower back arch; switch chop directions halfway through the interval.',
    ],
    tip: 'Drive the diagonal sweep from your hips and obliques while keeping your arms long with a soft elbow bend.',
  },
];
