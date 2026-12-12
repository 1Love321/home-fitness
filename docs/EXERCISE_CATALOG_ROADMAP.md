# Exercise Catalog Roadmap — Home Fitness Studio

A structured, machine-readable master database of **Freeletics-style single exercises** filtered strictly to the equipment configured in **Home Fitness Studio**:

- **Configured Equipment Tags**: `none` (Standing Bodyweight), `floor` (Floor / Mat), `dumbbells`, `bands` (Elastic / Resistance Bands), `wall`, `foam-roller`.
- **Excluded Equipment**: Pull-up bar, barbell, bench, kettlebell, jump rope, plyo box, weight plate, cable machine.
- **Status Tokens**:
  - `implemented` — exists in `src/domain/catalog/` (or `src/domain/warmupCooldown.ts`) with a verified 3D animation.
  - `not-implemented` — planned for future implementation; ready-to-use domain tags included.
- **Schema Tag Reference** (`src/domain/schema.ts`):
  - `Muscle Groups`: `upper`, `lower`, `abs` (listed **primary-first**, matching `orderExercisesForRecovery`).
  - `Required Equipment`: `none` (`[]`), `floor`, `dumbbells`, `bands`, `wall`, `foam-roller`.
  - `Styles`: `strength`, `pilates`, `mobility`.
  - `Durations`: `10, 15, 20` (minutes).

> **Note on Source**: Freeletics does not expose a public API for its private in-app exercise database. This catalog is compiled from Freeletics's public exercise library, official training guides (Bodyweight, Dumbbell Gain/Tone, Resistance Band Fundamentals, Foam Rolling), and classic Freeletics single exercises, mapped 1:1 to our app's domain schema.

---

## Summary Counts

| Category                                 | Implemented | Not Implemented |   Total |
| ---------------------------------------- | ----------: | --------------: | ------: |
| **Dumbbells**                            |          15 |              21 |      36 |
| **Bodyweight & Floor / Mat**             |          10 |              33 |      43 |
| **Elastic / Resistance Bands**           |           5 |              13 |      18 |
| **Wall**                                 |           3 |               5 |       8 |
| **Foam Roller**                          |           5 |               5 |      10 |
| **Pilates & Mobility (Built-In Extras)** |          14 |               0 |      14 |
| **Total**                                |      **52** |          **77** | **129** |

---

## 1. Dumbbells (`dumbbells`, optional `floor`)

| Status            | Exercise Name                       | App ID                | Muscle Groups  | Primary Focus                       | Required Equipment | Styles              | Durations    | Animation ID           |
| ----------------- | ----------------------------------- | --------------------- | -------------- | ----------------------------------- | ------------------ | ------------------- | ------------ | ---------------------- |
| `implemented`     | Dumbbell Overhead Shoulder Press    | `ex-overhead-press`   | `upper`        | Shoulders • Triceps                 | `dumbbells`        | `strength`          | `10, 15, 20` | `overhead-press`       |
| `implemented`     | Bent-Over Dumbbell Rows             | `ex-bent-row`         | `upper`        | Upper & Mid-Back • Rear Delts       | `dumbbells`        | `strength`          | `10, 15, 20` | `bent-row`             |
| `implemented`     | Dumbbell Floor Chest Press          | `ex-floor-press`      | `upper`        | Chest • Triceps                     | `dumbbells, floor` | `strength`          | `10, 15, 20` | `floor-press`          |
| `implemented`     | Standing Bicep Curls                | `ex-bicep-curl`       | `upper`        | Biceps • Forearms                   | `dumbbells`        | `strength`          | `10, 15, 20` | `bicep-curl`           |
| `implemented`     | Dumbbell Lateral Raises             | `ex-lateral-raise`    | `upper`        | Side Deltoids • Upper Traps         | `dumbbells`        | `strength`          | `10, 15, 20` | `lateral-raise`        |
| `implemented`     | Alternating Front Raises            | `ex-front-raise`      | `upper`        | Front Deltoids • Upper Chest        | `dumbbells`        | `strength`          | `15, 20`     | `front-raise`          |
| `implemented`     | Overhead Tricep Extensions          | `ex-tricep-extension` | `upper`        | Triceps • Core Stabilization        | `dumbbells`        | `strength`          | `10, 15, 20` | `tricep-extension`     |
| `implemented`     | Dumbbell Squats                     | `ex-squat`            | `lower`        | Quadriceps • Glutes • Core          | `dumbbells`        | `strength`          | `10, 15, 20` | `squat`                |
| `implemented`     | Slow-Tempo Dumbbell Squats          | `ex-tempo-squat`      | `lower`        | Quads • Glutes • Time-Under-Tension | `dumbbells`        | `strength`          | `15, 20`     | `squat`                |
| `implemented`     | Romanian Deadlifts (RDL)            | `ex-rdl`              | `lower`        | Hamstrings • Glutes • Lower Back    | `dumbbells`        | `strength`          | `10, 15, 20` | `rdl`                  |
| `implemented`     | Dumbbell Reverse Lunges             | `ex-reverse-lunge`    | `lower`        | Quads • Glutes • Balance            | `dumbbells`        | `strength`          | `10, 15, 20` | `reverse-lunge`        |
| `implemented`     | Dumbbell Glute Bridges              | `ex-glute-bridge`     | `lower, abs`   | Glutes • Hamstrings • Core          | `dumbbells, floor` | `strength, pilates` | `10, 15, 20` | `glute-bridge`         |
| `implemented`     | Dumbbell Russian Twists             | `ex-russian-twist`    | `abs`          | Obliques • Core Rotation            | `dumbbells, floor` | `strength`          | `10, 15, 20` | `russian-twist`        |
| `implemented`     | Weighted Dumbbell Crunches          | `ex-weighted-crunch`  | `abs`          | Upper Abs • Core Bracing            | `dumbbells, floor` | `strength`          | `15, 20`     | `crunch`               |
| `not-implemented` | Dumbbell Hammer Curls               | `—`                   | `upper`        | Brachialis • Biceps • Forearms      | `dumbbells`        | `strength`          | `10, 15, 20` | `new: hammer-curl`     |
| `not-implemented` | Dumbbell Arnold Press               | `—`                   | `upper`        | Shoulders • Front/Side Delts        | `dumbbells`        | `strength`          | `15, 20`     | `new: arnold-press`    |
| `not-implemented` | Dumbbell Push Press                 | `—`                   | `upper, lower` | Shoulders • Triceps • Leg Drive     | `dumbbells`        | `strength`          | `10, 15, 20` | `new: db-push-press`   |
| `not-implemented` | Dumbbell Floor Chest Fly            | `—`                   | `upper`        | Chest • Anterior Delts              | `dumbbells, floor` | `strength`          | `15, 20`     | `new: floor-fly`       |
| `not-implemented` | Dumbbell Floor Pullover             | `—`                   | `upper`        | Lats • Chest • Serratus             | `dumbbells, floor` | `strength`          | `15, 20`     | `new: db-pullover`     |
| `not-implemented` | Dumbbell Rear Delt Fly (Bent-Over)  | `—`                   | `upper`        | Rear Delts • Upper Back             | `dumbbells`        | `strength`          | `10, 15, 20` | `new: rear-delt-fly`   |
| `not-implemented` | Dumbbell Upright Rows               | `—`                   | `upper`        | Side Delts • Upper Traps            | `dumbbells`        | `strength`          | `10, 15, 20` | `new: upright-row`     |
| `not-implemented` | Dumbbell Shrugs                     | `—`                   | `upper`        | Upper Traps • Neck Support          | `dumbbells`        | `strength`          | `15, 20`     | `new: db-shrug`        |
| `not-implemented` | Dumbbell Tricep Kickbacks           | `—`                   | `upper`        | Triceps • Rear Delts                | `dumbbells`        | `strength`          | `10, 15, 20` | `new: tricep-kickback` |
| `not-implemented` | Dumbbell Floor Skull Crushers       | `—`                   | `upper`        | Triceps (Long Head)                 | `dumbbells, floor` | `strength`          | `15, 20`     | `new: skull-crusher`   |
| `not-implemented` | Single-Arm Dumbbell Row (Staggered) | `—`                   | `upper`        | Lats • Mid-Back • Core              | `dumbbells`        | `strength`          | `10, 15, 20` | `new: single-arm-row`  |
| `not-implemented` | Dumbbell Renegade Rows              | `—`                   | `upper, abs`   | Back • Core Anti-Rotation           | `dumbbells, floor` | `strength`          | `15, 20`     | `new: renegade-row`    |
| `not-implemented` | Dumbbell Goblet Squats              | `—`                   | `lower`        | Quads • Glutes • Upright Core       | `dumbbells`        | `strength`          | `10, 15, 20` | `new: goblet-squat`    |
| `not-implemented` | Dumbbell Sumo Squats                | `—`                   | `lower`        | Inner Thighs • Glutes • Quads       | `dumbbells`        | `strength`          | `10, 15, 20` | `new: sumo-squat`      |
| `not-implemented` | Dumbbell Front Squats               | `—`                   | `lower`        | Quads • Core • Upper Back           | `dumbbells`        | `strength`          | `15, 20`     | `new: db-front-squat`  |
| `not-implemented` | Dumbbell Forward Lunges             | `—`                   | `lower`        | Quads • Glutes • Deceleration       | `dumbbells`        | `strength`          | `10, 15, 20` | `new: forward-lunge`   |
| `not-implemented` | Dumbbell Side Lunges                | `—`                   | `lower`        | Adductors • Glutes • Quads          | `dumbbells`        | `strength`          | `15, 20`     | `new: side-lunge`      |
| `not-implemented` | Dumbbell Split Squats               | `—`                   | `lower`        | Quads • Glutes • Hip Stability      | `dumbbells`        | `strength`          | `10, 15, 20` | `new: split-squat`     |
| `not-implemented` | Single-Leg Dumbbell RDL             | `—`                   | `lower`        | Hamstrings • Glutes • Balance       | `dumbbells`        | `strength`          | `15, 20`     | `new: single-leg-rdl`  |
| `implemented`     | Dumbbell Calf Raises                | `ex-calf-raise`       | `lower`        | Calves • Ankle Stability            | `dumbbells`        | `strength`          | `15, 20`     | `calf-raise`           |
| `not-implemented` | Dumbbell Thrusters                  | `—`                   | `lower, upper` | Quads • Glutes • Shoulders          | `dumbbells`        | `strength`          | `10, 15, 20` | `new: db-thruster`     |
| `not-implemented` | Dumbbell Woodchoppers               | `—`                   | `abs, upper`   | Obliques • Rotational Core          | `dumbbells`        | `strength`          | `15, 20`     | `new: woodchopper`     |

---

## 2. Bodyweight & Floor / Mat (`none` or `floor`)

| Status            | Exercise Name                   | App ID                | Muscle Groups       | Primary Focus                        | Required Equipment | Styles                        | Durations    | Animation ID             |
| ----------------- | ------------------------------- | --------------------- | ------------------- | ------------------------------------ | ------------------ | ----------------------------- | ------------ | ------------------------ |
| `implemented`     | Classic Floor Push-Ups          | `ex-pushup`           | `upper`             | Chest • Triceps • Core               | `floor`            | `strength`                    | `10, 15, 20` | `push-up`                |
| `implemented`     | Prone Superman Holds            | `ex-superman`         | `upper, abs`        | Lower Back • Glutes • Rear Delts     | `floor`            | `strength, pilates, mobility` | `10, 15, 20` | `superman`               |
| `implemented`     | Bodyweight Squats               | `ex-bw-squat`         | `lower`             | Quadriceps • Glutes • Mobility       | `none`             | `strength, mobility`          | `10, 15, 20` | `squat`                  |
| `implemented`     | Bodyweight Reverse Lunges       | `ex-bw-reverse-lunge` | `lower`             | Quads • Glutes • Balance             | `none`             | `strength`                    | `10, 15, 20` | `reverse-lunge`          |
| `implemented`     | Bodyweight Glute Bridges        | `ex-bw-glute-bridge`  | `lower, abs`        | Glutes • Hamstrings • Core           | `floor`            | `strength, pilates`           | `10, 15, 20` | `glute-bridge`           |
| `implemented`     | Controlled Floor Crunches       | `ex-crunch`           | `abs`               | Upper Abs • Core Control             | `floor`            | `strength, pilates`           | `10, 15, 20` | `crunch`                 |
| `implemented`     | Lying Leg Raises                | `ex-leg-raise`        | `abs`               | Lower Abs • Hip Flexors              | `floor`            | `strength, pilates`           | `10, 15, 20` | `leg-raise`              |
| `implemented`     | High Plank Shoulder Taps        | `ex-plank-tap`        | `abs, upper`        | Deep Core • Shoulder Stability       | `floor`            | `strength`                    | `10, 15, 20` | `plank-tap`              |
| `implemented`     | Controlled Bird-Dogs            | `ex-bird-dog`         | `abs, upper`        | Deep Core • Lower Back • Glutes      | `floor`            | `strength, pilates, mobility` | `10, 15, 20` | `bird-dog`               |
| `implemented`     | Core Dead Bugs                  | `ex-dead-bug`         | `abs`               | Deep Core • Anti-Extension           | `floor`            | `strength, pilates`           | `10, 15, 20` | `dead-bug`               |
| `not-implemented` | Knee Pushups                    | `—`                   | `upper`             | Chest • Triceps (Scaled)             | `floor`            | `strength`                    | `10, 15, 20` | `new: knee-pushup`       |
| `not-implemented` | Diamond Pushups                 | `—`                   | `upper`             | Triceps • Inner Chest                | `floor`            | `strength`                    | `10, 15, 20` | `new: diamond-pushup`    |
| `not-implemented` | Wide Pushups                    | `—`                   | `upper`             | Outer Chest • Front Delts            | `floor`            | `strength`                    | `10, 15, 20` | `new: wide-pushup`       |
| `not-implemented` | Pike Pushups                    | `—`                   | `upper`             | Shoulders • Triceps                  | `floor`            | `strength`                    | `10, 15, 20` | `new: pike-pushup`       |
| `not-implemented` | Archer Pushups                  | `—`                   | `upper`             | Unilateral Chest • Shoulders         | `floor`            | `strength`                    | `15, 20`     | `new: archer-pushup`     |
| `not-implemented` | Spiderman Pushups               | `—`                   | `upper, abs`        | Chest • Obliques • Hip Mobility      | `floor`            | `strength`                    | `15, 20`     | `new: spiderman-pushup`  |
| `not-implemented` | Sphinx Pushups                  | `—`                   | `upper`             | Triceps • Shoulders • Core           | `floor`            | `strength`                    | `15, 20`     | `new: sphinx-pushup`     |
| `not-implemented` | Inchworm Pushups                | `—`                   | `upper, abs`        | Chest • Core • Hamstring Mobility    | `floor`            | `strength, mobility`          | `10, 15, 20` | `new: inchworm`          |
| `not-implemented` | Plank Switches (Commando Plank) | `—`                   | `upper, abs`        | Triceps • Shoulders • Core           | `floor`            | `strength`                    | `10, 15, 20` | `new: commando-plank`    |
| `not-implemented` | Burpees                         | `—`                   | `lower, upper, abs` | Full-Body Conditioning • Cardio      | `floor`            | `strength`                    | `10, 15, 20` | `new: burpee`            |
| `not-implemented` | Sprawls                         | `—`                   | `lower, abs`        | Full-Body Conditioning • Hips        | `floor`            | `strength`                    | `10, 15, 20` | `new: sprawl`            |
| `not-implemented` | Jumping Jacks                   | `—`                   | `lower, upper`      | Cardio • Calves • Shoulders          | `none`             | `strength, mobility`          | `10, 15, 20` | `new: jumping-jacks`     |
| `not-implemented` | High Knees                      | `—`                   | `lower, abs`        | Cardio • Hip Flexors • Calves        | `none`             | `strength`                    | `10, 15, 20` | `new: high-knees`        |
| `not-implemented` | Squat Jumps                     | `—`                   | `lower`             | Explosive Quads • Glutes • Calves    | `none`             | `strength`                    | `10, 15, 20` | `new: squat-jump`        |
| `not-implemented` | Forward Lunges                  | `—`                   | `lower`             | Quads • Glutes • Hamstrings          | `none`             | `strength`                    | `10, 15, 20` | `new: forward-lunge`     |
| `not-implemented` | Split Lunges (Jump Lunges)      | `—`                   | `lower`             | Explosive Quads • Glutes             | `none`             | `strength`                    | `15, 20`     | `new: split-lunge`       |
| `not-implemented` | Side Lunges                     | `—`                   | `lower`             | Adductors • Glutes • Hip Mobility    | `none`             | `strength, mobility`          | `10, 15, 20` | `new: side-lunge`        |
| `not-implemented` | Cossack Squats                  | `—`                   | `lower`             | Adductors • Glutes • Deep Mobility   | `none`             | `strength, mobility`          | `15, 20`     | `new: cossack-squat`     |
| `not-implemented` | Pistol Squats (Assisted/Full)   | `—`                   | `lower`             | Unilateral Quads • Glutes • Balance  | `none`             | `strength`                    | `15, 20`     | `new: pistol-squat`      |
| `not-implemented` | Shoulder Bridge Leg Raises      | `—`                   | `lower, abs`        | Glutes • Hamstrings • Stability      | `floor`            | `strength, pilates`           | `10, 15, 20` | `new: single-leg-bridge` |
| `not-implemented` | Bodyweight Calf Raises          | `—`                   | `lower`             | Calves • Ankle Stability             | `none`             | `strength`                    | `10, 15, 20` | `new: calf-raise`        |
| `not-implemented` | Standups                        | `—`                   | `lower, abs`        | Explosive Core • Hips • Legs         | `floor`            | `strength`                    | `15, 20`     | `new: standup`           |
| `not-implemented` | Climbers / Mountain Climbers    | `—`                   | `abs, lower`        | Core • Hip Flexors • Cardio          | `floor`            | `strength`                    | `10, 15, 20` | `new: mountain-climber`  |
| `not-implemented` | Situps                          | `—`                   | `abs`               | Full Rectus Abdominis • Hip Flexors  | `floor`            | `strength`                    | `10, 15, 20` | `new: situp`             |
| `not-implemented` | Bicycle Crunches                | `—`                   | `abs`               | Obliques • Upper & Lower Abs         | `floor`            | `strength, pilates`           | `10, 15, 20` | `new: bicycle-crunch`    |
| `not-implemented` | Jackknives (V-Ups)              | `—`                   | `abs`               | Upper & Lower Abs • Coordination     | `floor`            | `strength`                    | `10, 15, 20` | `new: jackknife`         |
| `not-implemented` | Flutter Kicks                   | `—`                   | `abs`               | Lower Abs • Hip Flexors              | `floor`            | `strength, pilates`           | `10, 15, 20` | `new: flutter-kicks`     |
| `not-implemented` | Forearm Plank Hold              | `—`                   | `abs`               | Deep Core • Isometric Stability      | `floor`            | `strength, pilates`           | `10, 15, 20` | `new: forearm-plank`     |
| `not-implemented` | Side Plank Hold                 | `—`                   | `abs`               | Obliques • Lateral Core              | `floor`            | `strength, pilates`           | `10, 15, 20` | `new: side-plank`        |
| `not-implemented` | Side Plank Twists               | `—`                   | `abs, upper`        | Obliques • Thoracic Rotation         | `floor`            | `strength, pilates`           | `15, 20`     | `new: side-plank-twist`  |
| `not-implemented` | Hollow Body Hold                | `—`                   | `abs`               | Deep Core • Anti-Extension           | `floor`            | `strength, pilates`           | `10, 15, 20` | `new: hollow-hold`       |
| `not-implemented` | Bear Crawl / Bear Hold          | `—`                   | `abs, upper, lower` | Full-Body Core • Shoulders • Quads   | `floor`            | `strength`                    | `10, 15, 20` | `new: bear-crawl`        |
| `not-implemented` | Crab Walk / Crab Reach          | `—`                   | `upper, lower, abs` | Triceps • Glutes • Shoulder Mobility | `floor`            | `strength, mobility`          | `15, 20`     | `new: crab-reach`        |

---

## 3. Elastic / Resistance Bands (`bands`, optional `floor`)

| Status            | Exercise Name                     | App ID                   | Muscle Groups | Primary Focus                    | Required Equipment | Styles               | Durations    | Animation ID               |
| ----------------- | --------------------------------- | ------------------------ | ------------- | -------------------------------- | ------------------ | -------------------- | ------------ | -------------------------- |
| `implemented`     | Band Pull-Aparts                  | `ex-band-pull-apart`     | `upper`       | Rear Delts • Mid-Back • Posture  | `bands`            | `strength, mobility` | `10, 15, 20` | `band-pull-apart`          |
| `implemented`     | Banded Bent-Over Rows             | `ex-band-row`            | `upper`       | Lats • Rhomboids • Biceps        | `bands`            | `strength`           | `10, 15, 20` | `band-row`                 |
| `implemented`     | Banded Bicep Curls                | `ex-band-bicep-curl`     | `upper`       | Biceps • Forearms                | `bands`            | `strength`           | `10, 15, 20` | `band-bicep-curl`          |
| `implemented`     | Banded Glute Kickbacks            | `ex-band-glute-kickback` | `lower`       | Glutes • Hamstrings • Core       | `bands, floor`     | `strength, pilates`  | `10, 15, 20` | `band-kickback`            |
| `implemented`     | Banded Clam Shells                | `ex-banded-clam-shells`  | `lower`       | Glute Medius • Hip Stability     | `bands, floor`     | `pilates, strength`  | `10, 15, 20` | `clam-shell`               |
| `not-implemented` | Banded Overhead Shoulder Press    | `—`                      | `upper`       | Shoulders • Triceps              | `bands`            | `strength`           | `10, 15, 20` | `new: band-overhead-press` |
| `not-implemented` | Banded Lateral Raises             | `—`                      | `upper`       | Side Deltoids                    | `bands`            | `strength`           | `10, 15, 20` | `new: band-lateral-raise`  |
| `not-implemented` | Banded Reverse Flys               | `—`                      | `upper`       | Rear Delts • Upper Back          | `bands`            | `strength`           | `15, 20`     | `new: band-reverse-fly`    |
| `not-implemented` | Banded Overhead Tricep Extensions | `—`                      | `upper`       | Triceps                          | `bands`            | `strength`           | `10, 15, 20` | `new: band-tricep-ext`     |
| `not-implemented` | Banded Pushups (Band Across Back) | `—`                      | `upper`       | Chest • Triceps • Lockout Power  | `bands, floor`     | `strength`           | `15, 20`     | `new: band-pushup`         |
| `not-implemented` | Banded Seated Rows                | `—`                      | `upper`       | Mid-Back • Lats • Posture        | `bands, floor`     | `strength, pilates`  | `10, 15, 20` | `new: band-seated-row`     |
| `not-implemented` | Banded Squats                     | `—`                      | `lower`       | Quads • Glutes • Band Tension    | `bands`            | `strength`           | `10, 15, 20` | `new: band-squat`          |
| `not-implemented` | Banded Romanian Deadlifts         | `—`                      | `lower`       | Hamstrings • Glutes • Back       | `bands`            | `strength`           | `10, 15, 20` | `new: band-rdl`            |
| `not-implemented` | Banded Reverse Lunges             | `—`                      | `lower`       | Quads • Glutes • Stability       | `bands`            | `strength`           | `15, 20`     | `new: band-lunge`          |
| `not-implemented` | Banded Glute Bridges (Mini-Band)  | `—`                      | `lower, abs`  | Glutes • Hip Abductors           | `bands, floor`     | `strength, pilates`  | `10, 15, 20` | `new: band-glute-bridge`   |
| `not-implemented` | Banded Lateral Monster Walks      | `—`                      | `lower`       | Glute Medius • Hip Stabilizers   | `bands`            | `strength, mobility` | `10, 15, 20` | `new: band-lateral-walk`   |
| `not-implemented` | Banded Reverse Woodchops          | `—`                      | `abs, upper`  | Obliques • Rotational Power      | `bands`            | `strength`           | `15, 20`     | `new: band-woodchop`       |
| `not-implemented` | Banded Shoulder Dislocations      | `—`                      | `upper`       | Shoulder Mobility • Chest Opener | `bands`            | `mobility`           | `10, 15, 20` | `new: band-dislocate`      |

---

## 4. Wall (`wall`)

| Status            | Exercise Name                    | App ID           | Muscle Groups | Primary Focus                   | Required Equipment | Styles              | Durations    | Animation ID               |
| ----------------- | -------------------------------- | ---------------- | ------------- | ------------------------------- | ------------------ | ------------------- | ------------ | -------------------------- |
| `implemented`     | Isometric Wall Sit               | `ex-wall-sit`    | `lower`       | Quadriceps • Glutes • Endurance | `wall`             | `strength`          | `10, 15, 20` | `wall-sit`                 |
| `implemented`     | Incline Wall Push-Ups            | `ex-wall-pushup` | `upper`       | Chest • Triceps • Shoulders     | `wall`             | `strength`          | `10, 15, 20` | `wall-pushup`              |
| `implemented`     | Wall Angels                      | `ex-wall-angels` | `upper`       | Upper Back • Scapular Mobility  | `wall`             | `mobility, pilates` | `10, 15, 20` | `wall-angels`              |
| `not-implemented` | Single-Leg Wall Sit              | `—`              | `lower`       | Unilateral Quads • Glutes       | `wall`             | `strength`          | `15, 20`     | `new: single-leg-wall-sit` |
| `not-implemented` | Wall-Assisted Handstand Hold     | `—`              | `upper, abs`  | Shoulders • Core • Inversion    | `wall, floor`      | `strength`          | `15, 20`     | `new: wall-handstand`      |
| `not-implemented` | Wall-Assisted Handstand Push-Ups | `—`              | `upper`       | Shoulders • Triceps (Advanced)  | `wall, floor`      | `strength`          | `15, 20`     | `new: wall-hspu`           |
| `not-implemented` | Wall Calf Stretch                | `—`              | `lower`       | Calves • Achilles Mobility      | `wall`             | `mobility`          | `10, 15, 20` | `new: wall-calf-stretch`   |
| `not-implemented` | Wall Chest / Pec Stretch         | `—`              | `upper`       | Chest • Anterior Shoulder       | `wall`             | `mobility`          | `10, 15, 20` | `new: wall-pec-stretch`    |

---

## 5. Foam Roller (`foam-roller`, `floor`)

| Status            | Exercise Name                    | App ID                 | Muscle Groups | Primary Focus                     | Required Equipment   | Styles              | Durations    | Animation ID            |
| ----------------- | -------------------------------- | ---------------------- | ------------- | --------------------------------- | -------------------- | ------------------- | ------------ | ----------------------- |
| `implemented`     | Thoracic Spine Extensions        | `ex-roller-thoracic`   | `upper`       | Upper Back • Thoracic Mobility    | `foam-roller, floor` | `mobility, pilates` | `10, 15, 20` | `roller-thoracic`       |
| `implemented`     | Quad & IT-Band Foam Roll         | `ex-roller-quad`       | `lower`       | Quads • Hip Flexors • Recovery    | `foam-roller, floor` | `mobility`          | `10, 15, 20` | `roller-quad`           |
| `implemented`     | Glute & Hip Foam Roll            | `ex-roller-glute`      | `lower`       | Glutes • Piriformis • Recovery    | `foam-roller, floor` | `mobility`          | `10, 15, 20` | `roller-glute`          |
| `implemented`     | Roller Core Dead Bugs            | `ex-roller-dead-bug`   | `abs`         | Deep Core • Balance               | `foam-roller, floor` | `strength, pilates` | `10, 15, 20` | `roller-core-march`     |
| `implemented`     | Foam Roller Core March           | `ex-roller-core-march` | `abs`         | Deep Core • Pelvic Stability      | `foam-roller, floor` | `pilates, mobility` | `10, 15, 20` | `roller-core-march`     |
| `not-implemented` | Calf Foam Roll                   | `—`                    | `lower`       | Calves • Ankle Recovery           | `foam-roller, floor` | `mobility`          | `10, 15, 20` | `new: roller-calf`      |
| `not-implemented` | Hamstring Foam Roll              | `—`                    | `lower`       | Hamstrings • Posterior Recovery   | `foam-roller, floor` | `mobility`          | `10, 15, 20` | `new: roller-hamstring` |
| `not-implemented` | Latissimus Dorsi (Lat) Foam Roll | `—`                    | `upper`       | Lats • Side-Lying Release         | `foam-roller, floor` | `mobility`          | `10, 15, 20` | `new: roller-lat`       |
| `not-implemented` | Adductor (Inner Thigh) Foam Roll | `—`                    | `lower`       | Inner Thighs • Hip Mobility       | `foam-roller, floor` | `mobility`          | `15, 20`     | `new: roller-adductor`  |
| `not-implemented` | Foam Roller Glute Bridges        | `—`                    | `lower, abs`  | Hamstrings • Glutes • Instability | `foam-roller, floor` | `strength, pilates` | `10, 15, 20` | `new: roller-bridge`    |

---

## 6. Pilates & Mobility / Recovery Catalog

| Status        | Exercise Name                         | App ID                       | Muscle Groups       | Primary Focus                           | Required Equipment | Styles              | Durations    | Animation ID              |
| ------------- | ------------------------------------- | ---------------------------- | ------------------- | --------------------------------------- | ------------------ | ------------------- | ------------ | ------------------------- |
| `implemented` | The Hundred                           | `ex-pilates-hundred`         | `abs`               | Deep Core • Breath Control              | `floor`            | `pilates`           | `10, 15, 20` | `pilates-hundred`         |
| `implemented` | Single-Leg Stretch                    | `ex-single-leg-stretch`      | `abs, lower`        | Core Endurance • Hip Control            | `floor`            | `pilates`           | `10, 15, 20` | `single-leg-stretch`      |
| `implemented` | Pilates Shoulder Bridge               | `ex-pilates-shoulder-bridge` | `lower, abs`        | Glutes • Spinal Articulation            | `floor`            | `pilates, mobility` | `10, 15, 20` | `glute-bridge`            |
| `implemented` | Swan Prep                             | `ex-swan-prep`               | `upper, abs`        | Upper Back • Thoracic Extension         | `floor`            | `pilates, mobility` | `10, 15, 20` | `swan-prep`               |
| `implemented` | Side-Lying Leg Lifts                  | `ex-side-leg-lift`           | `lower, abs`        | Outer Hips • Obliques                   | `floor`            | `pilates`           | `10, 15, 20` | `side-leg-lift`           |
| `implemented` | Seated Spine Twist                    | `ex-spine-twist`             | `abs, upper`        | Obliques • Thoracic Rotation            | `floor`            | `pilates, mobility` | `10, 15, 20` | `spine-twist`             |
| `implemented` | Pilates Swimming                      | `ex-pilates-swimming`        | `upper, lower, abs` | Posterior Chain • Coordination          | `floor`            | `pilates`           | `10, 15, 20` | `swimming`                |
| `implemented` | Cat-Cow Spinal Flow                   | `ex-cat-cow`                 | `upper, abs`        | Spine Mobility • Breath                 | `floor`            | `mobility, pilates` | `10, 15, 20` | `cat-cow`                 |
| `implemented` | World's Greatest Stretch              | `ex-worlds-greatest-stretch` | `lower, upper`      | Hips • Thoracic Spine • Hamstrings      | `floor`            | `mobility`          | `10, 15, 20` | `worlds-greatest-stretch` |
| `implemented` | Child's Pose                          | `ex-childs-pose`             | `upper, abs`        | Back Release • Shoulder Decompression   | `floor`            | `mobility, pilates` | `10, 15, 20` | `childs-pose`             |
| `implemented` | Lunge and Reach                       | `ex-lunge-and-reach`         | `lower, upper`      | Hip Flexors • Thoracic Extension        | `none`             | `mobility`          | `10, 15, 20` | `lunge-and-reach`         |
| `implemented` | Table Twists (Reverse Tabletop Reach) | `ex-table-twist`             | `upper, lower, abs` | Shoulders • Glutes • Full-Body Mobility | `floor`            | `mobility`          | `10, 15, 20` | `table-twist`             |
| `implemented` | Glutes Stretch (Figure-4)             | `ex-glute-stretch`           | `lower`             | Glutes • External Hip Rotation          | `floor`            | `mobility`          | `10, 15, 20` | `glute-stretch`           |
| `implemented` | Standing Leg Swings                   | `ex-leg-swings`              | `lower`             | Dynamic Hamstrings • Hip Flexors        | `none`             | `mobility`          | `10, 15, 20` | `leg-swings`              |

---

## 7. Built-In Warm-Up & Cool-Down Phase Drills (Already Implemented)

These 14 phase drills live in `src/domain/warmupCooldown.ts` and are automatically matched to every workout's target muscle groups and active Space equipment:

- **Warm-Up (7 `implemented`)**: `arm-circles`, `torso-twist`, `overhead-reach`, `hip-circles`, `knee-hug-march`, `cat-cow`, `worlds-greatest-stretch`.
- **Cool-Down (7 `implemented`)**: `cross-body-stretch`, `chest-opener`, `tricep-stretch`, `quad-stretch`, `hamstring-fold`, `cobra-stretch`, `childs-pose`.
