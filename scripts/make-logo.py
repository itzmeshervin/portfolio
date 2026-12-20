"""Generates the SJ pixel logo: public/logo.svg, favicon.ico and PNG app icons.
Run: python3 scripts/make-logo.py"""
from PIL import Image, ImageDraw

S = ['.###.', '#....', '#....', '.###.', '....#', '....#', '####.']
J = ['..###', '...#.', '...#.', '...#.', '...#.', '#..#.', '.##..']
GLYPH = [s + '.' + j for s, j in zip(S, J)]  # 11 x 7 cells, followed by a "_" cursor

BG, FG, LIME = '#09090b', '#f4f4f5', '#bef264'
VIEW, CELL, GAP = 64, 3.5, 0.55
COLS = len(GLYPH[0]) + 4  # + gap + 3-cell cursor
X0 = (VIEW - COLS * CELL) / 2
Y0 = (VIEW - len(GLYPH) * CELL) / 2

def cells():
    for r, row in enumerate(GLYPH):
        for c, ch in enumerate(row):
            if ch == '#':
                yield c, r, FG
    for c in range(12, 15):
        yield c, len(GLYPH) - 1, LIME

def svg():
    rects = ''.join(
        f'<rect x="{X0 + c * CELL:g}" y="{Y0 + r * CELL:g}" width="{CELL - GAP:g}" height="{CELL - GAP:g}" fill="{col}"/>'
        for c, r, col in cells())
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VIEW} {VIEW}">'
            f'<rect width="{VIEW}" height="{VIEW}" rx="14" fill="{BG}"/>'
            f'<rect x="0.75" y="0.75" width="{VIEW - 1.5}" height="{VIEW - 1.5}" rx="13.25" fill="none" stroke="{LIME}" stroke-opacity="0.35" stroke-width="1.5"/>'
            f'{rects}</svg>\n')

def png(size, rounded=True, gap=GAP):
    k = size / VIEW
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=14 * k if rounded else 0, fill=BG)
    for c, r, col in cells():
        x, y = (X0 + c * CELL) * k, (Y0 + r * CELL) * k
        d.rectangle([x, y, x + (CELL - gap) * k, y + (CELL - gap) * k], fill=col)
    return img

open('public/logo.svg', 'w').write(svg())
# Solid pixels stay crisp at tab-icon sizes
png(256, gap=0).save('public/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
png(180, rounded=False).save('public/apple-touch-icon.png')
png(192).save('public/icon-192.png')
png(512).save('public/icon-512.png')
print('done')
