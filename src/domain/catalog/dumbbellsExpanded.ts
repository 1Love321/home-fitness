/**
 * Expanded Dumbbell Exercise Catalog (Roadmap Section 1).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_DUMBBELL_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-single-leg-rdl',
    name: 'Single-Leg Dumbbell RDL',
    muscleGroup: 'Hamstrings • Glutes • Balance',
    muscleGroups: ['lower'],
    durations: [15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Single-Leg Hinge',
    },
    animationType: 'single-leg-rdl',
    active: true,
    steps: [
      'Stand tall on one planted leg with a soft knee bend, holding both dumbbells cleanly in front of your thighs with shoulders pulled back.',
      'Hinge at your hips to lower your torso toward parallel while extending your opposite leg straight behind you like a seesaw.',
      'Keep your hips square to the floor, feel the hamstring stretch, then squeeze your standing glute to return upright; switch legs halfway.',
    ],
    tip: 'Point your back toes down toward the floor to stop your lifted hip from opening sideways.',
  },
];
