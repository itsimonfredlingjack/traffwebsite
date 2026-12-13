"""Subset the site's typefaces to the characters Swedish text needs and write WOFF2.

Run from the repository root:  python3 tools/fonts.py <source-dir>

Fonts with a Reserved Font Name (Liberation, Carlito) are renamed after
subsetting, as the SIL Open Font License requires for modified versions.
"""

import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

SRC = Path(sys.argv[1])
OUT = Path("site/fonts")

# Basic Latin, Latin-1, a few Latin Extended letters for names, and the
# punctuation Swedish typesetting uses (en dash, curly quotes, ellipsis,
# section sign, non-breaking and narrow spaces, minus, multiplication sign).
UNICODES = (
    list(range(0x20, 0x7F))
    + list(range(0xA0, 0x100))
    + [0x0152, 0x0153, 0x0160, 0x0161, 0x017D, 0x017E, 0x0178, 0x0131]
    + [0x2009, 0x200A, 0x200B, 0x2011, 0x2013, 0x2014, 0x2018, 0x2019, 0x201A,
       0x201C, 0x201D, 0x201E, 0x2022, 0x2026, 0x202F, 0x2032, 0x2033, 0x2039,
       0x203A, 0x2044, 0x2060, 0x20AC, 0x2116, 0x2122, 0x2212, 0x2215, 0x2248,
       0x2260, 0x2264, 0x2265]
)

FONTS = [
    # source file, output name, new family name or None to keep
    ("FamiljenGrotesk[wght].ttf", "familjen-grotesk.woff2", None),
    ("EBGaramond[wght].ttf", "eb-garamond.woff2", None),
    ("/usr/share/fonts/liberation-serif-fonts/LiberationSerif-Regular.ttf", "arkivserif-regular.woff2", "Arkivserif"),
    ("/usr/share/fonts/liberation-serif-fonts/LiberationSerif-Bold.ttf", "arkivserif-bold.woff2", "Arkivserif"),
    ("/usr/share/fonts/google-carlito-fonts/Carlito-Regular.ttf", "arkivsans-regular.woff2", "Arkivsans"),
    ("/usr/share/fonts/google-carlito-fonts/Carlito-Bold.ttf", "arkivsans-bold.woff2", "Arkivsans"),
    ("/usr/share/fonts/liberation-mono-fonts/LiberationMono-Regular.ttf", "arkivmono-regular.woff2", "Arkivmono"),
]


def rename(font, family):
    style = font["name"].getDebugName(2) or "Regular"
    full = f"{family} {style}" if style != "Regular" else family
    ps = f"{family}-{style.replace(' ', '')}"
    for rec in list(font["name"].names):
        if rec.nameID in (1, 16):
            rec.string = family
        elif rec.nameID == 4:
            rec.string = full
        elif rec.nameID == 6:
            rec.string = ps
        elif rec.nameID in (3, 17, 18, 21, 22):
            font["name"].removeNames(nameID=rec.nameID)


for src, out, family in FONTS:
    path = Path(src) if src.startswith("/") else SRC / src
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "tnum", "lnum", "pnum", "case", "frac", "ss02", "ss05", "zero"]
    opts.name_IDs = ["*"]
    opts.name_languages = ["*"]
    opts.notdef_outline = True
    opts.glyph_names = False
    opts.hinting = False
    font = TTFont(path)
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=UNICODES)
    sub.subset(font)
    if family:
        rename(font, family)
    font.flavor = "woff2"
    font.save(OUT / out)
    print(f"{out:28} {(OUT / out).stat().st_size / 1024:6.1f} KB")
