/**
 * Pure 3D pose definitions for expanded lower-body & core dumbbell exercises (Roadmap Section 1).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildSideFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_LOWER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'calf-raise': {
    id: 'calf-raise',
    cameraPreset: 'side',
    computePose: (p) => {
      const lift = lerp(0, 0.075, p);
      const shiftX = lift * 0.25;
      const pelvis = v3(-0.02 + shiftX, 0.85 + lift, 0);
      const chest = v3(-0.01 + shiftX, 1.31 + lift, 0);
      const head = v3(shiftX, 1.52 + lift, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(1, 0, 0));

      const ankleX = lerp(0, 0.02, p);
      const ankleY = RIG_DIMENSIONS.footSoleY + lift;
      const footPitch = p * 0.52;
      const footDir = v3(Math.cos(footPitch), -Math.sin(footPitch), 0);

      const handY = chest.y - 0.5;
      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(pelvis.x + 0.02, handY, -0.24),
          v3(-0.4, 0, -0.9),
          v3(1, 0, 0),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(pelvis.x + 0.02, handY, 0.24),
          v3(-0.4, 0, 0.9),
          v3(1, 0, 0),
        ),
        leftLeg: makeLeg(f.lHip, v3(ankleX, ankleY, -0.13), v3(1, 0.05, 0), footDir),
        rightLeg: makeLeg(f.rHip, v3(ankleX, ankleY, 0.13), v3(1, 0.05, 0), footDir),
        cameraPreset: 'side',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
};
