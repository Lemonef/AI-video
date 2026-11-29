"""Minute index 4 (video minute 5, b34-b41) plate pass, full auto 2026-11-29 under the min1-min4 rules. The old min5
used m4a_twenty_vs_sixty five times (b34, b35, b36, b38, b40), m4b twice (b38, b39, b40 = three) and a Moseley map
(already on screen in min1) plus the 1724 Blackbeard engraving (used three times across the video). After this pass
m4a stays only at b36, m4b only at b39, m4c only at b41, and four new plates take the slots whose words they match:
  b34[0] "they stopped last night outside the inlet ... the sandbanks" -> m4d_night_anchor
  b35[1] "no legal right to be here ... they came anyway"             -> m4e_maynard_anyway
  b38[1] "tells ships he has forty men when he has twenty"            -> m4f_forty_men
  b40[2] "three pairs of pistols across his chest"                    -> m4g_pistol_sash
b40[1] "slow-burning fuses under his hat, so smoke curls around his face" takes the Joseph Nicholls 1734 print
(bb_print_1734.jpg, smoke drawn coming from under his hat). Pyle's raid-ship painting was considered for b41 and
rejected: it shows a burning ship, the words say people give up without a fight.
"""
import importlib.util
import pathlib

_m = importlib.util.spec_from_file_location('min1c', pathlib.Path(__file__).with_name('scenes_min1c.py'))
_min1c = importlib.util.module_from_spec(_m)
_m.loader.exec_module(_min1c)
BOAT = _min1c.BOAT
NOTES = ('Min5 plate pass (full auto 11-29, same rules as min1-min4): four new plates so no plate repeats in the '
         'minute and each picture matches its words; the 1734 Nicholls print takes the fuses slot. m0c lessons: '
         'mid-size subjects, packed props, real sloop anatomy; no birds, exact counts, flags furled, no glow. '
         'm3g lesson: never ask for mist or fog (the shared AVOID bans it); text zones must be empty of masts, '
         'ropes, heads and arms too; officer hat is the bicorne from CAST. Free-leg review (groq, gemini) applied: text zones also clear of '
         'hats/arms/bowsprit, sailor looks straight at Maynard, no finger count for forty (arm flung wide instead), '
         'merchant mast out of frame, m4g cropped neck down, pistol pairs side by side.')
SCENES = [
    {'id': 'm4d_night_anchor', 'minute': 'minute 5 (b34: the navy stopped last night outside the inlet because they did not know the sandbanks; slow pan; text low right, a second tag upper left)',
     'goal': 'the navy waiting out the night: two small navy sloops riding at anchor outside the inlet, one of four navy sailors on watch at the bow staring uneasily at pale sandbanks just showing in the dark water ahead, the rest of the crew asleep on deck.',
     'cast': [('navy', 4)],
     'palette': 'Late night before dawn: deep dusty blue sky, the first faint grey-blue paling along the low horizon, dark slate water with desaturated pale grey sandbanks, worn brown wood; soft cool even light, no moon disc, no stars, no lanterns, no glow, gentle soft shadows. The air is clear (no fog, no haze).',
     'camera': 'EYE-LEVEL MEDIUM-WIDE view from the deck near the stern of the nearer navy sloop (' + BOAT + '), looking forward past the sleeping crew to the bow and the inlet beyond. FOREGROUND = a coiled anchor cable and a folded blanket cut by the bottom-left frame edge. MIDDLE = the deck with the sleepers and the watchman at the bow. BACK = flat dark water, two long pale sandbanks just breaking the surface in front of the bow, a low dark wooded shoreline with a gap in it (the inlet), and on the left a second navy sloop at anchor, small with distance. The upper LEFT quarter of the frame is plain night sky with nothing in it (no mast top, no bowsprit, no rigging, no spar, no rope, no head, no hat, no arm), for a text tag; the mast stands right of centre. The lower RIGHT quarter is plain dark water beside the hull with nothing in it (no rope, no hat, no arm), for a second tag.',
     'action': 'Exactly four navy sailors on the nearer sloop, no more, no fewer. Three lie asleep on the deck under blankets, one on his back with his mouth open snoring, one curled on his side, one sitting propped against a barrel with his chin on his chest. The fourth stands at the bow on watch, one hand on the forestay, leaning forward and squinting at the sandbanks with a worried frown. The second sloop shows only its hull, mast and furled sails, nobody visible aboard.',
     'props': 'the anchor cable running taut over the bow into the water, the forestay, the furled gaff mainsail, blankets, a barrel, a coiled rope, a water bucket. All sails and flags furled tight. No birds, no lights of any kind.',
     'scale': 'figures mid-size, the standing watchman about a third of the frame height; the far sloop about an eighth of the frame width.'},
    {'id': 'm4e_maynard_anyway', 'minute': 'minute 5 (b35: they have no legal right to be here, Virginia has no power in North Carolina, they came anyway; slow push in; text upper left)',
     'goal': 'Lieutenant Maynard pressing on anyway: on the deck of his small navy sloop at first light he stands with his jaw set and points firmly forward toward the inlet, while a navy sailor beside him turns his head to look directly at him with a doubtful, uneasy face.',
     'cast': [('officer', 1), ('navy', 2)],
     'palette': 'First light: pale dusty blue-grey sky warming to cream low on the right, calm slate water, worn brown wood; soft low light from the right, gentle soft shadows falling left, no sun disc, no sunbeams, no glow. The air is clear (no fog, no haze).',
     'camera': 'LOW-ANGLE MEDIUM view from the deck just behind and below the officer, three-quarter on, the figures in the RIGHT two thirds. FOREGROUND = the top of a closed deck hatch and a coiled rope cut by the bottom-right frame edge. MIDDLE = the officer at the rail and the two sailors. BACK = the furled jib and forestay to the right, flat calm water and a low wooded shoreline with a narrow gap (the inlet) in it. The upper LEFT third of the frame is plain pale sky with nothing at all in it (no mast, no rigging, no sail, no spar, no rope, no head, hat or arm of any figure), for a text tag; the mast and rig stay in the right half.',
     'action': 'Exactly three figures. The navy officer, wearing his bicorne hat, stands at the rail, one foot up on a low step, chest out, chin up, his right arm stretched forward pointing at the inlet, a calm determined face. One navy sailor beside him holds a rope and turns his head to look directly at the officer, eyebrows up, mouth pulled sideways, doubtful. One navy sailor behind them shrugs to himself and reaches for a halyard. Every face visible in three-quarter. Nobody holds a weapon.',
     'props': 'the rail, the low step, the closed hatch, rope coils, the furled jib and forestay in the right half, a belaying rail with pins. No paper, no writing. All sails and flags furled tight. No birds.',
     'scale': 'figures mid-size, the officer about two fifths of the frame height.'},
    {'id': 'm4f_forty_men', 'minute': 'minute 5 (b38: he tells ships he has forty men when he has twenty, buying followers; slow push in; text upper right)',
     'goal': 'Blackbeard bluffing a merchant ship: standing on the rail of his small pirate sloop he shouts across the water through a brass speaking trumpet, his free arm flung wide in a big proud boast, while behind him only a few crewmen stand around, one counting heads on his fingers with a puzzled face.',
     'cast': [('bb', 1), ('crew', 3), ('merchant', 2)],
     'palette': 'Overcast midday at sea: dusty grey sky, slate-blue sea, worn brown hulls; broad flat overcast daylight from the upper left, soft low-contrast shadows falling right; flat painted sky with no glare, no glow.',
     'camera': 'EYE-LEVEL MEDIUM view on the deck of the pirate sloop (' + BOAT + '), Blackbeard and his crew in the LEFT two thirds, three-quarter on. FOREGROUND = a barrel and a coiled rope cut by the bottom-left frame edge. MIDDLE = Blackbeard on the rail with the trumpet, the three crewmen on the deck behind him. BACK = a strip of slate water and, at the lower right, the low bow and rail of a small merchant ship with the two merchants at its rail, small with distance; its mast and sails are out of frame past the right edge. The upper RIGHT third of the frame is plain grey sky with nothing at all in it (no mast, no rigging, no sail, no spar, no rope, no head, hat or arm of any figure), for a text tag; the pirate mast and rig stay in the left half.',
     'action': 'Exactly six figures. Blackbeard stands with one boot up on the rail, leaning toward the merchant ship, the speaking trumpet at his mouth, his other arm flung out wide as if showing off a huge crew, a big boastful grin. Behind him three crewmen: one leans on the mast picking his teeth, one sits on a crate yawning, one counts the crew on his fingers with a puzzled frown. On the merchant ship the two merchants clutch the rail and lean back, eyes wide, worried. Nobody holds a weapon.',
     'props': 'the brass speaking trumpet, the pirate sloop rail, mast and furled mainsail, the barrel, the crate, rope coils, the merchant ship bow with its rail. No paper, no writing, no numbers. All flags furled tight. No birds, no smoke.',
     'scale': 'Blackbeard mid-size, about two fifths of the frame height; the merchants small, about a sixth of the frame height.'},
    {'id': 'm4g_pistol_sash', 'minute': 'minute 5 (b40: three pairs of pistols across his chest; slow push in; text low right)',
     'goal': 'close detail of the chest of Blackbeard: a wide leather sash slung across his chest from shoulder to hip holding exactly six flintlock pistols in three pairs, his gloved hand settling on the sword hilt at his hip, only the tip of his braided beard with small red ribbons just entering at the top of the frame.',
     'cast': [('bb', 1)],
     'palette': 'Overcast late afternoon: dusty grey sky, worn brown leather, dark wood and dull steel; soft diffused daylight from the upper left, gentle soft shadows falling right; matte colours, no shine highlights, no glint, no glow.',
     'camera': 'EYE-LEVEL CLOSE-UP of the torso of Blackbeard only, from the neck down to the belt, his body in the LEFT two thirds, turned three-quarter. His face, chin and jaw are completely OUT of frame above the top edge; only the tip of the braided beard with its red ribbons shows at the top centre. FOREGROUND = his gloved hand on the sword hilt at the lower left. MIDDLE = the chest, the sash and the six pistols. BACK = grey sky and a soft furled sail far behind. The lower RIGHT third of the frame is plain grey sky with nothing in it (no rope, no rigging, no arm, no hip, no sash end, no head, no hat), for a text tag.',
     'action': 'Exactly one figure, Blackbeard, seen from neck to belt. The sash runs diagonally from his right shoulder to his left hip; on it hang exactly six pistols, no more, no fewer, in three clear pairs spaced down the sash, the two pistols of each pair hung side by side, grips up. His coat hangs open over a cream shirt. His gloved right hand rests on the plain sword hilt at his hip. Nothing is fired, no smoke.',
     'props': 'the leather sash with six flintlock pistols in three pairs, the sword hilt and the top of its scabbard, his belt with a plain buckle, a soft furled sail far behind. No birds, no smoke, no flags.',
     'scale': 'the torso fills most of the frame height; each pistol about a sixth of the frame height.'},
]
