#!/usr/bin/env python3
"""🦆 무표정 오리 성장 스프라이트 합성 — 20단계용 도트 생성기.

기존 12장(assets/pixel/duck-01~12.png)을 '재료'로 그대로 쓰고, 새 단계에 필요한
소품만 격자 도트로 얹어서 단계별 A/B 프레임을 만든다.

  · 각 소품은 한 칸짜리 문자 지도(그림)로 정의하고, 칸 단위로 자동 외곽선(검정 1칸)을
    둘러 기존 오리의 선 두께와 맞춘다.  칸 크기는 CELL(px) 한 곳에서 바꾼다.
  · 기존 오리의 소품처럼 위는 밝고 아래는 어두운 2~3단 톤으로 칠해 같은 결을 낸다.
  · 조수(병아리)는 duck-10 에서 잘라 그대로 붙인다(눈 감은 컷 포함) — 새로 그리지 않는다.
  · B 프레임(눈 감은 컷)은 A 와 같은 위치에 같은 소품을 얹어 두 장이 픽셀 단위로 겹치게 한다.
  · 모든 오리의 바닥선은 y=599 — 바닥 소품은 bottom=612 에 앉힌다.

python3 tools/duck_compose.py [--sheet]
"""
import os
import sys

from PIL import Image, ImageDraw

CELL = 16                      # 소품 한 칸 (기존 오리 픽셀 10~20px 사이)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # 저장소 루트
SRC = os.path.join(ROOT, "assets/pixel")
DEST = os.path.join(ROOT, "assets/pixel/grow")
GROUND = 612                   # 바닥 소품의 밑동 y

# 기존 스프라이트에서 뽑은 색 + 톤 변형 — 새 소품도 같은 팔레트 안에서만 쓴다.
PAL = {
    ".": None,
    "k": (10, 10, 10, 255),        # 외곽선
    "w": (253, 253, 253, 255),     # 종이·흰색
    "c": (239, 235, 228, 255),     # 크림 그림자
    "l": (201, 207, 214, 255),     # 연회색 선
    "g": (154, 163, 175, 255),     # 회색
    "G": (75, 85, 99, 255),        # 진회색
    "o": (243, 181, 40, 255),      # 오리 부리·병아리 노랑
    "O": (196, 122, 16, 255),      # 진한 노랑
    "Y": (252, 214, 92, 255),      # 밝은 노랑
    "y": (255, 236, 150, 255),     # 형광 노랑
    "r": (190, 5, 3, 255),         # 빨강
    "R": (133, 9, 9, 255),         # 진빨강
    "e": (226, 74, 58, 255),       # 밝은 빨강
    "n": (18, 44, 82, 255),        # 남색
    "N": (36, 74, 124, 255),       # 밝은 남색
    "b": (6, 62, 146, 255),        # 법전 파랑
    "B": (44, 108, 188, 255),      # 밝은 파랑
    "t": (102, 46, 8, 255),        # 갈색
    "p": (245, 232, 194, 255),     # 증서 크림
    "h": (60, 66, 78, 255),        # 호스·고무
    "m": (238, 150, 160, 255),     # 연필 지우개(분홍)
}

# ---------- 새 소품 ----------
PROPS = {
    # 교재 두 권 — 계단처럼 어긋나게 쌓은 책 (남색 + 빨강)
    "books2": [
        ".NNNNNNNNNNNn",
        ".Nwwwwwwwwwwn",
        ".nnnnnnnnnnnn",
        "..eeeeeeeeee.",
        "..ewwwwwwwwr.",
        "..rrrrrrrrrr.",
        "..RRRRRRRRRR.",
    ],
    # 교재 세 권 — 파란 책이 하나 더 얹힌 모습
    "books3": [
        "..BBBBBBBBB..",
        "..Bwwwwwwwb..",
        "..bbbbbbbbbb.",
        ".NNNNNNNNNNNn",
        ".Nwwwwwwwwwwn",
        ".nnnnnnnnnnnn",
        "..eeeeeeeeee.",
        "..ewwwwwwwwr.",
        "..rrrrrrrrrr.",
        "..RRRRRRRRRR.",
    ],
    # 연필 — 교재 더미에 세워 꽂아 둔 연필
    "pencil": [
        ".mm.",
        ".gg.",
        ".YY.",
        ".Yy.",
        ".Yy.",
        ".Yy.",
        ".Yy.",
        ".Yy.",
        ".Yy.",
        ".Yy.",
        ".Yy.",
        ".oo.",
        "..o.",
        "..k.",
    ],
    # 소방 안전모 — 빨간 모체 + 흰 배지 + 노란 테 + 챙
    "helmet": [
        ".....oooooo....",
        "....oeeeeeeo...",
        "...eeeeeeeeee..",
        "..eerrrrrrree..",
        "..errwwwwrrre..",
        ".errrwwwwrrrre.",
        ".errrrrrrrrrre.",
        ".oooooooooooooo",
        "RRRRRRRRRRRRRRR",
    ],
    # 무전기 — 안테나·스피커·다이얼이 달린 휴대 무전기
    "radio": [
        "...g.....",
        "...g.....",
        "...g.....",
        "...g.....",
        "..hNNNN..",
        ".hNNNNNN.",
        ".hNYYYYN.",
        ".hNNNNNN.",
        ".hNkkkkN.",
        ".hNkkkkN.",
        ".hNNNNNN.",
        ".hNYYYYN.",
        ".hNNNNNN.",
        ".hNNNNNN.",
        ".hNNNNNN.",
    ],
    # 소화기 — 손잡이·호스가 달린 빨간 소화기
    "ext": [
        "...ggg...",
        "..g...g..",
        "..g...g..",
        "...GGG...",
        "..eeeee..",
        ".eeeeeee.",
        "eerwwwree",
        "errwwwrre",
        "errwwwrre",
        "errrrrrre",
        "errrrrrre",
        "eRRRRRRRe",
        ".RRRRRRR.",
        ".RRRRRRR.",
    ],
    # 반짝 — 오리 주변에 떠 있는 금빛 반짝이
    "spark": [
        ".o.",
        "ooo",
        ".o.",
    ],
    # 조수 왕관 — 병아리 머리에 얹은 작은 금관
    "chickcrown": [
        ".o...o.",
        ".o.o.o.",
        ".ooooo.",
        "oyyyyyoo",
        "ooooooo",
    ],
    # 합격 증서 — 법전 대신 가슴에 들어 올린 금테 증서
    "cert": [
        "..............",
        "..oooooooooo..",
        "..oyyyyyyyyo..",
        "..owwwwwwwwo..",
        "..owllllllwo..",
        "..owwwwwwwwo..",
        "..owllllllwo..",
        "..owwwwrrwwo..",
        "..owwwwrrwwo..",
        "..owwwwwwwwo..",
        "..oyyyyyyyyo..",
        "..oooooooooo..",
    ],
}


def render_prop(rows):
    """문자 지도 → RGBA (격자 + 자동 검정 외곽선)."""
    h = len(rows)
    w = max(len(r) for r in rows)
    grid = [list(r.ljust(w, ".")) for r in rows]
    out = [[None] * w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            ch = grid[y][x]
            if ch == ".":
                continue
            out[y][x] = PAL[ch]
    # 외곽선 — 칠해진 칸에 상하좌우로 닿은 빈 칸을 검정으로.
    # (원본 채움 지도 기준으로 계산해야 외곽선이 빈 공간으로 번지지 않는다)
    fill = [[c is not None for c in row] for row in out]
    line = []
    for y in range(h):
        for x in range(w):
            if fill[y][x]:
                continue
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and 0 <= ny < h and fill[ny][nx]:
                    line.append((x, y))
                    break
    for x, y in line:
        out[y][x] = PAL["k"]
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    px = im.load()
    for y in range(h):
        for x in range(w):
            if out[y][x] is not None:
                px[x, y] = out[y][x]
    return im.resize((w * CELL, h * CELL), Image.NEAREST)


def chick_layers():
    """duck-10 에서 조수(병아리)를 잘라 A/B 두 장으로 만든다."""
    box = (508, 490, 640, 610)
    lay = {}
    for b, name in ((False, "duck-10"), (True, "duck-10-b")):
        im = Image.open(os.path.join(SRC, name + ".png")).convert("RGBA").crop(box)
        px = im.load()
        # 잘린 경계에 남은 몸통 조각(왼쪽 위 귀퉁이) 을 지운다
        for y in range(im.height):
            for x in range(8):
                px[x, y] = (0, 0, 0, 0)
        lay[b] = im
    return lay


# ---------- 20단계 설계 ----------
# (단계, 바탕 도트, [(소품, left, bottom)]) — bottom 은 소품의 밑동 y
CHICK_XY = (508, 490)
LEVEL_ART = [
    (1, "duck-01", []),
    (2, "duck-02", []),
    (3, "duck-02", [("books2", 330, GROUND)]),
    (4, "duck-03", [("books2", 330, GROUND)]),
    (5, "duck-03", [("books2", 330, GROUND), ("pencil", 496, 500)]),
    (6, "duck-04", [("books2", 330, GROUND), ("pencil", 496, 500)]),
    (7, "duck-05", [("books2", 330, GROUND), ("pencil", 496, 500)]),
    (8, "duck-05", [("books2", 330, GROUND), ("pencil", 496, 500), ("CHICK", 0, 0)]),
    (9, "duck-06", [("books2", 330, GROUND), ("pencil", 496, 500), ("CHICK", 0, 0)]),
    (10, "duck-06", [("books3", 330, GROUND), ("pencil", 496, 452), ("CHICK", 0, 0)]),
    (11, "duck-07", [("books3", 330, GROUND), ("pencil", 496, 452), ("CHICK", 0, 0)]),
    (12, "duck-07", [("books3", 330, GROUND), ("pencil", 496, 452), ("CHICK", 0, 0), ("helmet", 205, 275)]),
    (13, "duck-08", [("books3", 330, GROUND), ("pencil", 496, 452), ("CHICK", 0, 0), ("helmet", 205, 275), ("radio", 20, GROUND)]),
    (14, "duck-08", [("books3", 330, GROUND), ("pencil", 496, 452), ("CHICK", 0, 0), ("helmet", 205, 275), ("radio", 20, GROUND), ("ext", 150, GROUND)]),
    (15, "duck-10", [("radio", 20, GROUND), ("ext", 150, GROUND)]),
    (16, "duck-10", [("radio", 20, GROUND), ("ext", 150, GROUND), ("chickcrown", 505, 512)]),
    (17, "duck-11", [("radio", 20, GROUND), ("ext", 150, GROUND), ("chickcrown", 505, 512)]),
    (18, "duck-11", [("radio", 20, GROUND), ("ext", 150, GROUND), ("chickcrown", 505, 512),
                     ("spark", 200, 300), ("spark", 470, 220), ("spark", 560, 380)]),
    (19, "duck-11", [("radio", 20, GROUND), ("ext", 150, GROUND), ("chickcrown", 505, 512),
                     ("spark", 200, 300), ("spark", 470, 220), ("spark", 560, 380), ("cert", 345, 520)]),
    (20, "duck-12", [("radio", 20, GROUND), ("ext", 150, GROUND), ("cert", 345, 520)]),
]


def compose(check=True):
    os.makedirs(DEST, exist_ok=True)
    prop_imgs = {k: render_prop(v) for k, v in PROPS.items()}
    chick = chick_layers()
    made = []
    for n, base, props in LEVEL_ART:
        for b in (False, True):
            src = os.path.join(SRC, base + ("-b" if b else "") + ".png")
            im = Image.open(src).convert("RGBA").copy()
            for name, left, bottom in props:
                if name == "CHICK":
                    im.alpha_composite(chick[b], CHICK_XY)
                    continue
                pr = prop_imgs[name]
                x, y = left, bottom - pr.height
                if check and (x < 0 or y < 0 or x + pr.width > 640 or y + pr.height > 640):
                    print("  ! 경계 넘침 Lv%d %s at (%d,%d) size %s" % (n, name, x, y, pr.size))
                im.alpha_composite(pr, (x, y))
            out = os.path.join(DEST, "duck-%02d%s.png" % (n, "-b" if b else ""))
            im.save(out, optimize=True)
        made.append((n, base, out))
    return made


def _sheet(made, path, cols, cell, label):
    rows_n = (len(made) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (cell + 6), rows_n * (cell + 16)), (246, 247, 249))
    d = ImageDraw.Draw(sheet)
    for i, item in enumerate(made):
        n = item[0]
        im = Image.open(os.path.join(DEST, "duck-%02d.png" % n)).convert("RGBA")
        im = im.resize((cell, cell), Image.LANCZOS)
        bg = Image.new("RGBA", (cell, cell), (255, 255, 255, 255))
        bg.alpha_composite(im)
        x, y = (i % cols) * (cell + 6), (i // cols) * (cell + 16)
        sheet.paste(bg.convert("RGB"), (x, y))
        d.text((x + 2, y + cell + 2), "Lv%d" % n if label else item[1], fill=(0, 0, 0))
    sheet.save(path)
    print(("display" if label else "sheet") + ": " + path)


if __name__ == "__main__":
    made = compose()
    print("levels:", len(made), "→", DEST)
    if "--sheet" in sys.argv:
        _sheet(made, "/tmp/duck-sheet-grow.png", 4, 320, False)
        _sheet(made, "/tmp/duck-display160.png", 7, 160, True)
