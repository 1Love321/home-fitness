/**
 * Pure 3D pose definitions for expanded lower-body & core dumbbell exercises (Roadmap Section 1).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildStandingFrontPose, v3 } from './ik';
import type { Animation3DDefinition } from './types';

export const DUMBBELL_LOWER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'db-thruster': {
    id: 'db-thruster',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      // p = 0: deep front-racked squat; p = 1: standing tall with overhead press lockout.
      const pelvisY = lerp(0.5, 0.85, p);
      const pelvisZ = lerp(-0.19, 0, p);
      const torsoForwardZ = lerp(0.13, 0.02, p);
      const chestY = pelvisY + Math.sqrt(Math.max(0.04, 0.46 ** 2 - torsoForwardZ ** 2));

      const handX = lerp(0.26, 0.22, p);
      const handY = lerp(chestY + 0.04, chestY + 0.47, p);
      const handZ = lerp(pelvisZ + torsoForwardZ + 0.16, 0.04, p);
      return buildStandingFrontPose({
        pelvisY,
        pelvisZ,
        torsoForwardZ,
        stanceHalfW: 0.21,
        leftHand: v3(handX, handY, handZ),
        rightHand: v3(-handX, handY, handZ),
        leftPole: v3(0.7, -0.55, 0.42),
        rightPole: v3(-0.7, -0.55, 0.42),
        leftDumbbellAxis: v3(1, 0, 0),
        rightDumbbellAxis: v3(1, 0, 0),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      });
    },
  },
};
