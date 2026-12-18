"""ep05 (Alexander) thumbnails v1: GPT-drawn art (pipeline briefs ep05-thumb-v1-*) + PIL text only.

Title for both (Zen 2026-12-18, locked): "Alexander REFUSED". Concepts + cross-model check:
D:/second-brain/research/channels/2026-12-18-ep05-hunt.md (army face-off T2 scored lowest but is always shown: Zen picks from 3).
T1 'WHY?!'  : Alexander pours a helmet of water onto the desert sand, parched soldiers stare (Arrian 6.26).
T2 '8 YEARS': army face-off, furious soldiers point home, Alexander turned away arms crossed (Zen 12-18 "show me the army").
T3 '3 DAYS' : Alexander sulks in his tent, two generals peek in (Arrian 5.28, after the Hyphasis refusal).
Text reuses the ep04 helpers (self-measuring font fit, channel font + outline).
"""
from pathlib import Path

from thumb_ep02 import W, H, PAD, WHITE, YELLOW
from thumb_ep04 import words
from PIL import Image, ImageOps

ROOT = Path('D:/AI-video/videos/pastly-life/05-alexander-ink')
ART = ROOT / 'assets/thumbs_art'
OUT = ROOT / 'thumbs'

TEXT_SHARE = 0.22      # text box height as a share of H; the briefs keep the top-left ~22-25% of the art empty
TEXT_COL = 0.45        # text box width as a share of W; the art's empty top-left reaches past ~0.5W in both


def art(name, ver='v1'):
    return ImageOps.fit(Image.open(ART / f'{ver}_{name}_art.png').convert('RGB'), (W, H), Image.LANCZOS)


def save(img, name):
    OUT.mkdir(exist_ok=True)
    img.save(OUT / f'{name}.jpg', quality=92)
    return img


def thumb_t1():
    img = art('T1')
    words(img, [('WHY?!', YELLOW)], PAD, int(W * TEXT_COL), share=TEXT_SHARE)
    return save(img, 'v1_T1_why')


def thumb_t2():
    img = art('T2')
    words(img, [('8', YELLOW), ('YEARS', WHITE)], PAD, int(W * TEXT_COL), share=TEXT_SHARE)
    return save(img, 'v1_T2_8_years')


def thumb_t3():
    img = art('T3')
    words(img, [('3', YELLOW), ('DAYS', WHITE)], PAD, int(W * TEXT_COL), share=TEXT_SHARE)
    return save(img, 'v1_T3_3_days')


# v2 (Zen 12-18: "8year and 3 day is so weid"): bare numbers fail the stranger test; same art, plain words.
def thumb_v2():
    for art_name, text, name in [
        ('T2', [('NO.', YELLOW)], 'v2_T2_no'),
        ('T2', [('WE', WHITE), ('QUIT', YELLOW)], 'v2_T2_we_quit'),
        ('T3', [('HE', WHITE), ('QUIT?', YELLOW)], 'v2_T3_he_quit'),
    ]:
        img = art(art_name)
        words(img, text, PAD, int(W * TEXT_COL), share=TEXT_SHARE)
        save(img, name)


if __name__ == '__main__':
    thumb_t1()
    thumb_t2()
    thumb_t3()
    thumb_v2()
