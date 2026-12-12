/**
 * Expanded Bodyweight & Floor / Mat Exercise Catalog (Roadmap Section 2).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-diamond-pushup',
    name: 'Diamond Pushups',
    muscleGroup: 'Triceps • Inner Chest',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: {
      kind: 'bodyweight',
      label: 'Bodyweight • Floor / Mat',
    },
    animationType: 'diamond-pushup',
    active: true,
    steps: [
      'Set up in a high plank with thumbs and index fingers touching beneath your sternum to form a tight diamond shape.',
      'Brace your core and glutes to hold a rigid plank line, then bend your elbows smoothly back along your ribs to lower your chest toward your hands.',
      'Press forcefully through your palms to lock out your triceps at the top without letting your elbows flare wide.',
    ],
    tip: 'Keep your elbows tucked close to your torso to maximize triceps tension and protect your shoulders.',
  },
];
