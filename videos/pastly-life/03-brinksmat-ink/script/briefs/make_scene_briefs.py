"""Write ep03 scene briefs + manifests from one spec table, sharing the ONE house style block (copied from ep02's
make_scene_briefs.py, the approved old graded style, cleaned). Only the cast, sheets and setting words change.

Usage: python -I make_scene_briefs.py <spec-module-name> [--stamp]   (spec file next to this script, e.g. scenes_min1)
"""
import importlib.util
import json
import pathlib
import sys

EP = 'videos/pastly-life/03-brinksmat-ink'
HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[4]  # briefs -> script -> 03-brinksmat-ink -> pastly-life -> videos -> repo root
SHEETS = {k: f'{EP}/assets/ink/sheets/master_{k}.png' for k in ('you', 'boss', 'guard', 'detective')}
# same face rule as ep02 (Zen 2026-11-28: blank faces looked weird)
FACE = ('two black dot eyes (open), short black eyebrow strokes and a small black mouth showing a clear expression, '
        'drawn like the faces on the master sheet; never a blank face, never eyes closed unless the action says so')
CAST = {
    'you': 'YOU (the viewer, a young robber): white round head with ' + FACE + ', black knitted balaclava ROLLED UP on top '
           'of the head like a beanie (unless the action says MASK DOWN: then pulled over the face with an eye slit, dot '
           'eyes showing), dark navy zip bomber jacket, dark grey trousers, black gloves, white trainers, thin stick limbs.',
    'boss': 'CREW BOSS: white round head with ' + FACE + ', thick black moustache, black balaclava rolled up like a beanie, '
            'black leather jacket over a maroon jumper, slightly wider shoulders, dark blue jeans, black gloves, brown boots.',
    'crew': 'CREWMAN (no sheet; same build as YOU): white round head with ' + FACE + ', black balaclava (rolled up unless the '
            'action says MASK DOWN), a plain dark jacket in ONE of these colours so the crew differ: bottle green, charcoal, '
            'brown or dark red; dark trousers, black gloves, dark shoes.',
    'guard': 'SECURITY GUARD: white round head with ' + FACE + ', navy peaked cap with a plain gold band (no badge text), '
             'light blue shirt, navy tie, navy V-neck jumper, navy trousers, white gloves, black shoes.',
    'inside': 'INSIDE MAN (the guard sheet, plus a thin black moustache): white round head with ' + FACE + ', thin black '
              'moustache, navy peaked cap with a plain gold band, light blue shirt, navy tie, navy V-neck jumper, navy '
              'trousers, white gloves, black shoes.',
    'detective': 'DETECTIVE: white round head with ' + FACE + ', brown tweed flat cap, beige belted trench coat, white '
                 'shirt, dark red tie, grey trousers, white gloves, brown shoes.',
}
CAST.update({
    # minor 1983 extras (no sheet; same stickman build and face style), added for minutes 2-10
    'cashier': 'SHOP CASHIER (no sheet): white round head with ' + FACE + ', short curly brown hair, a plain brown '
               'shop tabard over a cream blouse, thin stick limbs, standing behind the counter.',
    'constable': 'POLICE CONSTABLE (no sheet): white round head with ' + FACE + ', a tall dark navy British police '
                 'helmet with a plain silver badge shape (no letters), dark navy tunic with plain silver buttons, '
                 'navy trousers, black boots, thin stick limbs.',
    'neighbour_m': 'NEIGHBOUR MAN (no sheet): white round head with ' + FACE + ', grey flat cap, brown cardigan over '
                   'a checked shirt, grey trousers, slippers, thin stick limbs.',
    'neighbour_w': 'NEIGHBOUR WOMAN (no sheet): white round head with ' + FACE + ', grey curly perm hair, pink '
                   'dressing gown, slippers, holding a mug, thin stick limbs.',
    'smelter': 'SMELTER (no sheet): white round head with ' + FACE + ', round dark welding goggles pushed up on the '
               'forehead, brown leather apron over a grey boiler suit, thick grey gloves, black boots.',
    'judge': 'JUDGE (no sheet): white round head with ' + FACE + ', a long white curled judge\'s wig, red robe with a '
             'white collar band, sitting high behind the bench.',
    'teller': 'BANK TELLER (no sheet): white round head with ' + FACE + ', neat grey hair, round glasses, white shirt, '
              'dark tie, grey waistcoat, thin stick limbs.',
    'suit': 'MAN IN SUIT (no sheet): white round head with ' + FACE + ', short slicked dark hair, a dark grey suit, '
            'white shirt, dark tie, black shoes, thin stick limbs.',
    'austrian': 'AUSTRIAN POLICE OFFICER (no sheet): white round head with ' + FACE + ', a dark green peaked cap with a '
                'plain badge shape (no letters), dark green jacket, grey trousers, black boots.',
    'tourist': 'HOLIDAY MAN (no sheet): white round head with ' + FACE + ', dark sunglasses, a loud orange flowered '
               'short-sleeve shirt, khaki shorts, sandals, thin stick limbs.',
})
SHEET_OF = {'you': 'you', 'crew': 'you', 'boss': 'boss', 'guard': 'guard', 'inside': 'guard', 'detective': 'detective'}

STYLE_REF = 'videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/style_ref_clean.png'
STYLE = ('Hand-inked storybook illustration, thick charcoal outlines, soft cel shading, muted desaturated vintage '
         'palette (dusty blues, slate greys, worn browns, low saturation), clean crisp ink lines and clean smooth colour '
         'fills with NO grain, noise or texture, same look as the approved first scene (copy its line, cel shading and '
         'palette; ignore its 1718 ship setting, its lighting and any lantern glow). Setting is LONDON, NOVEMBER 1983: '
         'boxy 1980s vans and cars, concrete and corrugated-metal warehouses, sodium street lamps drawn small and dim. '
         'Keep to one muted colour family; the strong accents are dull matte mustard GOLD (only on gold bars) and one '
         'small muted brick red detail, no other saturated colour. Every character and object casts a soft contact '
         'shadow on the floor it stands on.')
DEPTH = ('DEPTH: three clear layers. Foreground: one object close to camera, cut off by the frame edge and a little '
         'darker. Middle: the action. Background: a far wall, street or vanishing point. Pack the set with small story '
         'props so it feels lived in, but leave calm empty space around the main subject.')
LIGHT_RULE = ('Every light source is small and dim, its light falls off fast into soft shadow; NO glow, NO bloom, NO '
              'halo or light rays around any lamp, headlight or torch. Surfaces are dry and matte: no wet sheen, no shiny '
              'or reflective floors, gold is flat matte mustard with no sparkle, no specular highlights. Every character '
              'is lit and shadowed by the same light as the place around them.')
REDO = ('any light glows, blooms, has a halo or rays; wet, shiny or reflective surfaces; sparkly or metallic-shiny gold; '
        'glossy plastic shine or specular highlights; oversaturated orange or teal-and-orange grade; a look that does not '
        'match the STYLE MATCH image (line weight, grading); any grain, noise, film, VHS or paper texture; giant hands or '
        'close-up gloves; realistic faces; a blank face (no eyebrows or no mouth) or eyes shut; a character not matching '
        'its sheet; characters pasted on (no shadow, white rim); any text, letters or numbers (vans, signs, papers, boxes '
        'all blank); any famous landmark (Big Ben, Houses of Parliament, Tower Bridge, St Pauls) - the story is in an industrial estate near Heathrow, not central London; wrong figure count; legs cropped; objects out of scale; any weapon pointed at a person; any gore.')
AVOID = ('glowing bloom, light halos or rays, wet shine, glossy highlights, sparkling gold, oversaturated orange, '
         'teal-and-orange grade, neon colours, everything evenly lit, giant hands, photoreal, 3D render, fog or mist, lens '
         'flare, motion blur, depth-of-field blur, smooth airbrush gradients, grain, noise, film grain, paper texture, VHS '
         'or old-TV look, halftone, scratches, extra or melted limbs, text, Big Ben, Parliament, famous landmarks.')
PROTECTED = ['tools/**', 'engine/**', 'tests/**', 'docs/**', 'package.json', 'package-lock.json', 'tsconfig.json',
             'conftest.py', '**/conftest.py', 'pytest.ini', 'pyproject.toml', 'setup.cfg',
             f'{EP}/assets/ink/art_manifests/**', f'{EP}/assets/ink/sheets/**', f'{EP}/assets/thumbs_art/**',
             f'{EP}/script/**', f'{EP}/final/**', 'videos/pastly-life/01-eiffel-ink/**',
             'videos/pastly-life/02-blackbeard-ink/**']


def brief(s):
    # job id must be a lowercase slug (tools/pipeline/brief.py): hyphens, never underscores; png keeps its name
    sid, out = f"ep03-scene-{s['id'].replace('_', '-')}", f"{EP}/assets/ink/scenes/{s['id']}.png"
    manifest = f'{EP}/assets/ink/art_manifests/{sid}.json'
    sheets = sorted({SHEET_OF[c] for c, _ in s['cast'] if c in SHEET_OF})
    scenes_dir = REPO / EP / 'assets/ink/scenes'
    existing = sorted(p.name for p in scenes_dir.glob('*.png') if p.name != f"{s['id']}.png") if scenes_dir.exists() else []
    data = {'id': sid, 'type': 'creative', 'risk': 'high', 'repo': 'D:/AI-video',
            'gates': [f'python -I tools/ink/check_art.py {manifest}'],
            'protected': PROTECTED + [f'{EP}/assets/ink/scenes/{n}' for n in existing],
            'context_files': [SHEETS[k] for k in sheets] + [STYLE_REF],
            'plan_check': f'{EP}/script/briefs/{sid}.plan_check.md',
            'builders': ['codex']}  # image plates: only Codex has an image tool (pipeline 2026-12-05)
    refs = ''.join(f'- CHARACTER IDENTITY: `{SHEETS[k]}`. Copy the exact design: proportions, outline weight, colours, '
                   f'face style. Cartoon stickmen, never realistic people.\n' for k in sheets)
    refs += (f'- STYLE MATCH: `{STYLE_REF}` is the approved house style. Match its line weight and colour grading, clean '
             f'with no grain, so all scenes cut together as one film (copy its look, not its ship or its lantern glow).')
    cast = '\n'.join(f'- {CAST[c]} Draw {n}.' for c, n in s['cast']) or '- none: NO people at all in this scene.'
    total = sum(n for _, n in s['cast'])
    body = f"""# Goal
New scene for ep03 (Brink's-Mat gold robbery, London 1983) {s['minute']}: {s['goal']} Same look as the STYLE MATCH image (the old graded style, cleaned): hand-inked storybook, thick charcoal outlines, soft cel shading, muted vintage palette, clean crisp lines, no grain or noise. Lights stay small and dim with no glow; surfaces dry and matte.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): {out}. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass these reference images to the image tool:
{refs}
Do NOT pass any other scene or plate image.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: {REDO}

Characters (every human is one of these cartoon stickmen; exactly {total} figures):
{cast}

PROMPT:
{STYLE.replace('LONDON, NOVEMBER 1983', s.get('setting', 'LONDON, NOVEMBER 1983'))} {s['palette']} {LIGHT_RULE}
CAMERA: {s['camera']}
ACTION: {s['action']}
SET DETAIL (draw all of these, cleanly inked): {s['props']} Busy and lived-in but every object readable.
{DEPTH}
SCALE: {s['scale']} Wide 16:9 landscape, 1920x1080 or the closest 16:9 size you can output (never below 1500 px wide).

AVOID (keep short): {AVOID}

HARD RULES: exactly {total} figures as described, no other figures (no distant figures or silhouettes in windows, doorways or shadows); NO text, NO letters, NO numbers, NO logos, NO readable signs or writing on any van, box, paper or wall; no watermarks; no white outline/halo around characters.

# Done when
The file exists and `python -I tools/ink/check_art.py {manifest}` prints OK. Report: what the image shows, the redo-list check, how the characters match the sheet/description, and any weak areas.
"""
    (HERE / f'{sid}.md').write_text('---json\n' + json.dumps(data) + '\n---\n' + body, encoding='utf-8', newline='\n')
    (REPO / manifest).parent.mkdir(parents=True, exist_ok=True)
    (REPO / manifest).write_text(json.dumps({'kind': 'plates', 'files': [out]}) + '\n', encoding='utf-8')
    return sid


def stamp(sid, notes):
    """Write the plan-check after the brief review: hash of the final brief + applied notes + PASS."""
    sys.path.insert(0, 'D:/second-brain/tools')
    from pipeline.brief import plan_check_hash
    bp = HERE / f'{sid}.md'
    (HERE / f'{sid}.plan_check.md').write_text(
        f'# Plan check: {sid}\nbrief-sha256: {plan_check_hash(bp)}\n\n{notes}\n\nVERDICT: PASS\n', encoding='utf-8',
        newline='\n')


if __name__ == '__main__':
    spec = importlib.util.spec_from_file_location('spec', HERE / f'{sys.argv[1]}.py')
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    ids = [brief(s) for s in mod.SCENES]
    if len(sys.argv) > 2 and sys.argv[2] == '--stamp':
        for sid in ids:
            stamp(sid, mod.NOTES)
    print('\n'.join(ids))
