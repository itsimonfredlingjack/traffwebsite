"""Draw Brf Lindgården's street facade as an architectural elevation.

Run from the repository root:  python3 tools/facade.py

Writes site/img/fasad-bred.svg (desktop) and site/img/fasad-smal.svg (phones)
and prints the drawing coordinates of the four question pins, which
index.html uses as percentages. Scale: 50 drawing units to the metre,
ground floor at y = 1100 (±0,00).

The drawing follows the elevation in The Last Swift (drawing.py): paper
lines on ink, a tiled roof with dormers and chimneys, repeated windows.
Lines are drawn with non-scaling strokes so they stay hairlines at any size.
"""

import json
from pathlib import Path
from random import Random

RIDGE, EAVE, GROUND, CELLAR = 170, 430, 1100, 1240
FLOORS = [(490, 580), (640, 730), (790, 880)]  # window top, bottom per upper floor
HEIGHT = 1300


class Drawing:
    def __init__(self, width):
        self.width = width
        self.layers = {k: [] for k in ("cut", "line", "thin", "fine", "hidden", "tile")}
        self.base = []  # ink grounds: roof and wall
        self.fills = []  # ink shapes that hide the sky grid and lines behind

    def path(self, layer, d):
        self.layers[layer].append(d)

    def line(self, layer, x1, y1, x2, y2):
        self.path(layer, f"M{x1:g} {y1:g}L{x2:g} {y2:g}")

    def rect(self, layer, x, y, w, h):
        self.path(layer, f"M{x:g} {y:g}h{w:g}v{h:g}h{-w:g}z")

    def fill(self, d):
        self.fills.append(d)

    def svg(self):
        def group(cls, parts):
            return f'<path class="{cls}" d="{"".join(parts)}"/>' if parts else ""

        css = (
            "path{fill:none;stroke:#F4F1E7;vector-effect:non-scaling-stroke;stroke-linecap:square}"
            ".ink{fill:#191916;stroke:none}"
            ".cut{stroke-width:1.6;stroke-opacity:.92}"
            ".line{stroke-width:1;stroke-opacity:.72}"
            ".thin{stroke-width:.75;stroke-opacity:.46}"
            ".fine{stroke-width:.6;stroke-opacity:.3}"
            ".hidden{stroke-width:.9;stroke-opacity:.42;stroke-dasharray:7 5}"
            ".tile{stroke-opacity:.3;vector-effect:none}"
        )
        body = "".join(
            [
                f'<path class="ink" d="{"".join(self.base)}"/>',
                "".join(self.layers["tile"]),
                f'<path class="ink" d="{"".join(self.fills)}"/>',
                group("fine", self.layers["fine"]),
                group("thin", self.layers["thin"]),
                group("line", self.layers["line"]),
                group("hidden", self.layers["hidden"]),
                group("cut", self.layers["cut"]),
            ]
        )
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.width} {HEIGHT}" '
            f'preserveAspectRatio="xMidYMin meet"><style>{css}</style>'
            '<defs><pattern id="tegel" width="22" height="28" patternUnits="userSpaceOnUse">'
            '<path class="tile" d="M0 .5H22M0 14.5H22" stroke-width="1"/>'
            '<path class="tile" d="M4 1.5l-2.4 12M15 15.5l-2.4 12" stroke-width=".8" stroke-opacity=".22"/>'
            f'</pattern></defs>{body}</svg>'
        )


def window(d, cx, top, bottom, w=60, panes=(2, 3), sill=True):
    x = cx - w / 2
    h = bottom - top
    d.fill(f"M{x - 6:g} {top - 6:g}h{w + 12:g}v{h + 12:g}h{-(w + 12):g}z")
    d.rect("line", x - 5, top - 5, w + 10, h + 10)  # surround
    d.rect("line", x, top, w, h)  # frame
    cols, rows = panes
    for i in range(1, cols):
        d.line("thin", x + w * i / cols, top, x + w * i / cols, bottom)
    for j in range(1, rows):
        d.line("thin", x, top + h * j / rows, x + w, top + h * j / rows)
    # A few strokes of reflection in the upper left pane, as in the film.
    for k in range(4):
        d.line("fine", x + 3, top + 4 + k * 3, x + 10 + k * 2, top + 4 + k * 3)
    if sill:
        d.rect("line", x - 9, bottom + 5, w + 18, 5)


def dormer(d, cx):
    base, w = EAVE - 12, 118
    x = cx - w / 2
    roof = f"M{x - 12:g} {base - 92:g}L{cx:g} {base - 150:g}L{x + w + 12:g} {base - 92:g}"
    d.fill(f"M{x - 12:g} {base:g}V{base - 92:g}L{cx:g} {base - 150:g}L{x + w + 12:g} {base - 92:g}V{base:g}z")
    d.path("line", roof)
    for k in (1, 2):
        d.path("thin", f"M{x - 4 + k * 4:g} {base - 92 + k * 3:g}L{cx:g} {base - 145 + k * 4:g}L{x + w + 4 - k * 4:g} {base - 92 + k * 3:g}")
    d.line("line", x - 2, base - 92, x - 2, base)
    d.line("line", x + w + 2, base - 92, x + w + 2, base)
    window(d, cx, base - 78, base - 14, w=84, panes=(3, 2), sill=False)
    d.rect("line", x - 8, base - 6, w + 16, 6)


def chimney(d, cx):
    w, top = 42, 92
    d.fill(f"M{cx - w / 2:g} {top:g}h{w:g}V{RIDGE + 4:g}h{-w:g}z")
    d.rect("line", cx - w / 2, top + 10, w, RIDGE - top - 6)
    d.rect("line", cx - w / 2 - 5, top + 4, w + 10, 8)
    for y in range(top + 22, RIDGE, 9):
        d.line("fine", cx - w / 2, y, cx + w / 2, y)
    for dx in (-10, 10):  # chimney pots
        d.rect("thin", cx + dx - 5, top - 14, 10, 18)
        d.rect("thin", cx + dx - 7, top - 18, 14, 4)


def roof(d, rng):
    w = d.width
    d.base.append(f"M0 {RIDGE:g}H{w:g}V{EAVE:g}H0z")
    d.line("cut", 0, RIDGE, w, RIDGE)
    d.line("line", 0, RIDGE + 5, w, RIDGE + 5)
    # Tile courses as a pattern: a course line every 12 units and a slanted
    # joint between tiles, offset by half a tile on every other course.
    d.path(
        "tile",
        f'<rect x="0" y="{RIDGE + 8}" width="{w}" height="{EAVE - RIDGE - 14}" fill="url(#tegel)"/>',
    )
    # Cornice: drip edge, gutter, fascia, mouldings.
    for y, layer in ((EAVE - 6, "line"), (EAVE, "cut"), (EAVE + 6, "line"), (EAVE + 11, "thin"), (EAVE + 20, "line"), (EAVE + 28, "thin")):
        d.line(layer, 0, y, w, y)
    for x in range(8, w, 24):  # dentils under the cornice
        d.rect("fine", x, EAVE + 20, 10, 8)


def nest(d, cx):
    """Two openings in the fascia where the swifts get in under the tiles."""
    for dx in (-17, 17):
        x = cx + dx
        d.fill(f"M{x - 8:g} {EAVE + 20:g}A8 8 0 0 1 {x + 8:g} {EAVE + 20:g}V{EAVE + 28:g}H{x - 8:g}z")
        d.path("line", f"M{x - 8:g} {EAVE + 28:g}V{EAVE + 20:g}A8 8 0 0 1 {x + 8:g} {EAVE + 20:g}V{EAVE + 28:g}")


def walls(d):
    w = d.width
    for (top, bottom) in FLOORS[1:]:
        d.line("thin", 0, top - 30, w, top - 30)  # floor band
    d.line("line", 0, 905, w, 905)  # string course
    d.line("line", 0, 915, w, 915)
    for y in range(933, 1040, 18):  # rusticated ground floor
        d.line("fine", 0, y, w, y)
    d.line("line", 0, 1040, w, 1040)  # plinth
    d.line("thin", 0, 1046, w, 1046)
    d.line("cut", -50, GROUND, w + 50, GROUND)
    # Cellar below ground, in hidden line.
    d.line("hidden", 0, CELLAR, w, CELLAR)
    d.line("hidden", 0, CELLAR + 18, w, CELLAR + 18)


def downpipe(d, x):
    d.fill(f"M{x - 5:g} {EAVE + 4:g}h10V{GROUND:g}h-10z")
    d.line("line", x - 5, EAVE + 28, x - 5, GROUND - 8)
    d.line("line", x + 5, EAVE + 28, x + 5, GROUND - 8)
    for y in range(EAVE + 80, GROUND - 40, 125):
        d.rect("thin", x - 8, y, 16, 5)
    d.path("line", f"M{x - 5:g} {GROUND - 8:g}l-6 8M{x + 5:g} {GROUND - 8:g}l6 8")


def ground_window(d, cx):
    window(d, cx, 950, 1022, w=60, panes=(2, 2))
    d.path("thin", f"M{cx - 38:g} 942H{cx + 38:g}")
    # Cellar window in the plinth, and its light well below ground.
    d.rect("line", cx - 22, 1056, 44, 26)
    d.line("thin", cx, 1056, cx, 1082)
    d.rect("hidden", cx - 26, GROUND, 52, 40)


def entrance(d, cx):
    w = 96
    x = cx - w / 2
    d.fill(f"M{x - 18:g} {GROUND:g}V{960:g}H{x + w + 18:g}V{GROUND:g}z")
    d.rect("line", x - 18, 952, w + 36, 10)  # cornice over the door
    d.rect("line", x - 12, 962, w + 24, GROUND - 962)  # surround
    d.rect("line", x, 974, w, 26)  # transom
    d.line("thin", cx, 974, cx, 1000)
    d.rect("line", x, 1004, w, GROUND - 1004)  # doors
    d.line("line", cx, 1004, cx, GROUND)
    for dx in (-w / 2 + 8, 8):
        d.rect("thin", cx + dx, 1012, w / 2 - 16, 36)
        d.rect("thin", cx + dx, 1054, w / 2 - 16, 38)
    for k in range(3):  # steps
        d.line("line", x - 24 - k * 6, GROUND + 6 + k * 6, x + w + 24 + k * 6, GROUND + 6 + k * 6)


def gate(d, cx):
    w = 150
    x = cx - w / 2
    d.fill(f"M{x:g} {GROUND:g}V{990:g}A{w / 2:g} {w / 2 * 0.62:g} 0 0 1 {x + w:g} 990V{GROUND:g}z")
    d.path("line", f"M{x - 12:g} {GROUND:g}V{990:g}A{w / 2 + 12:g} {(w / 2 + 12) * 0.62:g} 0 0 1 {x + w + 12:g} 990V{GROUND:g}")
    d.path("line", f"M{x:g} {GROUND:g}V{990:g}A{w / 2:g} {w / 2 * 0.62:g} 0 0 1 {x + w:g} 990V{GROUND:g}")
    for k in range(1, 7):  # gate boards
        xx = x + k * w / 7
        d.line("thin", xx, 960 if 1 < k < 6 else 975, xx, GROUND)
    d.line("thin", x, 1030, x + w, 1030)
    d.rect("thin", cx - 22, 1046, 44, 54)  # wicket
    # Courtyard beyond the gate: a tree drawn in plan-like rings.
    d.path("fine", f"M{cx - 30:g} 1000c10-26 50-26 60 0")


def facade(width, bays, gate_at, door_at, dormers, chimneys, pipes, nest_at):
    rng = Random(23)
    d = Drawing(width)
    d.base.append(f"M0 {EAVE:g}H{width:g}V{CELLAR + 30:g}H0z")
    roof(d, rng)
    walls(d)
    for x in chimneys:
        chimney(d, x)
    for x in dormers:
        dormer(d, x)
    for x in pipes:
        downpipe(d, x)
    nest(d, nest_at)
    for x in bays:
        for top, bottom in FLOORS:
            window(d, x, top, bottom)
        if x == door_at:
            entrance(d, x)
        elif x == gate_at:
            gate(d, x)
        else:
            ground_window(d, x)
    return d


variants = {
    "bred": dict(
        width=2400,
        bays=[200 + 200 * i for i in range(11)],
        door_at=1200,
        gate_at=2000,
        dormers=[400, 800, 1200, 1600, 2000],
        chimneys=[1310, 1740, 2190],
        pipes=[700, 1700],
        nest_at=600,
    ),
    "smal": dict(
        width=1000,
        bays=[170, 390, 610, 830],
        door_at=390,
        gate_at=830,
        dormers=[280, 720],
        chimneys=[500],
        pipes=[60],
        nest_at=280,
    ),
}

out = Path("site/img")
out.mkdir(parents=True, exist_ok=True)
pins = {}
for name, v in variants.items():
    d = facade(**v)
    (out / f"fasad-{name}.svg").write_text(d.svg())
    w = v["width"]
    window_x = 1000 if name == "bred" else 610
    pins[name] = {
        "takfot": (v["nest_at"], EAVE + 24),
        "fonster": (window_x, (FLOORS[1][0] + FLOORS[1][1]) / 2),
        "entre": (v["door_at"], 1040),
        "gard": (v["gate_at"], 1020),
    }
    pins[name] = {k: (round(x / w * 100, 3), round(y / HEIGHT * 100, 3)) for k, (x, y) in pins[name].items()}
    print(name, (out / f"fasad-{name}.svg").stat().st_size, "bytes")
print(json.dumps(pins, indent=1))
print("levels %:", {k: round(v / HEIGHT * 100, 3) for k, v in dict(nock=RIDGE, takfot=EAVE, mark=GROUND, kallare=CELLAR).items()})
