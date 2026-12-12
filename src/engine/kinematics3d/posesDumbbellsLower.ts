/**
 * Pure 3D pose definitions for expanded lower-body & core dumbbell exercises (Roadmap Section 1).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildStandingFrontPose, v3 } from './ik';
import type { Animation3DDefinition } from './types';

export const DUMBBELL_LOWER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'goblet-squat': {
    id: 'goblet-squat',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvisY = lerp(0.85, 0.48, p);
      const pelvisZ = lerp(0, -0.2, p);
      const torsoForwardZ = lerp(0.02, 0.13, p);
      const chestY = pelvisY + Math.sqrt(Math.max(0.04, 0.46 ** 2 - torsoForwardZ ** 2));
      const handY = chestY - 0.1;
      const handZ = pelvisZ + torsoForwardZ + 0.24;
      return buildStandingFrontPose({
        pelvisY,
        pelvisZ,
        torsoForwardZ,
        stanceHalfW: 0.22,
        leftHand: v3(0.075, handY, handZ),
        rightHand: v3(-0.075, handY, handZ),
        leftPole: v3(0.42, -0.82, 0.36),
        rightPole: v3(-0.42, -0.82, 0.36),
        leftDumbbellAxis: v3(1, 0, 0),
        rightDumbbellAxis: v3(1, 0, 0),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 1 },
      });
    },
  },
};
