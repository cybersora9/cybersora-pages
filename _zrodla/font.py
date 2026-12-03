"""deadsora wydarty: font z gramatyki ikon (cięte kształty, łamany brzeg, karmazynowy akcent).
Siatka: wysokość wersalika = 48, grubość kreski = 9. Użycie: python _zrodla/font.py  →  fonts/deadsora-wydarty.woff2"""
import math
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.colorLib.builder import buildCOLR, buildCPAL

W, S, UPM = 9.0, 700 / 48, 1000
ziarno = 1


def los():
    global ziarno
    ziarno = ziarno * 16807 % 2147483647
    return ziarno / 2147483647


def wydarty(pts, moc):
    out = []
    for i, (x, y) in enumerate(pts):
        x2, y2 = pts[(i + 1) % len(pts)]
        dl = math.hypot(x2 - x, y2 - y)
        if dl < .01:
            continue
        k = max(1, round(dl / 4.2))
        out.append((x, y))
        for j in range(1, k):
            t = (j + (los() - .5) * .4) / k
            o = (los() - .5) * 2 * moc
            out.append((x + (x2 - x) * t - (y2 - y) / dl * o, y + (y2 - y) * t + (x2 - x) / dl * o))
    return out


def kreska(pts, w=W):
    """Łamana -> wielokąt o stałej grubości; końce lekko ścięte jak nożyczkami."""
    def kier(a, b):
        dl = math.hypot(b[0] - a[0], b[1] - a[1])
        return ((b[0] - a[0]) / dl, (b[1] - a[1]) / dl)

    def strona(zn):
        res = []
        for i, p in enumerate(pts):
            d1 = kier(pts[i - 1], p) if i else None
            d2 = kier(p, pts[i + 1]) if i < len(pts) - 1 else None
            n1 = (-d1[1] * zn, d1[0] * zn) if d1 else None
            n2 = (-d2[1] * zn, d2[0] * zn) if d2 else None
            if n1 and n2:
                c = 1 + n1[0] * n2[0] + n1[1] * n2[1]
                if c < .5:  # ostry kąt: ścięcie zamiast szpikulca
                    res += [(p[0] + n1[0] * w / 2, p[1] + n1[1] * w / 2), (p[0] + n2[0] * w / 2, p[1] + n2[1] * w / 2)]
                else:
                    res.append((p[0] + (n1[0] + n2[0]) * w / 2 / c, p[1] + (n1[1] + n2[1]) * w / 2 / c))
            else:
                n, d = n1 or n2, d1 or d2
                ciecie = (los() - .5) * 2.4
                res.append((p[0] + n[0] * w / 2 + d[0] * ciecie, p[1] + n[1] * w / 2 + d[1] * ciecie))
        return res
    return strona(1) + strona(-1)[::-1]


def romb(cx, cy, r):
    return [(cx + r * math.cos(i / 7 * 2 * math.pi + .2), cy + r * math.sin(i / 7 * 2 * math.pi + .2)) for i in range(7)]


def L(s):
    return [[tuple(map(float, q.split(','))) for q in k.split()] for k in s.split('|')]


# współrzędne = środek kreski; L,T = 4.5, B = 43.5
G = {
    'A': (30, '4,48 10,4.5 20,4.5 26,48|8,31 22,31'),
    'B': (29, '4.5,0 4.5,48|0,4.5 19,4.5 24,10 24,18 19,23.5 4.5,23.5|4.5,23.5 20,23.5 25,29 25,38 19,43.5 0,43.5'),
    'C': (28, '25,8 20,4.5 11,4.5 4.5,12 4.5,36 11,43.5 20,43.5 25,40'),
    'D': (30, '4.5,0 4.5,48|0,4.5 18,4.5 25.5,13 25.5,35 18,43.5 0,43.5'),
    'E': (26, '24,4.5 4.5,4.5 4.5,43.5 24,43.5|4.5,23.5 19,23.5'),
    'F': (25, '24,4.5 4.5,4.5 4.5,48|4.5,23.5 19,23.5'),
    'G': (29, '25,8 20,4.5 11,4.5 4.5,12 4.5,36 11,43.5 20,43.5 25,37 25,27 15,27'),
    'H': (30, '4.5,0 4.5,48|25.5,0 25.5,48|4.5,24 25.5,24'),
    'I': (9, '4.5,0 4.5,48'),
    'J': (24, '19.5,0 19.5,36 14,43.5 8,43.5 2,37'),
    'K': (29, '4.5,0 4.5,48|25,0 7,24 26,48'),
    'L': (25, '4.5,0 4.5,43.5 24,43.5'),
    'M': (36, '4.5,48 4.5,4.5 9,4.5 18,24 27,4.5 31.5,4.5 31.5,48'),
    'N': (31, '4.5,48 4.5,3 26.5,45 26.5,0'),
    'O': (31, '15.5,4.5 20,4.5 26.5,12 26.5,36 20,43.5 11,43.5 4.5,36 4.5,12 11,4.5 18,4.5'),
    'P': (28, '4.5,0 4.5,48|0,4.5 18,4.5 23.5,10 23.5,21 18,27 4.5,27'),
    'Q': (31, '15.5,4.5 20,4.5 26.5,12 26.5,36 20,43.5 11,43.5 4.5,36 4.5,12 11,4.5 18,4.5|18,33 30,50'),
    'R': (29, '4.5,0 4.5,48|0,4.5 18,4.5 23.5,10 23.5,20 18,25.5 4.5,25.5|14,26 25,48'),
    'S': (28, '24,8 19,4.5 10,4.5 4.5,10 4.5,18 10,23.5 18,24.5 23.5,30 23.5,38 18,43.5 9,43.5 3,39'),
    'T': (28, '0,4.5 28,4.5|14,4.5 14,48'),
    'U': (30, '4.5,0 4.5,35 11,43.5 19,43.5 25.5,35 25.5,0'),
    'V': (30, '4,0 13,43.5 17,43.5 26,0'),
    'W': (42, '4,0 10,43.5 13,43.5 21,12 29,43.5 32,43.5 38,0'),
    'X': (29, '4,0 25,48|25,0 4,48'),
    'Y': (29, '4,0 14.5,23 25,0|14.5,22 14.5,48'),
    'Z': (27, '1,4.5 22,4.5 4.5,43.5 27,43.5'),
    '0': (28, '14,4.5 18,4.5 23.5,12 23.5,36 18,43.5 10,43.5 4.5,36 4.5,12 10,4.5 16,4.5'),
    '1': (20, '2,13 12,4.5 12,48'),
    '2': (27, '3,10 9,4.5 17,4.5 22.5,10 22.5,18 4.5,43.5 26,43.5'),
    '3': (27, '3,4.5 22,4.5 11,22 17,22 22.5,28 22.5,37 17,43.5 3,43.5'),
    '4': (29, '19,0 4.5,32 28,32|20,18 20,48'),
    '5': (27, '23,4.5 5,4.5 4.5,22 17,22 22.5,28 22.5,37 17,43.5 3,43.5'),
    '6': (28, '21,4.5 13,4.5 4.5,16 4.5,36 10,43.5 18,43.5 23.5,37 23.5,29 18,23.5 4.5,25'),
    '7': (26, '1,4.5 22,4.5 9,48'),
    '8': (28, '10,4.5 18,4.5 22.5,10 22.5,18 18,23.5 10,23.5 5.5,18 5.5,10 10,4.5 14,4.5|10,23.5 18,23.5 23.5,29 23.5,38 18,43.5 10,43.5 4.5,38 4.5,29 10,23.5'),
    '9': (28, '23.5,23 10,24.5 4.5,19 4.5,11 10,4.5 18,4.5 23.5,12 23.5,32 15,43.5 7,43.5'),
    '-': (18, '2,26 16,26'),
    '?': (26, '3,10 9,4.5 17,4.5 22,10 22,17 13,25 13,32'),
    '–': (28, '1,26 27,26'),
    '—': (40, '1,26 39,26'),
    '/': (22, '3,50 19,-2'),
    '(': (16, '12,-2 5,10 5,38 12,50'),
    ')': (16, '4,-2 11,10 11,38 4,50'),
    '&': (32, '28,48 9,20 8,11 13,4.5 17,4.5 21.5,10 21,16 4.5,30 4.5,37 11,43.5 18,43.5 29,28'),
    '+': (26, '13,12 13,39|0,25.5 26,25.5'),
    '=': (24, '0,18 24,18|0,33 24,33'),
    '_': (26, '0,53 26,53'),
}
# cudzysłowy i apostrofy: kliny cięte wprost (szeroki koniec jak główka przecinka)
def klin(x, y, odwrotny=False):
    p = [(x + 2, y), (x + 11, y + .5), (x + 5, y + 15), (x, y + 13.5)]
    if odwrotny:  # obrót o 180° = cudzysłów otwierający
        p = [(2 * x + 11 - a, 2 * y + 15 - b) for a, b in p]
    return p


def pion(x):
    return [(x, 0), (x + 9, .5), (x + 6.5, 16), (x + 2, 15.5)]


KLINY = {'”': (22, [klin(0, 0), klin(11, 0)]), '“': (22, [klin(0, 0, True), klin(11, 0, True)]),
         '„': (22, [klin(0, 37), klin(11, 37)]), '’': (11, [klin(0, 0)]), '‘': (11, [klin(0, 0, True)]),
         '"': (21, [pion(0), pion(12)]), "'": (9, [pion(0)])}
# @: cieńsza kreska, bo pełna zalepia środek
CIENKIE = {'@': (44, 6, '37,42 29,45 14,45 4,35 4,13 14,3 30,3 40,13 40,29 36,33 31,33 28,29 28,15|28,18 18,16 13,21 13,28 18,33 28,29')}
# znaki z akcentem: (litera bazowa, kreski akcentu, kropki akcentu)
def kreska_nad(sz):
    return [[(sz / 2 - 3, -3.5), (sz / 2 + 7, -12)]]


AKC = {
    'Ą': ('A', [[(26, 45), (23, 52), (29, 57)]], []),
    'Ć': ('C', kreska_nad(28), []),
    'Ę': ('E', [[(21, 45), (17, 52), (23, 57)]], []),
    'Ł': ('L', [[(-2, 28), (15, 17)]], []),
    'Ń': ('N', kreska_nad(31), []),
    'Ó': ('O', kreska_nad(31), []),
    'Ś': ('S', kreska_nad(28), []),
    'Ź': ('Z', kreska_nad(27), []),
    'Ż': ('Z', [], [(14, -8, 4.6)]),
}
KROPKI = {'.': (11, [(5.5, 43, 5)]), ':': (11, [(5.5, 43, 5), (5.5, 19, 5)]), '·': (13, [(6.5, 24, 5)]),
          '!': (11, [(5.5, 43, 5)]), '?': (26, [(13, 43, 5)]), ',': (11, [(5.5, 43, 5)]),
          ';': (11, [(5.5, 43, 5), (5.5, 19, 5)]), '…': (37, [(5.5, 43, 5), (18.5, 43, 5), (31.5, 43, 5)]),
          '%': (36, [(8, 10, 7.5), (28, 38, 7.5)])}
EXTRA = {'!': '5.5,0 5.5,31', ',': '6,43 2,53', ';': '6,43 2,53', '%': '30,1 6,47'}


def kontur(pen, pts):
    q = [(round(x * S + 40), round((48 - y) * S)) for x, y in pts]
    pole = sum(q[i][0] * q[(i + 1) % len(q)][1] - q[(i + 1) % len(q)][0] * q[i][1] for i in range(len(q)))
    if pole > 0:
        q.reverse()
    pen.moveTo(q[0])
    for p in q[1:]:
        pen.lineTo(p)
    pen.closePath()


def glif(polys):
    pen = TTGlyphPen(None)
    for p in polys:
        kontur(pen, p)
    return pen.glyph()


glyphs, metrics, cmap, warstwy = {}, {}, {}, {}


def dodaj(nazwa, polys, szer, znak=None):
    glyphs[nazwa] = glif(polys)
    metrics[nazwa] = (round(szer * S + 80), 0)
    if znak:
        cmap[ord(znak)] = nazwa
        if znak.lower() != znak:
            cmap[ord(znak.lower())] = nazwa


def siew(z):
    global ziarno
    ziarno = ord(z) * 977 + 13


dodaj('.notdef', [], 20)
dodaj('space', [], 13, ' ')
cmap[0xA0] = 'space'
BAZA = {}
for z in sorted(set(G) | set(KROPKI) | set(EXTRA)):
    siew(z)
    szer = G[z][0] if z in G else KROPKI.get(z, (11,))[0]
    m = [wydarty(kreska(k), .6) for k in L(G[z][1])] if z in G else []
    if z in EXTRA:
        m += [wydarty(kreska(k), .5) for k in L(EXTRA[z])]
    a = [wydarty(romb(*d), .4) for d in KROPKI[z][1]] if z in KROPKI else []
    nazwa = f'u{ord(z):04X}'
    BAZA[z] = (m, szer)
    dodaj(nazwa, m + a, szer, z)
    if a:
        dodaj(nazwa + '.m', m, szer)
        dodaj(nazwa + '.a', a, szer)
        warstwy[nazwa] = ([(nazwa + '.m', 0xFFFF)] if m else []) + [(nazwa + '.a', 0)]
for z, (b, kreski, kropki) in AKC.items():
    siew(z)
    m, szer = BAZA[b]
    a = [wydarty(kreska(k, 6.5), .4) for k in kreski] + [wydarty(romb(*d), .4) for d in kropki]
    nazwa = f'u{ord(z):04X}'
    dodaj(nazwa, m + a, szer, z)
    dodaj(nazwa + '.m', m, szer)
    dodaj(nazwa + '.a', a, szer)
    warstwy[nazwa] = [(nazwa + '.m', 0xFFFF), (nazwa + '.a', 0)]

for z, (szer, ksztalty) in KLINY.items():
    siew(z)
    dodaj(f'u{ord(z):04X}', [wydarty(k, .45) for k in ksztalty], szer, z)
for z, (szer, w, s_) in CIENKIE.items():
    siew(z)
    dodaj(f'u{ord(z):04X}', [wydarty(kreska(k, w), .35) for k in L(s_)], szer, z)

# 死 i 空: cieńsza kreska (dużo pociągnięć), ten sam cięty brzeg
CJK = {'死': '2,2.5 45,2.5|14,3 11,13 3,23|11,14 22,14 19,27 12,38 3,47|8,22 14,29|28,10 28,40 32,45 44,45 45,35|43,13 29,26',
       '空': '24,-3 24,6|4,19 4,9.5 44,9.5 43,18|18,15 15,21 8,26|30,15 30,21 34,23 41,23|12,31.5 36,31.5|24,32 24,45|3,45.5 45,45.5'}
for z, s_ in CJK.items():
    siew(z)
    dodaj(f'u{ord(z):04X}', [wydarty(kreska(k, 5.4), .45) for k in L(s_)], 48, z)

# pary liter (jednostki fontu, UPM 1000); akcentowane idą razem z bazą
KLASY = {'A': 'AĄ', 'C': 'CĆGOÓQ', 'L': 'LŁ', 'T': 'T', 'V': 'V', 'W': 'W', 'Y': 'Y', 'F': 'F', 'P': 'P',
         'R': 'R', 'K': 'K', 'J': 'J', 'kropka': '.,…„', 'cudz': '”“’‘"\'', 'laczn': '-–—'}
PARY = [('A', 'T', -95), ('T', 'A', -95), ('A', 'V', -115), ('V', 'A', -115), ('A', 'Y', -100), ('Y', 'A', -100),
        ('A', 'W', -75), ('W', 'A', -75), ('A', 'cudz', -90), ('cudz', 'A', -60), ('A', 'C', -25),
        ('L', 'T', -170), ('L', 'V', -140), ('L', 'Y', -140), ('L', 'W', -100), ('L', 'cudz', -150), ('L', 'C', -30),
        ('T', 'C', -50), ('T', 'J', -110), ('T', 'kropka', -150), ('T', 'laczn', -110), ('laczn', 'T', -110),
        ('V', 'kropka', -130), ('Y', 'kropka', -140), ('W', 'kropka', -85), ('V', 'C', -40), ('Y', 'C', -60),
        ('F', 'kropka', -150), ('F', 'A', -80), ('P', 'kropka', -160), ('P', 'A', -80), ('F', 'J', -110), ('P', 'J', -100),
        ('R', 'T', -35), ('R', 'Y', -45), ('K', 'C', -55), ('K', 'laczn', -60), ('cudz', 'J', -80)]

# reszta spoza zestawu spada na font zapasowy
fb = FontBuilder(UPM, isTTF=True)
fb.setupGlyphOrder(list(glyphs))
fb.setupCharacterMap(cmap)
fb.setupGlyf(glyphs)
for n in glyphs:
    g = glyphs[n]
    metrics[n] = (metrics[n][0], getattr(g, 'xMin', 0))
fb.setupHorizontalMetrics(metrics)
fb.setupHorizontalHeader(ascent=960, descent=-240)
fb.setupNameTable({'familyName': 'Deadsora Wydarty', 'styleName': 'Regular'})
fb.setupOS2(sTypoAscender=960, sTypoDescender=-240, usWinAscent=980, usWinDescent=240, sCapHeight=700)
fb.setupPost()
def klasa(k):
    return '[' + ' '.join(cmap[ord(z)] for z in KLASY[k]) + ']'


fb.addOpenTypeFeatures('feature kern {\n' + ''.join(f'  pos {klasa(a)} {klasa(b)} {v};\n' for a, b, v in PARY) + '} kern;')
fb.font['head'].created = fb.font['head'].modified = 3881000000  # stała data: ten sam plik przy każdym budowaniu
fb.font.recalcTimestamp = False
fb.font['COLR'] = buildCOLR(warstwy, version=0)
fb.font['CPAL'] = buildCPAL([[(0xD4 / 255, 0x13 / 255, 0x2B / 255, 1)]])
fb.font.flavor = 'woff2'
fb.save(Path(__file__).parent.parent / 'fonts' / 'deadsora-wydarty.woff2')
print('znakow:', len(cmap), 'glifow:', len(glyphs))
