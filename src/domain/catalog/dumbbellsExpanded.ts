/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-renegade-row',
    name: 'Dumbbell Renegade Rows',
    muscleGroup: 'Back • Core Anti-Rotation',
    muscleGroups: ['upper', 'abs'],
    durations: [15, 20],
    requiredEquipment: ['dumbbells', 'floor'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • High Plank',
    },
    animationType: 'renegade-row',
    active: true,
    steps: [
      'Start in a strong high plank gripping both dumbbells directly beneath your shoulders, with feet set slightly wider than hip-width for stability.',
      'Press firmly into the supporting dumbbell and brace your abs and glutes to lock your hips parallel to the floor.',
      'Row one dumbbell smoothly toward your hip, lower it back to the floor with control, and alternate sides without letting your hips twist.',
    ],
    tip: 'Widen your stance and actively push the supporting hand into the floor to eliminate hip sway.',
  },
];
