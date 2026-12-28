"""render.sh 로 뽑은 slide-NN.jpg 여러 장을 두 칸짜리 그림 한 장으로 모은다.

    python3 sheet.py <폴더> <결과.jpg> <시작 순번> <장수>

<폴더> 안의 slide-*.jpg 를 이름순으로 세어 <시작 순번>(1부터)부터 <장수>만큼 모은다.
"""

import glob
import sys

from PIL import Image

if len(sys.argv) != 5:
    raise SystemExit(__doc__)
d, out, start, n = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
files = sorted(glob.glob(f"{d}/slide-*.jpg"))[start - 1:start - 1 + n]
if not files:
    raise SystemExit(f"{d}: slide-*.jpg 가 없습니다.")
ims = [Image.open(f) for f in files]
w, h = ims[0].size
cols = 2
rows = (len(ims) + 1) // cols
sheet = Image.new("RGB", (w * cols + 10, h * rows + 10 * (rows - 1)), "gray")
for i, im in enumerate(ims):
    sheet.paste(im, ((i % cols) * (w + 10), (i // cols) * (h + 10)))
sheet.save(out, quality=85)
print(out)
