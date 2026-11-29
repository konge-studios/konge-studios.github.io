"""Makes the favicons (from tools/logo.png) and the 1200x630 link-preview images in assets/og/.
Run from the site folder: python3 tools/make_images.py   (needs Pillow and Node)"""
import json, subprocess
from PIL import Image, ImageDraw
OB, BR = (23, 20, 17), (181, 150, 97)
W, H, Z = 1200, 630, 18

# favicons
logo = Image.open("tools/logo.png").convert("RGBA")
logo.save("favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
logo.resize((180, 180), Image.LANCZOS).convert("RGB").quantize(256).save("apple-touch-icon.png", optimize=True)
logo.resize((192, 192), Image.LANCZOS).quantize(256).save("assets/icons/icon-192.png", optimize=True)

# product data from js/data.js
js = open("js/data.js", encoding="utf-8").read() + "\nconsole.log(JSON.stringify({IMG,P}))"
d = json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout)
src = lambda k: d["IMG"][k].lstrip("/")

def canvas():
    c = Image.new("RGB", (W, H), OB)
    g = ImageDraw.Draw(c)
    for x in range(0, W, Z):  # the site's zig-zag edge
        g.polygon([(x, H), (x + Z / 2, H - Z / 2), (x + Z, H)], fill=tuple(int(OB[i] + (BR[i] - OB[i]) * .5) for i in range(3)))
    return c

def contain(im, w, h):
    im = im.copy(); im.thumbnail((w, h), Image.LANCZOS); return im

def cover(im, w, h):
    s = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    l, t = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((l, t, l + w, t + h))

# home: three photographs side by side
c = canvas(); keys = ["twiga_4", "chui_1", "kobe_1"]; pw, ph, gap = 372, H - 2 * 36 - Z // 2, 24
x0 = (W - 3 * pw - 2 * gap) // 2
for i, k in enumerate(keys):
    c.paste(cover(Image.open(src(k)).convert("RGB"), pw, ph), (x0 + i * (pw + gap), 36))
c.save("assets/og/home.jpg", quality=85)

# one per piece: its first photograph, or its first image if it has no photograph yet
for p in d["P"]:
    if not p["imgs"]: continue
    pick = next((i for i in p["imgs"] if i[2] == "photo"), p["imgs"][0])
    c = canvas(); im = contain(Image.open(src(pick[0])).convert("RGB"), W - 120, H - 60 - Z)
    c.paste(im, ((W - im.width) // 2, (H - Z // 2 - im.height) // 2))
    c.save(f"assets/og/{p['id']}.jpg", quality=85)
print("done")
