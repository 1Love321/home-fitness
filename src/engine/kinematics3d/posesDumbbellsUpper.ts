/**
 * Pure 3D pose definitions for expanded upper-body dumbbell exercises (Roadmap Section 1).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildSideFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'skull-crusher': {
    id: 'skull-crusher',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const pelvis = v3(0.05, 0.09, 0);
      const chest = v3(-0.41, 0.095, 0);
      const head = v3(-0.61, 0.108, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0, 1, 0));

      const handX = lerp(-0.56, -0.4, p);
      const handY = lerp(0.28, 0.61, p);
      const handZ = lerp(0.2, 0.18, p);
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -handZ), v3(0.92, 0.34, -0.16), v3(1, 0, 0)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, handZ), v3(0.92, 0.34, 0.16), v3(1, 0, 0)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, -0.15),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, 0.15),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
};
