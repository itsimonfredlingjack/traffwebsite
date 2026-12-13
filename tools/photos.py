"""Prepare the film plates for the site.

The courtyard and the swift in its nest are original ImageGen plates made
for the film The Last Swift. Here they are toned from ink to paper, the two
colours of the site, and written in the sizes and formats the page asks for.

    python3 tools/photos.py [path/to/last-swift/assets]

Needs Pillow and ffmpeg with libaom-av1 (for AVIF).

Each JPEG and WebP carries a note on where it came from (written with
Impeccable's `embed-prompt`). Writing the files again drops it: embed it
again afterwards, and check with `impeccable embed-prompt --scan site`.
"""

import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "site" / "img"
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.home() / "Projects/traffai/marketing-movies/last-swift/assets"

INK = (25, 25, 22)
PAPER = (244, 241, 231)
PLATES = {"gard": "court.png", "bo": "nest.png"}
WIDTHS = (800, 1200, 1672)


def tone(image):
    grey = ImageOps.grayscale(image)
    grey = ImageOps.autocontrast(grey, cutoff=(0.4, 0.2))
    lut = {
        channel: [round(a + (b - a) * (v / 255) ** 1.05) for v in range(256)]
        for channel, (a, b) in enumerate(zip(INK, PAPER))
    }
    return Image.merge("RGB", [grey.point(lut[c]) for c in range(3)])


def avif(image, path):
    with tempfile.TemporaryDirectory() as tmp:
        png = Path(tmp) / "in.png"
        image.save(png)
        subprocess.run(
            [
                "ffmpeg", "-loglevel", "error", "-y", "-i", str(png),
                "-c:v", "libaom-av1", "-still-picture", "1", "-crf", "30", "-b:v", "0",
                "-cpu-used", "4", "-pix_fmt", "yuv444p", str(path),
            ],
            check=True,
        )


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, file in PLATES.items():
        toned = tone(Image.open(SOURCE / file).convert("RGB"))
        for width in WIDTHS:
            height = round(toned.height * width / toned.width)
            image = toned if width == toned.width else toned.resize((width, height), Image.Resampling.LANCZOS)
            image.save(OUT / f"{name}-{width}.jpg", quality=82, optimize=True, progressive=True)
            image.save(OUT / f"{name}-{width}.webp", quality=80, method=6)
            avif(image, OUT / f"{name}-{width}.avif")
        print(name, "done")


if __name__ == "__main__":
    main()
