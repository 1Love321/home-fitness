/**
 * Pure 3D pose definitions for expanded lower-body & core dumbbell exercises (Roadmap Section 1).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_LOWER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'side-lunge': {
    id: 'side-lunge',
    cameraPreset: 'front',
    computePose: (p) => {
      const pelvisX = lerp(0, -0.28, p);
      const pelvisY = lerp(0.8, 0.56, p);
      const pelvisZ = lerp(0, -0.14, p);
      const torsoForwardZ = lerp(0.02, 0.16, p);
      const chestY = pelvisY + Math.sqrt(Math.max(0.04, 0.46 ** 2 - torsoForwardZ ** 2));

      const pelvis = v3(pelvisX, pelvisY, pelvisZ);
      const chest = v3(pelvisX, chestY, pelvisZ + torsoForwardZ);
      const head = v3(
        pelvisX,
        chestY + RIG_DIMENSIONS.neckHeadOffset,
        pelvisZ + torsoForwardZ + 0.02,
      );
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
      });

      const handY = Math.max(0.32, chestY - 0.46);
      const handZ = pelvisZ + torsoForwardZ + 0.14;
      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(pelvisX + 0.24, handY, handZ),
          v3(0.45, -0.2, -0.85),
          v3(0, 0, 1),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(pelvisX - 0.24, handY, handZ),
          v3(-0.45, -0.2, -0.85),
          v3(0, 0, 1),
        ),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.41, RIG_DIMENSIONS.footSoleY, 0),
          v3(0.25, 0.08, 0.96),
          v3(0, 0, 1),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.41, RIG_DIMENSIONS.footSoleY, 0),
          v3(-0.25, 0.08, 0.96),
          v3(0, 0, 1),
        ),
        cameraPreset: 'front',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
};
