/**
 * Pure 3D pose definitions for expanded upper-body dumbbell exercises (Roadmap Section 1).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildSideFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'single-arm-row': {
    id: 'single-arm-row',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvis = v3(-0.14, 0.78, 0);
      const chest = v3(0.24, 1.04, 0);
      const head = v3(0.41, 1.16, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0.82, -0.5, 0));

      // Left arm braces calmly just above the forward left thigh; right arm rows a single dumbbell.
      const lHand = v3(0.22, 0.62, -0.22);
      const rHand = v3(lerp(0.24, 0.02, p), lerp(0.54, 0.84, p), 0.24);
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(-0.4, 0.35, -0.85), v3(1, 0, 0)),
        rightArm: makeArm(f.rShoulder, rHand, v3(-0.75, 0.65, 0.22), v3(1, 0, 0)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.18, RIG_DIMENSIONS.footSoleY, -0.15),
          v3(1, 0.15, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.34, RIG_DIMENSIONS.footSoleY, 0.16),
          v3(1, 0.15, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 1, hand: 'right' },
      };
    },
  },
};
