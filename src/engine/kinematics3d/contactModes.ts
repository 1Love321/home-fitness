/**
 * Explicit ground/wall contact contracts, avatar bone-length specs, and pure
 * avatar-length-aware 2-bone IK & forearm twist helpers (Phase 9 / ADR-0008).
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { add3, cross3, dot3, len3, normalize3, scale3, solveTwoBoneIK, sub3, v3 } from './ik';
import { RIG_DIMENSIONS, type Vec3 } from './types';

/**
 * Exhaustive contact posture contract for every animation in the catalog.
 * Drives avatar root height scaling, limb IK target locking, and floor-clipping guards.
 */
export type ContactMode =
  | 'feet-planted'
  | 'hands-and-toes'
  | 'hands-and-knees'
  | 'supine-back'
  | 'seated-mat'
  | 'prone-floor'
  | 'side-lying'
  | 'lunge-floor';

export const ANIMATION_CONTACT_MODES: Record<AnimationId, ContactMode> = {
  // Standing & Wall (feet planted on floor)
  'overhead-press': 'feet-planted',
  'bent-row': 'feet-planted',
  'bicep-curl': 'feet-planted',
  'lateral-raise': 'feet-planted',
  'front-raise': 'feet-planted',
  'tricep-extension': 'feet-planted',
  squat: 'feet-planted',
  rdl: 'feet-planted',
  'reverse-lunge': 'feet-planted',
  'band-pull-apart': 'feet-planted',
  'band-row': 'feet-planted',
  'band-bicep-curl': 'feet-planted',
  'wall-sit': 'feet-planted',
  'wall-pushup': 'feet-planted',
  'wall-angels': 'feet-planted',
  'arm-circles': 'feet-planted',
  'torso-twist': 'feet-planted',
  'overhead-reach': 'feet-planted',
  'cross-body-stretch': 'feet-planted',
  'chest-opener': 'feet-planted',
  'hip-circles': 'feet-planted',
  'knee-hug-march': 'feet-planted',
  'quad-stretch': 'feet-planted',
  'hamstring-fold': 'feet-planted',
  'tricep-stretch': 'feet-planted',

  // Prone high-plank & push-ups (hands + toes anchored on floor)
  'push-up': 'hands-and-toes',
  'diamond-pushup': 'hands-and-toes',
  'plank-tap': 'hands-and-toes',

  // Quadruped (hands + knees/shins on mat)
  'bird-dog': 'hands-and-knees',
  'cat-cow': 'hands-and-knees',
  'band-kickback': 'hands-and-knees',
  'childs-pose': 'hands-and-knees',

  // Supine on mat or foam roller
  'floor-press': 'supine-back',
  'glute-bridge': 'supine-back',
  crunch: 'supine-back',
  'leg-raise': 'supine-back',
  'dead-bug': 'supine-back',
  'pilates-hundred': 'supine-back',
  'single-leg-stretch': 'supine-back',
  'roller-thoracic': 'supine-back',
  'roller-core-march': 'supine-back',

  // Seated on mat or foam roller
  'russian-twist': 'seated-mat',
  'spine-twist': 'seated-mat',
  'roller-glute': 'seated-mat',

  // Prone lying on mat or foam roller
  superman: 'prone-floor',
  'swan-prep': 'prone-floor',
  'cobra-stretch': 'prone-floor',
  swimming: 'prone-floor',
  'roller-quad': 'prone-floor',

  // Side-lying on mat
  'side-leg-lift': 'side-lying',
  'clam-shell': 'side-lying',

  // Low lunge with front foot, back toe, and support hand on floor
  'worlds-greatest-stretch': 'lunge-floor',

  // Expanded Mobility batch
  'lunge-and-reach': 'feet-planted',
  'table-twist': 'feet-planted',
  'glute-stretch': 'supine-back',
  'leg-swings': 'feet-planted',
};

export function getContactMode(animationId?: AnimationId): ContactMode {
  if (!animationId) return 'feet-planted';
  return ANIMATION_CONTACT_MODES[animationId] ?? 'feet-planted';
}

/** Measured scaled bone lengths of a skinned humanoid avatar (meters). */
export interface AvatarBoneLengths {
  leftUpperArm: number;
  leftForearm: number;
  rightUpperArm: number;
  rightForearm: number;
  leftThigh: number;
  leftShin: number;
  rightThigh: number;
  rightShin: number;
  /** Vertical distance from toe bone to bottom of shoe sole in standing rest pose. */
  restSoleOffsetY: number;
  /** Offset from wrist bone to palm center along the forearm axis. */
  palmOffset: number;
}

export const DEFAULT_AVATAR_BONE_LENGTHS: AvatarBoneLengths = {
  leftUpperArm: RIG_DIMENSIONS.upperArm,
  leftForearm: RIG_DIMENSIONS.forearm,
  rightUpperArm: RIG_DIMENSIONS.upperArm,
  rightForearm: RIG_DIMENSIONS.forearm,
  leftThigh: RIG_DIMENSIONS.thigh,
  leftShin: RIG_DIMENSIONS.shin,
  rightThigh: RIG_DIMENSIONS.thigh,
  rightShin: RIG_DIMENSIONS.shin,
  restSoleOffsetY: RIG_DIMENSIONS.footSoleY,
  palmOffset: 0.075,
};

/** Exact scaled measurements of `public/models/trainer-male.glb` (used in Vitest contact audits). */
export const TRAINER_MALE_BONE_LENGTHS: AvatarBoneLengths = {
  leftUpperArm: 0.198,
  leftForearm: 0.214,
  rightUpperArm: 0.201,
  rightForearm: 0.206,
  leftThigh: 0.336,
  leftShin: 0.347,
  rightThigh: 0.333,
  rightShin: 0.347,
  restSoleOffsetY: 0.031,
  palmOffset: 0.075,
};

/**
 * Extract the anatomical bend pole direction from a 3-joint limb (`root -> mid -> end`).
 * Falls back cleanly to `fallbackPole` when the limb is nearly straight.
 */
export function computeLimbPoleDir(root: Vec3, mid: Vec3, end: Vec3, fallbackPole: Vec3): Vec3 {
  const fb = normalize3(fallbackPole, v3(0, 0, 1));
  const toEnd = sub3(end, root);
  const toMid = sub3(mid, root);
  const endLenSq = dot3(toEnd, toEnd);
  if (endLenSq < 1e-6) return fb;
  const proj = dot3(toMid, toEnd) / endLenSq;
  const closest = add3(root, scale3(toEnd, proj));
  const perp = sub3(mid, closest);
  const perpLen = len3(perp);
  if (perpLen <= 0.006) return fb;
  const geo = normalize3(perp, fb);
  if (perpLen >= 0.048) return geo;
  const u = (perpLen - 0.006) / (0.048 - 0.006);
  const w = u * u * (3 - 2 * u);
  return normalize3(add3(scale3(fb, 1 - w), scale3(geo, w)), geo);
}

export interface SolvedLimbIK {
  upperDir: Vec3;
  lowerDir: Vec3;
  mid: Vec3;
  end: Vec3;
}

/**
 * Solve 2-bone IK directly using the avatar's actual measured bone lengths
 * so planted hands/feet reach exact world-space targets without floating or drift.
 */
export function solveAvatarLimbIK(
  rootPos: Vec3,
  targetPos: Vec3,
  len1: number,
  len2: number,
  poleDir: Vec3,
): SolvedLimbIK {
  const { mid, end } = solveTwoBoneIK(rootPos, targetPos, len1, len2, poleDir);
  const upperDir = normalize3(sub3(mid, rootPos), v3(0, -1, 0));
  const lowerDir = normalize3(sub3(end, mid), upperDir);
  return { upperDir, lowerDir, mid, end };
}

/**
 * Compute a smooth, clamped axial twist angle (radians) around `forearmDir`
 * to align a reference perpendicular axis (`currentPerp`) toward `desiredAxis`
 * (e.g. dumbbell bar supination or flat palm contact).
 */
export function computeForearmTwistRad(
  forearmDir: Vec3,
  currentPerp: Vec3,
  desiredAxis: Vec3,
  maxTwistRad = 1.1,
  symmetric = true,
): number {
  const axis = normalize3(forearmDir, v3(0, -1, 0));
  const curProj = sub3(currentPerp, scale3(axis, dot3(currentPerp, axis)));
  const desProj = sub3(desiredAxis, scale3(axis, dot3(desiredAxis, axis)));
  if (len3(curProj) < 1e-3 || len3(desProj) < 1e-3) return 0;

  const curU = normalize3(curProj, v3(1, 0, 0));
  let desU = normalize3(desProj, curU);
  const rawDot = dot3(curU, desU);
  let boundaryFade = 1;
  if (symmetric) {
    // Dumbbell bars are symmetric end-to-end; pick nearest hemisphere and fade smoothly to 0
    // near the +-90 deg boundary (|rawDot| -> 0) so crossing perpendicular never snaps.
    if (rawDot < 0) {
      desU = scale3(desU, -1);
    }
    const absDot = Math.abs(rawDot);
    boundaryFade = absDot <= 0.15 ? 0 : absDot >= 0.55 ? 1 : (absDot - 0.15) / 0.4;
  }
  const cosA = Math.max(-1, Math.min(1, dot3(curU, desU)));
  const sinA = dot3(cross3(curU, desU), axis);
  const angle = Math.atan2(sinA, cosA) * boundaryFade;
  return Math.max(-maxTwistRad, Math.min(maxTwistRad, angle));
}
