/**
 * Pure 3D pose definitions for expanded upper-body dumbbell exercises.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildStandingFrontPose, v3 } from './ik';
import type { Animation3DDefinition } from './types';

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'upright-row': {
    id: 'upright-row',
    cameraPreset: 'front',
    computePose: (p) => {
      const handX = lerp(0.15, 0.17, p);
      const handY = lerp(0.79, 1.24, p);
      const handZ = lerp(0.15, 0.19, p);
      return buildStandingFrontPose({
        leftHand: v3(handX, handY, handZ),
        rightHand: v3(-handX, handY, handZ),
        leftPole: v3(0.86, lerp(0.05, 0.55, p), -0.22),
        rightPole: v3(-0.86, lerp(0.05, 0.55, p), -0.22),
        leftDumbbellAxis: v3(1, 0, 0),
        rightDumbbellAxis: v3(-1, 0, 0),
        cameraPreset: 'front',
        prop: { kind: 'dumbbells', count: 2 },
      });
    },
  },
};
