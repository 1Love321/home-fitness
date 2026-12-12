/**
 * Lightweight 4-phase rep cue & breath-cue metadata table for all animations.
 */

import type { AnimationId } from '../domain/schema';

export const DEFAULT_CUES = [
  'Lift / Drive',
  'Peak Squeeze',
  'Controlled Lower',
  'Reset Position',
] as const;

export interface AnimationCueMetadata {
  readonly cues: readonly [string, string, string, string];
  readonly breathCues?: readonly [string, string, string, string];
}

export const ANIMATION_CUES: Record<AnimationId, AnimationCueMetadata> = {
  'overhead-press': {
    cues: ['Press Overhead', 'Lockout Hold', 'Controlled Lower', 'Rack Reset'],
  },
  'bent-row': {
    cues: ['Pull Elbows Back', 'Squeeze Lats', 'Controlled Lower', 'Full Hang'],
  },
  'floor-press': {
    cues: ['Press Up', 'Lockout Hold', 'Lower to Floor', 'Floor Contact Pause'],
  },
  'bicep-curl': {
    cues: ['Curl & Rotate', 'Palms-Up Squeeze', 'Lower & Reset Grip', 'Neutral Hang'],
  },
  'lateral-raise': { cues: DEFAULT_CUES },
  'front-raise': { cues: DEFAULT_CUES },
  'tricep-extension': {
    cues: ['Extend Overhead', 'Peak Squeeze', 'Controlled Lower', 'Stretch Bottom'],
  },
  squat: { cues: ['Lower Hips', 'Bottom Hold', 'Drive Up', 'Tall Stand'] },
  rdl: { cues: ['Hinge Hips Back', 'Hamstring Stretch', 'Drive Hips Forward', 'Tall Stand'] },
  'reverse-lunge': {
    cues: ['Step Back & Lower', 'Knee Hover', 'Drive Through Front Heel', 'Stand Tall'],
  },
  'glute-bridge': { cues: ['Drive Hips Up', 'Squeeze Glutes', 'Lower Slowly', 'Reset on Mat'] },
  crunch: { cues: ['Curl Shoulders Up', 'Squeeze Abs', 'Lower Slowly', 'Relax Neck'] },
  'leg-raise': {
    cues: ['Lift Legs Up', 'Core Brace', 'Lower Under Control', 'Hover Above Mat'],
  },
  'russian-twist': {
    cues: ['Rotate Right', 'Oblique Squeeze', 'Rotate Left', 'Oblique Squeeze'],
  },
  'plank-tap': { cues: ['Tap Shoulder', 'Keep Hips Square', 'Plant Hand', 'Brace Core'] },
  'band-pull-apart': {
    cues: ['Pull Band Wide', 'Squeeze Blades', 'Return Slowly', 'Keep Arms Level'],
  },
  'band-row': { cues: ['Drive Elbows Back', 'Squeeze Lats', 'Control Return', 'Flat Back'] },
  'band-bicep-curl': {
    cues: ['Curl Against Band', 'Squeeze Biceps', '2s Slow Lower', 'Keep Tension'],
  },
  'band-kickback': {
    cues: ['Press Heel Back', 'Squeeze Glute', 'Return Controlled', 'Square Hips'],
  },
  'wall-sit': {
    cues: ['Press Back Flat', 'Hold 90° Knees', 'Breathe Steadily', 'Drive Through Heels'],
  },
  'wall-pushup': {
    cues: ['Lower Toward Wall', 'Brace Core', 'Press Away Smoothly', 'Keep Straight Line'],
  },
  'wall-angels': {
    cues: ['Slide Arms Up', 'Keep Wrists Back', 'Glide Down to W', 'Relax Neck'],
  },
  'push-up': {
    cues: ['Lower Chest Controlled', 'Pause Above Mat', 'Drive Up Strong', 'Keep Body Rigid'],
  },
  'bird-dog': {
    cues: ['Reach Opposite Arm & Leg', 'Hold Level Hips', 'Return to Tabletop', 'Brace Core'],
  },
  'dead-bug': {
    cues: [
      'Extend Opposite Arm & Leg',
      'Press Lower Back Flat',
      'Return to Center',
      'Exhale Slowly',
    ],
  },
  superman: {
    cues: ['Lift Chest & Legs', 'Squeeze Glutes & Back', 'Lower Smoothly', 'Keep Neck Neutral'],
  },
  'roller-thoracic': {
    cues: ['Open Chest Over Roller', 'Exhale & Relax', 'Curl Gently Up', 'Support Head Lightly'],
  },
  'roller-quad': {
    cues: ['Glide Forward Slowly', 'Pause on Tight Spot', 'Roll Back Controlled', 'Brace Core'],
  },
  'roller-glute': {
    cues: ['Roll Over Glute', 'Breathe Into Tension', 'Glide Back Gently', 'Keep Chest Tall'],
  },
  'roller-core-march': {
    cues: ['Float Knee to Tabletop', 'Balance on Roller', 'Lower Foot Softly', 'Brace Deep Core'],
    breathCues: ['Exhale Float', 'Exhale Balance', 'Inhale Lower', 'Inhale Center'],
  },
  'pilates-hundred': {
    cues: ['Pump Arms Crisp', 'Hold Scoop', 'Steady Rhythm', 'Imprint Spine'],
    breathCues: ['Inhale 5 Beats', 'Inhale Full', 'Exhale 5 Beats', 'Exhale Deep'],
  },
  'single-leg-stretch': {
    cues: ['Switch & Extend', 'Hug Knee In', 'Glide Smoothly', 'Brace Core'],
    breathCues: ['Exhale Switch', 'Exhale Scoop', 'Inhale Glide', 'Inhale Prepare'],
  },
  'swan-prep': {
    cues: ['Lengthen & Lift', 'Open Collarbones', 'Lower Smoothly', 'Anchor Pelvis'],
    breathCues: ['Inhale Lift', 'Inhale Lengthen', 'Exhale Lower', 'Exhale Soften'],
  },
  'side-leg-lift': {
    cues: ['Reach & Lift', 'Hold Glute Medius', 'Lower With Control', 'Stack Hips'],
    breathCues: ['Exhale Lift', 'Exhale Hold', 'Inhale Lower', 'Inhale Align'],
  },
  'spine-twist': {
    cues: ['Grow Tall & Rotate', 'Pulse Thoracic', 'Return to Center', 'Anchor Sit Bones'],
    breathCues: ['Exhale Twist', 'Exhale Lengthen', 'Inhale Center', 'Inhale Grow Tall'],
  },
  'clam-shell': {
    cues: ['Open Top Knee', 'Pause Against Band', 'Lower Slowly', 'Keep Heels Together'],
    breathCues: ['Exhale Open', 'Exhale Squeeze', 'Inhale Close', 'Inhale Stack Hips'],
  },
  swimming: {
    cues: ['Lift Opposite Limbs', 'Flutter Smoothly', 'Switch Sides', 'Lengthen Spine'],
    breathCues: ['Inhale 4 Beats', 'Inhale Long', 'Exhale 4 Beats', 'Exhale Steady'],
  },
  'cat-cow': {
    cues: ['Round Spine (Cat)', 'Press Floor Away', 'Arch Gently (Cow)', 'Broaden Chest'],
    breathCues: ['Exhale Round (Cat)', 'Exhale Empty', 'Inhale Arch (Cow)', 'Inhale Open'],
  },
  'worlds-greatest-stretch': {
    cues: ['Rotate Chest Open', 'Reach Skyward', 'Return Elbow Down', 'Sink Hips Gently'],
    breathCues: ['Inhale Open', 'Inhale Reach', 'Exhale Return', 'Exhale Sink'],
  },
  'childs-pose': {
    cues: ['Expand Back Ribs', 'Soften Shoulders', 'Melt Hips Back', 'Long Slow Exhale'],
    breathCues: ['Inhale Back Ribs', 'Inhale Full', 'Exhale Melt', 'Exhale Release'],
  },
  'arm-circles': {
    cues: ['Circle Forward Smooth', 'Open Shoulders', 'Reverse Backward', 'Keep Ribs Tall'],
    breathCues: ['Inhale Open', 'Inhale Wide', 'Exhale Reverse', 'Exhale Smooth'],
  },
  'torso-twist': {
    cues: ['Rotate Ribcage', 'Squeeze Shoulder Blades', 'Switch Smoothly', 'Keep Hips Square'],
    breathCues: ['Exhale Twist', 'Exhale Squeeze', 'Inhale Center', 'Exhale Other Side'],
  },
  'overhead-reach': {
    cues: ['Sweep Arms Wide', 'Reach Tall Overhead', 'Lower With Control', 'Keep Ribs Stacked'],
    breathCues: ['Inhale Sweep Up', 'Inhale Reach Tall', 'Exhale Lower', 'Exhale Relax'],
  },
  'cross-body-stretch': {
    cues: ['Draw Arm Across', 'Relax Shoulder Down', 'Breathe Slowly', 'Switch Sides Smoothly'],
    breathCues: ['Inhale Tall', 'Exhale Deepen', 'Inhale Soften', 'Exhale Release'],
  },
  'chest-opener': {
    cues: ['Clasp Hands Behind', 'Broaden Collarbones', 'Deep Belly Breath', 'Soften Neck'],
    breathCues: ['Inhale Open Chest', 'Inhale Expand', 'Exhale Melt Tension', 'Exhale Soften'],
  },
  'hip-circles': {
    cues: ['Hands on Hips', 'Wide Smooth Circles', 'Keep Feet Grounded', 'Reverse Halfway'],
    breathCues: ['Inhale Open Hips', 'Inhale Sweep', 'Exhale Circle Back', 'Exhale Smooth'],
  },
  'knee-hug-march': {
    cues: ['Draw Knee High', 'Hug Shin Gently', 'Stand Tall on Base Leg', 'Alternate Sides'],
    breathCues: ['Exhale Hug Knee', 'Exhale Balance', 'Inhale Lower Foot', 'Inhale Stand Tall'],
  },
  'quad-stretch': {
    cues: ['Draw Heel to Glute', 'Keep Knees Together', 'Tuck Pelvis Gently', 'Switch Halfway'],
    breathCues: ['Inhale Stand Tall', 'Exhale Deepen Quad', 'Inhale Soften', 'Exhale Release'],
  },
  'hamstring-fold': {
    cues: ['Soften Knees Slightly', 'Hinge From Hips', 'Relax Head & Neck', 'Roll Up Slowly'],
    breathCues: ['Inhale Lengthen Spine', 'Exhale Fold Forward', 'Inhale Soften', 'Exhale Rise'],
  },
  'cobra-stretch': {
    cues: [
      'Plant Palms Under Shoulders',
      'Lift Chest Gently',
      'Keep Hips Heavy',
      'Lower With Control',
    ],
    breathCues: ['Inhale Lift Chest', 'Inhale Open Abs', 'Exhale Soften Down', 'Exhale Relax'],
  },
  'tricep-stretch': {
    cues: [
      'Reach Elbow Overhead',
      'Guide Gently With Opposite Hand',
      'Keep Ribs Stacked',
      'Switch Halfway',
    ],
    breathCues: ['Inhale Tall Spine', 'Exhale Deepen Stretch', 'Inhale Soften', 'Exhale Release'],
  },
  'lunge-and-reach': {
    cues: [
      'Step Back Smoothly',
      'Reach Tall Overhead',
      'Open Hip Flexor & Chest',
      'Return to Standing',
    ],
    breathCues: ['Inhale Reach Up', 'Inhale Open Chest', 'Exhale Step Back', 'Exhale Reset Tall'],
  },
  'table-twist': {
    cues: [
      'Drive Hips Into Tabletop',
      'Reach Arm Overhead',
      'Open Chest & Shoulders',
      'Lower Hips With Control',
    ],
    breathCues: ['Inhale Lift & Reach', 'Inhale Open Chest', 'Exhale Lower Down', 'Exhale Reset'],
  },
  'glute-stretch': {
    cues: [
      'Cross Ankle Over Thigh',
      'Draw Knee Toward Chest',
      'Keep Lower Back Grounded',
      'Soften & Release Gently',
    ],
    breathCues: ['Inhale Prepare', 'Exhale Draw In', 'Inhale Soften Hip', 'Exhale Release'],
  },
  'leg-swings': {
    cues: [
      'Swing Leg Forward',
      'Keep Standing Knee Soft',
      'Sweep Leg Behind Glute',
      'Keep Torso Tall & Steady',
    ],
    breathCues: [
      'Exhale Swing Forward',
      'Inhale Sweep Back',
      'Exhale Swing Forward',
      'Inhale Flow',
    ],
  },
  woodchopper: {
    cues: [
      'Load Dumbbell Outside Lower Hip',
      'Sweep Diagonally Across Core',
      'Rotate Tall Past Opposite Shoulder',
      'Control Down & Switch Halfway',
    ],
  },
};

export function getAnimationCues(type: AnimationId): readonly [string, string, string, string] {
  return (ANIMATION_CUES[type] ?? ANIMATION_CUES['overhead-press']).cues;
}

export function getAnimationBreathCues(
  type: AnimationId,
): readonly [string, string, string, string] | null {
  return (ANIMATION_CUES[type] ?? ANIMATION_CUES['overhead-press']).breathCues ?? null;
}
