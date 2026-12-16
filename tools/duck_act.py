#!/usr/bin/env python3
"""🦆 무표정 오리 행동(액션) 도트 컷 생성기 — 터치 반응·공부 이벤트용.

20단계 스프라이트와 **같은 팔레트·같은 격자(CELL=16px)** 로 '행동 전용' 소품을 그린다.
몸통·머리 위치는 단계마다 조금씩 다르지만 640×640 프레임 안에서 같은 자리에 서 있으므로,
부착 위치는 CSS 가 프레임 비율(%)로 잡는다 — 그래서 20단계 전부와 그대로 어울린다.

  wing-up.png    만세·파닥 — 몸통 옆에서 위로 든 날개 (오른쪽 기준)
  wing-down.png  파닥 반대 프레임 — 옆으로 내린 날개 (wing-up 을 90° 돌려 만든다)
  sweat.png      깜짝 놀랄 때 머리 옆 땀방울
  star.png       팡파르 — 축하 별(4갈래)
  heart.png      터치 반응 하트

검수용 시트: /workspace/tmp/duck-act-sheet.png (단계 6개 × 액션 5종, 160px 표시 크기)

python3 tools/duck_act.py [--sheet]
"""
import os
import sys

from PIL import Image, ImageDraw

CELL = 16                     # 기존 오리 픽셀 한 칸 (duck_compose.py 와 같은 값)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets/pixel")
GROW = os.path.join(SRC, "grow")
DEST = os.path.join(SRC, "act")
GROUND = 599                  # 모든 오리 발바닥 선
FRAME = 640

PAL = {
    ".": None,
    "k": (10, 10, 10, 255),        # 외곽선
    "w": (254, 253, 249, 255),     # 몸통 흰색
    "c": (239, 235, 228, 255),     # 몸통 그림자(크림)
    "g": (154, 163, 175, 255),     # 회색(땀 그림자)
    "B": (44, 108, 188, 255),      # 파랑(땀방울)
    "o": (243, 181, 40, 255),      # 금색
    "Y": (252, 214, 92, 255),      # 밝은 금색
    "e": (226, 74, 58, 255),       # 빨강(하트·느낌표)
    "E": (255, 138, 148, 255),     # 분홍
    "n": (26, 32, 44, 255),        # 잉크(물음표)
}

# ---------- 행동 소품 ----------
WING_UP = [
    "..kkk..",
    ".kwwwk.",
    "kwwwwck",
    "kwwwwck",
    "kwwwwck",
    ".kwwck.",
    "..kkk..",
]
SWEAT = [
    ".k..",
    "kBk.",
    "kBBk",
    "kBgk",
    ".kk.",
]
# 별·하트는 채움 지도만 적고 자동 외곽선(outline=True)으로 선을 두른다.
STAR = [
    "..o..",
    "..o..",
    "ooYoo",
    "..o..",
    "..o..",
]
HEART = [
    ".E.e.",
    "Eeeee",
    "eeeee",
    ".eee.",
    "..e..",
]
# 글자 도트 — 놀람(!), 갸우뚱(?) : 어두운 잉크라 외곽선 없이 그대로 쓴다.
BANG = [
    ".ee.",
    ".ee.",
    ".ee.",
    ".ee.",
    ".ee.",
    "....",
    ".ee.",
]
QUES = [
    ".nnn.",
    "n...n",
    "....n",
    "...n.",
    "..n..",
    ".....",
    "..n..",
]


def render(rows, flipx=False, rot=None, outline=False, cell=CELL):
    """문자 지도 → RGBA. outline=True 면 채워진 에 상하좌우로 닿은 빈 칸을 검정으로 두른다."""
    grid = [list(r) for r in rows]
    h, w = len(grid), len(grid[0])
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    px = im.load()
    filled = [[grid[y][x] != "." for x in range(w)] for y in range(h)]
    for y in range(h):
        for x in range(w):
            ch = grid[y][x]
            if ch != ".":
                if ch not in PAL:
                    raise SystemExit("unknown palette char %r" % ch)
                px[x, y] = PAL[ch]
    if outline:
        ring = []
        for y in range(h):
            for x in range(w):
                if filled[y][x]:
                    continue
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < w and 0 <= ny < h and filled[ny][nx]:
                        ring.append((x, y))
                        break
        for x, y in ring:
            px[x, y] = PAL["k"]
    if flipx:
        im = im.transpose(Image.FLIP_LEFT_RIGHT)
    if rot:
        im = im.rotate(rot, expand=True)          # 90° 단위 — 픽셀 손실 없음
    return im.resize((im.width * cell, im.height * cell), Image.NEAREST)


def build():
    os.makedirs(DEST, exist_ok=True)
    items = {
        "wing-up": render(WING_UP),
        "wing-down": render(WING_UP, rot=-90),          # 오른쪽으로 뻗은 날개
        "wing-up-l": render(WING_UP, flipx=True),       # 왼쪽 날개(좌우 반전)
        "wing-down-l": render(WING_UP, flipx=True, rot=90),
        "sweat": render(SWEAT, cell=16),
        "star": render(STAR, outline=True, cell=20),
        "heart": render(HEART, outline=True, cell=20),
        "bang": render(BANG, cell=16),
        "ques": render(QUES, cell=16),
    }
    for name, im in items.items():
        im.save(os.path.join(DEST, name + ".png"), optimize=True)
        print("  %-10s %-9s %d색" % (name, "%dx%d" % im.size, len(im.getcolors(9999) or [])))
    return items


# ---------- 검수용 시트 ----------
# 액션별 소품 배치 — CSS 가 쓰는 값과 같은 비율(%). (x%, y%, 파일, 좌우반전)
def layout(act):
    if act == "cheer":
        return [(21, 64, "wing-up", False, 0), (79, 64, "wing-up", True, 0),
                (18, 36, "heart", False, 0), (82, 28, "heart", False, 0)]
    if act == "flap":
        return [(21, 64, "wing-down", False, 0), (79, 64, "wing-down", True, 0),
                (27, 24, "heart", False, 0)]
    if act == "clap":
        return [(43, 68, "wing-up", True, 0), (57, 68, "wing-up", False, 0)]
    if act == "wow":
        return [(74, 28, "sweat", False, 0), (70, 18, "bang", False, 0)]
    if act == "tilt":
        return [(72, 20, "ques", False, 0)]
    if act == "fanfare":
        return [(21, 60, "wing-up", False, 0), (79, 60, "wing-up", True, 0),
                (14, 20, "star", False, 0), (86, 14, "star", False, 0),
                (48, 6, "star", False, 0), (30, 10, "star", False, 0), (72, 30, "star", False, 0)]
    return []


def sheet(items, levels=(1, 3, 6, 12, 14, 20)):
    acts = ["cheer", "flap", "clap", "wow", "tilt", "fanfare"]
    cell = 178
    out = Image.new("RGB", (cell * len(acts) + 64, cell * len(levels) + 26), (247, 245, 240))
    d = ImageDraw.Draw(out)
    for j, a in enumerate(acts):
        d.text((64 + j * cell + 6, 6), a, fill=(20, 23, 29))
    for i, lv in enumerate(levels):
        d.text((6, 26 + i * cell + cell // 2), "Lv%d" % lv, fill=(20, 23, 29))
        base = Image.open(os.path.join(GROW, "duck-%02d.png" % lv)).convert("RGBA")
        for j, a in enumerate(acts):
            im = base.copy()
            for (x, y, name, flip, _r) in layout(a):
                prop = items[name].transpose(Image.FLIP_LEFT_RIGHT) if flip else items[name]
                cx, cy = x / 100 * FRAME, y / 100 * FRAME
                im.alpha_composite(prop, (int(cx - prop.width / 2), int(cy - prop.height / 2)))
            tile = Image.new("RGBA", (FRAME, FRAME), (255, 255, 255, 255))
            tile.alpha_composite(im)
            tile = tile.resize((160, 160), Image.LANCZOS)
            out.paste(tile.convert("RGB"), (64 + j * cell + 6, 26 + i * cell + 6))
    p = "/workspace/tmp/duck-act-sheet.png"
    out.save(p)
    print("sheet:", p)


if __name__ == "__main__":
    print("행동 도트 컷 →", DEST)
    items = build()
    if "--sheet" in sys.argv:
        sheet(items)
