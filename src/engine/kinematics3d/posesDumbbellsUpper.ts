/**
 * Pure 3D pose definitions for expanded upper-body dumbbell exercises (Roadmap Section 1).
 */

import type { AnimationId } from '../../domain/schema';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'renegade-row': {
    id: 'renegade-row',
    cameraPreset: 'floor-three-quarter',
    computePose: (_p, rawT) => {
      const chest = v3(-0.32, 0.54, 0);
      const pelvis = v3(0.12, 0.44, 0);
      const head = v3(-0.52, 0.6, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, -1, 0),
        headForward: v3(-0.4, -0.9, 0),
      });

      // Alternate smoothly: left hand rows to hip on [0, 0.5), right hand rows to hip on [0.5, 1).
      const leftRow = rawT < 0.5 ? 0.5 - 0.5 * Math.cos(rawT * 4 * Math.PI) : 0;
      const rightRow = rawT >= 0.5 ? 0.5 - 0.5 * Math.cos((rawT - 0.5) * 4 * Math.PI) : 0;
      const lHand = lerp3(
        v3(-0.32, RIG_DIMENSIONS.handFloorY, 0.2),
        v3(-0.08, 0.44, 0.25),
        leftRow,
      );
      const rHand = lerp3(
        v3(-0.32, RIG_DIMENSIONS.handFloorY, -0.2),
        v3(-0.08, 0.44, -0.25),
        rightRow,
      );
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(0.82, 0.35, 0.3), v3(1, 0, 0)),
        rightArm: makeArm(f.rShoulder, rHand, v3(0.82, 0.35, -0.3), v3(1, 0, 0)),
        leftLeg: makeLeg(f.lHip, v3(0.86, 0.08, 0.22), v3(0, -0.5, 0.2), v3(-0.2, -0.98, 0)),
        rightLeg: makeLeg(f.rHip, v3(0.86, 0.08, -0.22), v3(0, -0.5, -0.2), v3(-0.2, -0.98, 0)),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
};
