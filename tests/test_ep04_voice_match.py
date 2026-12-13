"""Contract for tools/ink/ep04_voice_match.py: later sessions get the same tone as the one before, by a fixed EQ only."""
import importlib.util
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools/ink'))
spec = importlib.util.spec_from_file_location('ep04_voice_match', ROOT / 'tools/ink/ep04_voice_match.py')
match = importlib.util.module_from_spec(spec)
spec.loader.exec_module(match)
SR = 24000


def noise(seed, tilt=0.0, seconds=4):
    """Speech-like noise with pauses; tilt = dB per octave above 640 Hz."""
    rng = np.random.default_rng(seed)
    n = SR * seconds
    f = np.fft.rfftfreq(n, 1 / SR)
    octaves = np.maximum(0, np.log2(np.maximum(f, 1) / 640))
    x = np.fft.irfft(np.fft.rfft(rng.standard_normal(n)) * 10 ** ((-4.5 + tilt) * octaves / 20) * (f > 70), n)
    x *= (np.sin(np.arange(n) / SR * 2 * np.pi * 0.8) > -0.6)
    return x / np.abs(x).max() * 12000


def test_dull_session_reaches_the_reference():
    near, far = noise(1), noise(2, tilt=-1.0)
    gains = match.match_gains(match.spectrum(near, SR), match.spectrum(far, SR))
    left = match.spectrum(match.equalise(far, SR, gains), SR) - match.spectrum(near, SR)
    assert np.abs(match.spectrum(far, SR) - match.spectrum(near, SR)).max() > 2
    assert np.abs(left).max() < 1.0


def test_gain_is_limited():
    gains = match.match_gains(np.zeros(8), np.array([0, 0, 0, 0, 0, -20, 20, 0.0]))
    assert gains.max() <= match.MAX_EQ_DB and gains.min() >= -match.MAX_EQ_DB


def test_length_loudness_and_peaks_are_kept():
    x = noise(3, tilt=-1.5)
    y = match.equalise(x, SR, np.array([0, 0, 0, 2, 4, 4, 2, 0.0]))
    assert len(y) == len(x)
    assert abs(20 * np.log10(np.sqrt((y ** 2).mean()) / np.sqrt((x ** 2).mean()))) < 0.2
    assert np.abs(y).max() <= 32000


def test_pitch_and_timing_do_not_change():
    t = np.arange(SR * 2) / SR
    x = 8000 * np.sin(2 * np.pi * 440 * t) * (t > 0.5)
    y = match.equalise(x, SR, np.array([0, -2, 0, 2, 4, 4, 2, 0.0]))
    assert abs(np.abs(np.fft.rfft(y)).argmax() / 2 - 440) < 1
    assert abs(int(np.flatnonzero(np.abs(y) > 4000)[0]) - int(np.flatnonzero(np.abs(x) > 4000)[0])) < SR * 0.002


def test_sessions_and_exceptions():
    assert {'b17', 'b33'} <= set(match.LEAVE)
    assert match.REFERENCE == 'act2'
    assert set(match.TO_MATCH) == {'seam', 'act3a', 'night', 'act3b'}
    assert match.SESSIONS['seam'] == ('b49', 'b54') and match.SESSIONS['act3a'] == ('b55', 'b59')


def test_no_pitch_shift_in_the_tool():
    code = (ROOT / 'tools/ink/ep04_voice_match.py').read_text(encoding='utf8')
    assert 'rubberband' not in code.split('"""', 2)[2] and 'asetrate' not in code
