/**
 * Pure 3D pose definitions for expanded upper-body dumbbell exercises.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildStandingFrontPose, v3 } from './ik';
import type { Animation3DDefinition } from './types';

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'db-push-press': {
    id: 'db-push-press',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      // Coiled quarter-squat dip (p=0) smoothly driving through legs into overhead press lockout (p=1).
      const pelvisY = lerp(0.73, 0.85, p);
      const handX = lerp(0.27, 0.22, p);
      const handY = lerp(1.24, 1.81, p);
      const handZ = lerp(0.09, 0.04, p);

      return buildStandingFrontPose({
        pelvisY,
        stanceHalfW: 0.17,
        leftHand: v3(handX, handY, handZ),
        rightHand: v3(-handX, handY, handZ),
        leftPole: v3(lerp(0.65, 0.55, p), -0.78, lerp(0.15, -0.25, p)),
        rightPole: v3(lerp(-0.65, -0.55, p), -0.78, lerp(0.15, -0.25, p)),
        leftDumbbellAxis: v3(1, 0, 0),
        rightDumbbellAxis: v3(-1, 0, 0),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      });
    },
  },
};
