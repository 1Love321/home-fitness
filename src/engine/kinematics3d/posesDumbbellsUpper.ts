/**
 * Pure 3D pose definitions for expanded upper-body dumbbell exercises.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildSideFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'rear-delt-fly': {
    id: 'rear-delt-fly',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvis = v3(-0.16, 0.81, 0);
      const chest = v3(0.24, 1.04, 0);
      const head = v3(0.41, 1.15, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0.85, -0.45, 0));

      const flyAngle = lerp(0.16, 1.48, p);
      const reach = 0.49;
      const handX = lerp(0.24, 0.2, p);
      const handY = chest.y - Math.cos(flyAngle) * reach;
      const handZ = 0.17 + Math.sin(flyAngle) * reach;

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -handZ), v3(-0.4, 0.82, -0.4), v3(1, 0, 0)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, handZ), v3(-0.4, 0.82, 0.4), v3(1, 0, 0)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.02, RIG_DIMENSIONS.footSoleY, -0.14),
          v3(1, 0.1, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.02, RIG_DIMENSIONS.footSoleY, 0.14),
          v3(1, 0.1, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
};
