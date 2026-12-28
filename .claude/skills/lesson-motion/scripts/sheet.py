"""정지 화면 12장을 시안마다 한 장으로 모은다. python3 sheet.py <그림 폴더>  → sheet_a.png …"""
import sys
from collections import defaultdict
from pathlib import Path

from PIL import Image

folder, shots = Path(sys.argv[1]), defaultdict(list)
for f in sorted(folder.glob("*-[0-9][0-9].jpg")):
    shots[f.stem.rsplit("-", 1)[0]].append(f)
for key, files in shots.items():
    first = Image.open(files[0])
    w, h = 900, round(900 * first.height / first.width)
    sheet = Image.new("RGB", (w * 3 + 20, h * 4 + 30), "#666")
    for i, f in enumerate(files):
        sheet.paste(Image.open(f).resize((w, h)), ((i % 3) * (w + 10), (i // 3) * (h + 10)))
    sheet.save(folder / f"sheet_{key}.png")
    print(folder / f"sheet_{key}.png")
