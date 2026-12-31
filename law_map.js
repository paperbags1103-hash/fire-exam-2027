/* ⚖️ 법령 지도 (law_map.js) — 읽기 전용 화면 · 2026-12-31a
   소방 관계법령 21개 별표·별지를 한 장에: 4단 계층(SVG) · 2차 기출 비중(SVG) · 보고·완공 흐름(SVG)
   · 전수 판정표(필터·검색·펼침) · 별표 5 vs 별표 6 비교 · 2027 개편 6+2법.
   저장 키 없음(localStorage·Gist 무간섭) · 외부 라이브러리 없음 · law.go.kr 공식 원문 링크는 새 탭. */
(function () {
  "use strict";

  /* ---------- law.go.kr 공식 주소 (2026-12-31 검증: 전부 HTTP 200 · 제목 일치) ---------- */
  var U = {
    law: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%86%8C%EB%B0%A9%EC%8B%9C%EC%84%A4%20%EC%84%A4%EC%B9%98%20%EB%B0%8F%20%EA%B4%80%EB%A6%AC%EC%97%90%20%EA%B4%80%ED%95%9C%20%EB%B2%95%EB%A5%A0",
    decree: "https://www.law.go.kr/LSW/lsInfoR.do?ancYnChk=0&chrClsCd=010202&efYd=20261002&efYn=Y&lsiSeq=290451&nwJoYnInfo=Y",
    rule: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%86%8C%EB%B0%A9%EC%8B%9C%EC%84%A4%EC%84%A4%EC%B9%98%EB%B0%8F%EA%B4%80%EB%A6%AC%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0%EC%8B%9C%ED%96%89%EA%B7%9C%EC%B9%99",
    firePrev: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%ED%99%94%EC%9E%AC%EC%9D%98%20%EC%98%88%EB%B0%A9%20%EB%B0%8F%20%EC%95%88%EC%A0%84%EA%B4%80%EB%A6%AC%EC%97%90%20%EA%B4%80%ED%95%9C%20%EB%B2%95%EB%A5%A0",
    highrise: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%B4%88%EA%B3%A0%EC%B8%B5%20%EB%B0%8F%20%EC%A7%80%ED%95%98%EC%97%B0%EA%B3%84%20%EB%B3%B5%ED%95%A9%EA%B1%B4%EC%B6%95%EB%AC%BC%20%EC%9E%AC%EB%82%9C%EA%B4%80%EB%A6%AC%EC%97%90%20%EA%B4%80%ED%95%9C%20%ED%8A%B9%EB%B3%84%EB%B2%95",
    building: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B1%B4%EC%B6%95%EB%B2%95",
    basic: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%86%8C%EB%B0%A9%EA%B8%B0%EB%B3%B8%EB%B2%95",
    multi: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EB%8B%A4%EC%A4%91%EC%9D%B4%EC%9A%A9%EC%97%85%EC%86%8C%EC%9D%98%20%EC%95%88%EC%A0%84%EA%B4%80%EB%A6%AC%EC%97%90%20%EA%B4%80%ED%95%9C%20%ED%8A%B9%EB%B3%84%EB%B2%95",
    constr: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%86%8C%EB%B0%A9%EC%8B%9C%EC%84%A4%EA%B3%B5%EC%82%AC%EC%97%85%EB%B2%95",
    hazard: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%9C%84%ED%97%98%EB%AC%BC%EC%95%88%EC%A0%84%EA%B4%80%EB%A6%AC%EB%B2%95",
    constrRule: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%86%8C%EB%B0%A9%EC%8B%9C%EC%84%A4%EA%B3%B5%EC%82%AC%EC%97%85%EB%B2%95%EC%8B%9C%ED%96%89%EA%B7%9C%EC%B9%99",
    notice: "https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000216342&chrClsCd=010201"
  };
  var LS_EN = "%EC%86%8C%EB%B0%A9%EC%8B%9C%EC%84%A4+%EC%84%A4%EC%B9%98+%EB%B0%8F+%EA%B4%80%EB%A6%AC%EC%97%90+%EA%B4%80%ED%95%9C+%EB%B2%95%EB%A5%A0+%EC%8B%9C%ED%96%89%EB%A0%B9";
  var LS_GU = "%EC%86%8C%EB%B0%A9%EC%8B%9C%EC%84%A4+%EC%84%A4%EC%B9%98+%EB%B0%8F+%EA%B4%80%EB%A6%AC%EC%97%90+%EA%B4%80%ED%95%9C+%EB%B2%95%EB%A5%A0+%EC%8B%9C%ED%96%89%EA%B7%9C%EC%B9%99";
  /* 국가법령정보센터 공식 별표 바로가기 (lsBylInfoPLinkR.do) — 시행령·시행규칙 별표 1~10 모두 검증됨 */
  function bylUrl(kind, n) {
    return "https://www.law.go.kr/lsBylInfoPLinkR.do?bylBrNo=00&bylCls=BE&bylNo=" + ("0000" + n).slice(-4) +
      "&lsNm=" + (kind === "영" ? LS_EN : LS_GU);
  }

  /* ---------- 공통 도우미 ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function stripHtml(h) {
    return String(h || "").replace(/<[^>]*>/g, " ").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim();
  }
  function ext(href, cls, label, aria) {
    return '<a class="' + cls + '" href="' + href + '" target="_blank" rel="noopener noreferrer"' +
      (aria ? ' aria-label="' + esc(aria) + '"' : '') + '>' + label + '</a>';
  }

  var TIER_NAME = { "영": "시행령", "규": "시행규칙", "고시": "고시" };
  var VERDICT_LABEL = { red: "🔴 통암기", amber: "🟡 숫자·눈도장", gray: "⚪ 버림" };
  var VERDICT_SHORT = { red: "통암기", amber: "숫자·눈도장", gray: "버림" };

  /* ---------- 21개 별표·별지 데이터 ---------- */
  var ITEMS = [
    /* ===== 시행령 ===== */
    {
      id: "yeong-1", tier: "영", n: 1, no: "별표 1", art: "제3조", title: "소방시설", v: "amber",
      detail:
        '<p class="lm-one">소방시설을 <b>소화 · 경보 · 피난구조 · 소화용수 · 소화활동</b> 설비로 나눈 분류표 — NFTC 41종의 뿌리.</p>' +
        '<ul class="lm-ul">' +
        '<li><b>기사 때 이미 아는 내용</b> — 눈도장만 찍고 넘어간다.</li>' +
        '<li>설비 이름 ↔ 5대 분류를 헷갈리지 않는 정도면 충분.</li>' +
        '</ul>'
    },
    {
      id: "yeong-2", tier: "영", n: 2, no: "별표 2", art: "제5조", title: "특정소방대상물", v: "amber",
      detail:
        '<p class="lm-one">특정소방대상물을 <b>용도별</b>로 나눠 놓은 표.</p>' +
        '<ul class="lm-ul">' +
        '<li><b>별표 4에서 헷갈리는 용도만</b> 눈도장.</li>' +
        '<li>용도 이름을 통으로 외우지 않는다 — 설치대상과 이어지는 용도 위주.</li>' +
        '</ul>'
    },
    {
      id: "yeong-3", tier: "영", n: 3, no: "별표 3", art: "제6조", title: "소방용품", v: "gray",
      detail:
        '<p class="lm-one">소방용품의 범위.</p>' +
        '<ul class="lm-ul"><li>1차에서 <b>O/X 정도</b>만 나온다 — 버림.</li></ul>'
    },
    {
      id: "yeong-4", tier: "영", n: 4, no: "별표 4", art: "제11조",
      title: "특정소방대상물의 관계인이 설치·관리해야 하는 소방시설의 종류", v: "red",
      detail:
        '<div class="lm-callout red"><b>🔴 통암기 1순위</b> — <b>소화 · 경보 · 소화활동</b>은 통암기, <b>피난 · 구조 · 소화용수</b>는 숫자 · 예외 위주.</div>' +
        '<ul class="lm-ul">' +
        '<li><b>현행 기준</b> &lt;개정 2026.9.29.&gt;</li>' +
        '<li><b>2026-12-22 소방청 공고 2026-219</b> — 문구 정비 예고(시행 전).</li>' +
        '<li><b>단권화 진행</b>: 85~96 · 105 · 106 · 108 완료 / <b>97~104 · 107 미정리</b>.</li>' +
        '</ul>'
    },
    {
      id: "yeong-5", tier: "영", n: 5, no: "별표 5", art: "제14조",
      title: "특정소방대상물의 소방시설 설치의 면제 기준", v: "red",
      detail:
        '<div class="lm-callout red"><b>🔴 통암기</b> — “기능·성능이 유사한 소방시설을 설치하면 면제” · &lt;개정 2024.12.31.&gt; · <b>총 21개 항목</b>.</div>' +
        '<ol class="lm-ol">' +
        '<li><b>자동소화장치</b> <span class="lm-x">(주거·상업용 주방 제외)</span></li>' +
        '<li><b>옥내소화전</b> → 호스릴 미분무 · 옥외소화전</li>' +
        '<li><b>스프링클러설비</b> <span class="lm-x">(전기저장시설은 별도 고시)</span></li>' +
        '<li><b>간이스프링클러설비</b></li>' +
        '<li><b>물분무등소화설비</b> <span class="lm-x">(차고·주차장 스프링클러)</span></li>' +
        '<li><b>옥외소화전</b> <span class="lm-x">(문화유산 목조 + 상수도)</span></li>' +
        '<li><b>비상경보설비</b> <span class="lm-x">(단독경보형감지기 2개 이상 연동)</span></li>' +
        '<li><b>비상경보설비 / 단독경보형감지기</b> → 자동화재탐지설비 · 화재알림</li>' +
        '<li><b>자동화재탐지설비</b> → 감지·수신·경보기능 갖춘 화재알림 · 스프링클러 · 물분무등</li>' +
        '<li><b>화재알림</b> → 자동화재탐지설비</li>' +
        '<li><b>비상방송설비</b></li>' +
        '<li><b>속보설비</b> → 화재알림</li>' +
        '<li><b>누전경보기</b> → 아크경보기 · 지락차단장치</li>' +
        '<li><b>피난구조설비</b></li>' +
        '<li><b>비상조명등</b> <span class="lm-x">(유도등 유효범위)</span></li>' +
        '<li><b>상수도소화용수설비</b> — 수평거리 <b>140m 이내</b> 공공소화전 / 소화수조 · 저수조</li>' +
        '<li><b>제연설비</b> — 바닥면적 <b>1/100 이상</b> · 수평거리 <b>30m 이내</b>, 노대 등</li>' +
        '<li><b>연결송수관설비</b> — 최상층 방수구 <b>70m 이상이면 설치 필수!</b></li>' +
        '<li><b>연결살수설비</b> — 가스계 물분무 <b>6시간 이상 수원</b></li>' +
        '<li><b>무선통신보조설비</b></li>' +
        '<li><b>연소방지설비</b></li>' +
        '</ol>' +
        '<p class="lm-note">※ 2026-12-22 소방청 공고 2026-219 — <b>상호면제</b> 개정 예고(시행 전).</p>'
    },
    {
      id: "yeong-6", tier: "영", n: 6, no: "별표 6", art: "제16조",
      title: "소방시설을 설치하지 않을 수 있는 특정소방대상물 및 소방시설의 범위", v: "red",
      detail:
        '<div class="lm-callout red"><b>🔴 통암기</b> — 대상물 특성상 아예 설치하지 않아도 되는 범위 · <b>다섯 칸 전부 ‘연결살수설비’ 공통!</b></div>' +
        '<div class="lm-tblwrap"><table class="lm-mini">' +
        '<thead><tr><th>구분</th><th>대상물</th><th>설치하지 않아도 되는 소방시설</th></tr></thead><tbody>' +
        '<tr><td>1</td><td>화재위험 낮음</td><td>옥외소화전 · <b>연결살수</b></td></tr>' +
        '<tr><td>2-가</td><td>펄프 · 음료 세정 · 충전</td><td>스프링클러 · 상수도 · <b>연결살수</b></td></tr>' +
        '<tr><td>2-나</td><td>정수장 · 수영장 · 목욕장 · 농예 · 축산 · 어류</td><td>자동화재탐지 · 상수도 · <b>연결살수</b></td></tr>' +
        '<tr><td>3</td><td>원전 · 중저준위 방폐물</td><td>연결송수관 · <b>연결살수</b></td></tr>' +
        '<tr><td>4</td><td>자체소방대 사무실</td><td>옥내소화전 · 소화용수 · <b>연결살수</b> · 연결송수관</td></tr>' +
        '</tbody></table></div>' +
        '<p class="lm-note">★ <b>다섯 칸 전부 ‘연결살수설비’가 공통</b> — 이 한 줄이 별표 6의 핵심.</p>'
    },
    {
      id: "yeong-7", tier: "영", n: 7, no: "별표 7", art: "제17조", title: "수용인원의 산정 방법", v: "amber",
      detail:
        '<p class="lm-one">수용인원 산정 방법 — <b>계산식만</b>.</p>' +
        '<ul class="lm-ul"><li>숫자 · 눈도장 등급 — 식의 구조만 잡고 외우지 않는다.</li></ul>'
    },
    {
      id: "yeong-8", tier: "영", n: 8, no: "별표 8", art: "제18조", title: "임시소방시설의 종류와 설치기준 등", v: "amber",
      detail:
        '<p class="lm-one">임시소방시설의 종류와 설치기준 — <b>1차용 숫자만</b>.</p>' +
        '<ul class="lm-ul"><li><b>2026-12-22 공고 2026-219</b> — 살수장치 예고 표시.</li></ul>'
    },
    {
      id: "yeong-9", tier: "영", n: 9, no: "별표 9", art: "제45조", title: "소방시설관리업의 업종별 등록기준 및 영업범위", v: "amber",
      detail:
        '<p class="lm-one">소방시설관리업 등록기준 · 영업범위 — <b>인력 · 연면적 숫자만</b>.</p>' +
        '<ul class="lm-ul"><li>숫자 · 눈도장 등급 — 숫자만 챙기고 나머지는 흐름으로.</li></ul>'
    },
    {
      id: "yeong-10", tier: "영", n: 10, no: "별표 10", art: "제52조", title: "과태료의 부과기준", v: "gray",
      detail:
        '<p class="lm-one">과태료 부과기준 — <b>통암기 X</b>.</p>' +
        '<ul class="lm-ul"><li>1차 직전에 <b>단골</b>만 훑는다.</li></ul>'
    },
    /* ===== 시행규칙 ===== */
    {
      id: "gyu-1", tier: "규", n: 1, no: "별표 1", art: "제5조", title: "성능위주설계 평가단 및 중앙소방심의위원회의 검토·평가 구분 및 통보 시기", v: "gray",
      detail: '<p class="lm-one">성능위주설계 평가 · 통보 시기 — <b>버림</b>.</p>'
    },
    {
      id: "gyu-2", tier: "규", n: 2, no: "별표 2", art: "제14조", title: "차량용 소화기의 설치 또는 비치 기준", v: "gray",
      detail: '<p class="lm-one">차량용 소화기 — <b>5인승 이상 한 줄</b>만 기억.</p>'
    },
    {
      id: "gyu-3", tier: "규", n: 3, no: "별표 3", art: "제20조", title: "소방시설등 자체점검의 구분·대상·점검자 자격·장비·방법 및 횟수", v: "red",
      detail:
        '<div class="lm-callout red"><b>🔴 통암기</b> — 자체점검의 구분 · 대상 · 자격 · 장비 · 방법 · 횟수.</div>' +
        '<ul class="lm-ul">' +
        '<li><b>최초점검</b>: 사용승인 후 <b>60일 이내</b></li>' +
        '<li><b>작동점검</b>: <b>6개월</b>마다 · 말일 기준</li>' +
        '<li><b>종합점검</b>: <b>연 1회</b> · <b>특급</b>은 <b>반기 1회</b></li>' +
        '<li><b>면제</b>: <b>3년</b></li>' +
        '<li><b>공동주택 세대별</b>: 8문장 · <b>별지 제36호서식</b></li>' +
        '<li><b>점검장비 규격 3종</b>: 누전전류 측정용 · 통화시험용 · 최소눈금 <b>0.1럭스 이하</b></li>' +
        '</ul>'
    },
    {
      id: "gyu-4", tier: "규", n: 4, no: "별표 4", art: "제20조", title: "소방시설등의 자체점검 시 점검인력의 배치기준", v: "red",
      detail:
        '<div class="lm-callout red"><b>🔴 통암기</b> — 자체점검 때 점검인력 배치기준.</div>' +
        '<ul class="lm-ul"><li><b>2026-12-04 개정분 확인</b> 표기 — 현행 시행본으로 본다.</li></ul>'
    },
    {
      id: "gyu-5", tier: "규", n: 5, no: "별표 5", art: "제25조", title: "소방시설등 자체점검기록표", v: "gray",
      detail: '<p class="lm-one">자체점검기록표 — <b>서식 모양만 눈도장</b>, 버림.</p>'
    },
    {
      id: "gyu-6", tier: "규", n: 6, no: "별표 6", art: "제28조", title: "소방시설관리사시험 과목의 세부 항목", v: "gray",
      detail: '<p class="lm-one">시험과목 세부항목 — <b>범위표</b>, 버림.</p>'
    },
    {
      id: "gyu-7", tier: "규", n: 7, no: "별표 7", art: "제38조", title: "소방시설관리업자의 점검능력 평가의 세부 기준", v: "gray",
      detail: '<p class="lm-one">점검능력 평가 — <b>버림</b>.</p>'
    },
    {
      id: "gyu-8", tier: "규", n: 8, no: "별표 8", art: "제39조", title: "행정처분 기준", v: "gray",
      detail: '<p class="lm-one">행정처분 기준 — <b>1차 직전에만</b>, 버림.</p>'
    },
    {
      id: "gyu-9", tier: "규", n: 9, no: "별표 9", art: "제40조", title: "과징금의 부과기준", v: "gray",
      detail: '<p class="lm-one">과징금 부과기준 — <b>버림</b>.</p>'
    },
    {
      id: "gyu-10", tier: "규", n: 10, no: "별표 10", art: "제41조", title: "수수료", v: "gray",
      detail: '<p class="lm-one">수수료 — <b>버림</b>.</p>'
    },
    /* ===== 행정규칙(고시) ===== */
    {
      id: "notice-4", tier: "고시", n: 0, no: "별지 제4호서식", art: "제5조", title: "소방시설등점검표 (자체점검 고시)", v: "red",
      detail:
        '<div class="lm-callout red"><b>🔴 통암기</b> — 「소방시설 자체점검사항 등에 관한 고시」(소방청고시 제2022-71호, 2022.12.1. 시행) <b>별지 제4호서식</b> 「소방시설등점검표」 — 시험에 실제로 나오는 점검표.</div>' +
        '<div class="lm-sym">' +
        '<div class="lm-symb"><span class="lm-dot b" aria-hidden="true">●</span><div><b>검은 동그라미 ● = 종합점검 전용</b><span>예: 8-E-001~005, 008</span></div></div>' +
        '<div class="lm-symb"><span class="lm-dot w" aria-hidden="true">○</span><div><b>흰 동그라미 ○ = 작동 · 종합 공통</b><span>예: 8-E-006, 007</span></div></div>' +
        '</div>' +
        '<ul class="lm-ul">' +
        '<li><b>예시</b> — <b>8. 포소화설비 › 8-E. 배관 등</b> (8-E-001~008)</li>' +
        '<li><b>공통 뼈대</b> — 흡입 · 성능 · 순 · 동 · 다 + 설비별 차이점만 얹기</li>' +
        '<li>기출 비중 <b>16.2%</b> — 별표 · 별지 가운데 단일 최대</li>' +
        '</ul>'
    }
  ];

  function itemUrl(it) {
    if (it.tier === "고시") return U.notice;
    return bylUrl(it.tier, it.n);
  }

  /* ---------- 상태 (세션 메모리만 · 저장 안 함) ---------- */
  var state = { v: "all", t: "all", q: "", open: {} };

  /* ================= ① 4단 법령 계층 구조 SVG ================= */
  function svgTier() {
    var defs = [
      {
        t: "법", y: 10, h: 112, acc: "var(--blue)", soft: "var(--blue-soft)", pill: "법률 · 국회",
        link: U.law, linkT: "소방시설법 원문 ↗",
        title: "소방시설법 등 8법 (6+2법)", desc: "무엇을 지켜야 하나 — 뼈대 · 벌칙",
        chips: [{ t: "1·2차 공통 4법 + 1차 전용 2법 + 2차 제외 2법", dot: "" }]
      },
      {
        t: "영", y: 150, h: 126, acc: "var(--brand)", soft: "var(--brand-soft)", pill: "시행령 · 대통령령",
        link: U.decree, linkT: "시행령 원문 ↗",
        title: "별표 1~10 — 설치 기준의 본체", desc: "어떤 건물에 어떤 설비를 설치하나",
        chips: [
          { t: "통암기: 별표 4 · 5 · 6 (설치대상·면제·미설치)", dot: "var(--red)" },
          { t: "나머지 별표 1~3 · 7~10 → 눈도장 · 버림", dot: "" }
        ]
      },
      {
        t: "규", y: 304, h: 126, acc: "var(--amber)", soft: "var(--amber-soft)", pill: "시행규칙 · 행안부령",
        link: U.rule, linkT: "시행규칙 원문 ↗",
        title: "별표 1~10 — 점검의 절차와 기준", desc: "어떻게 · 언제 · 누가 점검하나 — 제23조 보고",
        chips: [
          { t: "통암기: 별표 3 · 4 (자체점검 구분·인력 배치)", dot: "var(--red)" },
          { t: "보고 흐름 → 시행규칙 제23조 (아래 흐름도)", dot: "" }
        ]
      },
      {
        t: "고시", y: 458, h: 128, acc: "var(--green)", soft: "var(--green-soft)", pill: "행정규칙 · 고시·공고",
        link: U.notice, linkT: "고시 원문 ↗",
        title: "실제 점검표 · 기술기준", desc: "실제 서식과 기술기준",
        chips: [
          { t: "자체점검 고시 별지 제4호서식 (실제 점검표)", dot: "var(--red)" },
          { t: "NFPC / NFTC 41종 · 소방시설 성능시험조사표(고시)", dot: "" }
        ]
      }
    ];
    function gap(y1, y2, label) {
      var my = (y1 + y2) / 2 + 4;
      return '<line x1="40" y1="' + (y1 + 4) + '" x2="40" y2="' + (y2 - 9) + '" stroke="var(--muted)" stroke-width="2" stroke-linecap="round"/>' +
        '<polygon points="35,' + (y2 - 11) + ' 45,' + (y2 - 11) + ' 40,' + (y2 - 1) + '" fill="var(--muted)"/>' +
        '<text x="54" y="' + my + '" font-size="11" font-weight="700" fill="var(--muted)">' + esc(label) + '</text>';
    }
    var s = '<svg class="lm-svg lm-svg-tier" viewBox="0 0 420 594" role="group" aria-label="법령 4단 계층 구조 — 층을 누르면 아래 판정표가 걸러지고, 원문 링크는 law.go.kr 이 새 탭으로 열립니다">';
    s += gap(122, 150, "법에서 시행령으로 — 위임");
    s += gap(276, 304, "시행령에서 시행규칙으로 — 위임");
    s += gap(430, 458, "시행규칙에서 고시·공고로 — 위임");
    defs.forEach(function (d) {
      var y = d.y;
      var pw = Math.round(d.pill.length * 11.4) + 24;
      s += '<g class="lm-tier" data-act="law-tier" data-tier="' + d.t + '" role="button" tabindex="0" aria-label="' + esc(d.pill) + ' 층 — 아래 목록으로 이동">';
      s += '<rect class="lm-tbox" x="16" y="' + y + '" width="388" height="' + d.h + '" rx="14" fill="var(--card2)" stroke="var(--line)" stroke-width="1.2"/>';
      s += '<rect x="16" y="' + y + '" width="6" height="' + d.h + '" rx="3" fill="' + d.acc + '"/>';
      s += '<rect x="32" y="' + (y + 12) + '" width="' + pw + '" height="21" rx="10.5" fill="' + d.soft + '"/>';
      s += '<text x="' + (32 + pw / 2) + '" y="' + (y + 27) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + d.acc + '">' + esc(d.pill) + '</text>';
      s += '<a href="' + d.link + '" target="_blank" rel="noopener noreferrer"><text x="388" y="' + (y + 27) + '" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--blue)" text-decoration="underline">' + esc(d.linkT) + '</text></a>';
      s += '<text x="32" y="' + (y + 54) + '" font-size="15.5" font-weight="800" fill="var(--ink)">' + esc(d.title) + '</text>';
      s += '<text x="32" y="' + (y + 73) + '" font-size="12" font-weight="600" fill="var(--ink2)">' + esc(d.desc) + '</text>';
      d.chips.forEach(function (c, i) {
        var cy = y + 95 + i * 18;
        if (c.dot) s += '<circle cx="38" cy="' + (cy - 4) + '" r="4.5" fill="' + c.dot + '"/>';
        s += '<text x="' + (c.dot ? 49 : 32) + '" y="' + cy + '" font-size="11.5" font-weight="' + (c.dot ? 800 : 600) + '" fill="' + (c.dot ? "var(--ink)" : "var(--ink2)") + '">' + esc(c.t) + '</text>';
      });
      s += '</g>';
    });
    s += '</svg>';
    return s;
  }

  /* ================= ② 2차 기출 비중 막대 차트 SVG ================= */
  function svgBar() {
    var bars = [
      { l: "NFTC 41종 (화재안전기술기준)", v: 67.4, s: "67.4%", c: "var(--ink2)" },
      { l: "자체점검 고시 (별지 제4호)", v: 16.2, s: "16.2%", c: "var(--brand)" },
      { l: "시행령 (별표 4·5·6 등)", v: 4.7, s: "4.7%", c: "var(--blue)" },
      { l: "시행규칙 (별표 3·4 등)", v: 3.3, s: "3.3%", c: "var(--amber)" },
      { l: "기타 법령 (본법·건축법 등)", v: 2.1, s: "~2.1%", c: "var(--muted)" }
    ];
    var s = '<svg class="lm-svg lm-svg-bar" viewBox="0 0 420 362" role="img" aria-label="2차 기출 비중 막대 차트 — 제16~26회 2,200점 기준: NFTC 41종 67.4%, 자체점검 고시 16.2%, 시행령 4.7%, 시행규칙 3.3%, 기타 법령 약 2.1%">';
    bars.forEach(function (b, i) {
      var y = 22 + i * 58;
      var w = Math.max(7, 388 * b.v / 100);
      s += '<text x="16" y="' + y + '" font-size="13" font-weight="700" fill="var(--ink)">' + esc(b.l) + '</text>';
      s += '<text x="404" y="' + y + '" text-anchor="end" font-size="15" font-weight="800" fill="' + b.c + '">' + esc(b.s) + '</text>';
      s += '<rect x="16" y="' + (y + 8) + '" width="388" height="20" rx="6" fill="var(--card2)" stroke="var(--line)"/>';
      s += '<rect x="16" y="' + (y + 8) + '" width="' + w.toFixed(1) + '" height="20" rx="6" fill="' + b.c + '"/>';
    });
    s += '<text x="16" y="' + (22 + 5 * 58 - 2) + '" font-size="10.5" font-weight="600" fill="var(--muted)">※ 2027 개편 2차: 공사업법 · 위험물법 제외</text>';
    s += '<text x="16" y="' + (22 + 5 * 58 + 14) + '" font-size="10.5" font-weight="600" fill="var(--muted)">출처: 2026-11-19 2차 기출 전수 분석 · 제16~26회</text>';
    s += '<text x="16" y="' + (22 + 5 * 58 + 30) + '" font-size="10.5" font-weight="600" fill="var(--muted)">2,200점 기준 · 2027 시행계획 최종 공고 전 추정치</text>';
    s += '</svg>';
    return s;
  }

  /* ================= ③ 자체점검 보고 & 완공 기준서류 흐름도 SVG ================= */
  function svgFlow() {
    function box(o) {
      var s = '<rect x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '" rx="11" fill="var(--card2)" stroke="var(--line)"/>' +
        '<rect x="' + o.x + '" y="' + o.y + '" width="5" height="' + o.h + '" rx="2.5" fill="' + o.acc + '"/>';
      o.lines.forEach(function (l) {
        s += '<text x="' + (o.x + 16) + '" y="' + l.y + '" font-size="' + (l.sz || 12.5) + '" font-weight="' + (l.wt || 800) + '" fill="' + (l.fl || "var(--ink)") + '">' + esc(l.t) + '</text>';
      });
      return s;
    }
    function arrow(x, y1, y2, label) {
      var s = '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + (y2 - 8) + '" stroke="var(--brand)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<polygon points="' + (x - 5) + ',' + (y2 - 10) + ' ' + (x + 5) + ',' + (y2 - 10) + ' ' + x + ',' + y2 + '" fill="var(--brand)"/>';
      if (label) s += '<text x="' + (x + 14) + '" y="' + ((y1 + y2) / 2 + 4) + '" font-size="11" font-weight="800" fill="var(--brand)">' + esc(label) + '</text>';
      return s;
    }
    var ink2 = "var(--ink2)", mut = "var(--muted)";
    var s = '<svg class="lm-svg lm-svg-flow" viewBox="0 0 420 792" role="img" aria-label="자체점검 보고와 완공 기준서류 흐름도 — 시행규칙 제23조, 소방시설공사업법 제20조·시행규칙 제19조">';
    /* --- A. 자체점검 보고 --- */
    s += '<text x="16" y="24" font-size="13.5" font-weight="800" fill="var(--ink)">① 자체점검 보고 — 시행규칙 제23조</text>';
    s += '<a href="' + U.rule + '" target="_blank" rel="noopener noreferrer"><text x="404" y="24" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--blue)" text-decoration="underline">원문 ↗</text></a>';
    s += box({
      x: 16, y: 34, w: 388, h: 48, acc: "var(--brand)", lines: [
        { y: 56, t: "관리업자등이 자체점검 실시" },
        { y: 74, sz: 10.8, wt: 500, fl: ink2, t: "관리업자 · 소방안전관리자로 선임된 관리사·소방기술사" }
      ]
    });
    s += arrow(40, 82, 108, "점검이 끝난 날부터 10일 이내");
    s += box({
      x: 16, y: 108, w: 388, h: 66, acc: "var(--brand)", lines: [
        { y: 130, t: "관계인에게 제출 — 별지 제9호서식" },
        { y: 148, sz: 10.8, wt: 500, fl: ink2, t: "자체점검 실시결과 보고서 + 소방시설등점검표" },
        { y: 163, sz: 10.8, wt: 500, fl: ink2, t: "(소방시설등점검표 = 자체점검 고시 별지 제4호서식)" }
      ]
    });
    s += arrow(40, 174, 200, "점검이 끝난 날부터 15일 이내 · 공휴일·토요일 미산입");
    s += box({
      x: 16, y: 200, w: 388, h: 80, acc: "var(--brand)", lines: [
        { y: 222, t: "소방본부장 · 소방서장에게 보고 — 별지 제9호서식" },
        { y: 240, sz: 10.8, wt: 500, fl: ink2, t: "+ 점검인력 배치확인서 (관리업자가 점검한 경우만)" },
        { y: 255, sz: 10.8, wt: 500, fl: ink2, t: "+ 별지 제10호서식 소방시설등의 자체점검 결과 이행계획서" }
      ]
    });
    s += arrow(40, 280, 306, "완료기간 통보 (보고일부터)");
    s += box({
      x: 16, y: 306, w: 188, h: 46, acc: "var(--amber)", lines: [
        { y: 326, sz: 12, t: "수리 · 정비" },
        { y: 343, sz: 11, wt: 600, fl: ink2, t: "보고일부터 10일 이내" }
      ]
    });
    s += box({
      x: 216, y: 306, w: 188, h: 46, acc: "var(--amber)", lines: [
        { y: 326, sz: 12, t: "철거 · 교체" },
        { y: 343, sz: 11, wt: 600, fl: ink2, t: "보고일부터 20일 이내" }
      ]
    });
    s += arrow(210, 352, 378, "이행을 완료한 날부터 10일 이내");
    s += box({
      x: 16, y: 378, w: 388, h: 68, acc: "var(--brand)", lines: [
        { y: 400, t: "이행완료 보고 — 별지 제11호서식" },
        { y: 418, sz: 10.8, wt: 500, fl: ink2, t: "+ 이행 전·후 사진 증명자료, 소방시설공사 계약서" },
        { y: 433, sz: 10.8, wt: 500, fl: ink2, t: "완료기간 연기: 만료 3일 전까지 별지 제12호서식 신청" }
      ]
    });
    s += '<text x="16" y="464" font-size="10.8" font-weight="600" fill="' + mut + '">※ 보고서·점검표는 점검이 끝난 날부터 2년간 자체 보관</text>';
    s += '<text x="16" y="480" font-size="10.8" font-weight="600" fill="' + mut + '">※ 보고기간에는 공휴일 및 토요일을 산입하지 않음</text>';
    /* --- B. 완공 · 기초서류 --- */
    s += '<text x="16" y="516" font-size="13.5" font-weight="800" fill="var(--ink)">② 완공 · 기초서류 — 공사업법 · 시행규칙 제19조</text>';
    s += '<a href="' + U.constrRule + '" target="_blank" rel="noopener noreferrer"><text x="404" y="516" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--blue)" text-decoration="underline">원문 ↗</text></a>';
    s += box({
      x: 16, y: 526, w: 388, h: 40, acc: "var(--green)", lines: [
        { y: 551, t: "소방공사 감리 완료 — 감리업자" }
      ]
    });
    s += arrow(40, 566, 592, "공사가 완료된 날부터 7일 이내");
    s += box({
      x: 16, y: 592, w: 388, h: 90, acc: "var(--green)", lines: [
        { y: 614, t: "소방공사감리 결과보고(통보)서 — 별지 제29호서식" },
        { y: 632, sz: 10.8, wt: 500, fl: ink2, t: "첨부: 소방시설 성능시험조사표(소방청장이 정하여 고시)" },
        { y: 647, sz: 10.8, wt: 500, fl: ink2, t: "성능시험조사표 = 완공 당시 기준값 성적표" },
        { y: 662, sz: 10.8, wt: 500, fl: ink2, t: "옛 별지 제30호서식은 2021.6.10. 삭제 → 고시로 이관" }
      ]
    });
    s += arrow(40, 682, 708, "완공 당시 값이 기준");
    s += box({
      x: 16, y: 708, w: 388, h: 56, acc: "var(--green)", lines: [
        { y: 730, t: "자체점검 때 비교 — 원래 정상값 vs 현재 실측값" },
        { y: 748, sz: 10.8, wt: 500, fl: ink2, t: "성능시험조사표의 완공 당시 기준값 vs 점검표의 현재 실측값" }
      ]
    });
    s += '<text x="16" y="782" font-size="10.8" font-weight="600" fill="' + mut + '">※ 별지 제29호서식은 소방시설공사업법 시행규칙 서식 (소방시설법 시행규칙과 구분)</text>';
    s += '</svg>';
    return s;
  }

  /* ================= 상단 요약 스트립 ================= */
  function statHtml(v, emoji, name, num, sub) {
    var on = state.v === v;
    return '<button class="lm-stat ' + v + (on ? " on" : "") + '" type="button" data-act="law-vstat" data-v="' + v + '" aria-pressed="' + (on ? "true" : "false") + '">' +
      '<span class="lm-stat-top"><span class="lm-stat-n">' + emoji + ' ' + name + '</span><b>' + num + '</b></span>' +
      '<span class="lm-stat-sub">' + sub + '</span>' +
      '</button>';
  }
  function heroHtml() {
    var red = 0, amber = 0, gray = 0;
    ITEMS.forEach(function (it) { if (it.v === "red") red++; else if (it.v === "amber") amber++; else gray++; });
    return '<section class="lm-hero" aria-label="한눈 요약">' +
      '<div class="lm-hero-top">' +
      '<div class="lm-hero-l">' +
      '<div class="lm-hero-k">⚖️ 2027 소방시설관리사 · 관계법령 지도</div>' +
      '<div class="lm-hero-h">총 <b>' + ITEMS.length + '</b>개 별표 · 별지 <span class="lm-eq">=</span> 시행령 별표 1~10 <span class="lm-plus">+</span> 시행규칙 별표 1~10 <span class="lm-plus">+</span> 자체점검 고시 별지 제4호</div>' +
      '<div class="lm-hero-note">현행 정본 기준(시행령 &lt;개정 2026.9.29.&gt; · 시행규칙 2026-12-04 시행) · 2027 시행계획 최종 공고 전</div>' +
      '</div>' +
      ext(U.law, "lm-hlink", "⚖️ law.go.kr 원문 ↗", "국가법령정보센터 law.go.kr 새 탭으로 열기") +
      '</div>' +
      '<div class="lm-stats">' +
      statHtml("red", "🔴", "통암기", red, "영 별표 4 · 5 · 6<br>규칙 별표 3 · 4<br>고시 별지 제4호") +
      statHtml("amber", "🟡", "숫자 · 눈도장", amber, "영 별표 1 · 2 · 7 · 8 · 9<br>(기사 때 아는 것 · 숫자만)") +
      statHtml("gray", "⚪", "버림", gray, "나머지 별표 전부<br>(1차 직전 · O/X 정도만)") +
      '</div>' +
      '<div class="lm-hero-hint">등급 타일을 누르면 아래 21개 판정표가 그 등급만 보여 줍니다.</div>' +
      '</section>';
  }

  /* ================= ④ 전수 판정표 ================= */
  function itemHtml(it) {
    var url = itemUrl(it);
    var open = !!state.open[it.id];
    var q = [it.no, it.title, it.art, TIER_NAME[it.tier], VERDICT_SHORT[it.v], VERDICT_LABEL[it.v], stripHtml(it.detail)].join(" ").toLowerCase();
    var srcLabel = it.tier === "고시" ? "고시 원문 보기 ↗" : it.no + " 원문 보기 ↗";
    var h = '<div class="lm-item v-' + it.v + (open ? " open" : "") + '" data-id="' + it.id + '" data-tier="' + it.tier + '" data-v="' + it.v + '" data-q="' + esc(q) + '">' +
      '<div class="lm-row">' +
      '<button class="lm-toggle" type="button" data-act="law-toggle" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="lm-b-' + it.id + '">' +
      '<span class="lm-ttag">' + TIER_NAME[it.tier] + '</span>' +
      '<span class="lm-no">' + esc(it.no) + '</span>' +
      '<span class="lm-t">' + esc(it.title) + ' <em>' + esc(it.art) + '</em></span>' +
      '<span class="lm-v ' + it.v + '">' + VERDICT_LABEL[it.v] + '</span>' +
      '<span class="lm-chev" aria-hidden="true">▾</span>' +
      '</button>' +
      ext(url, "lm-src", "원문 보기 ↗", srcLabel) +
      '</div>' +
      '<div class="lm-body" id="lm-b-' + it.id + '"' + (open ? "" : " hidden") + '>' + it.detail + '</div>' +
      '</div>';
    return h;
  }

  function tableHtml() {
    var items = ITEMS.map(itemHtml).join("");
    return '<section class="sec" id="lm-table">' +
      '<div class="sec-head"><h2>④ 전수 판정표 — 21개 별표 · 별지</h2>' +
      '<span class="sub">행을 누르면 핵심 요약이 펼쳐집니다 · 각 행 ‘원문 보기 ↗’은 law.go.kr 공식 별표/고시 페이지</span></div>' +
      '<div class="lm-filters">' +
      '<div class="tabs lm-frow" role="group" aria-label="암기 등급 필터">' +
      '<button class="tab on" type="button" data-act="law-vf" data-v="all" aria-pressed="true">전체 <b>21</b></button>' +
      '<button class="tab" type="button" data-act="law-vf" data-v="red" aria-pressed="false">🔴 통암기 <b>6</b></button>' +
      '<button class="tab" type="button" data-act="law-vf" data-v="amber" aria-pressed="false">🟡 숫자·눈도장 <b>5</b></button>' +
      '<button class="tab" type="button" data-act="law-vf" data-v="gray" aria-pressed="false">⚪ 버림 <b>10</b></button>' +
      '</div>' +
      '<div class="tabs lm-frow" role="group" aria-label="법령 단계 필터">' +
      '<button class="tab lm-tf on" type="button" data-act="law-tf" data-t="all" aria-pressed="true">전체 단계</button>' +
      '<button class="tab lm-tf" type="button" data-act="law-tf" data-t="영" aria-pressed="false">시행령 <b>10</b></button>' +
      '<button class="tab lm-tf" type="button" data-act="law-tf" data-t="규" aria-pressed="false">시행규칙 <b>10</b></button>' +
      '<button class="tab lm-tf" type="button" data-act="law-tf" data-t="고시" aria-pressed="false">고시 <b>1</b></button>' +
      '</div>' +
      '<label class="search lm-search">🔍<input id="lmSearch" type="search" autocomplete="off" placeholder="검색 — 예: 별표 5, 연결살수, 140m, 별지" aria-label="21개 별표·별지 검색" value="' + esc(state.q) + '"></label>' +
      '</div>' +
      '<div class="lm-count" id="lmCount" aria-live="polite">표시 21 / 21</div>' +
      '<div class="lm-list" id="lmList">' + items + '</div>' +
      '<div class="lm-empty" id="lmEmpty" hidden>조건에 맞는 별표 · 별지가 없습니다 — 필터를 ‘전체’로 되돌려 주세요.</div>' +
      '</section>';
  }

  /* ================= ⑤ 별표 5 vs 별표 6 비교 카드 ================= */
  function compareHtml() {
    return '<section class="sec" id="lm-compare">' +
      '<div class="sec-head"><h2>⑤ 별표 5 vs 별표 6 — 헷갈리는 두 장</h2>' +
      '<span class="sub">“다른 걸로 대체해서 면제” vs “대상물이라 원래 안 설치”</span></div>' +
      '<div class="lm-cmp">' +

      '<div class="lm-cmpcard b5">' +
      '<div class="lm-cmphead"><span class="lm-cmpno">시행령 별표 5</span><span class="lm-badge red">🔴 통암기</span><span class="lm-cmpref">제14조</span></div>' +
      '<h3>유사 소방시설 설치 면제 기준</h3>' +
      '<p class="lm-cmpk"><b>한 줄:</b> 기능·성능이 비슷한 <b>다른 소방시설을 설치하면</b> 원래 설치해야 할 설비를 면제</p>' +
      '<ul class="lm-ul">' +
      '<li>주체: <b>소방본부장 · 소방서장</b>이 면제 여부를 정한다</li>' +
      '<li>기준: 기능과 성능이 <b>유사한 소방시설</b>의 설치</li>' +
      '<li><b>21개 항목</b> · &lt;개정 2024.12.31.&gt;</li>' +
      '<li>키워드: 상수도 <b>140m</b> · 제연 <b>1/100 · 30m</b> · 연결송수관 <b>70m</b> · 연결살수 <b>6시간</b></li>' +
      '</ul>' +
      ext(bylUrl("영", 5), "lm-btn red", "별표 5 원문 보기 ↗", "시행령 별표 5 law.go.kr 원문 새 탭으로 열기") +
      '</div>' +

      '<div class="lm-cmpcard b6">' +
      '<div class="lm-cmphead"><span class="lm-cmpno">시행령 별표 6</span><span class="lm-badge red">🔴 통암기</span><span class="lm-cmpref">제16조</span></div>' +
      '<h3>소방시설을 설치하지 않을 수 있는 대상물·범위</h3>' +
      '<p class="lm-cmpk"><b>한 줄:</b> 대상물의 특성상 <b>아예 설치하지 않아도 되는</b> 소방시설의 범위</p>' +
      '<ul class="lm-ul">' +
      '<li><b>다섯 칸 전부 ‘연결살수설비’가 공통!</b></li>' +
      '<li>1 화재위험 낮음 · 2-가 펄프·음료 세정충전 · 2-나 정수장·수영장·목욕장·농예·축산·어류 · 3 원전·중저준위 방폐물 · 4 자체소방대 사무실</li>' +
      '<li>여기 적힌 설비만 빼고, 나머지는 <b>별표 4대로 설치</b></li>' +
      '</ul>' +
      ext(bylUrl("영", 6), "lm-btn red", "별표 6 원문 보기 ↗", "시행령 별표 6 law.go.kr 원문 새 탭으로 열기") +
      '</div>' +

      '</div>' +
      '</section>';
  }

  /* ================= ⑥ 2027 개편 관계법령 3분류 (6+2법) ================= */
  function lawCard(o) {
    return '<a class="lm-lawcard ' + o.k + '" href="' + o.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(o.name) + ' law.go.kr 원문 새 탭으로 열기">' +
      '<span class="lm-lawtop"><span class="lm-lawic" aria-hidden="true">' + o.ic + '</span><b>' + esc(o.name) + '</b></span>' +
      '<span class="lm-lawfull">' + esc(o.full) + '</span>' +
      '<span class="lm-lawd">' + esc(o.desc) + '</span>' +
      '<span class="lm-lawgo">원문 보기 ↗</span>' +
      '</a>';
  }
  function lawsHtml() {
    var groups = [
      {
        k: "common", tag: "1·2차 공통", num: "4법",
        cards: [
          { k: "common", ic: "📕", name: "소방시설법", full: "소방시설 설치 및 관리에 관한 법률", desc: "본법 — 소방시설 설치 · 관리 · 자체점검 + 벌칙", url: U.law },
          { k: "common", ic: "📗", name: "화재예방법", full: "화재의 예방 및 안전관리에 관한 법률", desc: "1·2차 공통 4법", url: U.firePrev },
          { k: "common", ic: "🏙️", name: "초고층법", full: "초고층 및 지하연계 복합건축물 재난관리에 관한 특별법", desc: "초고층 · 지하연계 복합건축물 재난관리", url: U.highrise },
          { k: "common", ic: "🏗️", name: "건축법", full: "건축법 — 소방 파트", desc: "소방 파트만 (내화구조 · 피난 · 방화구획 등)", url: U.building }
        ]
      },
      {
        k: "first", tag: "1차 전용", num: "2법",
        cards: [
          { k: "first", ic: "🚒", name: "소방기본법", full: "소방기본법", desc: "1차 17.3% — 2월 이후 O/X용", url: U.basic },
          { k: "first", ic: "🏪", name: "다중이용업소법", full: "다중이용업소의 안전관리에 관한 특별법", desc: "1차 18.6% — 2월 이후 O/X용", url: U.multi }
        ]
      },
      {
        k: "out", tag: "2차 법령 제외", num: "2법",
        cards: [
          { k: "out", ic: "🔧", name: "소방시설공사업법", full: "소방시설공사업법", desc: "2차 제외 — 성능시험조사표 뜻만 참고", url: U.constr },
          { k: "out", ic: "⛽", name: "위험물안전관리법", full: "위험물안전관리법", desc: "2차 법령 제외", url: U.hazard }
        ]
      }
    ];
    var h = '<section class="sec" id="lm-laws">' +
      '<div class="sec-head"><h2>⑥ 2027 개편 관계법령 3분류 — 6+2법</h2>' +
      '<span class="sub">법 카드를 누르면 law.go.kr 원문이 새 탭으로 열립니다</span></div>' +
      '<div class="lm-laweq">';
    groups.forEach(function (g) {
      h += '<div class="lm-laweqrow">' +
        '<div class="lm-eqtag ' + g.k + '"><b>' + esc(g.tag) + '</b><span>' + esc(g.num) + '</span></div>' +
        '<div class="lm-eqcards">' + g.cards.map(lawCard).join("") + '</div>' +
        '</div>';
    });
    h += '</div>' +
      '<div class="lm-newbadge"><span class="lm-newtag">🆕 2027 신설 체크</span><span>1월 말~2월 초 공개 예정 — <b>표준 점검매뉴얼 · 수신기 조작법 · 관리실무 서류 3종</b>. 나오면 이 지도에 추가합니다.</span></div>' +
      '<p class="lm-foot">원문 링크는 국가법령정보센터(law.go.kr) 공식 주소이며 모두 새 탭으로 열립니다 · 2027 시행계획 최종 공고(1월 말) 전 기준.</p>' +
      '</section>';
    return h;
  }

  /* ================= 전체 조립 ================= */
  function buildHtml() {
    return '<div class="lm-wrap">' +
      heroHtml() +

      '<section class="sec" id="lm-tier-sec">' +
      '<div class="sec-head"><h2>① 법령 4단 계층 구조</h2><span class="sub">법률 → 시행령 → 시행규칙 → 행정규칙 · 층을 누르면 아래 판정표가 걸러지고, ‘원문 ↗’은 law.go.kr 로 열립니다</span></div>' +
      '<div class="lm-card lm-svgcard">' + svgTier() + '</div>' +
      '</section>' +

      '<section class="sec" id="lm-bar-sec">' +
      '<div class="sec-head"><h2>② 2차 기출 비중 — 제16~26회 · 2,200점 기준</h2><span class="sub">NFTC가 압도적 1위, 그다음이 자체점검 고시 점검표</span></div>' +
      '<div class="lm-card lm-svgcard">' + svgBar() + '</div>' +
      '</section>' +

      '<section class="sec" id="lm-flow-sec">' +
      '<div class="sec-head"><h2>③ 자체점검 보고 &amp; 완공 기준서류 흐름</h2><span class="sub">시행규칙 제23조 · 소방시설공사업법 제20조 · 시행규칙 제19조</span></div>' +
      '<div class="lm-card lm-svgcard">' + svgFlow() + '</div>' +
      '</section>' +

      tableHtml() +
      compareHtml() +
      lawsHtml() +
      '</div>';
  }

  /* ================= 필터·검색 ================= */
  function applyFilter() {
    var host = document.getElementById("view-law");
    if (!host) return;
    var q = String(state.q || "").trim().toLowerCase();
    var toks = q ? q.split(/\s+/) : [];
    var qFlat = q.replace(/\s+/g, "");
    var items = Array.prototype.slice.call(host.querySelectorAll(".lm-item"));
    var shown = 0;
    // 띄어쓰기를 지운 통째 일치(예: ‘별표 5’ → ‘별표5’)가 하나라도 있으면 그것만 보여 주고,
    // 없을 때만 토큰 모두 일치(‘140m 면제’ 같은 조합 검색)로 내려간다.
    var phraseSet = null;
    if (toks.length) {
      var anyPhrase = false;
      var tmp = {};
      items.forEach(function (el) {
        if ((el.getAttribute("data-q") || "").replace(/\s+/g, "").indexOf(qFlat) >= 0) {
          tmp[el.getAttribute("data-id")] = true;
          anyPhrase = true;
        }
      });
      if (anyPhrase) phraseSet = tmp;
    }
    items.forEach(function (el) {
      var okV = state.v === "all" || el.getAttribute("data-v") === state.v;
      var okT = state.t === "all" || el.getAttribute("data-tier") === state.t;
      var dq = el.getAttribute("data-q") || "";
      var okQ = !toks.length || (phraseSet ? !!phraseSet[el.getAttribute("data-id")] : toks.every(function (tk) {
        return dq.indexOf(tk) >= 0;
      }));
      var ok = okV && okT && okQ;
      el.hidden = !ok;
      if (ok) shown++;
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-act="law-vf"]'), function (b) {
      var on = b.getAttribute("data-v") === state.v;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-act="law-tf"]'), function (b) {
      var on = b.getAttribute("data-t") === state.t;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-act="law-vstat"]'), function (b) {
      var on = b.getAttribute("data-v") === state.v;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var cnt = document.getElementById("lmCount");
    if (cnt) cnt.textContent = "표시 " + shown + " / " + ITEMS.length;
    var emp = document.getElementById("lmEmpty");
    if (emp) emp.hidden = shown > 0;
  }

  function scrollToId(id, smooth) {
    var el = document.getElementById(id);
    if (!el) return;
    try { el.scrollIntoView({ behavior: smooth === false ? "auto" : "smooth", block: "start" }); }
    catch (e) { el.scrollIntoView(); }
  }

  function setVerdict(v, scroll) {
    state.v = v;
    applyFilter();
    if (scroll) scrollToId("lm-table");
  }
  function setTier(t, scroll) {
    if (t === "법") { scrollToId("lm-laws"); return; }
    state.t = t;
    applyFilter();
    if (scroll) scrollToId("lm-table");
  }
  function toggleItem(btn) {
    var item = btn.closest ? btn.closest(".lm-item") : null;
    if (!item) return;
    var id = item.getAttribute("data-id");
    var body = item.querySelector(".lm-body");
    if (!body) return;
    var open = body.hidden;
    body.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    item.classList.toggle("open", open);
    state.open[id] = open;
  }

  /* ================= 이벤트 (문서 위임 · #view-law 안에서만) ================= */
  document.addEventListener("click", function (e) {
    var host = document.getElementById("view-law");
    if (!host || host.hidden) return;
    var t = e.target;
    if (!t || !host.contains(t)) return;
    if (t.closest && t.closest("a")) return;           // law.go.kr 원문 링크는 그대로 새 탭으로
    var el = t.closest ? t.closest("[data-act]") : null;
    if (!el) return;
    var act = el.getAttribute("data-act");
    if (act === "law-vf") { setVerdict(el.getAttribute("data-v"), false); return; }
    if (act === "law-vstat") { setVerdict(el.getAttribute("data-v"), true); return; }
    if (act === "law-tf") { setTier(el.getAttribute("data-t"), false); return; }
    if (act === "law-tier") { setTier(el.getAttribute("data-tier"), true); return; }
    if (act === "law-toggle") { toggleItem(el); return; }
  });

  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || t.id !== "lmSearch") return;
    state.q = t.value;
    applyFilter();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
    var host = document.getElementById("view-law");
    if (!host || host.hidden) return;
    var t = e.target;
    if (!t || !t.closest) return;
    var el = t.closest('[data-act="law-tier"]');
    if (!el || !host.contains(el)) return;
    e.preventDefault();
    setTier(el.getAttribute("data-tier"), true);
  });

  function render() {
    var host = document.getElementById("view-law");
    if (!host) return;
    host.innerHTML = buildHtml();
    applyFilter();
  }

  window.FX_LAW_MAP = {
    version: "20261231a",
    render: render,
    items: ITEMS,
    count: function () {
      var c = { all: ITEMS.length, red: 0, amber: 0, gray: 0, 영: 0, 규: 0, "고시": 0 };
      ITEMS.forEach(function (it) { c[it.v]++; c[it.tier]++; });
      return c;
    }
  };
})();
