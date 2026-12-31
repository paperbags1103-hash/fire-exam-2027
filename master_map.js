/* 🧭 2027 합격 마스터 지도 (master_map.js) — 읽기 전용 화면 · 2027-01-01a
   1월 1일 → 9월 4일 합격까지 매일 방향을 잡는 전략 상황실(원 페이지 마스터 지도).
   ① 상단 히어로(D-day KST 자동 계산 · 황금 규칙 3 · 앱 기록 읽기 전용 집계)
   ② 인라인 SVG 3종(3단계 로드맵 · 2차 기출 유형 구조 · 1차 4과목 전략판)
   ③ 6대 덩어리(필터 · 아코디언 · 앱 바로가기) ④ 레드라인 ⑤ 하루 7시간 루틴.
   저장 키 없음(localStorage 읽기만 · 쓰기 0) · 외부 라이브러리 없음.
   앱 내 이동은 data-act="view" 버튼(app.js 위임)으로 #nftc·#cards·#outline·#law·#exam 을 연다. */
(function () {
  "use strict";

  var VERSION = "20270101a";

  /* ---------- 공통 도우미 ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function code(s) { return '<span class="mm-code">' + esc(s) + '</span>'; }
  function chip(html, hot) { return '<span class="mm-chip' + (hot ? ' hot' : '') + '">' + html + '</span>'; }
  function go(view, label) {
    return '<button class="mm-go" type="button" data-act="view" data-view="' + view + '">' + label + ' →</button>';
  }
  function n(v) { return Math.round(v * 10) / 10; }

  /* ---------- 날짜 (한국 시간 자정 기준 · 매일 자동 계산) ---------- */
  var DAY_MS = 86400000;
  var EXAM1 = new Date(Date.UTC(2027, 4, 1));   // 2027-05-01 (토)
  var EXAM2 = new Date(Date.UTC(2027, 8, 4));   // 2027-09-04 (토)
  var FINAL = new Date(Date.UTC(2027, 11, 8));  // 2027-12-08 최종 발표

  function kstTodayUTC() {
    var now = new Date();
    var k = new Date(now.getTime() + 9 * 3600000);
    return new Date(Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), k.getUTCDate()));
  }
  function pad2(v) { return (v < 10 ? "0" : "") + v; }
  function fmtYMD(d) { return d.getUTCFullYear() + "-" + pad2(d.getUTCMonth() + 1) + "-" + pad2(d.getUTCDate()); }
  function wdOf(d) { return "일월화수목금토".charAt(d.getUTCDay()); }
  function dd(target, today) { return Math.round((target.getTime() - today.getTime()) / DAY_MS); }
  function ddayText(v) { return v > 0 ? "D-" + v : (v === 0 ? "D-DAY" : "D+" + (-v)); }

  /* 오늘의 단계 — 날짜로 자동 판정 */
  function phaseOf(today) {
    var t = today.getTime();
    if (t < Date.UTC(2027, 0, 1)) return { key: "p1", label: "Phase 1", title: "2차 6 : 1차 4 · 핵심 병행기", range: "1/1 ~ 3/31" };
    if (t <= Date.UTC(2027, 2, 31)) return { key: "p1", label: "Phase 1", title: "2차 6 : 1차 4 · 핵심 병행기", range: "1/1 ~ 3/31" };
    if (t <= Date.UTC(2027, 3, 30)) return { key: "p2", label: "Phase 2", title: "분기점 · 1차 올인 판단", range: "4/1 ~ 4/30" };
    if (t === Date.UTC(2027, 4, 1)) return { key: "exam", label: "1차 시험일", title: "1차 2027-05-01(토)", range: "오늘" };
    if (t <= Date.UTC(2027, 8, 4)) return { key: "p3", label: "Phase 3", title: "2차 전용 100%", range: "5/2 ~ 9/4" };
    if (t <= Date.UTC(2027, 11, 8)) return { key: "wait", label: "2차 후", title: "최종 발표 대기", range: "9/5 ~ 12/8" };
    return { key: "done", label: "종료", title: "2027 시험 종료 · 최종 발표 확인", range: "12/9 ~" };
  }

  /* ---------- 앱 기록 읽기 전용 집계 (localStorage 쓰기 없음) ---------- */
  var NFTC_CODES = ["102", "103", "203", "501", "501A", "106", "107", "107A", "103A", "103B", "101", "104", "104A",
    "105", "108", "109", "110", "201", "202", "204", "205", "206", "301", "303", "401", "502", "503", "504",
    "505", "602", "603", "604", "605", "607"];   // app.js ITEMS 34단원

  function readStats() {
    var out = { nftcDone: 0, nftcTotal: NFTC_CODES.length, cards: 0, drillDone: 0, drillTotal: 0 };
    /* NFTC 1회독 — nftc_<code>.first 가 있는 단원 수 */
    try {
      for (var i = 0; i < NFTC_CODES.length; i++) {
        var raw = window.localStorage.getItem("nftc_" + NFTC_CODES[i]);
        if (!raw) continue;
        var o = JSON.parse(raw);
        if (o && o.first) out.nftcDone++;
      }
    } catch (e) { out.nftcDone = 0; }
    /* 암기카드 총 장수 · 소방링고 훈련 가능 조문(drillCardPool 과 같은 규칙) */
    var cards = window.FX_CARDS;
    if (cards && cards.length) {
      out.cards = cards.length;
      var pool = [];
      for (var j = 0; j < cards.length; j++) {
        var c = cards[j];
        if (c && c.body && c.title && c.q && !/^(num-|ta-|ins-)/.test(c.id)) pool.push(c);
      }
      out.drillTotal = pool.length;
      var manual = {};
      var drills = window.FX_DRILLS || [];
      for (var d = 0; d < drills.length; d++) {
        if (drills[d] && drills[d].card && !manual[drills[d].card]) manual[drills[d].card] = drills[d].id;
      }
      var done = {};
      try {
        var rawD = window.localStorage.getItem("fx27_drill_done");
        if (rawD) done = JSON.parse(rawD) || {};
      } catch (e2) { done = {}; }
      for (var k = 0; k < pool.length; k++) {
        var id = pool[k].id;
        var lid = manual[id] || ("auto-" + id);
        if (done[lid]) out.drillDone++;
      }
    } else {
      out.cards = 193;
      out.drillTotal = 180;
      out.drillDone = 0;
    }
    return out;
  }

  /* ================= 인라인 SVG ① — 2027 합격 3단계 로드맵 ================= */
  function svgRoad() {
    var X0 = 16, X1 = 444, SPAN = X1 - X0, TOTAL = 341;   // 1/1 → 12/8
    function xd(d) { return X0 + SPAN * d / TOTAL; }
    var BY = 56, BH = 20;
    var s = '<svg class="mm-svg mm-svg-road" viewBox="0 0 460 376" role="img" aria-label="2027 합격 3단계 로드맵 타임라인 — Phase 1 1/1~3/31 2차 6 대 1차 4 핵심 병행기, Phase 2 4/1~4/30 분기점, Phase 3 5/2~9/4 2차 전용 100퍼센트. 주요 날짜: 1월 말~2월 초 공개 예정, 5/1 토요일 1차, 6/2 1차 발표, 9/4 토요일 2차, 12/8 최종 발표">';
    /* 마커 (위쪽 라벨 2줄 + 막대 위 점) */
    var mk = [
      { x: xd(35), row: 0, t: "1월 말~2월 초 공개(예정)", a: "start", tx: 16 },
      { x: xd(120), row: 1, t: "5/1(토) 1차", a: "middle" },
      { x: xd(152), row: 0, t: "6/2 1차 발표", a: "middle" },
      { x: xd(246), row: 1, t: "9/4(토) 2차", a: "middle" },
      { x: xd(341), row: 0, t: "12/8 최종 발표", a: "end", tx: 444 }
    ];
    mk.forEach(function (m) {
      var top = m.row === 0 ? 21 : 41;
      s += '<line x1="' + n(m.x) + '" y1="' + top + '" x2="' + n(m.x) + '" y2="' + BY + '" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="2 2"/>';
    });
    mk.forEach(function (m) {
      s += '<text x="' + n(m.tx != null ? m.tx : m.x) + '" y="' + (m.row === 0 ? 15 : 36) + '"' +
        (m.a === "middle" || m.a === "end" ? ' text-anchor="' + m.a + '"' : '') +
        ' font-size="10.5" font-weight="800" fill="var(--ink)">' + esc(m.t) + '</text>';
    });
    /* 3단계 막대 */
    s += '<rect x="' + X0 + '" y="' + BY + '" width="' + SPAN + '" height="' + BH + '" rx="7" fill="var(--card2)" stroke="var(--line)"/>';
    var segs = [
      { x: X0, w: xd(90) - X0 - 1.5, f: "var(--brand)", t: "Phase 1" },
      { x: xd(90) + 1.5, w: xd(120) - xd(90) - 3, f: "var(--amber)", t: "P2" },
      { x: xd(120) + 1.5, w: xd(246) - xd(120) - 3, f: "var(--blue)", t: "Phase 3" },
      { x: xd(246) + 1.5, w: X1 - xd(246) - 1.5, f: "var(--line2)", t: "발표 대기" }
    ];
    segs.forEach(function (g) {
      s += '<rect x="' + n(g.x) + '" y="' + BY + '" width="' + n(g.w) + '" height="' + BH + '" rx="5" fill="' + g.f + '"/>';
    });
    segs.forEach(function (g) {
      var tail = g.t === "발표 대기";
      s += '<text x="' + n(g.x + g.w / 2) + '" y="' + (BY + 14) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + (tail ? "var(--ink2)" : "var(--card)") + '">' + esc(g.t) + '</text>';
    });
    /* 단계 카드 3개 */
    var cards = [
      {
        y: 88, acc: "var(--brand)", title: "Phase 1 · 1/1 ~ 3/31 — 2차 6 : 1차 4 (핵심 병행기)",
        l1: "오전 복습 3시간 이내 · 오후 계산·도면·점검표 + 1차 기출/독학",
        l2: "1차 60~70점 안전권이면 비율을 7 : 3 으로 조정"
      },
      {
        y: 176, acc: "var(--amber)", title: "Phase 2 · 4/1 ~ 4/30 — 분기점 (1차 올인 판단)",
        l1: "3월 말 1차 60점 안전권 → 4/24~30만 1차 올인",
        l2: "미달 → 4월 전체 올인 · 모의고사 30분 컷"
      },
      {
        y: 264, acc: "var(--blue)", title: "Phase 3 · 5/2 ~ 9/4 — 2차 전용 100%",
        l1: "계산 · 검산 · 점검표 · 서류 3종 · 실전 쓰기",
        l2: "5/1(토) 1차 → 6/2 1차 발표 → 9/4(토) 2차"
      }
    ];
    cards.forEach(function (c) {
      s += '<rect x="16" y="' + c.y + '" width="428" height="80" rx="12" fill="var(--card2)" stroke="var(--line)"/>';
      s += '<rect x="16" y="' + c.y + '" width="5" height="80" rx="2.5" fill="' + c.acc + '"/>';
      s += '<text x="34" y="' + (c.y + 24) + '" font-size="12.5" font-weight="800" fill="var(--ink)">' + esc(c.title) + '</text>';
      s += '<text x="34" y="' + (c.y + 46) + '" font-size="11.5" font-weight="600" fill="var(--ink2)">' + esc(c.l1) + '</text>';
      s += '<text x="34" y="' + (c.y + 66) + '" font-size="11.5" font-weight="600" fill="var(--ink2)">' + esc(c.l2) + '</text>';
    });
    s += '<text x="16" y="362" font-size="10.5" font-weight="600" fill="var(--muted)">※ 1월 말~2월 초 공개와 2027 시행계획 최종 공고는 예정 — 공고 전 기준</text>';
    s += '</svg>';
    return s;
  }

  /* ================= 인라인 SVG ② — 2차 기출 2,200점 유형 구조 & 원문 상한 ================= */
  function svgStruct() {
    var s = '<svg class="mm-svg mm-svg-struct" viewBox="0 0 460 584" role="img" aria-label="2차 기출 2,200점 출제 유형 구조와 원문 암기 상한 — A1 원문 항목 서술 477점 21.7퍼센트, A2 항목 나열 451점 20.5퍼센트, A3 기타 41점 1.9퍼센트, A 합계 969점 44.0퍼센트, B 키워드 숫자 315점 14.3퍼센트, C 계산 도면 비교 916점 41.6퍼센트. 2교시는 C 70.9퍼센트, 계산만 64.2퍼센트. 제16회 A 64.5 C 24.5, 제26회 A 24.5 C 57.0. 원문 통암기만으로 닿는 상한 42~47퍼센트 (점검실무 73.7, 관리실무 17.2, 폐지 축소 9.1). 출처 제16~26회 22교시 512소문항 2,200점 전수 분석, 2027 시행계획 최종 공고 전 추정치">';
    s += '<defs>' +
      '<clipPath id="mmScBar"><rect x="16" y="52" width="428" height="30" rx="7"/></clipPath>' +
      '<clipPath id="mmScG1"><rect x="16" y="326" width="428" height="26" rx="6"/></clipPath>' +
      '<clipPath id="mmScG2"><rect x="16" y="382" width="428" height="26" rx="6"/></clipPath>' +
      '<clipPath id="mmScB3"><rect x="16" y="478" width="428" height="24" rx="6"/></clipPath>' +
      '</defs>';
    /* ① 유형 구조 스택 막대 */
    s += '<text x="16" y="20" font-size="13" font-weight="800" fill="var(--ink)">① 출제 유형 구조 — 2,200점 = A 969 · B 315 · C 916</text>';
    s += '<text x="16" y="44" font-size="11" font-weight="800" fill="var(--ink)">A 원문·항목 서술 969점 (44.0%)</text>';
    s += '<text x="444" y="44" text-anchor="end" font-size="11" font-weight="800" fill="var(--ink)">C 계산·도면·비교 916점 (41.6%)</text>';
    var segs = [
      { p: 21.7, f: "var(--red)", t: "21.7%" },
      { p: 20.5, f: "var(--brand2)", t: "20.5%" },
      { p: 1.9, f: "var(--muted)", t: "" },
      { p: 14.3, f: "var(--amber)", t: "14.3%" },
      { p: 41.6, f: "var(--blue)", t: "41.6%" }
    ];
    var cx = 16;
    s += '<g clip-path="url(#mmScBar)">';
    segs.forEach(function (g) {
      var w = 428 * g.p / 100;
      s += '<rect x="' + n(cx) + '" y="52" width="' + n(w) + '" height="30" fill="' + g.f + '"/>';
      if (g.t) s += '<text x="' + n(cx + w / 2) + '" y="71" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--card)">' + g.t + '</text>';
      cx += w;
    });
    s += '</g>';
    /* 범례 행 */
    var rows = [
      { y: 106, f: "var(--red)", l: "A1 원문·항목 서술", v: "477점 · 21.7%" },
      { y: 128, f: "var(--brand2)", l: "A2 항목 나열", v: "451점 · 20.5%" },
      { y: 150, f: "var(--muted)", l: "A3 기타", v: "41점 · 1.9%" },
      { y: 172, l: "A 합계 (원문·항목 서술)", v: "969점 · 44.0%", hot: true },
      { y: 194, f: "var(--amber)", l: "B 키워드·숫자", v: "315점 · 14.3%" },
      { y: 216, f: "var(--blue)", l: "C 계산·도면·비교", v: "916점 · 41.6%" }
    ];
    rows.forEach(function (r) {
      if (r.hot) {
        s += '<rect x="12" y="' + (r.y - 15) + '" width="436" height="22" rx="6" fill="var(--red-soft)"/>';
        s += '<rect x="16" y="' + (r.y - 10) + '" width="10" height="10" rx="2" fill="var(--red)"/>';
        s += '<text x="32" y="' + r.y + '" font-size="12" font-weight="800" fill="var(--red)">' + esc(r.l) + '</text>';
        s += '<text x="444" y="' + r.y + '" text-anchor="end" font-size="12" font-weight="800" fill="var(--red)">' + esc(r.v) + '</text>';
      } else {
        s += '<rect x="16" y="' + (r.y - 10) + '" width="10" height="10" rx="2" fill="' + r.f + '"/>';
        s += '<text x="32" y="' + r.y + '" font-size="12" font-weight="700" fill="var(--ink)">' + esc(r.l) + '</text>';
        s += '<text x="444" y="' + r.y + '" text-anchor="end" font-size="12" font-weight="800" fill="var(--ink2)">' + esc(r.v) + '</text>';
      }
    });
    /* 2교시 콜아웃 */
    s += '<rect x="16" y="232" width="428" height="30" rx="10" fill="var(--blue-soft)" stroke="color-mix(in srgb,var(--blue) 25%,var(--line))"/>';
    s += '<text x="28" y="252" font-size="11.5" font-weight="800" fill="var(--blue)">2교시는 C 70.9% — 계산만 64.2%!</text>';
    /* ② 추세 비교 막대 */
    s += '<text x="16" y="292" font-size="13" font-weight="800" fill="var(--ink)">② 제16회 → 제26회 — 원문 비중은 줄고 계산·도면은 늘었다</text>';
    s += '<text x="16" y="318" font-size="11.5" font-weight="800" fill="var(--ink)">제16회 — A 원문 64.5% vs C 계산·도면 24.5%</text>';
    var g1 = [
      { p: 64.5, f: "var(--red)", t: "A 64.5%" },
      { p: 11.0, f: "var(--line2)", t: "그 외", sub: true },
      { p: 24.5, f: "var(--blue)", t: "C 24.5%" }
    ];
    var x1 = 16;
    s += '<g clip-path="url(#mmScG1)">';
    g1.forEach(function (g) {
      var w = 428 * g.p / 100;
      s += '<rect x="' + n(x1) + '" y="326" width="' + n(w) + '" height="26" fill="' + g.f + '"/>';
      s += '<text x="' + n(x1 + w / 2) + '" y="343" text-anchor="middle" font-size="' + (g.sub ? 10 : 11) + '" font-weight="800" fill="' + (g.sub ? "var(--ink2)" : "var(--card)") + '">' + esc(g.t) + '</text>';
      x1 += w;
    });
    s += '</g>';
    s += '<text x="16" y="374" font-size="11.5" font-weight="800" fill="var(--ink)">제26회 — A 원문 24.5% vs C 계산·도면 57.0%</text>';
    var g2 = [
      { p: 24.5, f: "var(--red)", t: "A 24.5%" },
      { p: 18.5, f: "var(--line2)", t: "그 외", sub: true },
      { p: 57.0, f: "var(--blue)", t: "C 57.0%" }
    ];
    var x2 = 16;
    s += '<g clip-path="url(#mmScG2)">';
    g2.forEach(function (g) {
      var w = 428 * g.p / 100;
      s += '<rect x="' + n(x2) + '" y="382" width="' + n(w) + '" height="26" fill="' + g.f + '"/>';
      s += '<text x="' + n(x2 + w / 2) + '" y="399" text-anchor="middle" font-size="' + (g.sub ? 10 : 11) + '" font-weight="800" fill="' + (g.sub ? "var(--ink2)" : "var(--card)") + '">' + esc(g.t) + '</text>';
      x2 += w;
    });
    s += '</g>';
    s += '<text x="16" y="428" font-size="10.5" font-weight="600" fill="var(--muted)">회색 = 그 외(B 키워드·숫자·기타)</text>';
    /* ③ 원문 통암기 상한 */
    s += '<text x="16" y="468" font-size="13" font-weight="800" fill="var(--ink)">③ 원문 통암기만으로 닿는 상한 — 42~47%</text>';
    s += '<text x="444" y="468" text-anchor="end" font-size="10.5" font-weight="600" fill="var(--muted)">상한 42~47%의 구성</text>';
    var b3 = [
      { p: 73.7, f: "var(--green)", t: "점검실무 73.7%" },
      { p: 17.2, f: "var(--amber)", t: "" },
      { p: 9.1, f: "var(--line2)", t: "" }
    ];
    var x3 = 16;
    s += '<g clip-path="url(#mmScB3)">';
    b3.forEach(function (g) {
      var w = 428 * g.p / 100;
      s += '<rect x="' + n(x3) + '" y="478" width="' + n(w) + '" height="24" fill="' + g.f + '"/>';
      if (g.t) s += '<text x="' + n(x3 + w / 2) + '" y="494" text-anchor="middle" font-size="11" font-weight="800" fill="var(--card)">' + esc(g.t) + '</text>';
      x3 += w;
    });
    s += '</g>';
    var lg = [
      { x: 16, f: "var(--green)", t: "점검실무 73.7%" },
      { x: 128, f: "var(--amber)", t: "관리실무 17.2%" },
      { x: 252, f: "var(--line2)", t: "폐지/축소 9.1%" }
    ];
    lg.forEach(function (g) {
      s += '<rect x="' + g.x + '" y="514" width="10" height="10" rx="2" fill="' + g.f + '"/>';
      s += '<text x="' + (g.x + 15) + '" y="524" font-size="11.5" font-weight="800" fill="var(--ink)">' + esc(g.t) + '</text>';
    });
    s += '<text x="16" y="552" font-size="10.5" font-weight="600" fill="var(--muted)">출처: 제16~26회 22교시 512소문항·2,200점 전수 분석</text>';
    s += '<text x="16" y="568" font-size="10.5" font-weight="600" fill="var(--muted)">(2027 시행계획 최종 공고 전 추정치)</text>';
    s += '</svg>';
    return s;
  }

  /* ================= 인라인 SVG ③ — 1차 4과목 균등 배분 전략판 ================= */
  function svgSubj() {
    var s = '<svg class="mm-svg mm-svg-subj" viewBox="0 0 460 348" role="img" aria-label="2027 개편 1차 4과목 균등 배분 전략판 — 소방전기 점검실무 25퍼센트 100점 방어 고득점 효자 과목, 고득점 방어 전자 제어회로 재투입 최소화, 소방기계 점검실무 25퍼센트 기계 NFTC 약 60퍼센트 유체 열역학 계산 약 35~40퍼센트 손풀이 집중, 소방안전관리론 25퍼센트 독학 기출 회독 위험물안전관리법 전량 유입 주의 위험물 유별 성질 소화방법 포함, 소방관계법령 25퍼센트 숫자 주체 청장 본부장 서장 벌칙 개정이력 OX 전용 2법 기본법 다중법. 1차 100문항 120분은 12-22 FPN 잠정안, 최종 공고 2027-01 말 확정 예정">';
    s += '<text x="16" y="20" font-size="13" font-weight="800" fill="var(--ink)">2027 개편 1차 — 4과목 균등 배분 (각 25% · 100점)</text>';
    var qf = ["var(--blue)", "var(--green)", "var(--amber)", "var(--brand)"];
    var bw = (428 - 6) / 4;
    qf.forEach(function (f, i) {
      var x = 16 + i * (bw + 2);
      s += '<rect x="' + n(x) + '" y="32" width="' + n(bw) + '" height="26" rx="6" fill="' + f + '"/>';
      s += '<text x="' + n(x + bw / 2) + '" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--card)">25%</text>';
    });
    var cards = [
      { x: 16, y: 74, acc: "var(--blue)", name: "소방전기 점검실무", l: ["방어 · 고득점 효자 과목", "고득점 방어 — 전자·제어회로", "재투입 최소화"] },
      { x: 233, y: 74, acc: "var(--green)", name: "소방기계 점검실무", l: ["기계 NFTC 약 60%", "유체·열역학 계산 약 35~40%", "→ 손풀이 집중"] },
      { x: 16, y: 190, acc: "var(--amber)", name: "소방안전관리론", l: ["독학 + 기출 회독", "위험물안전관리법 전량 유입 주의", "위험물 유별 성질·소화방법 포함"] },
      { x: 233, y: 190, acc: "var(--brand)", name: "소방관계법령", l: ["숫자·주체(청장/본부장/서장)", "벌칙 · 개정이력 O/X", "전용 2법: 기본법 · 다중법"] }
    ];
    cards.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="' + c.y + '" width="211" height="106" rx="12" fill="var(--card2)" stroke="var(--line)"/>';
      s += '<rect x="' + c.x + '" y="' + c.y + '" width="5" height="106" rx="2.5" fill="' + c.acc + '"/>';
      s += '<text x="' + (c.x + 16) + '" y="' + (c.y + 26) + '" font-size="13" font-weight="800" fill="var(--ink)">' + esc(c.name) + '</text>';
      s += '<text x="' + (c.x + 201) + '" y="' + (c.y + 26) + '" text-anchor="end" font-size="11" font-weight="800" fill="' + c.acc + '">25% · 100점</text>';
      c.l.forEach(function (line, i) {
        s += '<text x="' + (c.x + 16) + '" y="' + (c.y + 50 + i * 19) + '" font-size="' + (i === 0 ? 11.5 : 11) + '" font-weight="' + (i === 0 ? 800 : 600) + '" fill="' + (i === 0 ? "var(--ink)" : "var(--ink2)") + '">' + esc(line) + '</text>';
      });
    });
    s += '<text x="16" y="320" font-size="10.5" font-weight="600" fill="var(--muted)">1차 100문항 · 120분은 12-22 FPN 잠정안</text>';
    s += '<text x="16" y="336" font-size="10.5" font-weight="600" fill="var(--muted)">(최종 공고 2027-01 말 확정 예정)</text>';
    s += '</svg>';
    return s;
  }

  /* ================= ④ 6대 덩어리 데이터 ================= */
  var BLOCKS = [
    {
      id: "nftc", no: "①", pr: "red", prLabel: "🔴 1순위",
      title: "화안기 — NFTC 34단원 (41종 중 핵심)",
      weight: "2차 67.4%",
      status: "1회독 완주 (34/34)",
      body:
        '<p class="mm-lead">2차의 본체 — 화안기 NFTC 34단원. 상위 7개 설비가 절반을 넘습니다.</p>' +
        '<p class="mm-subh">상위 7개 설비 = 2차 52.3%</p>' +
        '<div class="mm-chips">' + ["103", "203", "102", "106", "107A", "501A", "501"].map(function (c) { return chip(code(c), true); }).join("") + '</div>' +
        '<p class="mm-subh">A1 원문·항목 서술 Top 5 (점)</p>' +
        '<div class="mm-chips">' +
          chip(code("203") + " 44") + chip(code("103") + " 37") + chip(code("501") + " 32") + chip(code("102") + " 28") + chip(code("103A") + " 27") + chip(code("604") + " 27") +
        '</div>' +
        '<div class="mm-warn">⚠️ ' + code("101-3") + ' 카드 미학습 1장 — 1회독 완주(34/34)지만 이 카드는 아직 학습 전입니다. 암기카드 탭에서 확인하세요.</div>' +
        '<div class="mm-skip"><b>✂ 버릴 선 (1차)</b> — 1차 미출제 8개 코드는 1차에서 뒤로 미룹니다: ' + code("103B · 110 · 207 · 302 · 401 · 602 · 607 · 608") + '</div>' +
        '<div class="mm-links">' + go("nftc", "📚 NFTC 암기 진도") + go("cards", "🃏 암기카드") + go("outline", "🦴 뼈대 인출") + '</div>'
    },
    {
      id: "law", no: "②", pr: "red", prLabel: "🔴 1순위",
      title: "소방 관계법령 · 별표 (통암기 6개)",
      weight: "시행령 4.7% · 시행규칙 3.3%",
      status: "통암기 6개만",
      body:
        '<p class="mm-lead">관계법령 21개 별표·별지 중 <b>통암기 6개</b>만. 나머지는 눈도장이거나 버립니다.</p>' +
        '<p class="mm-subh">통암기 6개 — 이것만 외운다</p>' +
        '<div class="mm-chips">' + chip("영 별표 4", true) + chip("영 별표 5", true) + chip("영 별표 6", true) + chip("규칙 별표 3", true) + chip("규칙 별표 4", true) + chip("고시 별지 제4호", true) + '</div>' +
        '<div class="mm-skip"><b>✂ 버릴 선</b> — 버림 10개 별표는 통암기 금지: ' + code("영 별표 3·10 + 규칙 별표 1·2·5·6·7·8·9·10") + '</div>' +
        '<div class="mm-links">' + go("law", "⚖️ 법령 지도") + '</div>'
    },
    {
      id: "byl4", no: "③", pr: "red", prLabel: "🔴 1순위",
      title: "자체점검 고시 별지 제4호서식 (설비별 점검표)",
      weight: "2차 16.2% (단일 최대 별지)",
      status: "공통 뼈대 + 차이점",
      body:
        '<p class="mm-lead">2차 16.2% — 단일 별지 중 최대. 41개 설비를 전부 생암기하지 않습니다.</p>' +
        '<div class="mm-tracks">' +
          '<div class="mm-track"><span class="mm-tn">1</span><div class="mm-tb"><b>공통 뼈대</b><p>배관: ' + code("흡입·성능·순·동·다 / 개") + '<br>헤드: ' + code("혜살장·혜변손·혜설위장상고") + '</p></div></div>' +
          '<div class="mm-track"><span class="mm-tn">2</span><div class="mm-tb"><b>설비별 차이점만 덧씌우기</b><p>41개 설비 전부 생암기 금지 — 뼈대 위에 그 설비의 차이점만 얹습니다.</p></div></div>' +
          '<div class="mm-track"><span class="mm-tn">3</span><div class="mm-tb"><b>● / ○ 구분 필수</b><p>' + code("●") + ' = 종합점검 전용 &nbsp;·&nbsp; ' + code("○") + ' = 작동·종합 공통</p></div></div>' +
          '<div class="mm-track"><span class="mm-tn">4</span><div class="mm-tb"><b>예시 — 연소방지설비</b><p>' + code("138") + ' 배관 · ' + code("139") + ' 방수헤드 등</p></div></div>' +
        '</div>' +
        '<div class="mm-tip">💡 <b>공부 팁</b> — 같은 설비의 화안기 복습 날 그 설비의 점검표도 짝지어 보기(가변 인출 — 예: 옥내소화전 기준 보는 날 옥내소화전 점검항목까지)</div>' +
        '<div class="mm-skip"><b>✂ 버릴 선</b> — 41개 설비 점검표를 통째로 생암기하지 않습니다.</div>' +
        '<div class="mm-links">' + go("law", "⚖️ 법령 지도 · 별지 제4호") + '</div>'
    },
    {
      id: "calc", no: "④", pr: "red", prLabel: "🔴 1순위",
      title: "2차 계산 · 도면 · 압력챔버 (점수 결정 구간)",
      weight: "C유형 916점 (41.6%) · 2교시 70.9%",
      status: "제26회 계산 49%",
      body:
        '<p class="mm-lead">C유형 <b>916점(41.6%)</b> · 2교시 <b>70.9%</b> · 계산만 <b>64.2%</b> · 제26회 계산 49%.</p>' +
        '<div class="mm-tracks">' +
          '<div class="mm-track"><span class="mm-tn">1</span><div class="mm-tb"><b>계산</b><p>펌프 전양정·동력·토출량 · ' + code("K") + '값 · 가스계 약제량·배관 구경(' + code("106·107·107A") + ') · 제연 차압·풍속·급기량(' + code("501A") + ') · 감지기 수·배선 · 1차 유체·열역학</p></div></div>' +
          '<div class="mm-track"><span class="mm-tn">2</span><div class="mm-tb"><b>펌프 주위 배관 계통도 — 제24회 13점 도시기호</b><p>흡입: ' + code("수조→풋밸브→개폐→스트레이너→진공계→플렉시블→펌프") + '<br>토출: ' + code("펌프→플렉시블→압력계→체크→개폐") + '<br>가지 3개: 릴리프 · 성능시험 · 물올림 &nbsp;→&nbsp; <b>A4에 3번 그리기</b></p></div></div>' +
          '<div class="mm-track"><span class="mm-tn">3</span><div class="mm-tb"><b>비상전원수전설비 결선도</b><p>' + code("602-4") + ' — 결선도 SVG 퀴즈는 암기카드 탭에서 엽니다.</p></div></div>' +
          '<div class="mm-track"><span class="mm-tn">4</span><div class="mm-tb"><b>압력챔버 3유형</b><p>공기 교체 순서(16회 14점) · ' + code("Range") + '/' + code("Diff") + ' 설정(19회) · 충압펌프 헌팅 원인·조치(21회 12점)</p></div></div>' +
          '<div class="mm-track"><span class="mm-tn">5</span><div class="mm-tb"><b>점검·시험 절차 5종</b><p>펌프 성능시험 · 수신기 시험 · 유수검지장치/일제개방밸브 작동시험 · 가스계 기동시험 · 제연설비 측정</p></div></div>' +
          '<div class="mm-track"><span class="mm-tn">6</span><div class="mm-tb"><b>고장 대응</b><p>증상 → 원인 → 조치 한 묶음</p></div></div>' +
        '</div>' +
        '<div class="mm-skip"><b>✂ 버릴 선</b> — 원문 낭독으로 계산·도면 시간을 잠식하지 않습니다 (원문 상한 42~47%).</div>' +
        '<div class="mm-links">' + go("cards", "🃏 암기카드 · 602-4") + go("exam", "🎯 시험·과목 관리") + '</div>'
    },
    {
      id: "first", no: "⑤", pr: "amber", prLabel: "🟡 2순위",
      title: "1차 전용 · 공통 법률 보강",
      weight: "1차 전용 2법",
      status: "1차 병행",
      body:
        '<p class="mm-lead">1차 전용 2법은 벌칙·과태료·숫자·주체만. 공통 법률은 보조로 붙입니다.</p>' +
        '<div class="mm-chips">' + chip("소방기본법 — 구 기출 17.3%", true) + chip("다중이용업소법 — 구 기출 18.6%", true) + '</div>' +
        '<p class="mm-subh">공통 법률 보조</p>' +
        '<div class="mm-chips">' + chip("화재예방법") + chip("초고층법") + chip("건축법 소방 파트") + '</div>' +
        '<div class="mm-warn">⚠️ 1차 관리론에 위험물안전관리법 전량 유입 — 주의.</div>' +
        '<div class="mm-skip"><b>✂ 버릴 선</b> — 벌칙·과태료·숫자·주체가 아닌 줄글 해설은 버립니다.</div>' +
        '<div class="mm-links">' + go("law", "⚖️ 법령 지도") + '</div>'
    },
    {
      id: "new2027", no: "⑥", pr: "wait", prLabel: "⏳ 대기",
      title: "2027 신설 대기 항목 (발표 즉시 반영)",
      weight: "1월 말~2월 초 공개 예정",
      status: "공개 예정 · 대기",
      body:
        '<p class="mm-lead">1월 말~2월 초 공개 예정 — 발표되면 이 지도에 즉시 반영합니다. 아래는 모두 예정 항목입니다.</p>' +
        '<ol class="mm-list">' +
          '<li>표준 점검절차 · 설비별 매뉴얼 <em class="mm-ex">예정</em></li>' +
          '<li>제조사 3곳 수신기 조작법 <em class="mm-ex">예정</em></li>' +
          '<li>관리실무 서류 3종 — 소방계획서 · 재난예방 및 피해경감계획서 · 유지관리계획서 (11년 기출 0점 신설) <em class="mm-ex">예정</em></li>' +
          '<li>2027 시행계획 최종 공고 — 문항 수 · 시간 확정 <em class="mm-ex">예정</em></li>' +
          '<li>시행령 일부개정령안 — 소방청 공고 2026-219 (상호면제 등) <em class="mm-ex">예정</em></li>' +
        '</ol>' +
        '<div class="mm-skip"><b>✂ 버릴 선</b> — 공개 전 예상 자료에 시간 쓰지 않고 대기합니다.</div>' +
        '<div class="mm-links">' + go("exam", "🎯 시험·과목 관리") + '</div>'
    }
  ];

  /* 세션 메모리 상태만 — 저장 키 없음 */
  var state = { pr: "all", open: {} };

  function blockHtml(b) {
    var open = state.open[b.id] !== false;
    return '<article class="mm-block pr-' + b.pr + (open ? " open" : "") + '" data-id="' + b.id + '" data-pr="' + b.pr + '">' +
      '<button class="mm-bhead" type="button" data-act="mm-toggle" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="mm-b-' + b.id + '">' +
        '<span class="mm-bno" aria-hidden="true">' + b.no + '</span>' +
        '<span class="mm-bt">' + esc(b.title) + '</span>' +
        '<span class="mm-pr ' + b.pr + '">' + b.prLabel + '</span>' +
        '<span class="mm-wt">' + esc(b.weight) + '</span>' +
        '<span class="mm-st">' + esc(b.status) + '</span>' +
        '<span class="mm-chev" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="mm-bbody" id="mm-b-' + b.id + '"' + (open ? "" : " hidden") + '>' + b.body + '</div>' +
    '</article>';
  }

  function blocksHtml() {
    var counts = { all: BLOCKS.length, red: 0, amber: 0, wait: 0 };
    BLOCKS.forEach(function (b) { counts[b.pr]++; });
    function fchip(pr, label) {
      var on = state.pr === pr;
      return '<button class="mm-fchip' + (on ? " on" : "") + '" type="button" data-act="mm-filter" data-pr="' + pr + '" aria-pressed="' + (on ? "true" : "false") + '">' + label + ' <b>' + counts[pr] + '</b></button>';
    }
    return '<div class="mm-filters" role="group" aria-label="우선순위 필터">' +
        fchip("all", "전체") + fchip("red", "🔴 1순위") + fchip("amber", "🟡 2순위") + fchip("wait", "⏳ 대기") +
        '<span class="mm-fcount" id="mmCount">표시 ' + BLOCKS.length + ' / ' + BLOCKS.length + '</span>' +
      '</div>' +
      '<div class="mm-blocks" id="mmBlocks">' + BLOCKS.map(blockHtml).join("") + '</div>' +
      '<p class="mm-empty" id="mmEmpty" hidden>이 우선순위에 해당하는 덩어리가 없습니다.</p>';
  }

  function ruleHtml(k, v, sub) {
    return '<div class="mm-rule"><span class="mm-rule-k">' + esc(k) + '</span><b class="mm-rule-v">' + esc(v) + '</b><span class="mm-rule-s">' + esc(sub) + '</span></div>';
  }

  function heroHtml(today, d1, d2) {
    var ph = phaseOf(today);
    var st = readStats();
    var pct1 = st.nftcTotal ? Math.round(st.nftcDone / st.nftcTotal * 100) : 0;
    var pct2 = st.drillTotal ? Math.round(st.drillDone / st.drillTotal * 100) : 0;
    return '<section class="mm-hero" aria-label="현재 위치 요약">' +
      '<div class="mm-hero-top">' +
        '<div class="mm-hero-l">' +
          '<div class="mm-kicker">🧭 2027 소방시설관리사 · 합격 마스터 지도</div>' +
          '<h2 class="mm-hero-h">1차 <b>' + ddayText(d1) + '</b> · 2차 <b>' + ddayText(d2) + '</b></h2>' +
          '<div class="mm-hero-note">' + fmtYMD(today) + ' (' + wdOf(today) + ') 기준 · KST 오늘 날짜로 D-day 매일 자동 계산 · 2027 시행계획 최종 공고 전 기준(추정·예정은 표시)</div>' +
          '<div class="mm-phase ' + ph.key + '">오늘은 ' + ph.label + ' — ' + esc(ph.title) + ' (' + esc(ph.range) + ')</div>' +
        '</div>' +
      '</div>' +
      '<div class="mm-ddays">' +
        '<div class="mm-dd d1">' +
          '<div class="mm-dd-top"><span class="mm-dd-name">1차 시험</span><b class="mm-dd-n">' + ddayText(d1) + '</b></div>' +
          '<div class="mm-dd-date">' + fmtYMD(EXAM1) + ' (' + wdOf(EXAM1) + ')</div>' +
          '<div class="mm-dd-sub">Phase 1 목표 — 1차 60~70점 안전권이면 4/24~30만 1차 올인</div>' +
        '</div>' +
        '<div class="mm-dd d2">' +
          '<div class="mm-dd-top"><span class="mm-dd-name">2차 시험</span><b class="mm-dd-n">' + ddayText(d2) + '</b></div>' +
          '<div class="mm-dd-date">' + fmtYMD(EXAM2) + ' (' + wdOf(EXAM2) + ')</div>' +
          '<div class="mm-dd-sub">5/2 ~ 9/4 · 2차 전용 100% — 계산·도면·점검표·서류 3종</div>' +
        '</div>' +
      '</div>' +
      '<div class="mm-rules" aria-label="오늘의 황금 규칙 3가지">' +
        ruleHtml("① 1/1~3/31 비율", "2차 6 : 1차 4", "1차 60~70점 안전권이면 7 : 3") +
        ruleHtml("② 오전 암기카드 복습", "3시간 이내 상한", "하루 7시간 기준 절반 이하") +
        ruleHtml("③ 원문 암기 상한", "42~47%", "나머지는 계산 · 도면 · 점검표에 시간 투입") +
      '</div>' +
      '<div class="mm-live" aria-label="앱 기록 읽기 전용 자동 집계">' +
        '<div class="mm-live-h">📊 이 브라우저 앱 기록 <span class="mm-live-tag">읽기 전용 · 자동 집계</span></div>' +
        '<div class="mm-live-grid">' +
          '<div class="mm-lv"><span>📚 NFTC 1회독</span><b>' + st.nftcDone + ' / ' + st.nftcTotal + ' 단원</b><div class="mm-lvbar" aria-hidden="true"><em style="width:' + pct1 + '%"></em></div><i>앱 NFTC 진도에서 읽음 · 34단원 기준</i></div>' +
          '<div class="mm-lv"><span>🃏 암기카드</span><b>' + st.cards + '장</b><i>전체 덱 · 질문 → 두문자 → 정본</i></div>' +
          '<div class="mm-lv"><span>🦉 소방링고 레슨</span><b>' + st.drillDone + ' / ' + st.drillTotal + ' 조문</b><div class="mm-lvbar" aria-hidden="true"><em style="width:' + pct2 + '%"></em></div><i>훈련 가능한 조문 레슨</i></div>' +
        '</div>' +
        '<p class="mm-live-note">앱의 기존 기록(localStorage)만 읽습니다 — 저장·수정·새 키를 만들지 않습니다. 기록이 없으면 0 / 기본값으로 표시합니다.</p>' +
      '</div>' +
    '</section>';
  }

  function redsHtml() {
    var items = [
      "2차 법령에서 <b>공사업법 · 위험물안전관리법 제외</b> (1차 관리론의 위험물법 유입만 챙김)",
      "시행령 · 시행규칙 <b>버림 10개 별표</b> 통암기 금지",
      "교재 <b>Section 2~3 · Chapter 02</b> 저자 줄글 해설 통독 금지",
      "<b>1~15회 옛 2차 복원본</b> 금지 (옛 기준·숫자 혼입)",
      "<b>화안기 원문 낭독에만 매몰 금지</b> — 원문 상한 42~47%, C유형 계산·도면 시간 잠식",
      "<b>오전 암기카드 복습 3시간 초과 금지</b>"
    ];
    return '<div class="mm-reds">' + items.map(function (t, i) {
      return '<div class="mm-red"><span class="mm-redn" aria-hidden="true">' + (i + 1) + '</span><p>' + t + '</p></div>';
    }).join("") + '</div>';
  }

  function routineHtml() {
    return '<p class="mm-rsum">하루 7시간 표준 배분 — 2027-01-01 ~ 03-31 (Phase 1) · 저녁 밴드스터디는 별도</p>' +
      '<div class="mm-routine">' +
        '<div class="mm-rstep"><span class="mm-rt">오전<b>3h 이내 상한</b></span><p>FSRS-6 암기카드 복습 + 흔들리는 조문 백지인출/소방링고</p></div>' +
        '<div class="mm-rstep"><span class="mm-rt">오후 초반<b>2h</b></span><p><b>2차 본체</b> — 계산 손풀이 · 펌프 계통도/결선도 · 압력챔버 · 별지 제4호 점검표 비교</p></div>' +
        '<div class="mm-rstep"><span class="mm-rt">오후 후반<b>2h</b></span><p><b>1차 병행</b> — 독학/기출 회독(소방기계 계산·소방안전관리론·법령 O/X) · 30분 컷 모의고사 훈련</p></div>' +
        '<div class="mm-rstep eve"><span class="mm-rt">월·화·목·금 저녁</span><p>점검실무 9주 밴드스터디 (~2027-02-07)</p></div>' +
      '</div>';
  }

  function buildHtml(today) {
    var d1 = dd(EXAM1, today), d2 = dd(EXAM2, today);
    return '<div class="mm-wrap">' +
      heroHtml(today, d1, d2) +

      '<section class="mm-sec" id="mm-road-sec">' +
        '<div class="sec-head"><h2>① 2027 합격 3단계 로드맵 — 1/1 → 9/4</h2><span class="sub">Phase 1 → Phase 2 분기점 → Phase 3 · 공개·공고 일정은 예정</span></div>' +
        '<div class="mm-card mm-svgcard">' + svgRoad() + '</div>' +
        '<p class="mm-svg-note">1월 말~2월 초 신설 자료 공개와 2027 시행계획 최종 공고는 예정입니다. 3월 말 1차 60점 안전권이면 4월은 4/24~30만 1차에 올인, 미달이면 4월 전체를 1차에 씁니다.</p>' +
      '</section>' +

      '<section class="mm-sec" id="mm-struct-sec">' +
        '<div class="sec-head"><h2>② 2차 기출 2,200점 구조 — 출제 유형 &amp; 원문 암기 상한</h2><span class="sub">제16~26회 22교시 512소문항 전수 분석 · 2027 시행계획 최종 공고 전 추정치</span></div>' +
        '<div class="mm-card mm-svgcard">' + svgStruct() + '</div>' +
      '</section>' +

      '<section class="mm-sec" id="mm-subj-sec">' +
        '<div class="sec-head"><h2>③ 2027 개편 1차 4과목 — 균등 배분 전략판</h2><span class="sub">각 25% · 100점 · 1차 100문항·120분은 12-22 FPN 잠정안</span></div>' +
        '<div class="mm-card mm-svgcard">' + svgSubj() + '</div>' +
      '</section>' +

      '<section class="mm-sec" id="mm-blocks-sec">' +
        '<div class="sec-head"><h2>④ 전체 공부 범위 — 6대 덩어리</h2><span class="sub">1순위 4 · 2순위 1 · 대기 1 · 필터와 아코디언 · 앱 바로가기</span></div>' +
        blocksHtml() +
      '</section>' +

      '<section class="mm-sec" id="mm-red-sec">' +
        '<div class="sec-head"><h2>⑤ 🚫 절대 하지 말 것 — 시간 낭비 레드라인</h2><span class="sub">6가지</span></div>' +
        redsHtml() +
      '</section>' +

      '<section class="mm-sec" id="mm-routine-sec">' +
        '<div class="sec-head"><h2>⑥ 지금 당장 실행 루틴 — 하루 7시간 표준 배분</h2><span class="sub">2027-01-01 ~ 03-31 · Phase 1</span></div>' +
        routineHtml() +
      '</section>' +

      '<p class="mm-foot">이 화면은 읽기 전용입니다 — 앱 기록을 읽기만 하고 저장 키를 만들지 않습니다. · 수치는 제16~26회 2,200점 전수 분석(2027 시행계획 최종 공고 전 추정치)과 2027-01-01 기준이며, 공개·공고·발표 일정과 2027 신설 항목은 예정입니다.</p>' +
    '</div>';
  }

  /* ================= 필터 · 아코디언 ================= */
  function applyFilter() {
    var host = document.getElementById("view-map");
    if (!host) return;
    var blocks = host.querySelectorAll(".mm-block");
    var shown = 0;
    Array.prototype.forEach.call(blocks, function (el) {
      var ok = state.pr === "all" || el.getAttribute("data-pr") === state.pr;
      el.hidden = !ok;
      if (ok) shown++;
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-act="mm-filter"]'), function (b) {
      var on = b.getAttribute("data-pr") === state.pr;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var cnt = document.getElementById("mmCount");
    if (cnt) cnt.textContent = "표시 " + shown + " / " + blocks.length;
    var emp = document.getElementById("mmEmpty");
    if (emp) emp.hidden = shown > 0;
  }

  function toggleBlock(btn) {
    var blk = btn.closest ? btn.closest(".mm-block") : null;
    if (!blk) return;
    var id = blk.getAttribute("data-id");
    var body = blk.querySelector(".mm-bbody");
    if (!body) return;
    var open = body.hidden;
    body.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    blk.classList.toggle("open", open);
    state.open[id] = open;
  }

  document.addEventListener("click", function (e) {
    var host = document.getElementById("view-map");
    if (!host || host.hidden) return;
    var el = e.target && e.target.closest ? e.target.closest("[data-act]") : null;
    if (!el || !host.contains(el)) return;
    var act = el.getAttribute("data-act");
    if (act === "mm-toggle") { toggleBlock(el); return; }
    if (act === "mm-filter") { state.pr = el.getAttribute("data-pr"); applyFilter(); return; }
  });

  function render() {
    var host = document.getElementById("view-map");
    if (!host) return;
    host.innerHTML = buildHtml(kstTodayUTC());
    applyFilter();
  }

  window.FX_MASTER_MAP = {
    version: VERSION,
    render: render,
    blocks: BLOCKS.map(function (b) { return { id: b.id, pr: b.pr }; }),
    stats: function () { return readStats(); }
  };
})();
