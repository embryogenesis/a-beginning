# SPDX-License-Identifier: AGPL-3.0-or-later
# Contact sheet of chapter 10 stage pictures (shots/c10-d<day>-r<rung>.png, made by tools/acts/c10-stages.mjs).
# usage: python3 -I tools/c10-montage.py out.png day:rung day:rung ...   (crops the picture area, 4 per row)
import sys
from PIL import Image
out, items = sys.argv[1], sys.argv[2:]
tiles = []
for it in items:
    d, r = it.split(':')
    im = Image.open(f'shots/c10-d{d}-r{r}.png').convert('RGB').crop((180, 120, 980, 640))
    tiles.append(im.resize((400, 260)))
cols = 4
rows = (len(tiles) + cols - 1) // cols
sheet = Image.new('RGB', (cols * 400, rows * 260), 'white')
for i, t in enumerate(tiles):
    sheet.paste(t, ((i % cols) * 400, (i // cols) * 260))
sheet.save(out)
