#!/usr/bin/env python3
"""출퇴근 암기테이프 대본(study/audio-tape/*.md)을 웹앱 읽어주기(TTS)용
`tapes-data.js` 로 변환한다. (2026-12-17h)

  python3 tools/build_tape_scripts.py [TAPE_DIR] [OUT_JS]
  기본값: ../../../study/audio-tape  →  tapes-data.js (저장소 루트)

구조
  window.FX_TAPE_SCRIPTS = { ep01: { title, tracks: [ { n, t, p: ["문단", ...] } ] }, ... }
  · ep01~ep41: `[트랙 N · 제목]` 단위. 인사말은 트랙 0("인사말")으로 따로 둔다.
  · custom-*: `## 트랙 N. 제목` 단위.
  · 구조 표시(**문제**·**따라 읽기**·**함정 한 줄**·**조문**·**해설**·[트랙 ···])와
    `## 낭독하지 않는 참고…` 이후는 넣지 않는다. [pause]·[long-pause] 는 지운다.
"""
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.normpath(os.path.join(REPO, "..", "..", "study", "audio-tape"))
DST = sys.argv[2] if len(sys.argv) > 2 else os.path.join(REPO, "tapes-data.js")


def clean(s):
    s = s.replace("**", "").replace("`", "")
    s = re.sub(r"\[(?:long-)?pause\]", " ", s)
    s = re.sub(r"^두문자\s*:\s*", "두문자. ", s)
    return re.sub(r"\s+", " ", s).strip()


def parse(path, is_ep=False):
    s = open(path, encoding="utf-8").read()
    if s.startswith("---"):
        parts = s.split("---", 2)
        if len(parts) == 3:
            s = parts[2]
    lines = s.splitlines()
    tracks = []
    # ep 파일은 첫 [트랙] 앞의 인사말을 트랙 0("인사말")으로 담는다. custom 파일 앞의 머리말 표는 담지 않는다.
    cur = {"n": 0, "t": "여는 말", "p": []} if is_ep else None
    if cur is not None:
        tracks.append(cur)
    para = []

    def flush():
        nonlocal para
        if para and cur is not None:
            t = clean(" ".join(para))
            if t:
                cur["p"].append(t)
        para = []

    for ln in lines:
        st = ln.strip()
        if re.match(r"^##\s*낭독하지\s*않는", st):
            break
        if st == "---":
            flush()
            continue
        # 한 파일(ep29)은 트랙 표시 앞에 [long-pause] 가 붙어 있다 — 떼고 본다.
        st = re.sub(r"^(?:\[(?:long-)?pause\]\s*)+", "", st)
        m = re.match(r"^\[트랙\s*(\d+)\s*[·.]\s*(.+?)\]\s*$", st)
        if m:
            flush()
            cur = {"n": int(m.group(1)), "t": clean(m.group(2)), "p": []}
            tracks.append(cur)
            continue
        m = re.match(r"^##\s*트랙\s*(\d+)[.\s]\s*(.+?)\s*$", st)
        if m:
            flush()
            cur = {"n": int(m.group(1)), "t": clean(m.group(2)), "p": []}
            tracks.append(cur)
            continue
        if st.startswith("#"):
            flush()
            continue
        if re.match(r"^\*\*(문제|따라 읽기|함정 한 줄|조문|해설)\*\*\s*$", st):
            flush()
            continue
        if st.startswith("|"):
            flush()
            continue
        if not st:
            flush()
            continue
        if st.startswith("- "):
            flush()
            para.append(st[2:])
            flush()
            continue
        # ep 파일 머리의 낭독 안내 문단(읽는 사람에게 주는 지시)은 넣지 않는다.
        if is_ep and cur is not None and cur.get("n") == 0 and ("읽으면 됩니다" in st or "읽지 않고" in st):
            continue
        para.append(st)
    flush()
    if is_ep and tracks and tracks[0]["n"] == 0 and not tracks[0]["p"]:
        tracks.pop(0)
    return tracks


def main():
    files = sorted(glob.glob(os.path.join(SRC, "*.md")))
    out = {}
    for f in files:
        base = os.path.basename(f)
        if base.startswith("ep"):
            tid = base.split("-")[0]
        else:
            m = re.search(r"NFTC([0-9A-Za-z]+)-", base)
            if not m:
                continue
            tid = "custom" + m.group(1)
        tracks = parse(f, is_ep=base.startswith("ep"))
        if not tracks:
            print("skip (no tracks):", base)
            continue
        out[tid] = {"title": tracks[0]["t"], "tracks": tracks}
    js = json.dumps(out, ensure_ascii=False, separators=(",", ":"))
    payload = ("/* 출퇴근 암기테이프 대본 읽어주기 데이터 (2026-12-17h)\n"
               "   study/audio-tape/*.md 에서 tools/build_tape_scripts.py 로 생성 — 손으로 고치지 않습니다. */\n"
               "window.FX_TAPE_SCRIPTS=" + js + ";\n")
    open(DST, "w", encoding="utf-8").write(payload)
    ntr = sum(len(v["tracks"]) for v in out.values())
    npa = sum(len(t["p"]) for v in out.values() for t in v["tracks"])
    print("tapes %d · tracks %d · paragraphs %d · %s %.0f KB" % (
        len(out), ntr, npa, os.path.relpath(DST, REPO), os.path.getsize(DST) / 1024))


if __name__ == "__main__":
    main()
