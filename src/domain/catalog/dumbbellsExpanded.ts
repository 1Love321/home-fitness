/**
 * Expanded Dumbbell built-in exercise catalog entries (Freeletics-style roadmap).
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-hammer-curl',
    name: 'Dumbbell Hammer Curls',
    muscleGroup: 'Brachialis • Biceps • Forearms',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Standing',
    },
    animationType: 'hammer-curl',
    active: true,
    steps: [
      'Stand tall holding both 5kg dumbbells at your sides with a neutral thumbs-forward grip.',
      'Pin your elbows close to your ribs and curl both dumbbells smoothly up toward your shoulders without rotating your wrists.',
      'Squeeze your forearms and biceps at the top, then lower under control back to full extension.',
    ],
    tip: 'Keep your thumbs pointing up throughout the entire rep to load the brachialis and forearms.',
  },
];
