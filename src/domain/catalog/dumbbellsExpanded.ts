/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-single-arm-row',
    name: 'Single-Arm Dumbbell Row (Staggered)',
    muscleGroup: 'Lats • Mid-Back • Core',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 7.5,
      count: 1,
      label: '1x 7.5kg Dumbbell • Staggered Stance',
    },
    animationType: 'single-arm-row',
    active: true,
    steps: [
      'Take a staggered split stance with your front foot planted flat, hinge your torso to a 45° angle, and brace your free forearm lightly on your front thigh.',
      'Let the dumbbell hang straight beneath your shoulder with a neutral grip, keeping your hips and shoulders square to the floor.',
      'Drive your elbow back toward your hip to squeeze your lat and mid-back, pause briefly, then lower with full control; switch sides halfway.',
    ],
    tip: 'Resist rotating your torso as you pull so your anti-rotation core works alongside your lats.',
  },
];
