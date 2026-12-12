/**
 * Expanded Dumbbell built-in exercise catalog entries (Freeletics-style roadmap).
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-rear-delt-fly',
    name: 'Dumbbell Rear Delt Fly (Bent-Over)',
    muscleGroup: 'Rear Delts • Upper Back',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Standing Hinge',
    },
    animationType: 'rear-delt-fly',
    active: true,
    steps: [
      'Hinge forward from your hips with a flat back and soft knees, letting both 5kg dumbbells hang beneath your chest with palms facing each other.',
      'Maintaining a slight bend in your elbows, raise both arms wide out to your sides until they align with your shoulders.',
      'Pause briefly to squeeze your shoulder blades together, then lower the dumbbells back down under control.',
    ],
    tip: 'Keep your neck neutral and avoid swinging your torso—lead the lift with the backs of your hands and rear delts.',
  },
];
