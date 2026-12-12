/**
 * Pure 3D pose definitions for expanded lower-body & core dumbbell exercises (Roadmap Section 1).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildSideFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_LOWER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'forward-lunge': {
    id: 'forward-lunge',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvis = v3(lerp(-0.18, 0.08, p), lerp(0.85, 0.54, p), 0);
      const chest = v3(pelvis.x + lerp(0, 0.05, p), pelvis.y + 0.455, 0);
      const head = v3(chest.x + 0.02, chest.y + RIG_DIMENSIONS.neckHeadOffset, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(1, 0, 0));

      // Back foot anchors cleanly on the floor while front foot steps forward with slight mid-stride lift.
      const backAnkle = v3(-0.24, lerp(RIG_DIMENSIONS.footSoleY, 0.09, p), -0.12);
      const frontAnkle = v3(
        lerp(-0.12, 0.36, p),
        RIG_DIMENSIONS.footSoleY + Math.sin(p * Math.PI) * 0.05,
        0.12,
      );
      const handY = Math.max(0.24, chest.y - 0.48);

      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(pelvis.x + 0.03, handY, -0.24),
          v3(-0.4, 0, -0.9),
          v3(1, 0, 0),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(pelvis.x + 0.03, handY, 0.24),
          v3(-0.4, 0, 0.9),
          v3(1, 0, 0),
        ),
        leftLeg: makeLeg(f.lHip, backAnkle, v3(0.65, -0.75, 0), v3(0.6, -0.8, 0)),
        rightLeg: makeLeg(f.rHip, frontAnkle, v3(1, 0.2, 0), v3(1, 0, 0)),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
};
