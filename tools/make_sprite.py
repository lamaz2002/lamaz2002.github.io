"""Generate the hand-crafted pixel character sprites used on the portfolio.

The character is drawn on a 40x44 grid from simple shapes, then auto-outlined.
Outputs:
  - tools/out/sprite_scarf.png / sprite_hair.png (8x preview)
  - stdout: row strings for client/src/data/sprites.ts
"""
from __future__ import annotations

import os
from PIL import Image

W, H = 40, 44

PALETTE = {
    "K": "#241C33",  # outline / ink
    "H": "#E4572E",  # scarf
    "h": "#BE3F1F",  # scarf shadow
    "S": "#F5C9A6",  # skin
    "s": "#E0A87F",  # skin shadow
    "B": "#F08A72",  # blush
    "W": "#FFFBF0",  # shirt
    "C": "#2E9E8F",  # blazer
    "c": "#1F7167",  # blazer shadow
    "Y": "#F7C948",  # badge
    "L": "#BFE9F2",  # lens
}

HAIR = {"H": "#3B2B4A", "h": "#57406D"}


def new_grid():
    return [[None for _ in range(W)] for _ in range(H)]


def rect(g, x0, y0, x1, y1, color):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if 0 <= x < W and 0 <= y < H:
                g[y][x] = color


def ellipse(g, cx, cy, rx, ry, color):
    for y in range(H):
        for x in range(W):
            if ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1.0:
                g[y][x] = color


def poly(g, pts, color):
    for y in range(H):
        for x in range(W):
            px, py = x + 0.5, y + 0.5
            inside = False
            j = len(pts) - 1
            for i in range(len(pts)):
                xi, yi = pts[i]
                xj, yj = pts[j]
                if (yi > py) != (yj > py):
                    if px < (xj - xi) * (py - yi) / (yj - yi) + xi:
                        inside = not inside
                j = i
            if inside:
                g[y][x] = color


def outline(g, color="K"):
    out = [row[:] for row in g]
    for y in range(H):
        for x in range(W):
            if g[y][x] is not None:
                continue
            for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                if 0 <= nx < W and 0 <= ny < H and g[ny][nx] is not None:
                    out[y][x] = color
                    break
    return out


def build(variant: str):
    g = new_grid()
    hair_mode = variant == "hair"

    # ---- blazer ------------------------------------------------------------
    poly(g, [(2, 43), (2, 38), (8, 33), (15, 29), (25, 29), (32, 33), (38, 38), (38, 43)], "C")
    rect(g, 2, 38, 6, 43, "c")
    rect(g, 34, 38, 38, 43, "c")

    # ---- neck --------------------------------------------------------------
    rect(g, 16, 24, 23, 32, "S")
    rect(g, 17, 29, 23, 32, "s")

    # ---- scarf / hair mass -------------------------------------------------
    ellipse(g, 20, 13, 11.9, 10.9, "H")
    # draped ends tucked into the blazer
    poly(g, [(8, 15), (14, 17), (15, 23), (15, 34), (6, 34), (3, 29)], "H")
    poly(g, [(32, 15), (26, 17), (25, 23), (25, 34), (34, 34), (37, 29)], "H")
    rect(g, 4, 29, 6, 33, "h")
    rect(g, 34, 29, 36, 33, "h")
    rect(g, 15, 23, 15, 34, "H")
    rect(g, 24, 23, 24, 34, "H")

    # ---- face --------------------------------------------------------------
    ellipse(g, 20, 14.5, 8.1, 7.8, "S")
    ellipse(g, 20, 19.0, 6.9, 5.6, "S")
    # soft jaw shading on the outer bottom edge only
    for x in (13, 14, 15, 24, 25, 26):
        if g[23][x] == "S":
            g[23][x] = "s"

    if hair_mode:
        ellipse(g, 20, 9.0, 11.9, 7.0, "H")
        # fringe strands
        for x, y in [(13, 10), (14, 10), (15, 11), (24, 10), (25, 10), (26, 11)]:
            g[y][x] = "H"
        ellipse(g, 20, 2.6, 5.2, 3.0, "H")
        g[5][18] = "h"
        g[5][19] = "h"
    else:
        # scarf front band across the forehead
        for y in range(6, 11):
            for x in range(10, 31):
                if g[y][x] == "S":
                    g[y][x] = "H"
        for x in range(13, 28):
            if g[10][x] == "H":
                g[10][x] = "h"

    # ---- glasses -----------------------------------------------------------
    rect(g, 11, 12, 18, 17, "K")
    rect(g, 21, 12, 28, 17, "K")
    rect(g, 19, 13, 20, 15, "K")
    rect(g, 12, 13, 17, 16, "L")
    rect(g, 22, 13, 27, 16, "L")
    rect(g, 9, 14, 10, 15, "K")
    rect(g, 29, 14, 30, 15, "K")
    # pupils
    rect(g, 13, 14, 15, 16, "K")
    rect(g, 24, 14, 26, 16, "K")
    # glints
    g[13][12] = "W"
    g[13][22] = "W"

    # ---- features ----------------------------------------------------------
    g[20][20] = "s"
    for x in range(16, 24):
        if g[24][x] == "S":
            g[24][x] = "s"
    rect(g, 19, 23, 21, 23, "K")
    rect(g, 11, 20, 13, 20, "B")
    rect(g, 26, 20, 28, 20, "B")

    # ---- collar + badge ----------------------------------------------------
    poly(g, [(15, 30), (20, 36), (25, 30)], "W")
    rect(g, 18, 33, 21, 38, "W")
    rect(g, 26, 36, 29, 38, "Y")
    g[36][27] = "K"

    return outline(g)


def to_rows(g):
    return ["".join(ch if ch else "." for ch in row) for row in g]


def render(g, path, scale=9, bg=None, palette=None):
    pal = dict(PALETTE)
    if palette:
        pal.update(palette)
    img = Image.new("RGBA", (W, H), bg or (0, 0, 0, 0))
    px = img.load()
    for y in range(H):
        for x in range(W):
            c = g[y][x]
            if c:
                px[x, y] = tuple(int(pal[c][i:i + 2], 16) for i in (1, 3, 5)) + (255,)
    img.resize((W * scale, H * scale), Image.NEAREST).save(path)


if __name__ == "__main__":
    os.makedirs("tools/out", exist_ok=True)
    for variant in ("scarf", "hair"):
        g = build(variant)
        render(g, f"tools/out/sprite_{variant}.png", palette=HAIR if variant == "hair" else None)
        print(f"--- {variant} ---")
        for r in to_rows(g):
            print(f'  "{r}",')
