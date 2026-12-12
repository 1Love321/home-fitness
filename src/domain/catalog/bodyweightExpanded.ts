/**
 * Expanded Bodyweight & Floor / Mat Exercise Catalog (Roadmap Section 2).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-knee-pushup',
    name: 'Knee Pushups',
    muscleGroup: 'Chest • Triceps (Scaled)',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: {
      kind: 'bodyweight',
      label: 'Bodyweight • Floor / Mat',
    },
    animationType: 'knee-pushup',
    active: true,
    steps: [
      'Start on your knees with hands planted just outside shoulder-width and your body forming a straight diagonal line from head to knees.',
      'Brace your abs and glutes, then bend your elbows at roughly 45° to lower your chest smoothly toward the mat.',
      'Press forcefully through your palms to return to straight arms without letting your lower back sag.',
    ],
    tip: 'Keep your hips tucked in line with your ribs rather than sticking your glutes back toward your heels.',
  },
];
