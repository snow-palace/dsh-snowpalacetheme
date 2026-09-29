"""Stack the same UI region from two DSH windows so the rendered font is comparable.

Usage: python tools/font-compare.py [--out=FILE] "label|C:\\path\\shot.png|x0,y0,x1,y1" ...
Writes tools/font-compare.png by default (crops scaled 2x, one labelled strip each).
"""
import os
import sys
from PIL import Image, ImageDraw

out_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'font-compare.png')
specs = []
for arg in sys.argv[1:]:
    if arg.startswith('--out='):
        out_path = arg.split('=', 1)[1]
        continue
    label, path, box = arg.split('|', 2)
    x0, y0, x1, y1 = (int(v) for v in box.split(','))
    specs.append((label, path, (x0, y0, x1, y1)))

if not specs:
    print('no crops given')
    raise SystemExit(2)

strips = []
for label, path, box in specs:
    img = Image.open(path).convert('RGB')
    crop = img.crop(box)
    crop = crop.resize((crop.width * 2, crop.height * 2), Image.NEAREST)
    strip = Image.new('RGB', (crop.width, crop.height + 34), (18, 18, 24))
    strip.paste(crop, (0, 34))
    ImageDraw.Draw(strip).text((8, 10), f'{label}  ({img.size[0]}x{img.size[1]})  {box}', fill=(220, 220, 230))
    strips.append(strip)

width = max(s.width for s in strips)
height = sum(s.height + 12 for s in strips)
out = Image.new('RGB', (width, height), (10, 10, 14))
y = 0
for strip in strips:
    out.paste(strip, (0, y))
    y += strip.height + 12
out.save(out_path)
print('wrote', out_path, out.size)
