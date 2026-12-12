/**
 * Pure 3D pose definitions for expanded lower-body & core dumbbell exercises (Roadmap Section 1).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildStandingFrontPose, v3 } from './ik';
import type { Animation3DDefinition } from './types';

export const DUMBBELL_LOWER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'sumo-squat': {
    id: 'sumo-squat',
    cameraPreset: 'front',
    computePose: (p) => {
      const pelvisY = lerp(0.81, 0.48, p);
      const pelvisZ = lerp(0, -0.15, p);
      const torsoForwardZ = lerp(0.02, 0.14, p);
      const chestY = pelvisY + Math.sqrt(Math.max(0.04, 0.46 ** 2 - torsoForwardZ ** 2));
      const handY = Math.max(0.28, chestY - 0.48);
      const handZ = pelvisZ + torsoForwardZ + 0.18;
      return buildStandingFrontPose({
        pelvisY,
        pelvisZ,
        torsoForwardZ,
        stanceHalfW: 0.34,
        leftHand: v3(0.08, handY, handZ),
        rightHand: v3(-0.08, handY, handZ),
        leftPole: v3(0.75, -0.15, -0.62),
        rightPole: v3(-0.75, -0.15, -0.62),
        leftDumbbellAxis: v3(1, 0, 0),
        rightDumbbellAxis: v3(1, 0, 0),
        cameraPreset: 'front',
        prop: { kind: 'dumbbells', count: 1 },
      });
    },
  },
};
