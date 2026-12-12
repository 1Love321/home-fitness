/**
 * Pure 3D pose definitions for expanded upper-body dumbbell exercises.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildStandingFrontPose, normalize3, sub3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition, type ArmPose3D, type Vec3 } from './types';

function neutralHammerAxis(arm: ArmPose3D): Vec3 {
  const forearmDir = normalize3(sub3(arm.hand, arm.elbow), v3(0, -1, 0));
  return normalize3(v3(0, forearmDir.z, -forearmDir.y), v3(0, 0, 1));
}

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'hammer-curl': {
    id: 'hammer-curl',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const curlTheta = lerp(0.18, 2.38, p);
      const elbowY = 1.01;
      const elbowZ = lerp(0.01, 0.08, p);
      const forearmLen = RIG_DIMENSIONS.forearm;

      const lHand = v3(
        lerp(0.26, 0.23, p),
        elbowY - Math.cos(curlTheta) * forearmLen,
        elbowZ + Math.sin(curlTheta) * forearmLen,
      );
      const rHand = v3(
        lerp(-0.26, -0.23, p),
        elbowY - Math.cos(curlTheta) * forearmLen,
        elbowZ + Math.sin(curlTheta) * forearmLen,
      );

      const pose = buildStandingFrontPose({
        leftHand: lHand,
        rightHand: rHand,
        leftPole: v3(0.25, -0.65, -0.7),
        rightPole: v3(-0.25, -0.65, -0.7),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      });

      // Pure neutral thumbs-up hammer grip throughout the curl (zero supination).
      pose.leftArm.dumbbellAxis = neutralHammerAxis(pose.leftArm);
      pose.rightArm.dumbbellAxis = neutralHammerAxis(pose.rightArm);
      return pose;
    },
  },
};
