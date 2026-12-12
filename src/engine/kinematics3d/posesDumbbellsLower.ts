/**
 * Pure 3D pose definitions for expanded lower-body & core dumbbell exercises (Roadmap Section 1).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { add3, buildAnatomicalFrame, makeArm, makeLeg, normalize3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_LOWER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  woodchopper: {
    id: 'woodchopper',
    cameraPreset: 'front',
    computePose: (p) => {
      const pelvisY = lerp(0.74, 0.85, p);
      const pelvisZ = lerp(-0.08, 0, p);
      const torsoForwardZ = lerp(0.1, 0.02, p);
      const chestY = pelvisY + Math.sqrt(Math.max(0.04, 0.46 ** 2 - torsoForwardZ ** 2));

      const twist = lerp(-0.42, 0.42, p);
      const pelvis = v3(0, pelvisY, pelvisZ);
      const chest = v3(0, chestY, pelvisZ + torsoForwardZ);
      const head = v3(0, chestY + RIG_DIMENSIONS.neckHeadOffset, pelvisZ + torsoForwardZ + 0.02);

      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: normalize3(v3(Math.sin(twist * 0.35), 0, Math.cos(twist * 0.35))),
        chestForward: normalize3(v3(Math.sin(twist), 0, Math.cos(twist))),
        headForward: normalize3(
          v3(Math.sin(twist * 0.85), lerp(-0.12, 0.12, p), Math.cos(twist * 0.85)),
        ),
      });

      const dbCenter = v3(lerp(-0.24, 0.24, p), lerp(0.84, 1.52, p), 0.28);
      const lHand = add3(dbCenter, v3(0.06, 0.03, 0.01));
      const rHand = add3(dbCenter, v3(-0.06, -0.03, -0.01));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(0.45, -0.8, 0.25), v3(1, 0, 0)),
        rightArm: makeArm(f.rShoulder, rHand, v3(-0.45, -0.8, 0.25), v3(1, 0, 0)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.24, RIG_DIMENSIONS.footSoleY, 0),
          v3(0.15, 0.08, 0.98),
          v3(0, 0, 1),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.24, RIG_DIMENSIONS.footSoleY, 0),
          v3(-0.15, 0.08, 0.98),
          v3(0, 0, 1),
        ),
        cameraPreset: 'front',
        prop: { kind: 'dumbbells', count: 1 },
      };
    },
  },
};
