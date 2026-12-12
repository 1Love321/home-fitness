/**
 * Pure 3D pose definitions for expanded bodyweight pushup & plank variations (Roadmap Section 2).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_PUSHUP_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> =
  {
    'knee-pushup': {
      id: 'knee-pushup',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const xShift = lerp(0, -0.04, p);
        const chestY = lerp(0.5, 0.22, p);
        const pelvisY = lerp(0.32, 0.2, p);
        const chest = v3(-0.3 + xShift, chestY, 0);
        const pelvis = v3(0.14 + xShift, pelvisY, 0);
        const head = v3(-0.5 + xShift, chestY + 0.05, 0);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(0, -1, 0),
          headForward: v3(-0.3, -0.95, 0),
        });

        const ankleX = lerp(0.76, 0.78, p);
        const ankleY = lerp(0.34, 0.38, p);
        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(-0.3, RIG_DIMENSIONS.handFloorY, 0.24),
            v3(0.65, 0.35, 0.7),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(-0.3, RIG_DIMENSIONS.handFloorY, -0.24),
            v3(0.65, 0.35, -0.7),
          ),
          leftLeg: makeLeg(f.lHip, v3(ankleX, ankleY, 0.13), v3(-0.15, -0.98, 0), v3(0.6, 0.8, 0)),
          rightLeg: makeLeg(
            f.rHip,
            v3(ankleX, ankleY, -0.13),
            v3(-0.15, -0.98, 0),
            v3(0.6, 0.8, 0),
          ),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },
  };
