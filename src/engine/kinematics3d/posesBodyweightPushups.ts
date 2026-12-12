/**
 * Pure 3D pose definitions for expanded bodyweight pushup & plank variations (Roadmap Section 2).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_PUSHUP_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> =
  {
    'diamond-pushup': {
      id: 'diamond-pushup',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const xShift = lerp(0, -0.06, p);
        const chestY = lerp(0.53, 0.24, p);
        const pelvisY = lerp(0.42, 0.2, p);
        const chest = v3(-0.32 + xShift, chestY, 0);
        const pelvis = v3(0.13 + xShift, pelvisY, 0);
        const head = v3(-0.52 + xShift, chestY + 0.05, 0);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(0, -1, 0),
          headForward: v3(-0.3, -0.95, 0),
        });

        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(-0.3, RIG_DIMENSIONS.handFloorY, 0.08),
            v3(0.82, 0.35, 0.45),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(-0.3, RIG_DIMENSIONS.handFloorY, -0.08),
            v3(0.82, 0.35, -0.45),
          ),
          leftLeg: makeLeg(f.lHip, v3(0.86, 0.08, 0.13), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          rightLeg: makeLeg(f.rHip, v3(0.86, 0.08, -0.13), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },
  };
