/**
 * Pure 3D pose definitions for expanded upper-body dumbbell exercises.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp, smoothstep } from '../math';
import { buildStandingFrontPose, v3 } from './ik';
import type { Animation3DDefinition } from './types';

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'arnold-press': {
    id: 'arnold-press',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      // Smoothly open from front-rack palms-in (p=0) through lateral goalpost (p=0.45) to overhead lockout (p=1).
      const openPhase = smoothstep(0, 0.55, p);
      const pressPhase = smoothstep(0.25, 1, p);
      const handX = lerp(0.21, 0.34, openPhase) - pressPhase * 0.1;
      const handY = lerp(1.36, 1.81, pressPhase);
      const handZ = lerp(0.26, 0.04, openPhase);

      const rotAngle = openPhase * Math.PI * 0.42;
      const dbAxisL = v3(Math.cos(rotAngle), 0, Math.sin(rotAngle));
      const dbAxisR = v3(-Math.cos(rotAngle), 0, Math.sin(rotAngle));

      return buildStandingFrontPose({
        leftHand: v3(handX, handY, handZ),
        rightHand: v3(-handX, handY, handZ),
        leftPole: v3(lerp(0.28, 0.72, openPhase), -0.78, lerp(0.35, -0.25, openPhase)),
        rightPole: v3(lerp(-0.28, -0.72, openPhase), -0.78, lerp(0.35, -0.25, openPhase)),
        leftDumbbellAxis: dbAxisL,
        rightDumbbellAxis: dbAxisR,
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      });
    },
  },
};
