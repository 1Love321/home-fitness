/**
 * Pure 3D pose definitions for expanded upper-body dumbbell exercises.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildSideFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'db-pullover': {
    id: 'db-pullover',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const pelvis = v3(0.05, 0.09, 0);
      const chest = v3(-0.41, 0.095, 0);
      const head = v3(-0.61, 0.108, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0, 1, 0));

      // Smooth pullover arc from over chest (p=0) to overhead behind head (p=1), clearing head cleanly.
      const arcAngle = lerp(1.45, 2.72, p);
      const reach = 0.525;
      const handX = chest.x + Math.cos(arcAngle) * reach;
      const handY = Math.max(0.24, chest.y + 0.06 + Math.sin(arcAngle) * reach);

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -0.08), v3(0.2, -0.45, -0.86), v3(0, 0, 1)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, 0.08), v3(0.2, -0.45, 0.86), v3(0, 0, 1)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, -0.15),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, 0.15),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'floor-low',
        prop: { kind: 'dumbbells', count: 1 },
      };
    },
  },
};
