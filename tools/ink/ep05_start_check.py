from ep05_camera_check import ROOT, minutes, original

before, after = minutes(True), minutes()
removed = [102.8,479.8,480.4,480.9]
starts = lambda parts: [row[0] for part in parts for row in part]
assert [s for s in starts(before) if s in removed] == removed
assert [s for s in starts(before) if s not in removed] == starts(after)
boundaries = [part[0][0] for part in after]
assert boundaries == [part[0][0] for part in before]
voice = ROOT/'voice.json'
assert voice.read_text() == original(voice).replace('\r\n','\n')
print('PASS', len(starts(before)), '->', len(starts(after)), 'removed', removed)
print('PASS voice.json unchanged, minute starts', boundaries)
