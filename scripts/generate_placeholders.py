import os
import random
from PIL import Image, ImageDraw, ImageFont

OUT_ROOT = "public/assets"

MAROON = (74, 16, 27)
MAROON_LIGHT = (107, 26, 41)
CHARCOAL = (21, 21, 21)
OBSIDIAN = (24, 9, 13)
CREAM = (244, 241, 236)

def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))

def gradient(w, h, c1, c2, angle="diag"):
    img = Image.new("RGB", (w, h), c1)
    draw = ImageDraw.Draw(img)
    for y in range(h):
        t = y / h
        color = lerp(c1, c2, t)
        draw.line([(0, y), (w, y)], fill=color)
    return img

def add_grain(img, amount=10):
    px = img.load()
    w, h = img.size
    for _ in range(w * h // 40):
        x = random.randint(0, w - 1)
        y = random.randint(0, h - 1)
        r, g, b = px[x, y]
        n = random.randint(-amount, amount)
        px[x, y] = (max(0, min(255, r + n)), max(0, min(255, g + n)), max(0, min(255, b + n)))
    return img

def label(img, text, sub=None):
    draw = ImageDraw.Draw(img)
    w, h = img.size
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", int(h * 0.045))
        font_sub = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", int(h * 0.024))
    except Exception:
        font = ImageFont.load_default()
        font_sub = font
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(((w - tw) / 2, (h - th) / 2 - h * 0.02), text, fill=(216, 213, 210, 200), font=font)
    if sub:
        bbox2 = draw.textbbox((0, 0), sub, font=font_sub)
        tw2 = bbox2[2] - bbox2[0]
        draw.text(((w - tw2) / 2, (h - th) / 2 + th * 0.6), sub, fill=(150, 130, 130), font=font_sub)
    return img

def make(path, w, h, label_text, sub=None, c1=CHARCOAL, c2=OBSIDIAN):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img = gradient(w, h, c1, c2)
    img = add_grain(img, amount=6)
    img = label(img, label_text, sub)
    img.save(path, quality=82)
    print("wrote", path)

random.seed(42)

# Services
services = ["hvac", "electrical", "plumbing", "fire", "elv", "sustainability"]
for i, s in enumerate(services):
    make(f"{OUT_ROOT}/services/{s}.webp", 1200, 1500, s.upper(), f"0{i+1}", c1=lerp(MAROON, CHARCOAL, 0.3), c2=CHARCOAL)

# Process steps 01-09
for i in range(1, 10):
    make(f"{OUT_ROOT}/process/{i:02d}.webp", 1200, 1500, f"STEP {i:02d}", "NEXTECH PROCESS", c1=OBSIDIAN, c2=CHARCOAL)

# Projects
projects = [
    "maroon-heights", "harbour-view", "verdant-industrial", "azure-bay", "meridian", "lumen-healthcare"
]
for p in projects:
    make(f"{OUT_ROOT}/projects/{p}.webp", 1400, 1750, p.replace("-", " ").upper())
    for i in range(1, 4):
        make(f"{OUT_ROOT}/projects/{p}-{i:02d}.webp", 1600, 1000, p.replace("-", " ").upper(), f"GALLERY {i:02d}")

# About image
make(f"{OUT_ROOT}/images/about-building.webp", 1400, 1750, "NEXTECH", "ENGINEERING WITH PURPOSE", c1=lerp(MAROON, CHARCOAL, 0.25), c2=CHARCOAL)

print("done")
