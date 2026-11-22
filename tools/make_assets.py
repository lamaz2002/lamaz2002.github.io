"""Build the favicon and the social share image from the pixel sprite."""
from __future__ import annotations

import importlib.util
import os

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("sprite", os.path.join(ROOT, "tools", "make_sprite.py"))
sprite = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sprite)

CREAM = (255, 251, 240, 255)


def sprite_image(variant="scarf", scale=10):
    g = sprite.build(variant)
    palette = dict(sprite.PALETTE)
    if variant == "hair":
        palette.update(sprite.HAIR)
    img = Image.new("RGBA", (sprite.W, sprite.H), (0, 0, 0, 0))
    px = img.load()
    for y in range(sprite.H):
        for x in range(sprite.W):
            c = g[y][x]
            if c:
                px[x, y] = tuple(int(palette[c][i:i + 2], 16) for i in (1, 3, 5)) + (255,)
    return img.resize((sprite.W * scale, sprite.H * scale), Image.NEAREST)


def make_icon(path, size):
    base = Image.new("RGBA", (size, size), CREAM)
    art = sprite_image()
    # crop to the head + shoulders so the face stays readable at 16px
    head = art.crop((int(art.width * 0.10), 0, int(art.width * 0.90), int(art.height * 0.72)))
    target = int(size * 0.84)
    ratio = min(target / head.width, target / head.height)
    head = head.resize((max(1, int(head.width * ratio)), max(1, int(head.height * ratio))), Image.NEAREST)
    base.alpha_composite(head, ((size - head.width) // 2, (size - head.height) // 2))
    base.convert("RGB").save(path)
    print("wrote", path)


def svg_rects(variant="scarf"):
    g = sprite.build(variant)
    palette = dict(sprite.PALETTE)
    if variant == "hair":
        palette.update(sprite.HAIR)
    out = []
    for y in range(sprite.H):
        x = 0
        while x < sprite.W:
            c = g[y][x]
            if not c:
                x += 1
                continue
            w = 1
            while x + w < sprite.W and g[y][x + w] == c:
                w += 1
            out.append(f'<rect x="{x}" y="{y}" width="{w}" height="1" fill="{palette[c]}"/>')
            x += w
    return "".join(out)


def make_og():
    rects = svg_rects("scarf")
    html = f"""<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;600&family=Press+Start+2P&display=swap" rel="stylesheet">
<style>
  * {{ box-sizing: border-box; margin: 0; }}
  body {{ width:1200px; height:630px; background:#F2E3C8;
    background-image: linear-gradient(to right, rgba(36,28,51,.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(36,28,51,.07) 1px, transparent 1px);
    background-size:24px 24px; font-family:'IBM Plex Sans Arabic',sans-serif; color:#241C33; overflow:hidden; }}
  .frame {{ position:absolute; inset:26px; border:3px solid #241C33; background:#FFFBF0; box-shadow:10px 10px 0 0 #241C33; overflow:hidden; }}
  .bar {{ display:flex; align-items:center; justify-content:space-between; padding:10px 16px; background:#B9A7F0; border-bottom:3px solid #241C33; }}
  .dots {{ display:flex; gap:6px; }} .dot {{ width:11px; height:11px; border:2px solid #241C33; }}
  .px {{ font-family:'Press Start 2P',monospace; font-size:10px; letter-spacing:.06em; text-transform:uppercase; }}
  .body {{ display:grid; grid-template-columns: 1.15fr .85fr; gap:20px; padding:30px 34px; align-items:center; height:calc(100% - 44px); }}
  h1 {{ font-family:'Baloo Bhaijaan 2',sans-serif; font-size:84px; font-weight:800; line-height:.95; text-shadow:5px 5px 0 rgba(46,158,143,.5); }}
  .role {{ margin-top:14px; font-family:'Baloo Bhaijaan 2',sans-serif; font-size:30px; font-weight:700; }}
  .role span {{ font-family:'Press Start 2P',monospace; font-size:11px; color:#6C5F7D; margin-inline-start:10px; }}
  .lead {{ margin-top:14px; font-size:21px; font-weight:600; line-height:1.5; max-width:24ch; }}
  .chips {{ display:flex; flex-wrap:wrap; gap:8px; margin-top:22px; }}
  .chip {{ border:3px solid #241C33; background:#F7C948; padding:4px 10px; font-size:15px; font-weight:700; box-shadow:3px 3px 0 0 #241C33; }}
  .chip.t {{ background:#2E9E8F; color:#FFFBF0; }}
  .stage {{ position:relative; border:3px solid #241C33; background:linear-gradient(180deg,#FDF3DE,#EFE0C4); box-shadow:7px 7px 0 0 #241C33; padding:18px 18px 0; }}
  .stage svg {{ display:block; width:100%; height:auto; image-rendering:pixelated; }}
  .desk {{ height:22px; background:#3B2B4A; border-top:3px solid #241C33; margin:0 -18px; }}
  .tagline {{ position:absolute; top:-14px; left:-14px; background:#E4572E; color:#FFFBF0; border:3px solid #241C33; padding:4px 10px; font-size:13px; font-weight:700; }}
</style></head>
<body>
  <div class="frame">
    <div class="bar"><span class="px">lama.exe — systems analyst</span><span class="dots"><span class="dot" style="background:#E4572E"></span><span class="dot" style="background:#F7C948"></span><span class="dot" style="background:#2E9E8F"></span></span></div>
    <div class="body">
      <div>
        <h1>لمى زمزمي</h1>
        <div class="role">محللة نظم <span>systems analyst</span></div>
        <p class="lead">أحوّل ما يحتاجه المستخدم إلى متطلبات يستطيع الفريق بناؤها.</p>
        <div class="chips">
          <span class="chip">الرياض</span>
          <span class="chip t">خريجة 2025</span>
          <span class="chip">GPA 3.70</span>
          <span class="chip t">7 شهادات</span>
        </div>
      </div>
      <div class="stage">
        <span class="tagline">pixel me</span>
        <svg viewBox="0 0 {sprite.W} {sprite.H}" shape-rendering="crispEdges">{rects}</svg>
        <div class="desk"></div>
      </div>
    </div>
  </div>
</body></html>"""
    path = os.path.join(ROOT, "tools", "out", "og.html")
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(html)
    return path


if __name__ == "__main__":
    out = os.path.join(ROOT, "client", "public")
    os.makedirs(out, exist_ok=True)
    make_icon(os.path.join(out, "favicon.png"), 512)
    make_icon(os.path.join(out, "apple-touch-icon.png"), 180)
    print(make_og())
