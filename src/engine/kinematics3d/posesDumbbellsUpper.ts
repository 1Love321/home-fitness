/**
 * Pure 3D pose definitions for expanded upper-body dumbbell exercises.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'db-shrug': {
    id: 'db-shrug',
    cameraPreset: 'front',
    computePose: (p) => {
      const shrug = lerp(0, 0.036, p);
      const pelvis = v3(0, 0.85, 0);
      const chest = v3(0, 1.31 + shrug, 0);
      const head = v3(0, 1.52, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        chestForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const handY = 0.78 + lerp(0, 0.075, p);
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(0.27, handY, 0.02), v3(0.3, -0.5, -0.8), v3(0, 0, 1)),
        rightArm: makeArm(f.rShoulder, v3(-0.27, handY, 0.02), v3(-0.3, -0.5, -0.8), v3(0, 0, 1)),
        leftLeg: makeLeg(f.lHip, v3(0.16, RIG_DIMENSIONS.footSoleY, 0), v3(0, 0, 1), v3(0, 0, 1)),
        rightLeg: makeLeg(f.rHip, v3(-0.16, RIG_DIMENSIONS.footSoleY, 0), v3(0, 0, 1), v3(0, 0, 1)),
        cameraPreset: 'front',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
};
