"""Contact sheet of an ep04 part render: one frame per step of the voice clock, so every card is looked at before it is sent.

Run: python tools/ink/ep04_frames.py <render.mp4> <out.jpg> [seconds between frames = 1.5] [columns = 6]"""
import math
import subprocess
import sys

src, out = sys.argv[1], sys.argv[2]
step = float(sys.argv[3]) if len(sys.argv) > 3 else 1.5
cols = int(sys.argv[4]) if len(sys.argv) > 4 else 6
WIDTH = 480
length = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True, check=True).stdout)
rows = math.ceil(length / step / cols)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', f'fps=1/{step}:start_time=0:round=down,scale={WIDTH}:-1,tile={cols}x{rows}', '-frames:v', '1', out], check=True, stdin=subprocess.DEVNULL)
print(f'{length:.1f} s, {cols}x{rows}, every {step} s')
