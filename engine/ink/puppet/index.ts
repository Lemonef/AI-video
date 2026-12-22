/**
 * Puppet anchors at the feet (x, y). Pose limbs use local shoulder/hip,
 * elbow/knee and wrist/ankle coordinates. facing mirrors the entire puppet.
 * bodyOffset and seeded motion move the torso, arms and head over the feet.
 * tilt adds degrees to the pose's head tilt. cloak adds hem sway in local px.
 * leftHand/rightHand render at the wrist origin with +x along the forearm.
 * point extends the right index finger. bust omits limbs and ground shadow.
 * hideShadow also hides the shadow in full detail.
 * Costumes: king, soldier, elder, officer, priest.
 * Head and Helmet share a head-centered origin (Puppet local 3, -286).
 * gaze is [x,y] in -1..1 (right/down positive). tears is 0..1.
 * frame and seed drive blinking. brow raises the question face's right brow.
' * Outfit slots take a React node or a function of frame, cloak and fromBehind.
 * back sits behind the body. body replaces the tunic and front goes above it.
 * sleeveShape starts at the shoulder with +x along the upper arm. Use null
 * for a bare arm. Hand details draw over the fist and follow the wrist.
 * headBack, headTop and headFront share the head origin and tilt. Use
 * fromBehind in outfit slots to draw rear hair, drape and belts.
 * smugBrows overrides the two brow paths for the smug face.
 * eyeScale scales eye dots. closedEye forces the blink stroke on either eye.
 * silhouette fills the whole figure in one colour and suppresses the face.
 * overlay sits above the body and arms and below the head.
 * Outfit width is clamped to .8..1.5. Shoulders and hips scale horizontally.
 * Elbows follow shoulders and wrists near the center move proportionally less.
 * lean rotates the upper body around (0,-91). blendPose defaults lean to zero.
 * openLeftHand opens the left palm. rightArmOverHead raises its drawing layer.
 * poses and blendPose provide local joint coordinates. openRightHand opens'
 * the right palm and leftArmInFront draws the left arm over the tunic.
 * For sit, place the seat
 * at local y=-91 (e.g. suitcase scale 91/126 relative to the puppet).
 * walkPose takes phase in cycles and signed stride in local px per step.
 * Apply its pose and bodyOffset. Move the root by groundSpeed * phase in local
 * px (multiply by Puppet scale and facing for screen px).
 * Crowd accepts pose, face, gaze, tilt and bounce as values or functions of
 * the soldier seed. Bounce 0..1 controls seeded jump height.
 * Shadow anchors at its center. Crate and Suitcase anchor at their base.
 * Suitcase handleLift 0..1 raises its grip from local (0,-117) to (0,-165).
 * When held, offset and scale the suitcase so the grip meets the wrist.
 * FlipChart anchors at the page hinge. flip 0..1 turns the cover, arrow 0..1
 * draws the default map's arrow, children replace the map in x=14..407,
 * y=12..416. lean rotates about (205,565). flipChartPageEdge(flip, lean)
 * returns the moving cover's lower midpoint relative to the chart origin.
 * ink supplies palette tokens. edge supplies the non-scaling 5 px outline.
 */
export {Puppet, Crowd, Shadow, poses, blendPose, walkPose} from './person';
export type {Costume, PuppetProps, Pose, Point, Limb, Outfit, OutfitContext, OutfitSlot} from './person';
export {Head, Helmet} from './face';
export type {Face, Mouth, Extra, Gaze, ClosedEye} from './face';
export {Crate, Suitcase, FlipChart, flipChartPageEdge} from './props';
export {ink, edge} from './tokens';
