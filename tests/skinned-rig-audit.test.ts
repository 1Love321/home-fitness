import fs from 'node:fs';
import path from 'node:path';
import {
  AmbientLight,
  Bone,
  CircleGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  Quaternion,
  Scene,
  Vector3,
} from 'three';
import { describe, expect, it } from 'vitest';
import type { MannequinVectors } from '../src/components/stage3d/mannequinRig';
import { computeMinAvatarSurfaceY } from '../src/components/stage3d/skinnedAvatarGrounding';
import {
  bindAvatarSkeleton,
  type BoneRestData,
} from '../src/components/stage3d/skinnedAvatarLoader';
import { createAvatarPoseApplier } from '../src/components/stage3d/skinnedAvatarRig';
import { createStageEnvironments } from '../src/components/stage3d/stageEnvironments';
import { createResourceTracker } from '../src/components/stage3d/stageHelpers';
import {
  ALL_3D_ANIMATION_IDS,
  ANIMATION_CONTACT_MODES,
  CAMERA_PRESETS,
  computeAnimation3DFrame,
} from '../src/engine/kinematics3d';

interface GltfNodeJson {
  name?: string;
  children?: number[];
  translation?: [number, number, number];
  rotation?: [number, number, number, number];
  scale?: [number, number, number];
}

interface GltfJson {
  nodes: GltfNodeJson[];
  skins: Array<{ joints: number[] }>;
  scenes: Array<{ nodes: number[] }>;
}

/**
 * Parse the exact production Three.js Bone hierarchy directly from `public/models/trainer-male.glb`
 * (zero image decoding needed) so Vitest audits the REAL production rig & grounding code.
 */
function loadRealTrainerSkeleton(): Group {
  const glbPath = path.resolve(process.cwd(), 'public/models/trainer-male.glb');
  const buf = fs.readFileSync(glbPath);
  const jsonLen = buf.readUInt32LE(12);
  const gltf = JSON.parse(buf.subarray(20, 20 + jsonLen).toString('utf8')) as GltfJson;

  const jointSet = new Set<number>(gltf.skins[0]?.joints ?? []);
  const objs: Object3D[] = gltf.nodes.map((node, idx) => {
    const obj: Object3D = jointSet.has(idx) ? new Bone() : new Object3D();
    obj.name = node.name ?? `node_${idx}`;
    if (node.translation) obj.position.set(...node.translation);
    if (node.rotation) obj.quaternion.set(...node.rotation);
    if (node.scale) obj.scale.set(...node.scale);
    return obj;
  });

  gltf.nodes.forEach((node, idx) => {
    const parent = objs[idx];
    if (!parent) return;
    for (const childIdx of node.children ?? []) {
      const child = objs[childIdx];
      if (child) parent.add(child);
    }
  });

  const model = new Group();
  for (const rootIdx of gltf.scenes[0]?.nodes ?? []) {
    const rootObj = objs[rootIdx];
    if (rootObj) model.add(rootObj);
  }
  return model;
}

describe('Real Three.js Skinned Trainer Rig Audit (trainer-male.glb × 45 animations)', () => {
  it('audits all 45 animations × 50 frames for teleports, snapping, floor-clipping & foot sliding', () => {
    const rootGroup = new Group();
    const model = loadRealTrainerSkeleton();
    rootGroup.add(model);
    rootGroup.updateMatrixWorld(true);

    const restMap = new Map<Bone, BoneRestData>();
    const skel = bindAvatarSkeleton(model, rootGroup, restMap);
    const vectors: MannequinVectors = {
      vLHd: new Vector3(),
      vRHd: new Vector3(),
      vLKn: new Vector3(),
      vRKn: new Vector3(),
      vLAn: new Vector3(),
      vRAn: new Vector3(),
      vLTo: new Vector3(),
      vRTo: new Vector3(),
    };
    const applyPose = createAvatarPoseApplier(rootGroup, skel, restMap, vectors);
    const tmp = new Vector3();

    const trackedBones: Array<{ name: string; bone: Bone | null; maxStepM: number }> = [
      { name: 'hips', bone: skel.hips, maxStepM: 0.08 },
      { name: 'spine2', bone: skel.spine2, maxStepM: 0.08 },
      { name: 'head', bone: skel.head, maxStepM: 0.09 },
      { name: 'leftHand', bone: skel.leftHand, maxStepM: 0.16 },
      { name: 'rightHand', bone: skel.rightHand, maxStepM: 0.16 },
      { name: 'leftKnee', bone: skel.leftKnee, maxStepM: 0.12 },
      { name: 'rightKnee', bone: skel.rightKnee, maxStepM: 0.12 },
      { name: 'leftAnkle', bone: skel.leftAnkle, maxStepM: 0.12 },
      { name: 'rightAnkle', bone: skel.rightAnkle, maxStepM: 0.12 },
    ];

    const rotationBones: Array<{ name: string; bone: Bone | null }> = [
      { name: 'hips', bone: skel.hips },
      { name: 'spine1', bone: skel.spine1 },
      { name: 'spine2', bone: skel.spine2 },
      { name: 'neck', bone: skel.neck },
      { name: 'head', bone: skel.head },
      { name: 'leftShoulder', bone: skel.leftShoulder },
      { name: 'rightShoulder', bone: skel.rightShoulder },
      { name: 'leftArm', bone: skel.leftArm },
      { name: 'leftForeArm', bone: skel.leftForeArm },
      { name: 'leftHand', bone: skel.leftHand },
      { name: 'rightArm', bone: skel.rightArm },
      { name: 'rightForeArm', bone: skel.rightForeArm },
      { name: 'rightHand', bone: skel.rightHand },
      { name: 'leftUpLeg', bone: skel.leftUpLeg },
      { name: 'leftKnee', bone: skel.leftKnee },
      { name: 'leftAnkle', bone: skel.leftAnkle },
      { name: 'rightUpLeg', bone: skel.rightUpLeg },
      { name: 'rightKnee', bone: skel.rightKnee },
      { name: 'rightAnkle', bone: skel.rightAnkle },
    ];

    const issues: string[] = [];
    const steps = 50;

    for (const animationId of ALL_3D_ANIMATION_IDS) {
      const mode = ANIMATION_CONTACT_MODES[animationId];
      let prevPositions: Map<string, Vector3> | null = null;
      let prevDeltas: Map<string, number> | null = null;
      let prevQuats: Map<string, Quaternion> | null = null;
      const leftToePositions: Vector3[] = [];
      const rightToePositions: Vector3[] = [];
      let leftGroundedFrames = 0;
      let rightGroundedFrames = 0;

      for (let i = 0; i <= steps; i++) {
        const rawT = (i % steps) / steps;
        const { pose } = computeAnimation3DFrame(animationId, rawT);
        applyPose(pose, animationId);
        rootGroup.updateMatrixWorld(true);

        const tag = `${animationId}@${rawT.toFixed(2)}`;

        // 1. Zero floor clipping
        const minSurfY = computeMinAvatarSurfaceY(skel, tmp);
        if (minSurfY < -0.015) {
          issues.push(`${tag}: floor clipping (minSurfY=${minSurfY.toFixed(3)}m)`);
        }

        // 2. World-space bone rotation snap / flip check (catches quaternion aliasing, clavicle cutoffs & twist flips)
        const curQuats = new Map<string, Quaternion>();
        for (const { name, bone } of rotationBones) {
          if (!bone) continue;
          const q = new Quaternion();
          bone.getWorldQuaternion(q);
          curQuats.set(name, q);
          const prevQ = prevQuats?.get(name);
          if (prevQ) {
            const angleRad = prevQ.angleTo(q);
            if (angleRad > 0.85) {
              issues.push(
                `${tag}: ${name} rotation snapped ${((angleRad * 180) / Math.PI).toFixed(1)}deg`,
              );
            }
          }
        }
        prevQuats = curQuats;

        // 3. World-space bone acceleration / teleport spike check (allows fast smooth arcs like arm-circles, catches snaps)
        const curPositions = new Map<string, Vector3>();
        const curDeltas = new Map<string, number>();
        for (const { name, bone } of trackedBones) {
          if (!bone) continue;
          const pos = new Vector3();
          bone.getWorldPosition(pos);
          curPositions.set(name, pos);
          const prevPos = prevPositions?.get(name);
          if (prevPos) {
            const delta = pos.distanceTo(prevPos);
            curDeltas.set(name, delta);
            const prevDelta = prevDeltas?.get(name);
            if (prevDelta !== undefined && Math.abs(delta - prevDelta) > 0.085) {
              issues.push(
                `${tag}: ${name} jerk/teleport spike (prev=${prevDelta.toFixed(3)}m -> cur=${delta.toFixed(3)}m)`,
              );
            }
          }
        }
        prevPositions = curPositions;
        prevDeltas = curDeltas;

        // 4. Collect foot trajectories for planted-foot horizontal sliding check
        if (mode === 'feet-planted' && skel.leftToe && skel.rightToe) {
          const curL = new Vector3();
          const curR = new Vector3();
          skel.leftToe.getWorldPosition(curL);
          skel.rightToe.getWorldPosition(curR);
          leftToePositions.push(curL);
          rightToePositions.push(curR);
          if (pose.leftLeg.ankle.y <= 0.055) leftGroundedFrames++;
          if (pose.rightLeg.ankle.y <= 0.055) rightGroundedFrames++;
        }
      }

      // Any standing foot that stays planted across the whole rep must not slide horizontally > 7 cm
      if (mode === 'feet-planted' && leftToePositions.length > 0) {
        const leftOrigin = leftToePositions[0];
        if (leftGroundedFrames >= steps && leftOrigin) {
          const maxDrift = Math.max(
            ...leftToePositions.map((p) => Math.hypot(p.x - leftOrigin.x, p.z - leftOrigin.z)),
          );
          if (maxDrift > 0.07) {
            issues.push(`${animationId}: planted left foot slid ${maxDrift.toFixed(3)}m`);
          }
        }
        const rightOrigin = rightToePositions[0];
        if (rightGroundedFrames >= steps && rightOrigin) {
          const maxDrift = Math.max(
            ...rightToePositions.map((p) => Math.hypot(p.x - rightOrigin.x, p.z - rightOrigin.z)),
          );
          if (maxDrift > 0.07) {
            issues.push(`${animationId}: planted right foot slid ${maxDrift.toFixed(3)}m`);
          }
        }
      }

      // Structural elbow-extension check for cobra-stretch
      if (animationId === 'cobra-stretch' && skel.leftArm && skel.leftHand) {
        const shPos = new Vector3();
        const { pose: lowPose } = computeAnimation3DFrame('cobra-stretch', 0);
        applyPose(lowPose, 'cobra-stretch');
        rootGroup.updateMatrixWorld(true);
        skel.leftArm.getWorldPosition(shPos);
        skel.leftHand.getWorldPosition(tmp);
        const lowReach = shPos.distanceTo(tmp);

        const { pose: highPose } = computeAnimation3DFrame('cobra-stretch', 0.5);
        applyPose(highPose, 'cobra-stretch');
        rootGroup.updateMatrixWorld(true);
        skel.leftArm.getWorldPosition(shPos);
        skel.leftHand.getWorldPosition(tmp);
        const highReach = shPos.distanceTo(tmp);

        if (highReach - lowReach < 0.08) {
          issues.push(
            `cobra-stretch: elbows did not extend when lifting (reach ${lowReach.toFixed(3)}m -> ${highReach.toFixed(3)}m)`,
          );
        }
      }

      // Standing torso-twist hands must track cleanly near their 3D motion-guide height
      if (animationId === 'torso-twist' && skel.leftHand && skel.rightHand) {
        const { pose } = computeAnimation3DFrame('torso-twist', 0.25);
        applyPose(pose, 'torso-twist');
        rootGroup.updateMatrixWorld(true);
        skel.leftHand.getWorldPosition(tmp);
        const guideY = pose.leftArm.hand.y * 0.9;
        const dy = Math.abs(tmp.y - guideY);
        if (dy > 0.085) {
          issues.push(
            `torso-twist: avatar hand y=${tmp.y.toFixed(3)}m diverges from guide y=${guideY.toFixed(3)}m`,
          );
        }
      }
    }

    expect(issues, issues.slice(0, 25).join('\n')).toEqual([]);
  });

  it('audits universal ContactMode primary-contact grounding across ALL animations (no floating bodies, knees, hips, feet, or planted hands)', () => {
    const rootGroup = new Group();
    const model = loadRealTrainerSkeleton();
    rootGroup.add(model);
    rootGroup.updateMatrixWorld(true);

    const restMap = new Map<Bone, BoneRestData>();
    const skel = bindAvatarSkeleton(model, rootGroup, restMap);
    const vectors: MannequinVectors = {
      vLHd: new Vector3(),
      vRHd: new Vector3(),
      vLKn: new Vector3(),
      vRKn: new Vector3(),
      vLAn: new Vector3(),
      vRAn: new Vector3(),
      vLTo: new Vector3(),
      vRTo: new Vector3(),
    };
    const applyPose = createAvatarPoseApplier(rootGroup, skel, restMap, vectors);
    const tmp = new Vector3();

    const boneY = (bone: Bone | null): number => {
      if (!bone) return Number.POSITIVE_INFINITY;
      bone.getWorldPosition(tmp);
      return tmp.y;
    };

    const lowestBoneSummary = (): string => {
      const checks: Array<[string, Bone | null, number]> = [
        ['hips', skel.hips, 0.075],
        ['spine2', skel.spine2, 0.075],
        ['head', skel.head, 0.085],
        ['lHand', skel.leftHand, 0.036],
        ['rHand', skel.rightHand, 0.036],
        ['lKnee', skel.leftKnee, 0.045],
        ['rKnee', skel.rightKnee, 0.045],
        ['lAnkle', skel.leftAnkle, skel.restSoleOffsetY + 0.01],
        ['rAnkle', skel.rightAnkle, skel.restSoleOffsetY + 0.01],
        ['lToe', skel.leftToe, skel.restSoleOffsetY],
        ['rToe', skel.rightToe, skel.restSoleOffsetY],
      ];
      let lowName = 'none';
      let lowY = Number.POSITIVE_INFINITY;
      for (const [name, b, rad] of checks) {
        if (!b) continue;
        const sy = boneY(b) - rad;
        if (sy < lowY) {
          lowY = sy;
          lowName = name;
        }
      }
      return `lowest=${lowName}(${lowY.toFixed(3)}m)`;
    };

    const issues: string[] = [];
    const sampleSteps = 20;

    for (const animationId of ALL_3D_ANIMATION_IDS) {
      const mode = ANIMATION_CONTACT_MODES[animationId];
      let worstContactMsg = '';
      let worstContactExcess = 0;

      const record = (msg: string, excess: number) => {
        if (excess > worstContactExcess) {
          worstContactExcess = excess;
          worstContactMsg = `${msg} [${lowestBoneSummary()}]`;
        }
      };

      for (let i = 0; i <= sampleSteps; i++) {
        const rawT = (i % sampleSteps) / sampleSteps;
        const { pose } = computeAnimation3DFrame(animationId, rawT);
        applyPose(pose, animationId);
        rootGroup.updateMatrixWorld(true);

        const tag = `${animationId}@${rawT.toFixed(2)} [${mode}]`;
        const isFoamRoller = pose.prop.kind === 'foam-roller';
        const hipsSurfY = boneY(skel.hips) - 0.075;
        const spine2SurfY = boneY(skel.spine2) - 0.075;
        const minKneeSurfY = Math.min(boneY(skel.leftKnee), boneY(skel.rightKnee)) - 0.045;
        const minHandY = Math.min(boneY(skel.leftHand), boneY(skel.rightHand));
        const minToeSurfY =
          Math.min(boneY(skel.leftToe), boneY(skel.rightToe)) - skel.restSoleOffsetY;

        if (mode === 'feet-planted') {
          if (minToeSurfY > 0.045) {
            record(
              `${tag}: standing feet floating (minToeSurfY=${minToeSurfY.toFixed(3)}m)`,
              minToeSurfY - 0.045,
            );
          }
        } else if (mode === 'hands-and-toes') {
          if (minHandY > 0.075) {
            record(
              `${tag}: plank hands floating (minHandY=${minHandY.toFixed(3)}m)`,
              minHandY - 0.075,
            );
          }
          if (minToeSurfY > 0.065) {
            record(
              `${tag}: plank toes floating (minToeSurfY=${minToeSurfY.toFixed(3)}m)`,
              minToeSurfY - 0.065,
            );
          }
        } else if (mode === 'hands-and-knees') {
          if (minKneeSurfY > 0.045) {
            record(
              `${tag}: kneeling knees floating (minKneeSurfY=${minKneeSurfY.toFixed(3)}m)`,
              minKneeSurfY - 0.045,
            );
          }
          if (minHandY > 0.08) {
            record(
              `${tag}: quadruped hands floating (minHandY=${minHandY.toFixed(3)}m)`,
              minHandY - 0.08,
            );
          }
        } else if (mode === 'supine-back' && !isFoamRoller) {
          const isBridged = pose.pelvis.y > pose.chest.y + 0.01;
          if (!isBridged && hipsSurfY > 0.045) {
            record(
              `${tag}: supine hips floating (hipsSurfY=${hipsSurfY.toFixed(3)}m)`,
              hipsSurfY - 0.045,
            );
          } else if (isBridged && spine2SurfY > 0.01) {
            record(
              `${tag}: bridged supine upper-back floating (spine2SurfY=${spine2SurfY.toFixed(3)}m)`,
              spine2SurfY - 0.01,
            );
          }
        } else if (mode === 'seated-mat' && !isFoamRoller) {
          if (hipsSurfY > 0.045) {
            record(
              `${tag}: seated hips floating (hipsSurfY=${hipsSurfY.toFixed(3)}m)`,
              hipsSurfY - 0.045,
            );
          }
        } else if (mode === 'prone-floor' && !isFoamRoller) {
          if (hipsSurfY > 0.06) {
            record(
              `${tag}: prone hips floating (hipsSurfY=${hipsSurfY.toFixed(3)}m)`,
              hipsSurfY - 0.06,
            );
          }
        } else if (mode === 'side-lying') {
          if (hipsSurfY > 0.06) {
            record(
              `${tag}: side-lying hips floating (hipsSurfY=${hipsSurfY.toFixed(3)}m)`,
              hipsSurfY - 0.06,
            );
          }
        } else if (mode === 'lunge-floor') {
          if (minToeSurfY > 0.05) {
            record(
              `${tag}: lunge feet floating (minToeSurfY=${minToeSurfY.toFixed(3)}m)`,
              minToeSurfY - 0.05,
            );
          }
        }

        // Universal planted-hand check: any hand with pose hand.y <= 0.09 on floor-contact modes must rest on mat
        if (
          (mode === 'hands-and-knees' ||
            mode === 'hands-and-toes' ||
            mode === 'prone-floor' ||
            mode === 'lunge-floor') &&
          !isFoamRoller
        ) {
          if (pose.leftArm.hand.y <= 0.09) {
            const ly = boneY(skel.leftHand);
            if (ly > 0.085) {
              record(`${tag}: planted left hand floating (y=${ly.toFixed(3)}m)`, ly - 0.085);
            }
          }
          if (pose.rightArm.hand.y <= 0.09) {
            const ry = boneY(skel.rightHand);
            if (ry > 0.085) {
              record(`${tag}: planted right hand floating (y=${ry.toFixed(3)}m)`, ry - 0.085);
            }
          }
        }
        // Universal planted-foot check on supine/seated mat poses (e.g. glute-bridge, crunch, floor-press)
        const curSoleQ = new Quaternion();
        const invRestSoleQ = new Quaternion();
        const soleFwdV = new Vector3();
        const solePitchDeg = (ankle: Bone | null): number => {
          if (!ankle) return 0;
          const rest = restMap.get(ankle);
          if (!rest) return 0;
          ankle.getWorldQuaternion(curSoleQ);
          invRestSoleQ.copy(rest.restWorldQuat).invert();
          soleFwdV.copy(rest.restWorldDir).applyQuaternion(curSoleQ.multiply(invRestSoleQ));
          return (Math.asin(Math.max(-1, Math.min(1, soleFwdV.normalize().y))) * 180) / Math.PI;
        };

        if ((mode === 'supine-back' || mode === 'seated-mat') && !isFoamRoller) {
          if (
            pose.leftLeg.ankle.y <= 0.1 &&
            Math.abs(pose.leftLeg.toe.y - pose.leftLeg.ankle.y) < 0.08
          ) {
            const lSoleY =
              Math.min(boneY(skel.leftAnkle), boneY(skel.leftToe)) - skel.restSoleOffsetY;
            if (lSoleY > 0.012) {
              record(
                `${tag}: planted left foot floating off mat (lSoleY=${lSoleY.toFixed(3)}m)`,
                lSoleY - 0.012,
              );
            }
            if (pose.leftLeg.ankle.y - pose.leftLeg.knee.y < -0.08) {
              const lPitch = solePitchDeg(skel.leftAnkle);
              if (Math.abs(lPitch) > 10) {
                record(
                  `${tag}: planted left shoe sole not flat on mat (solePitch=${lPitch.toFixed(1)}°)`,
                  (Math.abs(lPitch) - 10) * 0.01,
                );
              }
            }
          }
          if (
            pose.rightLeg.ankle.y <= 0.1 &&
            Math.abs(pose.rightLeg.toe.y - pose.rightLeg.ankle.y) < 0.08
          ) {
            const rSoleY =
              Math.min(boneY(skel.rightAnkle), boneY(skel.rightToe)) - skel.restSoleOffsetY;
            if (rSoleY > 0.012) {
              record(
                `${tag}: planted right foot floating off mat (rSoleY=${rSoleY.toFixed(3)}m)`,
                rSoleY - 0.012,
              );
            }
            if (pose.rightLeg.ankle.y - pose.rightLeg.knee.y < -0.08) {
              const rPitch = solePitchDeg(skel.rightAnkle);
              if (Math.abs(rPitch) > 10) {
                record(
                  `${tag}: planted right shoe sole not flat on mat (solePitch=${rPitch.toFixed(1)}°)`,
                  (Math.abs(rPitch) - 10) * 0.01,
                );
              }
            }
          }
        }
        // Universal prop-vs-body penetration audit: a single 2-hand dumbbell sits at the midpoint
        // between leftHand and rightHand and must never be buried inside the pelvis or torso,
        // and held dumbbells must never clip into the head/face.
        if (pose.prop.kind === 'dumbbells' && skel.leftHand && skel.rightHand) {
          const dbMid = new Vector3();
          const bodyPt = new Vector3();
          skel.leftHand.getWorldPosition(tmp);
          skel.rightHand.getWorldPosition(dbMid);
          if (skel.head) {
            skel.head.getWorldPosition(bodyPt);
            const dLH = tmp.distanceTo(bodyPt);
            const dRH = dbMid.distanceTo(bodyPt);
            if (dLH < 0.13) {
              record(
                `${tag}: left dumbbell clips into head (dist=${dLH.toFixed(3)}m < 0.130m)`,
                0.13 - dLH,
              );
            }
            if (dRH < 0.13) {
              record(
                `${tag}: right dumbbell clips into head (dist=${dRH.toFixed(3)}m < 0.130m)`,
                0.13 - dRH,
              );
            }
          }
          if (pose.prop.count === 1) {
            dbMid.add(tmp).multiplyScalar(0.5);
            const torsoChecks: Array<[string, Bone | null, number]> = [
              ['hips', skel.hips, 0.115],
              ['spine1', skel.spine1, 0.11],
              ['spine2', skel.spine2, 0.115],
            ];
            for (const [bName, b, minDist] of torsoChecks) {
              if (!b) continue;
              b.getWorldPosition(bodyPt);
              const dist = dbMid.distanceTo(bodyPt);
              if (dist < minDist) {
                record(
                  `${tag}: single dumbbell penetrates ${bName} (dist=${dist.toFixed(3)}m < ${minDist.toFixed(3)}m)`,
                  minDist - dist,
                );
              }
            }
          }
        }
        if (mode === 'feet-planted') {
          if (
            pose.leftLeg.ankle.y <= 0.055 &&
            Math.abs(pose.leftLeg.toe.y - pose.leftLeg.ankle.y) < 0.025
          ) {
            const lPitch = solePitchDeg(skel.leftAnkle);
            if (Math.abs(lPitch) > 10) {
              record(
                `${tag}: standing left shoe sole not flat (solePitch=${lPitch.toFixed(1)}°)`,
                (Math.abs(lPitch) - 10) * 0.01,
              );
            }
          }
          if (
            pose.rightLeg.ankle.y <= 0.055 &&
            Math.abs(pose.rightLeg.toe.y - pose.rightLeg.ankle.y) < 0.025
          ) {
            const rPitch = solePitchDeg(skel.rightAnkle);
            if (Math.abs(rPitch) > 10) {
              record(
                `${tag}: standing right shoe sole not flat (solePitch=${rPitch.toFixed(1)}°)`,
                (Math.abs(rPitch) - 10) * 0.01,
              );
            }
          }
        }
        // Universal wall-plane contact check for every animation with `pose.prop.kind === 'wall'`
        if (pose.prop.kind === 'wall') {
          const wallHalfThick = 0.03;
          const n = new Vector3(
            pose.prop.normal.x,
            pose.prop.normal.y,
            pose.prop.normal.z,
          ).normalize();
          const c = new Vector3(pose.prop.center.x, pose.prop.center.y, pose.prop.center.z);
          const wallSurf = (bone: Bone | null, rad: number): number => {
            if (!bone) return Number.POSITIVE_INFINITY;
            bone.getWorldPosition(tmp);
            return tmp.sub(c).dot(n) - wallHalfThick - rad;
          };

          const wallJoints: Array<[string, Bone | null, number]> = [
            ['hips', skel.hips, 0.075],
            ['spine2', skel.spine2, 0.075],
            ['head', skel.head, 0.08],
            ['lHand', skel.leftHand, 0.025],
            ['rHand', skel.rightHand, 0.025],
            ['lToe', skel.leftToe, 0.03],
            ['rToe', skel.rightToe, 0.03],
          ];
          let minWallSurf = Number.POSITIVE_INFINITY;
          let minWallJoint = 'none';
          for (const [jName, bone, rad] of wallJoints) {
            const d = wallSurf(bone, rad);
            if (d < minWallSurf) {
              minWallSurf = d;
              minWallJoint = jName;
            }
          }
          if (minWallSurf < -0.02) {
            record(
              `${tag}: clipping through wall (${minWallJoint} wallSurf=${minWallSurf.toFixed(3)}m)`,
              -0.02 - minWallSurf,
            );
          } else if (minWallSurf > 0.08) {
            record(
              `${tag}: floating away from wall (closest=${minWallJoint} wallSurf=${minWallSurf.toFixed(3)}m)`,
              minWallSurf - 0.08,
            );
          }

          // Face-to-wall poses (hands closer to wall than torso) must keep BOTH hands on the wall
          const torsoWallDist = Math.min(wallSurf(skel.hips, 0.075), wallSurf(skel.spine2, 0.075));
          const maxHandWallDist = Math.max(
            wallSurf(skel.leftHand, 0.025),
            wallSurf(skel.rightHand, 0.025),
          );
          if (maxHandWallDist < torsoWallDist && maxHandWallDist > 0.08) {
            record(
              `${tag}: wall-push hands floating off wall (maxHandWallDist=${maxHandWallDist.toFixed(3)}m)`,
              maxHandWallDist - 0.08,
            );
          }

          // Structural sightline & sunlight check: wall must never sit between initial camera/sun and trainer
          const camPos = CAMERA_PRESETS[pose.cameraPreset].position;
          const camSide = new Vector3(camPos.x, camPos.y, camPos.z).sub(c).dot(n);
          if (camSide <= 0.3) {
            record(
              `${tag}: wall blocks initial ${pose.cameraPreset} camera (camSide=${camSide.toFixed(2)}m)`,
              0.3 - camSide,
            );
          }
          const sunSide = new Vector3(2.4, 4.4, 3.2).normalize().dot(n);
          if (sunSide <= 0) {
            record(
              `${tag}: wall blocks key sun light (sunSide=${sunSide.toFixed(2)})`,
              -sunSide + 0.01,
            );
          }
        }
      }

      if (worstContactMsg) issues.push(worstContactMsg);
    }

    expect(issues, issues.join('\n')).toEqual([]);
  });

  it('audits anatomical Joint ROM & sideways ankle/knee/neck twist across all animations', () => {
    const rootGroup = new Group();
    const model = loadRealTrainerSkeleton();
    rootGroup.add(model);
    rootGroup.updateMatrixWorld(true);

    const restMap = new Map<Bone, BoneRestData>();
    const skel = bindAvatarSkeleton(model, rootGroup, restMap);
    const vectors: MannequinVectors = {
      vLHd: new Vector3(),
      vRHd: new Vector3(),
      vLKn: new Vector3(),
      vRKn: new Vector3(),
      vLAn: new Vector3(),
      vRAn: new Vector3(),
      vLTo: new Vector3(),
      vRTo: new Vector3(),
    };
    const applyPose = createAvatarPoseApplier(rootGroup, skel, restMap, vectors);

    const hipPos = new Vector3();
    const kneePos = new Vector3();
    const anklePos = new Vector3();
    const toePos = new Vector3();
    const thighDir = new Vector3();
    const shinDir = new Vector3();
    const footDir = new Vector3();
    const hingeAxis = new Vector3();

    const romLimits: Array<{ name: string; bone: Bone | null; maxDeg: number }> = [
      { name: 'leftAnkle', bone: skel.leftAnkle, maxDeg: 120 },
      { name: 'rightAnkle', bone: skel.rightAnkle, maxDeg: 120 },
      { name: 'leftKnee', bone: skel.leftKnee, maxDeg: 158 },
      { name: 'rightKnee', bone: skel.rightKnee, maxDeg: 158 },
      { name: 'leftForeArm', bone: skel.leftForeArm, maxDeg: 158 },
      { name: 'rightForeArm', bone: skel.rightForeArm, maxDeg: 158 },
      { name: 'neck', bone: skel.neck, maxDeg: 85 },
      { name: 'head', bone: skel.head, maxDeg: 95 },
      { name: 'spine1', bone: skel.spine1, maxDeg: 85 },
      { name: 'spine2', bone: skel.spine2, maxDeg: 85 },
    ];

    const issues: string[] = [];
    const sampleSteps = 20;

    for (const animationId of ALL_3D_ANIMATION_IDS) {
      let worstAnkleSideways = 0;
      let worstAnkleTag = '';
      let worstElbowMisalignDeg = 0;
      let worstElbowTag = '';
      const worstRom = new Map<string, { deg: number; tag: string }>();

      const armShPos = new Vector3();
      const armElPos = new Vector3();
      const armHdPos = new Vector3();
      const armUpper = new Vector3();
      const armLower = new Vector3();
      const armBendOut = new Vector3();
      const armCurQ = new Quaternion();
      const armBindDelta = new Quaternion();
      const armAnatBack = new Vector3();

      for (let i = 0; i <= sampleSteps; i++) {
        const rawT = (i % sampleSteps) / sampleSteps;
        const { pose } = computeAnimation3DFrame(animationId, rawT);
        applyPose(pose, animationId);
        rootGroup.updateMatrixWorld(true);
        const tag = `${animationId}@${rawT.toFixed(2)}`;

        // 1. Local joint ROM deviation from anatomical rest pose
        for (const { name, bone, maxDeg } of romLimits) {
          if (!bone) continue;
          const rest = restMap.get(bone);
          if (!rest) continue;
          const deg = (bone.quaternion.angleTo(rest.restLocalQuat) * 180) / Math.PI;
          if (deg > maxDeg) {
            const prev = worstRom.get(name);
            if (!prev || deg > prev.deg) worstRom.set(name, { deg, tag });
          }
        }

        // 2. World-space bent-knee sagittal ankle alignment (catches sideways-cranked ankles)
        const legPairs: Array<[string, Bone | null, Bone | null, Bone | null, Bone | null]> = [
          ['left', skel.leftUpLeg, skel.leftKnee, skel.leftAnkle, skel.leftToe],
          ['right', skel.rightUpLeg, skel.rightKnee, skel.rightAnkle, skel.rightToe],
        ];
        for (const [side, hip, knee, ankle, toe] of legPairs) {
          if (!hip || !knee || !ankle || !toe) continue;
          hip.getWorldPosition(hipPos);
          knee.getWorldPosition(kneePos);
          ankle.getWorldPosition(anklePos);
          toe.getWorldPosition(toePos);

          thighDir.subVectors(kneePos, hipPos).normalize();
          shinDir.subVectors(anklePos, kneePos).normalize();
          footDir.subVectors(toePos, anklePos).normalize();
          hingeAxis.crossVectors(thighDir, shinDir);
          const bendSin = hingeAxis.length();
          if (bendSin > 0.3) {
            hingeAxis.divideScalar(bendSin);
            const sidewaysDeg =
              (Math.asin(Math.min(1, Math.abs(footDir.dot(hingeAxis)))) * 180) / Math.PI;
            if (sidewaysDeg > worstAnkleSideways) {
              worstAnkleSideways = sidewaysDeg;
              worstAnkleTag = `${tag} (${side})`;
            }
          }
        }

        // 3. Universal elbow-hinge alignment check (catches backward-breaking / sideways-twisted elbows)
        const armPairs: Array<[string, Bone | null, Bone | null, Bone | null]> = [
          ['left', skel.leftArm, skel.leftForeArm, skel.leftHand],
          ['right', skel.rightArm, skel.rightForeArm, skel.rightHand],
        ];
        for (const [side, upper, fore, hand] of armPairs) {
          if (!upper || !fore || !hand) continue;
          const rest = restMap.get(upper);
          if (!rest) continue;
          upper.getWorldPosition(armShPos);
          fore.getWorldPosition(armElPos);
          hand.getWorldPosition(armHdPos);
          armUpper.subVectors(armElPos, armShPos).normalize();
          armLower.subVectors(armHdPos, armElPos).normalize();
          // Elbow apex points opposite the forearm flexion component perpendicular to upper arm
          armBendOut.copy(armLower).addScaledVector(armUpper, -armLower.dot(armUpper));
          const bendLen = armBendOut.length();
          if (bendLen > 0.3) {
            armBendOut.divideScalar(-bendLen); // points outward toward olecranon (back of elbow)
            upper.getWorldQuaternion(armCurQ);
            armBindDelta.copy(rest.restWorldQuat).invert().premultiply(armCurQ);
            // In standing A-pose, the back of the elbow (olecranon) faces world -Z
            armAnatBack.set(0, 0, -1).applyQuaternion(armBindDelta);
            armAnatBack.addScaledVector(armUpper, -armAnatBack.dot(armUpper));
            if (armAnatBack.lengthSq() > 1e-4) {
              armAnatBack.normalize();
              const misalignDeg =
                (Math.acos(Math.max(-1, Math.min(1, armAnatBack.dot(armBendOut)))) * 180) / Math.PI;
              if (misalignDeg > worstElbowMisalignDeg) {
                worstElbowMisalignDeg = misalignDeg;
                worstElbowTag = `${tag} (${side})`;
              }
            }
          }
          // 4. Structural horizontal-arm shoulder-line alignment check:
          // Whenever an upright torso extends an arm horizontally at shoulder height, the
          // shoulder joint must not sag below spine2 and the elbow/hand must stay level.
          const poseShoulder = side === 'left' ? pose.leftArm.shoulder : pose.rightArm.shoulder;
          const poseHand = side === 'left' ? pose.leftArm.hand : pose.rightArm.hand;
          const isUprightTorso = pose.chest.y - pose.pelvis.y > 0.4;
          const horizReach = Math.hypot(poseHand.x - poseShoulder.x, poseHand.z - poseShoulder.z);
          const handDeltaY = poseHand.y - poseShoulder.y;
          if (isUprightTorso && horizReach > 0.42 && handDeltaY > -0.045 && handDeltaY < 0.09) {
            if (skel.spine2) {
              skel.spine2.getWorldPosition(hipPos);
              if (armShPos.y < hipPos.y - 0.025) {
                issues.push(
                  `${tag} (${side}): horizontal-arm shoulder sags below chest line (shY=${armShPos.y.toFixed(3)}m vs spine2Y=${hipPos.y.toFixed(3)}m)`,
                );
              }
            }
            if (armElPos.y < armShPos.y - 0.025) {
              issues.push(
                `${tag} (${side}): horizontal-arm elbow droops below shoulder (elY=${armElPos.y.toFixed(3)}m vs shY=${armShPos.y.toFixed(3)}m)`,
              );
            }
            if (armHdPos.y < armShPos.y - 0.045 || armHdPos.y > armShPos.y + 0.12) {
              issues.push(
                `${tag} (${side}): horizontal-arm hand misaligned with shoulder (hdY=${armHdPos.y.toFixed(3)}m vs shY=${armShPos.y.toFixed(3)}m)`,
              );
            }
          }
        }
      }

      for (const [name, { deg, tag }] of worstRom) {
        issues.push(`${tag}: ${name} exceeded anatomical ROM (${deg.toFixed(1)}deg)`);
      }
      if (worstAnkleSideways > 32) {
        issues.push(
          `${worstAnkleTag}: ankle bent sideways ${worstAnkleSideways.toFixed(1)}deg out of leg sagittal plane (max 32deg)`,
        );
      }
      if (worstElbowMisalignDeg > 35) {
        issues.push(
          `${worstElbowTag}: elbow bent ${worstElbowMisalignDeg.toFixed(1)}deg out of anatomical hinge plane (max 35deg)`,
        );
      }
    }

    expect(issues, issues.join('\n')).toEqual([]);
  });

  it('audits 3D capsule-to-capsule body-vs-limb self-clipping across all animations', () => {
    const rootGroup = new Group();
    const model = loadRealTrainerSkeleton();
    rootGroup.add(model);
    rootGroup.updateMatrixWorld(true);

    const restMap = new Map<Bone, BoneRestData>();
    const skel = bindAvatarSkeleton(model, rootGroup, restMap);
    const vectors: MannequinVectors = {
      vLHd: new Vector3(),
      vRHd: new Vector3(),
      vLKn: new Vector3(),
      vRKn: new Vector3(),
      vLAn: new Vector3(),
      vRAn: new Vector3(),
      vLTo: new Vector3(),
      vRTo: new Vector3(),
    };
    const applyPose = createAvatarPoseApplier(rootGroup, skel, restMap, vectors);

    // Exact 3D closest distance between line segments P0-P1 and Q0-Q1
    const u = new Vector3();
    const v = new Vector3();
    const w = new Vector3();
    const c1 = new Vector3();
    const c2 = new Vector3();
    const segDist = (p0: Vector3, p1: Vector3, q0: Vector3, q1: Vector3): number => {
      u.subVectors(p1, p0);
      v.subVectors(q1, q0);
      w.subVectors(p0, q0);
      const a = u.dot(u);
      const b = u.dot(v);
      const c = v.dot(v);
      const d = u.dot(w);
      const e = v.dot(w);
      const D = a * c - b * b;
      let sN: number;
      let sD = D;
      let tN: number;
      let tD = D;
      if (D < 1e-8) {
        sN = 0;
        sD = 1;
        tN = e;
        tD = c;
      } else {
        sN = b * e - c * d;
        tN = a * e - b * d;
        if (sN < 0) {
          sN = 0;
          tN = e;
          tD = c;
        } else if (sN > sD) {
          sN = sD;
          tN = e + b;
          tD = c;
        }
      }
      if (tN < 0) {
        tN = 0;
        if (-d < 0) sN = 0;
        else if (-d > a) sN = sD;
        else {
          sN = -d;
          sD = a;
        }
      } else if (tN > tD) {
        tN = tD;
        if (-d + b < 0) sN = 0;
        else if (-d + b > a) sN = sD;
        else {
          sN = -d + b;
          sD = a;
        }
      }
      const sc = Math.abs(sN) < 1e-8 ? 0 : sN / sD;
      const tc = Math.abs(tN) < 1e-8 ? 0 : tN / tD;
      c1.copy(p0).addScaledVector(u, sc);
      c2.copy(q0).addScaledVector(v, tc);
      return c1.distanceTo(c2);
    };

    const sp1 = new Vector3();
    const sp2 = new Vector3();
    const hd = new Vector3();
    const lHip = new Vector3();
    const rHip = new Vector3();
    const lKnee = new Vector3();
    const rKnee = new Vector3();
    const lAnk = new Vector3();
    const rAnk = new Vector3();
    const lThigh0 = new Vector3();
    const rThigh0 = new Vector3();
    const lShin0 = new Vector3();
    const rShin0 = new Vector3();
    const lElb = new Vector3();
    const rElb = new Vector3();
    const lHand = new Vector3();
    const rHand = new Vector3();

    const issues: string[] = [];
    const sampleSteps = 20;

    for (const animationId of ALL_3D_ANIMATION_IDS) {
      let worstMsg = '';
      let worstExcess = 0;
      const record = (msg: string, excess: number) => {
        if (excess > worstExcess) {
          worstExcess = excess;
          worstMsg = msg;
        }
      };

      for (let i = 0; i <= sampleSteps; i++) {
        const rawT = (i % sampleSteps) / sampleSteps;
        const { pose } = computeAnimation3DFrame(animationId, rawT);
        applyPose(pose, animationId);
        rootGroup.updateMatrixWorld(true);

        if (
          !skel.spine1 ||
          !skel.spine2 ||
          !skel.head ||
          !skel.leftUpLeg ||
          !skel.rightUpLeg ||
          !skel.leftKnee ||
          !skel.rightKnee ||
          !skel.leftAnkle ||
          !skel.rightAnkle ||
          !skel.leftForeArm ||
          !skel.rightForeArm ||
          !skel.leftHand ||
          !skel.rightHand
        ) {
          continue;
        }

        skel.spine1.getWorldPosition(sp1);
        skel.spine2.getWorldPosition(sp2);
        skel.head.getWorldPosition(hd);
        skel.leftUpLeg.getWorldPosition(lHip);
        skel.rightUpLeg.getWorldPosition(rHip);
        skel.leftKnee.getWorldPosition(lKnee);
        skel.rightKnee.getWorldPosition(rKnee);
        skel.leftAnkle.getWorldPosition(lAnk);
        skel.rightAnkle.getWorldPosition(rAnk);
        skel.leftForeArm.getWorldPosition(lElb);
        skel.rightForeArm.getWorldPosition(rElb);
        skel.leftHand.getWorldPosition(lHand);
        skel.rightHand.getWorldPosition(rHand);

        // Start thigh capsule at 35% down from hip socket to avoid pelvis-hip junction false positives
        lThigh0.lerpVectors(lHip, lKnee, 0.35);
        rThigh0.lerpVectors(rHip, rKnee, 0.35);
        lShin0.lerpVectors(lKnee, lAnk, 0.25);
        rShin0.lerpVectors(rKnee, rAnk, 0.25);

        const tag = `${animationId}@${rawT.toFixed(2)}`;

        // 1. Torso (spine1 -> spine2) vs mid-to-distal thighs
        const dTorsoL = segDist(sp1, sp2, lThigh0, lKnee);
        if (dTorsoL < 0.115) {
          record(
            `${tag}: torso clips into left thigh (dist=${dTorsoL.toFixed(3)}m < 0.115m)`,
            0.115 - dTorsoL,
          );
        }
        const dTorsoR = segDist(sp1, sp2, rThigh0, rKnee);
        if (dTorsoR < 0.115) {
          record(
            `${tag}: torso clips into right thigh (dist=${dTorsoR.toFixed(3)}m < 0.115m)`,
            0.115 - dTorsoR,
          );
        }

        // 2. Head vs mid-to-distal thighs
        const dHeadL = segDist(hd, hd, lThigh0, lKnee);
        if (dHeadL < 0.115) {
          record(
            `${tag}: head clips into left thigh (dist=${dHeadL.toFixed(3)}m < 0.115m)`,
            0.115 - dHeadL,
          );
        }
        const dHeadR = segDist(hd, hd, rThigh0, rKnee);
        if (dHeadR < 0.115) {
          record(
            `${tag}: head clips into right thigh (dist=${dHeadR.toFixed(3)}m < 0.115m)`,
            0.115 - dHeadR,
          );
        }

        // 3. Lower legs crossing / clipping into each other
        const dShins = segDist(lShin0, lAnk, rShin0, rAnk);
        if (dShins < 0.065) {
          record(
            `${tag}: shins clip into each other (dist=${dShins.toFixed(3)}m < 0.065m)`,
            0.065 - dShins,
          );
        }

        // 4. Forearms slicing through thighs
        const dArmLThighL = segDist(lElb, lHand, lThigh0, lKnee);
        if (dArmLThighL < 0.06) {
          record(
            `${tag}: left forearm clips into left thigh (dist=${dArmLThighL.toFixed(3)}m < 0.060m)`,
            0.06 - dArmLThighL,
          );
        }
        const dArmRThighR = segDist(rElb, rHand, rThigh0, rKnee);
        if (dArmRThighR < 0.06) {
          record(
            `${tag}: right forearm clips into right thigh (dist=${dArmRThighR.toFixed(3)}m < 0.060m)`,
            0.06 - dArmRThighR,
          );
        }
      }

      if (worstMsg) issues.push(worstMsg);
    }

    expect(issues, issues.join('\n')).toEqual([]);
  });

  it('builds low-poly Phase 10 stage environments (terrace, zen-loft, dark) within 60 FPS polygon budget', () => {
    const scene = new Scene();
    const tracker = createResourceTracker();
    const lights = {
      hemi: new HemisphereLight(),
      ambient: new AmbientLight(),
      key: new DirectionalLight(),
      fill: new DirectionalLight(),
      rim: new DirectionalLight(),
    };
    const darkRing = new Mesh(new CircleGeometry(1.2, 16), new MeshStandardMaterial());
    scene.add(darkRing);

    const env = createStageEnvironments(scene, tracker, lights, darkRing, 'terrace');
    expect(scene.background).not.toBeNull();
    expect(darkRing.visible).toBe(false);

    // Verify total static triangle budget across BOTH rooms combined stays ultra-lightweight (< 3500 tris)
    let totalTriangles = 0;
    scene.traverse((obj) => {
      if ((obj as Mesh).isMesh) {
        const geo = (obj as Mesh).geometry;
        const count = geo.index ? geo.index.count : (geo.attributes.position?.count ?? 0);
        totalTriangles += Math.floor(count / 3);
      }
    });
    expect(totalTriangles).toBeLessThan(3500);

    env.setTheme('zen-loft');
    expect(scene.background).not.toBeNull();
    expect(darkRing.visible).toBe(false);
    env.setWallExerciseActive(true);
    env.setWallExerciseActive(false);

    env.setTheme('dark');
    expect(scene.background).toBeNull();
    expect(darkRing.visible).toBe(true);

    env.dispose();
    tracker.disposeAll();
  });
});
