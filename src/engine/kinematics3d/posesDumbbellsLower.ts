/**
 * Pure 3D pose definitions for expanded lower-body & core dumbbell exercises (Roadmap Section 1).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildSideFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_LOWER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'single-leg-rdl': {
    id: 'single-leg-rdl',
    cameraPreset: 'side',
    computePose: (p) => {
      const hipAngle = lerp(0.08, 1.32, p);
      const pelvis = v3(lerp(-0.02, -0.1, p), lerp(0.85, 0.8, p), 0);
      const chest = v3(
        pelvis.x + Math.sin(hipAngle) * RIG_DIMENSIONS.torsoLength,
        pelvis.y + Math.cos(hipAngle) * RIG_DIMENSIONS.torsoLength,
        0,
      );
      const head = v3(
        chest.x + Math.sin(hipAngle) * RIG_DIMENSIONS.neckHeadOffset,
        chest.y + Math.cos(hipAngle) * RIG_DIMENSIONS.neckHeadOffset,
        0,
      );
      const f = buildSideFrame(
        pelvis,
        chest,
        head,
        v3(Math.cos(hipAngle), -Math.sin(hipAngle) * 0.7, 0),
      );

      // Left leg extends smoothly behind in line with the hinging torso; right leg anchors flat.
      const backAngle = lerp(0.08, 1.3, p);
      const backLegLen = 0.8;
      const lAnkle = v3(
        f.lHip.x - Math.sin(backAngle) * backLegLen,
        Math.max(RIG_DIMENSIONS.footSoleY + 0.02, f.lHip.y - Math.cos(backAngle) * backLegLen),
        -0.12,
      );
      const backPole = v3(Math.cos(backAngle), -Math.sin(backAngle), 0);

      const handX = chest.x + 0.02;
      const handY = Math.max(0.28, chest.y - 0.5);
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -0.19), v3(-0.5, 0.2, -0.8), v3(0, 0, 1)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, 0.19), v3(-0.5, 0.2, 0.8), v3(0, 0, 1)),
        leftLeg: makeLeg(f.lHip, lAnkle, backPole, backPole),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.0, RIG_DIMENSIONS.footSoleY, 0.12),
          v3(1, 0.08, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'side',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
};
