/**
 * Pure 3D pose definitions for expanded upper-body dumbbell exercises.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildSideFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'tricep-kickback': {
    id: 'tricep-kickback',
    cameraPreset: 'side',
    computePose: (p) => {
      const pelvis = v3(-0.16, 0.81, 0);
      const chest = v3(0.24, 1.04, 0);
      const head = v3(0.41, 1.15, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0.85, -0.45, 0));

      // Upper arms stay pinned beside ribs while forearms hinge from 90 deg (p=0) to straight lockout (p=1).
      const kickAngle = lerp(0.12, 1.48, p);
      const elbowX = -0.02;
      const elbowY = 0.96;
      const forearmLen = RIG_DIMENSIONS.forearm;
      const handX = elbowX - Math.sin(kickAngle) * forearmLen;
      const handY = elbowY - Math.cos(kickAngle) * forearmLen;

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -0.22), v3(-0.78, 0.62, -0.18), v3(0, 0, 1)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, 0.22), v3(-0.78, 0.62, 0.18), v3(0, 0, 1)),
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
        cameraPreset: 'side',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
};
