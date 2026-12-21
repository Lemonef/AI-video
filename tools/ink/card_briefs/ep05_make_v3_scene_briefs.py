"""Write the briefs of the 18 new scenes of ep05 cut v3 (plan: docs/briefs/ink-ep05-shots-v3.plan.md).

Only data lives here; prompts, references and gates come from ep05_make_scene_briefs.write_scene.
Run: python tools/ink/card_briefs/ep05_make_v3_scene_briefs.py [scene ...]"""
import sys

import ep05_make_scene_briefs as base

HOME = "Macedonia, a hill village, a warm evening memory. Green hills, stone house. No sea, no soldiers."
INDUS = "Wide river in the Indus plain, 326 BC. Green banks, reeds. No sea."
TENT = "Inside a shaded royal tent near the lower Indus, 325 BC. No sea."
EDGE = "Western edge of the Gedrosian desert, 325 BC. Bare ridge behind, first green fields and palm trees ahead. No sea."
WEARY = " Mouths are small plain lines or small plain dark open shapes, never teeth."
FACES_VIEWER = {'s46-your-hands', 's45-pour-front'}   # the shared cue says nobody looks at the viewer
# file -> (place, light, camera, who, spoken line, what is seen, helmet carried?)
V3 = {
    's29-runners': (base.INLAND, base.POUR_LIGHT, "DEEP view over the shoulder of one soldier at the far left edge, exactly three runners coming down a rocky slope toward us, the front runner at 40% height in the centre.", 'soldier',
        "A few men found a little water in the rocks and ran it to him.", "You turn your head toward them, your shoulder and round shield cut off by the left edge. The middle runner carries the upturned helmet level in both gloves, eyes on the water. The other two run close beside him. Dust behind their heels, a dark cleft in the rocks far above them.", True),
    's30-kingwalk': (base.INLAND, "High sun from upper right", "LOW view from inside the column, Alexander from behind at 62% height in the centre, exactly three soldiers' backs and shields cutting into the left and right edges.", 'both',
        "And the king? There's no horse. He's walking.", "Alexander walks away from us on foot, cloak dusty, shoulders low. One clear line of his sandal prints leads from the bottom edge to his heels. No horse, no saddle anywhere. Empty desert ahead of him.", False),
    's43-they-see': (base.INLAND, base.POUR_LIGHT, "MEDIUM front view, exactly five soldiers shoulder to shoulder from the waist up, filling the frame from edge to edge, you in the middle at 78% height.", 'soldier',
        "Every man watching gets it, without a word.", "All ten eyes look at the same point just beside the viewer. From left to right the men stand straighter: the first still sags, the last stands tall with his shield up. Quiet awe, no smiles, no cheering.", False),
    's45-pour-front': (base.INLAND, base.POUR_LIGHT, "MEDIUM front view, Alexander in the centre from the knees up at 85% height, a row of exactly six small soldiers far behind him.", 'alexander',
        "He pours it out.", "He looks straight ahead over the viewer, calm, mouth closed, lips dry. Both arms hold the helmet out to his left side at chest height and tip it; one clear stream of water falls to the bottom edge. The soldiers behind have all stopped walking. The helmet is a dull bronze open-face Greek helmet, never worn, turned sideways with its opening angled down so the water runs over the rim.", False),
    's46-your-hands': (base.INLAND, base.POUR_LIGHT, "FIRST-PERSON view looking down your own two arms, your two white gloves in the lower centre holding the full helmet, exactly five men in a half circle behind it, Alexander in the middle of them at 40% height.", 'both',
        "If they'd run that helmet to you instead. Would you have drunk it?", "We see no viewer body, only two arms coming from the bottom corners. The water in the helmet is still and bright. All five men look straight at the viewer and wait.", True),
    's31-farbank': (base.RIVER, "Bright morning sun from left", "VERY WIDE view across broad water, exactly two soldiers from behind, small at the lower left, 22% height.", 'body',
        "Across the water, people say, the land is rich.", "The far bank is deep green with fields, thatched villages and smoke from many hearths. It fades into soft haze. No elephants, no army in sight. The two men stare at it, shields on the ground.", False),
    's32-home': (HOME, "Low golden evening sun from right", "MEDIUM, exactly five people in and beside one stone doorway on the left third, an empty road curving away to the upper right.", 'body',
        "The men want to see their parents, their wives, their kids.", "An old bearded father and an old mother on a bench, a wife with dark hair standing with one hand over her eyes, a boy and a small girl on the step. Village clothes in cream, ochre and faded blue, no soldiers. All five look down the empty road. An extra bowl stands on the table.", False),
    's33-shipyard': (INDUS, "Bright morning sun from left", "WIDE and busy, exactly eight workers, two nearest at 36% height sawing a plank on the left, a finished wooden ship sliding into the water at right.", 'body',
        "First you build boats and ride the rivers down toward the ocean.", "Two men saw, two carry a plank, four push the ship by its stern. Ribs of two half-built hulls stand behind. More ships with cream sails already ride down the river into the distance. Wood chips, rope and clay tar pots in front.", False),
    's34-locals': (TENT, "High left sunlight filtered through linen", "MEDIUM around a low table, exactly four men, two elderly locals at right at 70% height, Alexander leaning in from the left, Nearchus behind his shoulder.", 'alexander',
        "The locals told him a queen once came out of this desert with twenty men.", "Exception to the bare heads: both locals wear turbans. They wear undyed wraps; one lays a flat hand on a large bare patch of a hide map and shakes his head. Alexander leans on both gloves over the map, eyes bright, small smile. Nearchus, short dark beard and sea-blue tunic, looks at Alexander, worried. The map has only plain drawn hills and a coast, no writing.", False),
    's35-deepsand': (base.INLAND, "Steep afternoon sun from right", "VERY LOW camera at sand level, one two-wheeled supply wagon in the centre sunk to its axle, exactly four men around it at 45% height.", 'soldier',
        "The wagons can't get through.", "The near wheel fills the lower left, buried to the hub in soft sand. Two men push from behind, in sand to their shins; you pull a spoke; one man holds the harness of a tired mule. The rest of the train waits in a long line behind them.", False),
    's36-sleepers': (base.INLAND, "Night, cool moonlight from upper left", "WIDE and high, exactly three men lying asleep in the lower left third, the column of ten small men walking away to the upper right.", 'body',
        "So men fall asleep. On their feet, then in the sand.", "One lies on his side with his shield under his head, one lies curled up with his knees drawn in, one has fallen flat with his arm still through the shield strap. A long row of footprints leads from them to the walkers. Nobody in the column looks back.", False),
    's37-lost': (base.INLAND, "Harsh noon sun from above", "EXTREMELY WIDE, exactly one tiny soldier at 9% height right of centre between huge dunes.", 'soldier',
        "Arrian says they died out there like men lost at sea.", "The dunes rise and curl like great frozen sea waves around him, crest behind crest. A thin line of footprints ahead of him fades out under blown sand. He has stopped where it ends. No sea, no water.", False),
    's38-gulp': (base.INLAND, "Low evening sun from right", "CLOSE at water level, exactly four men at the edge of a rock pool, the two nearest at 50% height with their faces in the water.", 'body',
        "Some men drink so much, so fast, that it kills them.", "Two men lie on their bellies and gulp, water running over their heads. A third scoops with both gloves, eyes wide. Behind them a fourth man grabs his friend's shoulder to pull him back. Dropped shields and an empty water skin on the wet rock.", False),
    's39-storm-far': (base.INLAND, "Night, faint moonlight from upper right", "DEEP WIDE view, a small quiet camp with five low tents beside a thin stream in the lower third, exactly two seated men at a small fire at 14% height, black mountains far behind.", 'body',
        "Far off in the mountains, where none of you can see, it's raining.", "Over the far peaks hangs one heavy cloud with grey streaks of rain and one thin lightning flash. The sky above the camp is clear with stars. The two men look into their fire, not at the mountains.", False),
    's40-guides': (base.INLAND, "Dusty pale sun from left", "MEDIUM WIDE, exactly four men, two local guides in the centre at 55% height, you and one soldier waiting at the left edge.", 'soldier',
        "The guides admit it. They're lost.", "Exception to the bare heads: both guides wear head cloths, blown sideways by the wind, and undyed wraps. One holds both open hands out, the other scratches his head and looks at the ground where the track vanishes under fresh sand ripples. Low streaks of sand blow across their ankles.", False),
    's41-six': (base.INLAND, "Harsh noon sun from upper left", "WIDE, exactly six riders on brown horses riding to the right, Alexander first at 40% height, three other exhausted horses without riders left behind at the far left.", 'alexander',
        "He rides ahead with a few men. Their horses give out in the heat. He keeps going with five.", "One horse lies on its side, resting its head on the sand, two stand with hanging heads and loose reins. The six sit low over their horses’ necks, simple saddle cloths, no stirrups, tired but moving, gaps between them, hoof tracks leading back to the three horses. Exactly nine horses in all, each with four legs. No blood.", False),
    's42-shore': (base.BEACH, "Late afternoon sun from left", "LONG view along the beach, a row of about twelve men kneeling at holes dug in the gravel, you nearest at the lower right at 42% height.", 'soldier',
        "Seven days along the shore, drinking from holes dug in the beach.", "Every man except you bends over his own small hole and drinks from cupped gloves. You wipe your mouth and close your eyes in relief. Small waves on the right, pale cliffs on the left, the row gets smaller toward the horizon.", False),
    's44-out': (EDGE, "Soft early sun from right", "VERY WIDE from the green fields looking back, a broken line of exactly fourteen tiny survivors coming down out of the last bare ridge, the nearest at 16% height.", 'body',
        "You get out. A great part of the army doesn't.", "Big empty gaps in the line where men should be. Two men hold up a third, one drags his shield. A farmer's low wall, green barley and two palm trees in front. No cheering.", False),
}


def main():
    masters = {who: f"{base.INK}/sheets/master_{who}.png" for who in base.COSTUME}
    cue = base.PEOPLE_CUE
    for key in sys.argv[1:] or V3:
        base.PEOPLE_CUE = cue.replace(" Nobody looks at the viewer.", "") if key in FACES_VIEWER else cue
        place, light, shot, who, spoken, action, helmet = V3[key]
        base.PLACE[key], base.LIGHT[key], base.SHOT[key] = place, light, shot
        base.write_scene(key, who, spoken, action + WEARY + (" " + base.CARRIED if helmet else ""), masters)


if __name__ == "__main__":
    main()
