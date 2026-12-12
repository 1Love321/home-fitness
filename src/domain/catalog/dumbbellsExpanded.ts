/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-skull-crusher',
    name: 'Dumbbell Floor Skull Crushers',
    muscleGroup: 'Triceps (Long Head)',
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
    animationType: 'skull-crusher',
    active: true,
    steps: [
      'Lie flat on your back with knees bent, feet planted flat on the floor, and dumbbells pressed straight over your shoulders with palms facing each other.',
      'Lock your upper arms vertical and hinge only at the elbows to lower the dumbbells with control beside your temples.',
      'Press through your triceps to extend both forearms straight back to the top without letting your elbows flare wide.',
    ],
    tip: 'Keep your upper arms pinned like pillars so every rep isolates the long head of the triceps.',
  },
];
