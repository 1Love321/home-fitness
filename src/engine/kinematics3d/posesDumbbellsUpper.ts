/**
 * Pure 3D pose definitions for expanded upper-body dumbbell exercises.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildSideFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'floor-fly': {
    id: 'floor-fly',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const pelvis = v3(0.05, 0.09, 0);
      const chest = v3(-0.41, 0.095, 0);
      const head = v3(-0.61, 0.108, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0, 1, 0));

      // Wide chest-fly arc with a constant soft elbow bend (p=0 open above floor -> p=1 hugged over chest).
      const flyAngle = lerp(0.22, 1.46, p);
      const reach = 0.5;
      const handY = chest.y + 0.06 + Math.sin(flyAngle) * reach;
      const handZ = 0.16 + Math.cos(flyAngle) * reach;

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(-0.37, handY, -handZ), v3(0.1, -0.92, -0.35), v3(1, 0, 0)),
        rightArm: makeArm(f.rShoulder, v3(-0.37, handY, handZ), v3(0.1, -0.92, 0.35), v3(1, 0, 0)),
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
