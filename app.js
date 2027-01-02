/* =========================================================
   소방시설관리사 2027 수험 관리 — app.js
   데이터는 브라우저 localStorage 에만 저장됩니다. 외부 전송 없음.
   ========================================================= */
(function () {
  "use strict";

  /* ================= 1. 데이터 ================= */

  // 자필 노트 34개 NFTC · 179개 주제 (순서 고정)
  const ITEMS = [
    { code: "102",  name: "옥내소화전설비",                        n: 19, g: "1", tags: ["top7"] },
    { code: "103",  name: "스프링클러설비",                        n: 13, g: "1", tags: ["top7"] },
    { code: "203",  name: "자동화재탐지설비",                      n: 13, g: "2", tags: ["top7"] },
    { code: "501",  name: "제연설비",                              n: 7,  g: "5", tags: ["top7"] },
    { code: "501A", name: "특별피난계단 제연설비",                  n: 11, g: "5", tags: ["top7"] },
    { code: "106",  name: "이산화탄소소화설비",                    n: 8,  g: "1", tags: ["top7"] },
    { code: "107",  name: "할론소화설비",                          n: 5,  g: "1", tags: [] },
    { code: "107A", name: "청정소화약제소화설비",                  n: 5,  g: "1", tags: ["top7"] },
    { code: "103A", name: "간이스프링클러설비",                    n: 1,  g: "1", tags: [] },
    { code: "103B", name: "조기진압용 스프링클러설비",              n: 2,  g: "1", tags: ["no1"] },
    { code: "101",  name: "소화기구 및 자동소화장치",               n: 8,  g: "1", tags: [] },
    { code: "104",  name: "물분무소화설비",                        n: 2,  g: "1", tags: [] },
    { code: "104A", name: "미분무소화설비",                        n: 12, g: "1", tags: [] },
    { code: "105",  name: "포소화설비",                            n: 4,  g: "1", tags: [] },
    { code: "108",  name: "분말소화설비",                          n: 2,  g: "1", tags: [] },
    { code: "109",  name: "옥외소화전설비",                        n: 1,  g: "1", tags: [] },
    { code: "110",  name: "고체에어로졸소화설비",                  n: 10, g: "1", tags: ["no1"] },
    { code: "201",  name: "비상경보설비 및 단독경보형감지기",        n: 2,  g: "2", tags: [] },
    { code: "202",  name: "비상방송설비",                          n: 1,  g: "2", tags: [] },
    { code: "204",  name: "자동화재속보설비",                      n: 2,  g: "2", tags: [] },
    { code: "205",  name: "누전경보기",                            n: 3,  g: "2", tags: [] },
    { code: "206",  name: "가스누설경보기",                        n: 6,  g: "2", tags: [] },
    { code: "301",  name: "피난기구",                              n: 3,  g: "3", tags: [] },
    { code: "303",  name: "유도등 및 유도표지",                    n: 6,  g: "3", tags: [] },
    { code: "401",  name: "상수도소화용수설비",                    n: 1,  g: "4", tags: ["no1"] },
    { code: "502",  name: "연결송수관설비",                        n: 2,  g: "5", tags: [] },
    { code: "503",  name: "연결살수설비",                          n: 2,  g: "5", tags: [] },
    { code: "504",  name: "비상콘센트설비",                        n: 3,  g: "5", tags: [] },
    { code: "505",  name: "무선통신보조설비",                      n: 5,  g: "5", tags: [] },
    { code: "602",  name: "비상전원수전설비",                      n: 3,  g: "6", tags: ["no1"] },
    { code: "603",  name: "도로터널",                              n: 7,  g: "6", tags: [] },
    { code: "604",  name: "고층건축물",                            n: 1,  g: "6", tags: [] },
    { code: "605",  name: "지하구",                                n: 7,  g: "6", tags: [] },
    { code: "607",  name: "전기저장시설",                          n: 2,  g: "6", tags: ["no1"] }
  ];
  const TOTAL_TOPICS = 179;
  // NFTC 코드 → ITEMS 한 줄 (이름·그룹). 뼈대 인출(#outline)의 설비명·그룹 필터가 읽는다.
  const ITEM_BY_CODE = {};
  const ITEM_INDEX = {};
  ITEMS.forEach(function (it, i) { ITEM_BY_CODE[it.code] = it; ITEM_INDEX[it.code] = i; });

  // 출퇴근 암기테이프 41편 + 옥내소화전·자탐·제연·특별피난계단 제연 자필노트 테이프
  const TAPES = [
    { id: "ep01", ep: "ep01", code: "102",  name: "옥내소화전설비" },
    { id: "ep02", ep: "ep02", code: "103",  name: "스프링클러설비" },
    { id: "ep03", ep: "ep03", code: "203",  name: "자동화재탐지설비" },
    { id: "ep04", ep: "ep04", code: "501A", name: "특별피난계단 제연설비" },
    { id: "ep05", ep: "ep05", code: "501",  name: "제연설비" },
    { id: "ep06", ep: "ep06", code: "106",  name: "이산화탄소소화설비" },
    { id: "ep07", ep: "ep07", code: "107",  name: "할론소화설비" },
    { id: "ep08", ep: "ep08", code: "107A", name: "청정소화약제소화설비" },
    { id: "ep09", ep: "ep09", code: "103A", name: "간이스프링클러설비" },
    { id: "ep10", ep: "ep10", code: "103B", name: "조기진압용 스프링클러설비" },
    { id: "ep11", ep: "ep11", code: "101",  name: "소화기구 및 자동소화장치" },
    { id: "ep12", ep: "ep12", code: "104",  name: "물분무소화설비" },
    { id: "ep13", ep: "ep13", code: "104A", name: "미분무소화설비" },
    { id: "ep14", ep: "ep14", code: "105",  name: "포소화설비" },
    { id: "ep15", ep: "ep15", code: "108",  name: "분말소화설비" },
    { id: "ep16", ep: "ep16", code: "109",  name: "옥외소화전설비" },
    { id: "ep17", ep: "ep17", code: "110",  name: "고체에어로졸소화설비" },
    { id: "ep18", ep: "ep18", code: "201",  name: "비상경보설비 및 단독경보형감지기" },
    { id: "ep19", ep: "ep19", code: "202",  name: "비상방송설비" },
    { id: "ep20", ep: "ep20", code: "204",  name: "자동화재속보설비" },
    { id: "ep21", ep: "ep21", code: "205",  name: "누전경보기" },
    { id: "ep22", ep: "ep22", code: "206",  name: "가스누설경보기" },
    { id: "ep23", ep: "ep23", code: "207",  name: "화재알림설비" },
    { id: "ep24", ep: "ep24", code: "301",  name: "피난기구" },
    { id: "ep25", ep: "ep25", code: "302",  name: "인명구조기구" },
    { id: "ep26", ep: "ep26", code: "303",  name: "유도등 및 유도표지" },
    { id: "ep27", ep: "ep27", code: "304",  name: "비상조명등" },
    { id: "ep28", ep: "ep28", code: "401",  name: "상수도소화용수설비" },
    { id: "ep29", ep: "ep29", code: "402",  name: "소화수조 및 저수조" },
    { id: "ep30", ep: "ep30", code: "502",  name: "연결송수관설비" },
    { id: "ep31", ep: "ep31", code: "503",  name: "연결살수설비" },
    { id: "ep32", ep: "ep32", code: "504",  name: "비상콘센트설비" },
    { id: "ep33", ep: "ep33", code: "505",  name: "무선통신보조설비" },
    { id: "ep34", ep: "ep34", code: "602",  name: "소방시설용 비상전원수전설비" },
    { id: "ep35", ep: "ep35", code: "603",  name: "도로터널" },
    { id: "ep36", ep: "ep36", code: "604",  name: "고층건축물" },
    { id: "ep37", ep: "ep37", code: "605",  name: "지하구" },
    { id: "ep38", ep: "ep38", code: "606",  name: "건설현장" },
    { id: "ep39", ep: "ep39", code: "607",  name: "전기저장시설" },
    { id: "ep40", ep: "ep40", code: "608",  name: "공동주택" },
    { id: "ep41", ep: "ep41", code: "609",  name: "창고시설" },
    { id: "custom102", ep: "노트", code: "102", name: "옥내소화전 자필 노트 · 18트랙", alt: true },
    { id: "custom103", ep: "노트", code: "103", name: "스프링클러 자필 노트 · 14트랙", alt: true },
    { id: "custom203", ep: "노트", code: "203", name: "자탐 자필 노트 · 14트랙", alt: true },
    { id: "custom501", ep: "노트", code: "501", name: "제연설비 자필 노트 · 10트랙", alt: true },
    { id: "custom501A", ep: "노트", code: "501A", name: "특별피난계단 제연 자필 노트 · 12트랙", alt: true },
    { id: "custom106", ep: "노트", code: "106", name: "이산화탄소소화설비 자필 노트 · 8트랙", alt: true },
    { id: "custom107", ep: "노트", code: "107", name: "할론소화설비 자필 노트 · 5트랙", alt: true },
    { id: "custom107A", ep: "노트", code: "107A", name: "할로겐·불활성기체 자필 노트 · 5트랙", alt: true },
    { id: "custom103A", ep: "노트", code: "103A", name: "간이스프링클러 자필 노트 · 1트랙", alt: true },
    { id: "custom103B", ep: "노트", code: "103B", name: "조기진압용 자필 노트 · 2트랙", alt: true },
    { id: "custom101", ep: "노트", code: "101", name: "소화기구·자동소화장치 자필 노트 · 6트랙", alt: true },
    { id: "custom104", ep: "노트", code: "104", name: "물분무소화설비 자필 노트 · 2트랙", alt: true },
    { id: "custom104A", ep: "노트", code: "104A", name: "미분무소화설비 자필 노트 · 7트랙", alt: true },
    { id: "custom105", ep: "노트", code: "105", name: "포소화설비 자필 노트 · 4트랙", alt: true },
    { id: "custom108", ep: "노트", code: "108", name: "분말소화설비 자필 노트 · 2트랙", alt: true },
    { id: "custom109", ep: "노트", code: "109", name: "옥외소화전설비 자필 노트 · 1트랙", alt: true },
    { id: "custom110", ep: "노트", code: "110", name: "고체에어로졸소화설비 자필 노트 · 10트랙", alt: true },
    { id: "custom201", ep: "노트", code: "201", name: "비상경보설비·단독경보형감지기 자필 노트 · 2트랙", alt: true },
    { id: "custom202", ep: "노트", code: "202", name: "비상방송설비 자필 노트 · 1트랙", alt: true },
    { id: "custom204", ep: "노트", code: "204", name: "자동화재속보설비 자필 노트 · 2트랙", alt: true },
    { id: "custom205", ep: "노트", code: "205", name: "누전경보기 자필 노트 · 4트랙", alt: true },
    { id: "custom206", ep: "노트", code: "206", name: "가스누설경보기 자필 노트 · 7트랙", alt: true },
    { id: "custom301", ep: "노트", code: "301", name: "피난기구 자필 노트 · 3트랙", alt: true },
    { id: "custom303", ep: "노트", code: "303", name: "유도등 및 유도표지 자필 노트 · 6트랙", alt: true },
    { id: "custom401", ep: "노트", code: "401", name: "상수도소화용수설비 자필 노트 · 1트랙", alt: true },
    { id: "custom502", ep: "노트", code: "502", name: "연결송수관설비 자필 노트 · 2트랙", alt: true },
    { id: "custom503", ep: "노트", code: "503", name: "연결살수설비 자필 노트 · 2트랙", alt: true },
    { id: "custom504", ep: "노트", code: "504", name: "비상콘센트설비 자필 노트 · 3트랙", alt: true },
    { id: "custom505", ep: "노트", code: "505", name: "무선통신보조설비 자필 노트 · 5트랙", alt: true },
    { id: "custom602", ep: "노트", code: "602", name: "비상전원수전설비 자필 노트 · 3트랙", alt: true },
    { id: "custom603", ep: "노트", code: "603", name: "도로터널 자필 노트 · 7트랙", alt: true },
    { id: "custom604", ep: "노트", code: "604", name: "고층건축물 자필 노트 · 1트랙", alt: true },
    { id: "custom605", ep: "노트", code: "605", name: "지하구 자필 노트 · 7트랙", alt: true },
    { id: "custom607", ep: "노트", code: "607", name: "전기저장시설 자필 노트 · 2트랙", alt: true }
  ];
  const TAPE_SEED = {
    ep01: { done: "2026-11-25", memo: "트랙 2~20 청취" },
    ep02: { done: "2026-11-26", memo: "트랙 11~20 완주 · 3회차 안내 문구 수정 필요" },
    ep03: { done: "2026-11-28", memo: "21트랙 완주" },
    ep04: { done: "2026-12-01", memo: "20트랙 완주(501A)" },
    ep05: { done: "2026-12-04", memo: "트랙 18 성능확인·60% 판정까지" },
    custom102: { done: "2026-12-02", memo: "18트랙 완주 후 1~2트랙 반복" },
    custom103: { done: "2026-12-05", memo: "14트랙 1회 완주 · 반복 청취 중" }
  };
  // 나중에 추가된 테이프 — 이미 저장 기록이 있는 기기에도 기본 완료 상태를 한 번만 채운다.
  // (사용자가 직접 해제해 fx27_tape_<id> 키가 생기면 다시 채우지 않는다)
  const TAPE_ADDED = ["custom103"];

  // 2027 개편 기준 1·2차 과목 체크리스트
  const SUBJECTS = [
    {
      id: "a1", exam: "1차", name: "소방안전관리론",
      desc: "1차 최대 비중 · 위험물안전관리법이 전량 유입",
      units: [
        { t: "소방행정·소방조직 (소방청·시도)" },
        { t: "소방기본법 — 화재예방·소방활동" },
        { t: "화재예방법 — 특수가연물·불꽃놀이" },
        { t: "위험물안전관리법 ① 지정수량·위험물 분류", hint: "1차 전량 유입 · 최대 증량" },
        { t: "위험물안전관리법 ② 시설기준·예방규정·안전관리자" },
        { t: "소방시설법 — 설치·관리 체계" },
        { t: "자체점검·소방안전관리자·소방훈련" },
        { t: "화재안전조사·이행강제·행정처분" }
      ]
    },
    {
      id: "a2", exam: "1차", name: "소방수리학·약제화학·소방전기",
      desc: "계산·화학·전기의 기초. 산출형 계산의 바탕",
      units: [
        { t: "유체역학 기초 (압력·수두·베르누이)" },
        { t: "펌프 — 송수량·양정·효율 계산" },
        { t: "배관 — 마찰손실·관경·유속" },
        { t: "연소이론·화재화학 (발화점·인화점·연소범위)" },
        { t: "소화약제 화학 (가스계·분말·포소화약제)" },
        { t: "전기회로 기초 (옴·키르히호프·전력)" },
        { t: "경보·비상전원 설비의 전기 (배선·절연·축전지)" },
        { t: "단위 환산·계산 문제 훈련" }
      ]
    },
    {
      id: "a3", exam: "1차", name: "소방관계법령",
      desc: "벌칙·과태료 숫자와 2027 신설 영역",
      units: [
        { t: "소방기본법 벌칙·과태료", hint: "1차 법령의 약 17.3%" },
        { t: "다중이용업소법", hint: "약 18.6% · 숫자 암기" },
        { t: "화재예방법·소방시설법 벌칙" },
        { t: "초고층 및 지하연계 복합건축물법" },
        { t: "건축물의 설비기준 등에 관한 규칙", hint: "2027 신설 · 기출 0문항" },
        { t: "법령 개정이력", hint: "2027 신설 · 기출 0문항" },
        { t: "소방시설공사업법", hint: "기출 2.3% · 2027 제외 추정" },
        { t: "서식·행정처분·과징금" }
      ]
    },
    {
      id: "a4", exam: "1차", name: "점검실무 (기계·전기 NFTC)",
      desc: "41개 NFTC가 기계·전기 점검실무로 들어온다",
      units: [
        { t: "수계 소화설비 (102·103·103A·103B·104·104A·105·109·401·402)" },
        { t: "가스계 소화설비 (106·107·107A·108·110)" },
        { t: "제연설비 (501·501A·502·503)" },
        { t: "경보설비 (201·202·204·205·206·207)" },
        { t: "피난·구조설비 (301·302·303·304)" },
        { t: "소화활동설비 (504·505)" },
        { t: "특정대상물 (602~609)" },
        { t: "기계 점검실무 산출형 계산" },
        { t: "전기 점검실무 (경보·비상전원·배선)" }
      ]
    },
    {
      id: "b1", exam: "2차", name: "점검실무",
      desc: "2차 73.7% · 1,621점. 계산 654점(29.7%)",
      units: [
        { t: "상위 7설비 ① 스프링클러(103)·자탐(203)·옥내소화전(102)", hint: "상위 7설비 = 2차 52.3%" },
        { t: "상위 7설비 ② CO2(106)·청정(107A)·특별피난계단 제연(501A)·제연(501)" },
        { t: "수계 기타 설비 (101·104·104A·105·108·109·110)" },
        { t: "가스계·분말 설비 점검 항목" },
        { t: "경보·피난·소화활동 설비" },
        { t: "특정대상물 (603·604·605·606·607·608·609)" },
        { t: "산출형 계산", hint: "계산 654점 중 91.4%가 산출형" },
        { t: "고시 별지 4 점검표·도시기호", hint: "제26회 1교시 18점" },
        { t: "건축법 12키워드", hint: "내화구조·마감재료·직통계단·비상용승강기·배연창은 0건" },
        { t: "주관식 답안 작성 (40·30·30점 3문항)" }
      ]
    },
    {
      id: "b2", exam: "2차", name: "관리실무",
      desc: "2차 17.2% · 378점. 서류 3종·행정",
      units: [
        { t: "소방계획서", hint: "서류 3종은 11년간 0점" },
        { t: "재난예방 및 피해경감계획서" },
        { t: "유지관리계획서" },
        { t: "소방시설 점검·유지보수 관리" },
        { t: "소방안전관리 업무 (교육·훈련·기록)" },
        { t: "설계계산서 분석", hint: "시행규칙 세부항목에 잔존 · 계산 배제 금지" }
      ]
    }
  ];
  const STAGE4 = [
    { k: "th", label: "이론" },
    { k: "pt", label: "기출" },
    { k: "bl", label: "백지 인출" },
    { k: "ca", label: "산출형 계산" }
  ];

  /* 박호순 「소방시설등 점검실무」 9주 밴드스터디 (2026-12-07 ~ 2027-02-07)
     월·화·목·금 저녁 강의 · 수·토·일 복습 · 일 19:00 주간테스트
     주차 체크 + 교재 목차(제1~4장·부록)별 강의/복습/정리 체크를 fx27_band 하나로 저장한다. */
  const BAND_KEY = "fx27_band";
  const BAND_START = "2026-12-07";
  const BAND_END = "2027-02-07";
  const BAND_WEEKS = [
    { n: 1, s: "2026-12-07", e: "2026-12-13" },
    { n: 2, s: "2026-12-14", e: "2026-12-20" },
    { n: 3, s: "2026-12-21", e: "2026-12-27" },
    { n: 4, s: "2026-12-28", e: "2027-01-03" },
    { n: 5, s: "2027-01-04", e: "2027-01-10" },
    { n: 6, s: "2027-01-11", e: "2027-01-17" },
    { n: 7, s: "2027-01-18", e: "2027-01-24" },
    { n: 8, s: "2027-01-25", e: "2027-01-31" },
    { n: 9, s: "2027-02-01", e: "2027-02-07" }
  ];
  const BAND_STAGES = [
    { k: "lec", label: "강의" },
    { k: "rev", label: "복습" },
    { k: "test", label: "테스트" }
  ];
  const BAND_SEC_STAGES = [
    { k: "lec", label: "강의" },
    { k: "rev", label: "복습" },
    { k: "sum", label: "정리" }
  ];
  const BAND_BOOK = [
    { ch: "제1장 소방시설등 자체점검", secs: [
      { id: "c1-1", t: "Sec 1. 자체점검 제도", p: "p.2" },
      { id: "c1-2", t: "Sec 2. 자체점검 절차", p: "p.8" },
      { id: "c1-3", t: "Sec 3. 자체점검 절차와 점검실무 과목과의 관계", p: "p.11" }
    ] },
    { ch: "제2장 소방대상물 확인 및 분석", secs: [
      { id: "c2-1", t: "Sec 1. 대상물 분석하기", p: "p.12" },
      { id: "c2-2", t: "Sec 2. 소방시설 구성요소 분석", p: "p.39" },
      { id: "c2-3", t: "Sec 3. 소방시설 설계계산서 분석", p: "p.96" }
    ] },
    { ch: "제3장 소방시설 점검", secs: [
      { id: "c3-1", t: "Sec 1. 현황자료 검토", p: "p.113" },
      { id: "c3-2", t: "Sec 2. 소방시설 시공상태 점검", p: "p.132" },
      { id: "c3-3", t: "Sec 3. 소방시설 작동 및 종합 점검", p: "p.132" },
      { id: "c3-4", t: "Sec 4. 주요 설비별 상세 점검방법", p: "p.316" }
    ] },
    { ch: "제4장 소방시설 유지관리", secs: [
      { id: "c4-1", t: "Sec 1. 소방시설의 유지보수 및 일상점검", p: "p.480" },
      { id: "c4-2", t: "Sec 2. 소방시설의 운용 및 유지관리", p: "p.495" }
    ] },
    { ch: "부록", secs: [
      { id: "ap-1", t: "부록 1. 소방시설 도시기호", p: "p.554" },
      { id: "ap-2", t: "부록 2. 소방시설등(작동점검, 종합점검) 점검표 원문", p: "p.571" },
      { id: "ap-3", t: "부록 3. 소방시설등 외관 점검표 원문", p: "p.641" }
    ] }
  ];
  const BAND_SECS = BAND_BOOK.reduce((a, ch) => a.concat(ch.secs), []);

  // 정본 대조 주의노트
  const NOTES = [
    {
      tag: "교재 오류", kind: "warn", code: "103B",
      title: "K-240 최소방사압력 0.17 → 0.36",
      body: "교재와 문제집 문 4가 0.17로 적혀 있으나 정본 표 2.2.1의 값은 0.36입니다(수원 약 32만 7,900 L).",
      fix: ["교재·문제집", "0.17", "0.36"], foot: "상태: 교재·문제집 수정 여부 미정"
    },
    {
      tag: "교재 오류", kind: "warn", code: "ep02",
      title: "3회차 안내 문구가 103A·103B로 되어 있음",
      body: "ep02 마지막 안내는 3회차를 간이(103A)·조기진압(103B)으로 안내하지만, 교재 순서상 3회차는 203 자동화재탐지설비입니다.",
      fix: ["ep02 안내", "103A·103B", "203"], foot: "상태: 대본 수정 대기"
    },
    {
      tag: "구판 함정", kind: "red", code: "103",
      title: "교재 표의 '아파트 10' 행은 정본에 없음",
      body: "2024-01-01 공동주택 분리(→ NFTC 608)로 삭제된 행입니다. 전달한 안키 덱 55장에도 같은 행이 남아 있습니다.",
      fix: ["표 2.1.1.1", "\"아파트 10\" 행 유지", "삭제 · 608에서 확인"], foot: "상태: 안키 덱 수정 여부 미정"
    },
    {
      tag: "구판 함정", kind: "red", code: "103·501A",
      title: "2021년 판본에 남은 삭제 조문",
      body: "2021년 발행 수험서에는 현행 정본에서 삭제된 조문이 남아 있습니다. 외우면 손해입니다.",
      fix: ["103 2.7.3.3~4 · 2.12.1.14 / 501A 2.2.1.4", "그대로 수록", "현행 정본에 없음 — 암기 제외"], foot: "상태: 구판 주의"
    },
    {
      tag: "구판 함정", kind: "red", code: "501A",
      title: "두문자 '동부 비계'의 '비'는 구판 암기법",
      body: "특별피난계단 제연의 두문자를 2021년 판본 방식으로 외우면 현행 항목과 어긋납니다. 항목 수와 함께 확인하세요.",
      fix: ["두문자", "'동부 비계'", "현행 항목 기준 재확인"], foot: "상태: 구판 암기법 주의"
    },
    {
      tag: "구판 함정", kind: "red", code: "107A",
      title: "구 명칭 '청정소화약제소화설비'",
      body: "현행 코드는 NFTC 107A입니다. 2차 공동 5위(119점)·1차 기계 1위 핵심 영역이라 이름부터 정확히 잡아야 합니다.",
      fix: ["명칭", "청정소화약제소화설비", "NFTC 107A 청정소화약제소화설비"], foot: "상태: 명칭 확인 완료"
    },
    {
      tag: "노트 교정", kind: "info", code: "102",
      title: "배관 재질 — '압력 배관용 탄소 강관'",
      body: "자필 노트의 '합격 배관용' 표기를 정본에 맞춰 고쳤습니다. 배관 표지 문구도 '옥내소화전소화설비용 배관'입니다.",
      fix: ["노트 표기", "합격 배관용", "압력 배관용 탄소 강관"], foot: "상태: 노트 반영 완료"
    },
    {
      tag: "노트 교정", kind: "info", code: "102",
      title: "가압수조방식 20분 단서가 빠져 있었음",
      body: "가압수조방식으로서 모든 기능이 20분 이상 유효하게 지속될 수 있으면 상용전원회로의 배선을 설치하지 않아도 됩니다. 이 단서가 노트에 없었습니다.",
      fix: ["2.5.1 본문 단서", "누락", "20분 이상 지속 시 배선 생략"], foot: "상태: 노트 반영 완료"
    },
    {
      tag: "노트 교정", kind: "info", code: "102",
      title: "설치제외·기동스위치 표현 두 곳",
      body: "트랙 3의 '2.5.2.1에 해당하지 않는' 전제가 빠져 있었고, 트랙 5는 '기동장치'가 아니라 '기동스위치'이며 옥상수조를 이미 설치한 대상은 제외됩니다.",
      fix: ["트랙 3·5", "전제·표현 누락", "원문 문장으로 보강"], foot: "상태: 노트 반영 완료"
    },
    {
      tag: "정본 일치", kind: "ok", code: "301",
      title: "교재 두문자 역순(5→1) → 시험지 기준 1→5 정순",
      body: "교재가 두문자 때문에 2.2.1.1을 역순으로 실었습니다. 답안은 1→5 정순으로 씁니다. 2.1.2·2.1.4·2.2.1.1은 정본과 100% 일치 확인.",
      fix: ["2.2.1.1", "5→1 역순", "1→5 정순"], foot: "상태: 시행 2026-03-01 정본 대조 완료"
    },
    {
      tag: "정본 일치", kind: "ok", code: "505·605·607",
      title: "무선통신보조설비·지하구·전기저장시설 정본 대조 완료",
      body: "605 2.5.1.2 지하구 연소방지재(시행 2026-07-01) 일치. 505·607은 2026-12-24 전자관보 제21390호 정오표 반영 완료 — 505 국립소방연구원공고 제2026-68호(2026-12-24 시행): 1.3.1 시행일·2.2.1.3 케이블 재질 '난연성 또는 이와 동등 이상'. 607 국립소방연구원공고 제2026-66호(2026-12-24 시행): 1.2.1 전기저장시설 범위(20kWh 초과 리튬·나트륨·레독스플로우 이차전지·UPS)·1.7.1.4·1.7.1.6 무정전전원공급장치 신설·2.2.1.2·2.2.1.6·2.2.1.7·2.4.2.2·2.8.1. 테이프 대본 ep33·ep39 반영 완료. 605 7주제·607 2주제 자필 노트 카드(605-1~7·607-1~2)·소방링고(d605-1~7·d607-1~2) 반영 완료.",
      fix: [], foot: "상태: ep33·ep39·605·607 카드 반영 완료 · 2026-12-24 정오표"
    },
    {
      tag: "대기", kind: "warn", code: "법령",
      title: "입법예고안은 아직 공포 전",
      body: "공장 스프링클러 의무화 같은 입법예고안은 공포되지 않았습니다. 현행 기준으로 암기하고, 공포되면 그때 반영합니다.",
      fix: [], foot: "상태: 현행 기준 유지"
    }
  ];

  /* id 는 완료 체크 저장 키(fx27_milestone_done)의 열쇠 — 한 번 정한 id 는 바꾸지 않는다.
     2026-12-27b: 2027 업데이트 로드맵(설명회 1~3부 반영) 마일스톤 5개 추가 — 기존 6개 id 보존, 날짜순 정렬. */
  const MILESTONES = [
    { id: "cert-result", date: "2026-12-18", kind: "event", key: "발표",        title: "소방설비기사(전기) 실기 합격자 발표", sub: "09시 · 큐넷" },
    { id: "round1-goal", date: "2026-12-31", kind: "goal",  key: "1회독 마감",   title: "화안기 1회독 완주", sub: "26/34 → 34/34 · 남은 8단원(12/27~31)" },
    { id: "p1-start",    date: "2027-01-01", kind: "phase", key: "Phase 1",    title: "1·2차 병행 시동 (2차 6 : 1차 4)", sub: "오전 화안기·별표 3종 / 오후 모아바 이론·기계·수리계산 손풀이" },
    { id: "nfa-notice",  date: "2027-01-31", kind: "wait",  key: "소방청 공고",   title: "1월 운영안·새 매뉴얼·표준 유형 공개", sub: "1월 말~2월 초 · 공개 즉시 2차 자료 교체" },
    { id: "band-end",    date: "2027-02-07", kind: "phase", key: "밴드 1순환",   title: "점검실무 9주 밴드스터디 종료", sub: "2월 중순 관리실무 합류 · 1차 60~70점 안전권 시 7:3 전환" },
    { id: "round1-reg",  date: "2027-03-29", kind: "wait",  key: "1차 접수",     title: "제27회 1차 원서접수", sub: "정기접수 시작 · 빈자리 4/22~4/23" },
    { id: "p3-crunch",   date: "2027-04-24", kind: "phase", key: "1차 올인",     title: "1차 시험 직전 1주일 올인", sub: "4/24~4/30 · 단, 3월 말 60점 미달 시 4월 전체 올인 전환" },
    { id: "round1-exam", date: "2027-05-01", kind: "exam",  key: "1차 시험",     title: "제27회 1차 시험", sub: "합격발표 6/2(수)" },
    { id: "p4-start",    date: "2027-05-02", kind: "phase", key: "Phase 4",    title: "2차 전용 올인 시작", sub: "표준 점검절차·수신기 조작·위반 지적+근거 화안기·모의고사" },
    { id: "round2-reg",  date: "2027-07-26", kind: "wait",  key: "2차 접수",     title: "제27회 2차 원서접수", sub: "정기접수 시작 · 빈자리 8/26~8/27" },
    { id: "round2-exam", date: "2027-09-04", kind: "exam",  key: "2차 시험",     title: "제27회 2차 시험", sub: "합격발표 12/8(수)" }
  ];
  const MILESTONE_KEY = "fx27_milestone_done";   // { <id>: "YYYY-MM-DD" } — Gist 동기화·JSON 백업에 포함

  /* 제27회 시험 일정 — 큐넷 「2027년도 국가전문자격시험 시행일정 사전공고」
     제2026-192호(2026.11.27) 기준. 최종 시행계획 공고(통상 1월 말)가 우선한다. */
  const SCHEDULE_NOTE = "큐넷 사전공고 제2026-192호(2026.11.27) 기준 · 최종 시행계획 공고 전";
  const EXAMS = [
    { round: "1차", reg: ["2027-03-29", "2027-04-02"], spare: ["2027-04-22", "2027-04-23"], day: "2027-05-01", pass: "2027-06-02" },
    { round: "2차", reg: ["2027-07-26", "2027-07-30"], spare: ["2027-08-26", "2027-08-27"], day: "2027-09-04", pass: "2027-12-08" }
  ];
  const EXAM_DAY_1 = EXAMS[0].day;   // 1차 시험일 2027-05-01(토)
  const EXAM_DAY_2 = EXAMS[1].day;   // 2차 시험일 2027-09-04(토)

  // 1회독 마감(페이스 계산용). 시험일 D-day와는 별개다.
  const TARGET = "2026-12-31";
  const STAGES = [
    { k: "r3", d: 3,  label: "+3일" },
    { k: "r7", d: 7,  label: "+7일" },
    { k: "r14", d: 14, label: "+14일" }
  ];
  const WD = ["일", "월", "화", "수", "목", "금", "토"];

  // 암기카드 덱(cards.js) · 망각곡선 간격 — 장수는 CARDS.length 로만 센다(하드코딩 금지)
  const CARDS = Array.isArray(window.FX_CARDS) ? window.FX_CARDS : [];
  const GRADES = [
    { g: 0, key: "1", label: "다시", sub: "오늘 다시", days: 0,  cls: "again" },
    { g: 1, key: "2", label: "애매", sub: "3일",      days: 3,  cls: "hard"  },
    { g: 2, key: "3", label: "알겠음", sub: "3일",    days: 3,  cls: "good"  },
    { g: 3, key: "4", label: "완벽", sub: "7일",      days: 7,  cls: "easy"  }
  ];
  // 2026-12-13 실수 유형 태그 — 반복해서 걸리는 카드는 보통 한 지점만 뚫린다.
  // 카드 상태 st.missTags 에 유형 키를 남기고, 카드 헤더 배지·① 문제 안내·약점 탭 필터가 같은 값을 읽는다.
  const MISS_TAGS = [
    { k: "num",   icon: "🔢", label: "숫자·수치", short: "숫자",       desc: "수치·계산이 자꾸 틀림" },
    { k: "mnem",  icon: "🔤", label: "두문자",   short: "두문자",     desc: "두문자가 안 떠오름" },
    { k: "clue",  icon: "⚖️", label: "단서·예외", short: "단서·예외", desc: "다만·제외·한정 같은 단서를 놓침" },
    { k: "order", icon: "📝", label: "순서·문장", short: "순서·문장", desc: "항목 순서·문장이 헷갈림" }
  ];
  const NOTIFY_DEFAULT = "07:30";

  /* ================= 2. 상태 · 저장 ================= */

  const S = { nftc: {}, tape: {}, exam: {}, cards: {}, clozeCards: {}, sub: {}, band: blankBand(), milestones: {} };
  let lastSaved = null;

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function isoOf(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return isoOf(new Date()); }
  // 공부 기록·초시계는 새벽 3시에 날짜가 바뀐다 — 새벽 1~2시에 끝낸 공부는 전날 밤 기록으로 남긴다.
  function studyToday(dt) {
    const d = dt ? new Date(dt) : new Date();
    if (d.getHours() < 3) d.setDate(d.getDate() - 1);
    return isoOf(d);
  }
  function addDays(iso, n) {
    const p = iso.split("-").map(Number);
    const d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + n);
    return isoOf(d);
  }
  function diffDays(a, b) {
    const pa = a.split("-").map(Number), pb = b.split("-").map(Number);
    return Math.round((Date.UTC(pa[0], pa[1] - 1, pa[2]) - Date.UTC(pb[0], pb[1] - 1, pb[2])) / 86400000);
  }
  function md(iso) { const p = iso.split("-"); return (+p[1]) + "/" + (+p[2]); }
  function dateLabel(iso) {
    const p = iso.split("-").map(Number);
    return iso + " (" + WD[new Date(p[0], p[1] - 1, p[2]).getDay()] + ")";
  }
  function ddayText(iso) {
    const n = diffDays(iso, today());
    if (n > 0) return "D-" + n;
    if (n === 0) return "D-DAY";
    return (-n) + "일 지남";
  }
  function ddayChip(iso) {
    const n = diffDays(iso, today());
    if (n > 0) return "D-" + n;
    if (n === 0) return "D-DAY";
    return "D+" + (-n);
  }
  function dateShort(iso) {
    const p = iso.split("-").map(Number);
    return (+p[1]) + "/" + (+p[2]) + "(" + WD[new Date(p[0], p[1] - 1, p[2]).getDay()] + ")";
  }
  function dateSpan(a, b) { return dateShort(a) + "~" + dateShort(b); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function save(k, obj) {
    if (lsSet(k, JSON.stringify(obj))) lastSaved = new Date();
    paintSaved();
    if (k !== "fx27_meta") scheduleSync();
  }
  function readJSON(k) {
    try { const raw = lsGet(k); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }

  function blankNftc() { return { first: null, r3: null, r7: null, r14: null, memo: "" }; }

  function blankBand() {
    const b = { v: 1, weeks: {}, secs: {} };
    BAND_WEEKS.forEach(w => { b.weeks[w.n] = { lec: null, rev: null, test: null }; });
    BAND_SECS.forEach(s => { b.secs[s.id] = { lec: null, rev: null, sum: null, memo: "" }; });
    return b;
  }

  function loadAll() {
    ITEMS.forEach(it => {
      const o = readJSON("nftc_" + it.code);
      const s = blankNftc();
      if (o && typeof o === "object") {
        if (o.first) s.first = String(o.first);
        STAGES.forEach(st => { if (o[st.k]) s[st.k] = String(o[st.k]); });
        if (typeof o.memo === "string") s.memo = o.memo;
      }
      S.nftc[it.code] = s;
    });
    TAPES.forEach(t => {
      const o = readJSON("fx27_tape_" + t.id);
      const s = { done: null, memo: "" };
      if (o && typeof o === "object") {
        if (o.done) s.done = String(o.done);
        if (typeof o.memo === "string") s.memo = o.memo;
      }
      S.tape[t.id] = s;
    });
    CARDS.forEach(c => { S.cards[c.id] = null; S.clozeCards[c.id] = null; S.sub[c.id] = null; });
    const so = readJSON("fx27_sub");
    if (so && typeof so === "object") {
      Object.keys(so).forEach(id => {
        const v = so[id];
        if (!S.sub.hasOwnProperty(id) || !v || typeof v !== "object") return;
        const b = { first: null, r3: null, r7: null, r14: null };
        if (v.first) b.first = String(v.first);
        STAGES.forEach(st => { if (v[st.k]) b[st.k] = String(v[st.k]); });
        S.sub[id] = b;
      });
    }
    const co = readJSON("fx27_cards");
    if (co && typeof co === "object") {
      Object.keys(co).forEach(id => {
        const v = co[id];
        if (!S.cards.hasOwnProperty(id) || !v || typeof v !== "object") return;
        S.cards[id] = {
          nextReview: v.nextReview ? String(v.nextReview) : null,
          interval: Number(v.interval) || 0,
          reps: Number(v.reps) || 0,
          last: v.last ? String(v.last) : null,
          grade: typeof v.grade === "number" ? v.grade : null,
          ease: typeof v.ease === "number" ? Math.min(3.0, Math.max(1.3, v.ease)) : 2.5,
          lapses: Number(v.lapses) || 0,
          relearn: !!v.relearn,
          // 오늘 흔들린 카드(당일 0·1 채점)와 저녁 재확인 완료 날짜 — Gist 동기화로 PC·폰이 함께 본다.
          todayMiss: /^\d{4}-\d{2}-\d{2}$/.test(String(v.todayMiss || "")) ? String(v.todayMiss) : null,
          missDone: /^\d{4}-\d{2}-\d{2}$/.test(String(v.missDone || "")) ? String(v.missDone) : null,
          // 조문별 '!' 약점 마킹은 복습 일정과 별개 값이다 — 다시 불러올 때도 그대로 살린다.
          weakItems: Array.isArray(v.weakItems) ? v.weakItems.map(Number).filter(n => Number.isFinite(n) && n >= 0) : [],
          // 실수 유형 태그(숫자·두문자·단서·순서)도 복습 일정과 별개 — Gist 동기화로 폰·PC가 함께 본다.
          missTags: Array.isArray(v.missTags) ? MISS_TAGS.map(t => t.k).filter(k => v.missTags.indexOf(k) >= 0) : [],
          // FSRS-6 상태 { s, d, last } — 카드를 FSRS-6로 채점했을 때만 생긴다(없으면 null · 기존 기록 그대로).
          fsrs: (v.fsrs && typeof v.fsrs === "object" && Number(v.fsrs.s) > 0 && Number(v.fsrs.d) >= 1 && Number(v.fsrs.d) <= 10)
            ? { s: Number(v.fsrs.s), d: Number(v.fsrs.d), last: /^\d{4}-\d{2}-\d{2}$/.test(String(v.fsrs.last || "")) ? String(v.fsrs.last) : null }
            : null
        };
      });
    }
    const cco = readJSON("fx27_cloze_cards");
    if (cco && typeof cco === "object") {
      Object.keys(cco).forEach(id => {
        const v = cco[id];
        if (!S.clozeCards.hasOwnProperty(id) || !v || typeof v !== "object") return;
        S.clozeCards[id] = {
          nextReview: v.nextReview ? String(v.nextReview) : null,
          interval: Number(v.interval) || 0,
          reps: Number(v.reps) || 0,
          last: v.last ? String(v.last) : null,
          grade: typeof v.grade === "number" ? v.grade : null,
          ease: typeof v.ease === "number" ? Math.min(3.0, Math.max(1.3, v.ease)) : 2.5,
          lapses: Number(v.lapses) || 0,
          relearn: !!v.relearn,
          todayMiss: /^\d{4}-\d{2}-\d{2}$/.test(String(v.todayMiss || "")) ? String(v.todayMiss) : null,
          missDone: /^\d{4}-\d{2}-\d{2}$/.test(String(v.missDone || "")) ? String(v.missDone) : null,
          missTags: Array.isArray(v.missTags) ? MISS_TAGS.map(t => t.k).filter(k => v.missTags.indexOf(k) >= 0) : [],
          fsrs: (v.fsrs && typeof v.fsrs === "object" && Number(v.fsrs.s) > 0 && Number(v.fsrs.d) >= 1 && Number(v.fsrs.d) <= 10)
            ? { s: Number(v.fsrs.s), d: Number(v.fsrs.d), last: /^\d{4}-\d{2}-\d{2}$/.test(String(v.fsrs.last || "")) ? String(v.fsrs.last) : null }
            : null
        };
      });
    }
    SUBJECTS.forEach(sub => {
      const o = readJSON("fx27_exam_" + sub.id);
      const arr = sub.units.map((u, i) => {
        const b = { th: null, pt: null, bl: null, ca: null, memo: "" };
        const v = o && o[i];
        if (v && typeof v === "object") {
          STAGE4.forEach(st => { if (v[st.k]) b[st.k] = String(v[st.k]); });
          if (typeof v.memo === "string") b.memo = v.memo;
        }
        return b;
      });
      S.exam[sub.id] = arr;
    });
    study = loadStudy();
    timer = loadTimer();
    S.band = loadBand();
    // 마일스톤 완료 체크(fx27_milestone_done) — id → 완료 날짜"YYYY-MM-DD"
    S.milestones = {};
    const mo = readJSON(MILESTONE_KEY);
    if (mo && typeof mo === "object") {
      MILESTONES.forEach(m => {
        const v = mo[m.id];
        if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v)) S.milestones[m.id] = v;
        else if (v === true) S.milestones[m.id] = "";
      });
    }
    outline = loadOutline();
    schedPref = loadSchedPref();   // 스케줄러 설정(fx27_sched) — 없으면 FSRS-6 · 0.90 · 섞어 풀기 ON
  }

  // 9주 밴드스터디 — 저장된 값만 덮어쓰고, 없거나 깨진 항목은 빈 칸으로 둔다.
  function loadBand() {
    const b = blankBand();
    const o = readJSON(BAND_KEY);
    if (!o || typeof o !== "object") return b;
    if (o.weeks && typeof o.weeks === "object") {
      Object.keys(b.weeks).forEach(n => {
        const v = o.weeks[n];
        if (!v || typeof v !== "object") return;
        BAND_STAGES.forEach(st => { if (v[st.k]) b.weeks[n][st.k] = String(v[st.k]); });
      });
    }
    if (o.secs && typeof o.secs === "object") {
      Object.keys(b.secs).forEach(id => {
        const v = o.secs[id];
        if (!v || typeof v !== "object") return;
        BAND_SEC_STAGES.forEach(st => { if (v[st.k]) b.secs[id][st.k] = String(v[st.k]); });
        if (typeof v.memo === "string") b.secs[id].memo = v.memo;
      });
    }
    return b;
  }

  // 이미 fx27_meta 로 첫 실행을 마친 기기에도 새 테이프 기본값을 채운다.
  function applyAddedTapes() {
    TAPE_ADDED.forEach(id => {
      if (!TAPE_SEED[id]) return;
      if (lsGet("fx27_tape_" + id) !== null) return;   // 이미 기록이 있으면(해제 포함) 건드리지 않는다
      S.tape[id] = { done: TAPE_SEED[id].done, memo: TAPE_SEED[id].memo };
      save("fx27_tape_" + id, S.tape[id]);
    });
  }

  // 첫 실행에만: 102 1회독(12/4) · 테이프 ep01~ep05 + 노트 완료 상태를 심는다.
  function seed() {
    const meta = readJSON("fx27_meta");
    if (meta && meta.seeded) return;
    if (!lsGet("nftc_102")) {
      S.nftc["102"] = { first: "2026-12-04", r3: null, r7: null, r14: null, memo: "1회독 마무리 단계" };
      save("nftc_102", S.nftc["102"]);
    }
    Object.keys(TAPE_SEED).forEach(id => {
      if (lsGet("fx27_tape_" + id)) return;
      const seedV = TAPE_SEED[id];
      S.tape[id] = { done: seedV.done, memo: seedV.memo };
      save("fx27_tape_" + id, S.tape[id]);
    });
    save("fx27_meta", { seeded: true, v: 1, seededAt: today() });
  }

  /* ================= 2.5 공부시간 (초시계 · 일별 체크) =================
     일별 기록은 fx27_study 로 저장해 Gist·JSON에 함께 실린다.
     실행 중인 초시계(fx27_timer)는 그 기계에서만 도는 값이라 동기화하지 않는다. */

  const STUDY_KEY = "fx27_study";
  const TIMER_KEY = "fx27_timer";
  const STUDY_DAY_MIN = 60000;          // 이만큼 하면 '공부한 날'로 셉니다 (1분)
  const STUDY_DAY_CAP = 86400000;       // 하루 기록 상한 (24시간)
  const STUDY_BIG_SAVE = 6 * 3600000;   // 6시간 넘게 켜 둔 채 저장하면 한 번 더 확인

  let study = blankStudy();
  let timer = blankTimer();
  let timerResetArmed = false;
  let timerBigArmed = false;
  let tlIso = studyToday();     // 하루 타임라인이 보여 주는 날짜
  let dayView = "14";           // 기록 보기: 14(최근 14일) | month(월별) | all(전체)
  let dayMonth = "";            // 월별 보기에서 고른 달 ('YYYY-MM')
  let tlDelArmed = 0;           // 세션 삭제 두 번 누르기용 (세션 시작 시각)
  let tlAddOpen = false;        // 하루 타임라인의 '세션 추가' 입력칸을 펼쳤는지
  let tlAddS = "";              // 입력 중인 시작 시각 HH:MM
  let tlAddE = "";              // 입력 중인 종료 시각 HH:MM
  const CARD_LOG_CAP = 500;     // 카드 평가 로그 상한 (시각·점수만)

  function blankStudy() { return { v: 1, days: {}, goalMin: 120, sessions: {}, cardLogs: [] }; }
  function blankTimer() {
    return { running: false, startedAt: 0, accumulatedMs: 0, sessionStartAt: 0, pausedAt: 0, pauses: [] };
  }

  // 일시정지 구간 [시작, 끝] — 앞뒤가 뒤집히거나 0인 구간은 버립니다.
  function cleanPauses(arr) {
    const out = [];
    if (!Array.isArray(arr)) return out;
    arr.forEach(q => {
      if (!Array.isArray(q) || q.length < 2) return;
      const a = Math.round(Number(q[0])), b = Math.round(Number(q[1]));
      if (!isFinite(a) || !isFinite(b) || a <= 0 || b <= a) return;
      out.push([a, b]);
    });
    out.sort((x, y) => x[0] - y[0]);
    return out.slice(-200);
  }

  // 세션 배열 검증 · 정렬 — 없거나 깨져 있어도 조용히 건너뜁니다.
  function cleanSessions(src) {
    const out = {};
    if (!src || typeof src !== "object") return out;
    Object.keys(src).forEach(k => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !Array.isArray(src[k])) return;
      const list = [];
      src[k].forEach(o => {
        if (!o || typeof o !== "object") return;
        const s = Math.round(Number(o.s)), e = Math.round(Number(o.e));
        if (!isFinite(s) || !isFinite(e) || e <= s || s <= 0) return;
        let ms = Math.round(Number(o.ms));
        if (!isFinite(ms) || ms < 0) ms = 0;
        const p = cleanPauses(o.p).filter(q => q[0] < e).map(q => [q[0], Math.min(q[1], e)]);
        list.push({ s: s, e: e, ms: Math.min(ms, e - s), p: p });
      });
      list.sort((a, b) => a.s - b.s);
      if (list.length) out[k] = list.slice(-200);
    });
    return out;
  }

  function cleanCardLogs(src) {
    const out = [];
    if (!Array.isArray(src)) return out;
    src.forEach(o => {
      if (!o || typeof o !== "object") return;
      const t = Math.round(Number(o.t)), g = Math.round(Number(o.g));
      if (!isFinite(t) || t <= 0 || t > Date.now() + 60000) return;
      if (!(g >= 0 && g <= 3)) return;
      out.push({ t: t, g: g });
    });
    out.sort((a, b) => a.t - b.t);
    return out.slice(-CARD_LOG_CAP);
  }

  function loadStudy() {
    const o = readJSON(STUDY_KEY);
    const s = blankStudy();
    if (!o || typeof o !== "object") return s;
    if (o.days && typeof o.days === "object") {
      Object.keys(o.days).forEach(k => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return;
        const v = Math.round(Number(o.days[k]));
        if (isFinite(v) && v > 0) s.days[k] = Math.min(STUDY_DAY_CAP, v);
      });
    }
    const g = Math.round(Number(o.goalMin));
    if (isFinite(g) && g >= 0 && g <= 1440) s.goalMin = g;
    s.sessions = cleanSessions(o.sessions);
    s.cardLogs = cleanCardLogs(o.cardLogs);
    return s;
  }
  function saveStudyState() { save(STUDY_KEY, study); }

  // 암기카드 평가 시각·점수만 남깁니다 (카드 원문·개인정보 없음).
  function logCardGrade(g) {
    if (!Array.isArray(study.cardLogs)) study.cardLogs = [];
    const v = Math.max(0, Math.min(3, Math.round(Number(g) || 0)));
    study.cardLogs.push({ t: Date.now(), g: v });
    if (study.cardLogs.length > CARD_LOG_CAP) study.cardLogs = study.cardLogs.slice(-CARD_LOG_CAP);
    saveStudyState();
  }

  function loadTimer() {
    const o = readJSON(TIMER_KEY);
    const t = blankTimer();
    if (!o || typeof o !== "object") return t;
    t.accumulatedMs = Math.max(0, Math.round(Number(o.accumulatedMs)) || 0);
    t.startedAt = Math.max(0, Math.round(Number(o.startedAt)) || 0);
    t.sessionStartAt = Math.max(0, Math.round(Number(o.sessionStartAt)) || 0);
    t.pausedAt = Math.max(0, Math.round(Number(o.pausedAt)) || 0);
    t.pauses = cleanPauses(o.pauses);
    // 기기 시계가 앞뒤로 바뀌어 시작점이 미래면 측정 중으로 보지 않는다.
    if (t.sessionStartAt > Date.now() + 60000) t.sessionStartAt = 0;
    if (t.pausedAt > Date.now() + 60000) t.pausedAt = 0;
    t.running = !!o.running && t.startedAt > 0 && t.startedAt <= Date.now() + 60000;
    if (!t.running) t.startedAt = 0;
    if (t.running) t.pausedAt = 0;
    return t;
  }
  function saveTimerState() { lsSet(TIMER_KEY, JSON.stringify(timer)); }

  function timerElapsed() {
    if (!timer.running) return Math.max(0, timer.accumulatedMs);
    return Math.max(0, timer.accumulatedMs + (Date.now() - timer.startedAt));
  }

  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function fmtHMS(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    return pad2(Math.floor(s / 3600)) + ":" + pad2(Math.floor((s % 3600) / 60)) + ":" + pad2(s % 60);
  }
  function fmtDur(ms) {
    if (!ms || ms <= 0) return "0분";
    const m = Math.round(ms / 60000);
    if (m === 0) return "1분 미만";
    if (m < 60) return m + "분";
    const h = Math.floor(m / 60), r = m % 60;
    return h + "시간" + (r ? " " + r + "분" : "");
  }
  function fmtHM(ms) {
    if (!ms) return "–";
    const m = Math.round(ms / 60000);
    return Math.floor(m / 60) + ":" + pad2(m % 60);
  }
  function fmtMinShort(ms) {
    const m = Math.round((ms || 0) / 60000);
    if (m <= 0) return "0분";
    if (m < 600) return m + "분";
    return Math.floor(m / 60) + "시간+";
  }

  function studyMs(iso) { return (study.days && study.days[iso]) || 0; }
  // 그 날 세션(타임라인)에 남은 시간의 합 — days 와 다를 수 있다.
  function daySessionMs(iso) {
    const list = (study.sessions && study.sessions[iso]) || [];
    if (!Array.isArray(list)) return 0;
    return list.reduce((a, s) => a + Math.max(0, Math.round(Number(s && s.ms)) || 0), 0);
  }
  // 타임라인에 그려지지 않은 기록(직접 입력 · 하루 타임라인이 없던 예전 버전 저장분).
  function dayOffTimelineMs(iso) {
    return Math.max(0, studyMs(iso) - daySessionMs(iso));
  }
  function setStudyMs(iso, ms) {
    const v = Math.max(0, Math.min(STUDY_DAY_CAP, Math.round(Number(ms) || 0)));
    if (v > 0) study.days[iso] = v;
    else delete study.days[iso];
  }
  function studyRangeTotal(fromIso, toIso) {
    let total = 0, d = fromIso;
    for (let i = 0; i < 400 && d <= toIso; i++) { total += studyMs(d); d = addDays(d, 1); }
    return total;
  }
  function weekStartIso(iso) {
    const p = iso.split("-").map(Number);
    const d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));   // 월요일
    return isoOf(d);
  }
  function studyStreak() {
    const hit = iso => studyMs(iso) >= STUDY_DAY_MIN;
    let d = studyToday();
    if (!hit(d)) d = addDays(d, -1);   // 오늘 아직 안 했으면 어제까지의 연속
    let n = 0;
    while (hit(d) && n < 3660) { n++; d = addDays(d, -1); }
    return n;
  }
  function studyStats() {
    const t = studyToday();
    let total = 0, studied = 0;
    Object.keys(study.days).forEach(k => {
      total += study.days[k];
      if (study.days[k] >= STUDY_DAY_MIN) studied++;
    });
    const from30 = addDays(t, -29);
    let sum30 = 0, n30 = 0;
    for (let i = 0; i < 30; i++) {
      const v = studyMs(addDays(from30, i));
      if (v > 0) { sum30 += v; n30++; }
    }
    return {
      todaySaved: studyMs(t),
      todayLive: studyMs(t) + timerElapsed(),
      total: total,
      week: studyRangeTotal(weekStartIso(t), t),
      month: studyRangeTotal(t.slice(0, 8) + "01", t),
      studied: studied,
      streak: studyStreak(),
      avg30: n30 ? Math.round(sum30 / n30) : 0,
      days30: n30
    };
  }

  function toggleTimer() {
    timerBigArmed = false;
    if (timer.running) {
      const ms = timerElapsed();
      const now = Date.now();
      timer.accumulatedMs = ms;
      timer.startedAt = 0;
      timer.pausedAt = now;          // 휴식 시작 시각
      timer.running = false;
      saveTimerState();
      toast("일시정지 · " + fmtDur(ms) + " — 기록 저장을 누르면 오늘에 더해집니다");
    } else {
      const now = Date.now();
      // 예전 형식(세션 시작점 없음)으로 저장된 타이머도 이어서 잴 수 있게 합니다.
      if (!timer.sessionStartAt) timer.sessionStartAt = now - timer.accumulatedMs;
      if (timer.pausedAt > 0 && now > timer.pausedAt) {
        timer.pauses = cleanPauses(timer.pauses.concat([[timer.pausedAt, now]]));
      }
      timer.pausedAt = 0;
      timer.startedAt = now;
      timer.running = true;
      saveTimerState();
      toast(timer.accumulatedMs > 0 ? "이어서 잽니다 (" + fmtHMS(timer.accumulatedMs) + "부터)" : "공부시간 측정을 시작했습니다");
      fhActPlay("fight");          // 타이머 시작 — 오리가 기합 점프
    }
    paintTimer();
    if (view === "study") paintTimeline();   // 진행 중 막대 · 휴식 상태 다시 그리기
  }

  function resetTimer() {
    if (timer.running) { toast("먼저 일시정지하세요."); return; }
    if (timerElapsed() <= 0) { toast("초기화할 시간이 없습니다."); return; }
    if (!timerResetArmed) {
      timerResetArmed = true;
      paintTimer();
      toast("잰 시간 " + fmtDur(timerElapsed()) + "을 버리려면 한 번 더 누르세요");
      setTimeout(function () { timerResetArmed = false; paintTimer(); }, 4000);
      return;
    }
    timerResetArmed = false;
    timer = blankTimer();
    saveTimerState();
    paintTimer();
    if (view === "study") paintTimeline();
    toast("초시계를 초기화했습니다 · 오늘 기록은 그대로입니다");
  }

  // 세션 하나를 그 날 타임라인 기록에 추가합니다.
  function recordSession(iso, ses) {
    if (!study.sessions || typeof study.sessions !== "object") study.sessions = {};
    const end = Math.round(ses.e);
    const start = Math.round(ses.s);
    if (!isFinite(start) || !isFinite(end) || end <= start) return;
    const pauses = cleanPauses(ses.p)
      .filter(q => q[0] < end)
      .map(q => [q[0], Math.min(q[1], end)]);
    const arr = Array.isArray(study.sessions[iso]) ? study.sessions[iso].slice() : [];
    arr.push({ s: start, e: end, ms: Math.max(0, Math.min(Math.round(Number(ses.ms) || 0), end - start)), p: pauses });
    arr.sort((a, b) => a.s - b.s);
    study.sessions[iso] = arr.slice(-200);
  }

  function saveTimerToDay() {
    const ms = timerElapsed();
    if (ms < 1000) { toast("먼저 타이머를 시작하세요."); return; }
    if (ms > STUDY_BIG_SAVE && !timerBigArmed) {
      timerBigArmed = true;
      paintTimer();
      toast(fmtDur(ms) + "을 오늘에 저장할까요? 한 번 더 누르면 저장합니다");
      setTimeout(function () { timerBigArmed = false; paintTimer(); }, 6000);
      return;
    }
    timerBigArmed = false;
    const now = Date.now();
    const iso = studyToday();   // 새벽 3시 전에 저장하면 전날(밤) 기록으로 붙는다
    const before = studyMs(iso);
    setStudyMs(iso, before + ms);
    const added = studyMs(iso) - before;
    // 일시정지 상태로 저장하면 마지막 일시정지 시점에서 세션이 끝난 것으로 봅니다.
    const endAt = timer.running ? now : (timer.pausedAt || now);
    // 세션 시작점이 없거나(예전 형식) 종료점보다 뒤면(기기 시계 변경) 세션을 통째로 잃지 않게 되돌려 잡는다.
    // 여기서 걸러지지 않으면 days 만 늘고 sessions 는 비어서 하루 합계와 타임라인이 어긋난다.
    let startAt = Math.round(Number(timer.sessionStartAt) || 0);
    if (!(startAt > 0) || startAt >= endAt) startAt = Math.max(1, endAt - added);
    recordSession(iso, { s: startAt, e: endAt, ms: added, p: timer.pauses });
    timer = blankTimer();
    saveTimerState();
    saveStudyState();
    refreshStudyUI();
    toast("오늘 공부 +" + fmtDur(added) + " · 오늘 합계 " + fmtDur(studyMs(iso)));
    fhActPlay("cheer");            // 기록 저장 완료 — 한 세션 마무리 축하
  }

  function refreshStudyUI() {
    renderChrome();
    if (view === "study") renderStudy();
    else if (view === "overview") renderOverview();
    paintTimer();
  }

  /* ---------- 직접 입력 · 목표 ---------- */
  function studyFormIso() {
    const el = $("#stDate");
    let v = el && el.value ? el.value : studyToday();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || v > studyToday()) v = studyToday();
    return v;
  }
  function studyFormMinutes() {
    const el = $("#stMin");
    const n = el ? Number(el.value) : NaN;
    if (!isFinite(n) || n < 0) return null;
    return Math.min(1440, Math.round(n));
  }
  function updateStudyCur() {
    const el = $("#stCur");
    if (!el) return;
    const iso = studyFormIso();
    el.textContent = iso + " · " + (studyMs(iso) ? fmtDur(studyMs(iso)) : "기록 없음");
  }
  function applyStudyForm(mode) {
    const iso = studyFormIso();
    const min = studyFormMinutes();
    if (min === null) { toast("분을 숫자로 입력하세요."); return; }
    if (mode === "add" && min <= 0) { toast("추가할 분을 입력하세요."); return; }
    if (mode === "add") setStudyMs(iso, studyMs(iso) + min * 60000);
    else setStudyMs(iso, mode === "set" ? min * 60000 : 0);
    // 지우기는 그 날 기록 전체를 지우는 것이므로 타임라인 세션도 함께 지운다.
    // (남겨 두면 세션 도형은 그대로인데 합계만 0이 되어 두 숫자가 어긋난다)
    if (mode === "clear" && study.sessions) delete study.sessions[iso];
    saveStudyState();
    renderStudy();
    const d = $("#stDate"); if (d) d.value = iso;
    updateStudyCur();
    renderChrome();
    paintTimer();
    const off = dayOffTimelineMs(iso);
    toast(mode === "clear"
      ? iso + " 기록과 타임라인 세션을 지웠습니다"
      : iso + " · " + fmtDur(studyMs(iso)) +
        (mode === "add" ? " (" + min + "분 더함)" : "으로 맞췄습니다") +
        (off >= 60000 ? " · 타임라인 밖 " + fmtDur(off) : ""));
  }
  function saveStudyGoal() {
    const el = $("#stGoal");
    const n = el ? Number(el.value) : NaN;
    if (!isFinite(n) || n < 0) { toast("목표를 분 단위 숫자로 입력하세요."); return; }
    study.goalMin = Math.min(1440, Math.round(n));
    saveStudyState();
    renderStudy();
    renderChrome();
    paintTimer();
    toast(study.goalMin ? "하루 목표를 " + fmtDur(study.goalMin * 60000) + "로 저장했습니다" : "하루 목표를 끄고 기록만 셉니다");
  }
  function focusStudyEdit(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return;
    tlIso = iso <= studyToday() ? iso : studyToday();
    tlDelArmed = 0;
    paintTimeline();
    const d = $("#stDate"), m = $("#stMin");
    if (d) d.value = iso;
    if (m) m.value = Math.max(0, Math.round(studyMs(iso) / 60000));
    updateStudyCur();
    const form = $("#studyForm");
    if (form && form.scrollIntoView) form.scrollIntoView({ behavior: "smooth", block: "center" });
    if (m) setTimeout(function () { try { m.focus(); m.select(); } catch (e) { } }, 200);
    toast(iso + " 기록을 고칩니다 (" + (studyMs(iso) ? fmtDur(studyMs(iso)) : "기록 없음") + ")");
  }

  /* ---------- 화면 다시 그리기 ---------- */
  function paintTimer() {
    const el = timerElapsed();
    const running = timer.running;
    const live = studyMs(studyToday()) + el;
    const goal = (study.goalMin || 0) * 60000;

    $$("[data-timer='hms']").forEach(n => { const v = fmtHMS(el); if (n.textContent !== v) n.textContent = v; });
    $$("[data-timer='today']").forEach(n => { const v = fmtDur(live); if (n.textContent !== v) n.textContent = v; });
    $$("[data-timer='savedToday']").forEach(n => { const v = fmtDur(studyMs(studyToday())); if (n.textContent !== v) n.textContent = v; });
    $$("[data-timer='stateText']").forEach(n => {
      const v = running ? "측정 중" : el > 0 ? "일시정지" : "대기 중";
      if (n.textContent !== v) n.textContent = v;
    });
    $$("[data-timer='stateDot']").forEach(n => {
      n.classList.toggle("on", running);
      n.classList.toggle("paused", !running && el > 0);
    });
    $$("[data-tb='toggle']").forEach(b => {
      const label = running ? "⏸ 일시정지" : el > 0 ? "▶ 계속" : "▶ 시작";
      if (b.textContent !== label) b.textContent = label;
      b.classList.toggle("primary", !running);
    });
    $$("[data-tb='save']").forEach(b => {
      b.hidden = el <= 0;
      const label = timerBigArmed ? "정말 저장 (한 번 더)" : "기록 저장";
      if (b.textContent !== label) b.textContent = label;
    });
    $$("[data-tb='reset']").forEach(b => {
      b.hidden = running || el <= 0;
      const label = timerResetArmed ? "정말 버리기" : "초기화";
      if (b.textContent !== label) b.textContent = label;
      b.disabled = running;
    });
    $$("[data-study='goalbar']").forEach(n => {
      n.style.width = (goal > 0 ? Math.min(100, Math.round(live / goal * 100)) : 0) + "%";
    });
    $$("[data-study='goaltxt']").forEach(n => {
      const v = goal > 0
        ? fmtDur(live) + " / " + fmtDur(goal) + " · " + Math.round(live / goal * 100) + "%"
        : "하루 목표를 정하면 달성률이 보입니다";
      if (n.textContent !== v) n.textContent = v;
    });
    const nb = $("#navStudy");
    if (nb) { const v = fmtMinShort(live); if (nb.textContent !== v) nb.textContent = v; }
    if (view === "study") paintTimelineLive();
    if (view === "study") paintFirehouse();
    paintTimerPill();
  }

  function paintTimerPill() {
    const pill = $("#timerPill");
    if (!pill) return;
    const el = timerElapsed();
    const show = (timer.running || el > 0) && view !== "overview" && view !== "study";
    pill.hidden = !show;
    if (!show) return;
    const b = $("#tpElapsed");
    if (b) { const v = fmtHMS(el); if (b.textContent !== v) b.textContent = v; }
    const tg = $("#tpToggle");
    if (tg) { const l = timer.running ? "⏸" : "▶"; if (tg.textContent !== l) tg.textContent = l; }
    const main = $("#tpMain");
    if (main) main.classList.toggle("paused", !timer.running);
    paintTpDuck();
  }

  // 플로팅 타이머 위 미니 오리 — #study 카드와 같은 단계(Lv)·컨디션을 그대로 따른다.
  // 단계나 컨디션이 바뀔 때만 이미지를 갈아 끼운다(매초 다시 받지 않는다).
  function paintTpDuck() {
    const duck = $("#tpDuck");
    if (!duck) return;
    const idx = fhLevelIdx(fhTotalMs());
    const td = fhToday();
    const lv = FH_LEVELS[idx];
    const m = FH_MODES[td.mode];
    const img = duck.querySelector("[data-tp='img']");
    const src = fhImgSrc(idx, td.mode);
    if (img && img.getAttribute("src") !== src) img.setAttribute("src", src);
    const imgB = duck.querySelector("[data-tp='imgb']");
    const srcB = fhImgSrc(idx, td.mode, true);
    if (imgB && imgB.getAttribute("src") !== srcB) imgB.setAttribute("src", srcB);
    const imgW = duck.querySelector("[data-tp='imgw']");
    const srcW = fhImgSrc(idx, "warm");
    if (imgW && imgW.getAttribute("src") !== srcW) imgW.setAttribute("src", srcW);
    if (duck.dataset.mode !== td.mode) { duck.dataset.mode = td.mode; duckBlinkLoop(); }
    if (duck.dataset.lv !== String(lv.lv)) duck.dataset.lv = String(lv.lv);
    // 조수(병아리) — 알약 오리도 Lv.8~14 는 그림과 따로 얹어 카드와 같은 모습을 유지한다.
    const ch = duck.querySelector("[data-tp='chick']");
    if (ch) {
      const on = fhChickMode(idx, true) === "join";
      const src = FH_CHICK.img + ".png" + FH_CHICK.v;
      if (on && ch.getAttribute("src") !== src) ch.setAttribute("src", src);
      if (ch.hidden === on) ch.hidden = !on;
    }
    if (img) {
      const alt = "Lv." + lv.lv + " " + lv.rank + " · " + m.alt;
      if (img.alt !== alt) img.alt = alt;
    }
  }

  /* ---------- 🦆 2프레임 도트 — 눈 깜빡임 타이머 ---------- */
  // A 프레임을 유지하다가 2.2~2.8초 사이의 불규칙한 간격으로 B(눈 감은 컷)를 180~240ms 동안 보여 주고,
  // 가끔(30%) 두 번 깜빡인다. 두 장은 DOM 에 겹쳐 있어 전환은 opacity 만 바뀔 뿐 —
  // 새로 받아 오는 이미지가 없어 깜빡임(flicker)이 없다.
  // 졸음 모드는 CSS 가 A↔B 를 1.2초씩 천천히 교대하므로 타이머는 쉬고,
  // prefers-reduced-motion 이면 B 를 아예 쓰지 않는다(A 고정).
  const DUCK_RM = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  let duckBlinkT = 0, duckBlinkSubs = [];
  function duckReduced() { return !!(DUCK_RM && DUCK_RM.matches); }
  function duckFrameB(on) {
    const c = document.querySelector("[data-fh='card']");
    if (c) c.classList.toggle("is-blink", on);
    const p = $("#tpDuck");
    if (p) p.classList.toggle("is-blink", on);
  }
  function duckModeNow() {
    const c = document.querySelector("[data-fh='card']");
    if (c) return c.dataset.mode || "";
    const p = $("#tpDuck");
    return p ? (p.dataset.mode || "") : "";
  }
  function duckBlinkReset() {
    clearTimeout(duckBlinkT);
    duckBlinkSubs.forEach(clearTimeout);
    duckBlinkSubs = [];
  }
  function duckBlinkLoop() {
    duckBlinkReset();
    duckFrameB(false);
    if (duckReduced() || document.hidden || duckModeNow() === "sleep") return;
    duckBlinkT = setTimeout(function () {
      const hold = 180 + Math.random() * 60;   // 눈 감고 있는 시간
      duckFrameB(true);
      if (Math.random() < 0.3) {               // 더블 깜빡임
        const cut = Math.round(hold * 0.55);
        duckBlinkSubs.push(setTimeout(function () { duckFrameB(false); }, cut));
        duckBlinkSubs.push(setTimeout(function () { duckFrameB(true); }, cut + 90));
        duckBlinkSubs.push(setTimeout(function () { duckFrameB(false); duckBlinkLoop(); }, cut + 90 + hold));
      } else {
        duckBlinkSubs.push(setTimeout(function () { duckFrameB(false); duckBlinkLoop(); }, hold));
      }
    }, 2200 + Math.random() * 600);
  }

  /* ---------- 5.1b3 🦆 행동 액션 — 터치 반응 · 공부 이벤트 (2026-12-16) ----------
     · 액션은 순수 시각 반응이다. 공부 시간·레벨·저장값은 하나도 건드리지 않는다(무조작 성장 원칙).
     · 상태는 호스트(#view-study · #tpDuck)의 data-duck-live 에만 둔다 —
       카드가 컨디션 때문에 다시 그려져도 액션이 끊기지 않는다.
     · 소품은 assets/pixel/act/ 의 행동 전용 도트 컷(날개 위/아래 · 땀 · 별 · 하트 · ! · ?). */
  // 2026-12-17 — 터치 순환에서 박수(clap)를 빼고 조수 빼꼼(peek)으로 대체. 만세(cheer)는 하트만 남긴다.
  const FH_ACT_MS = { tilt: 1150, cheer: 1250, peek: 2600, wow: 1500, fight: 1400, fanfare: 1800, evolve: 2300 };
  const FH_ACT_TAPS = ["tilt", "cheer", "peek"];
  const fhActT = {};
  let fhTapIdx = 0, fhTapAt = 0, fhCelebrateAt = 0, fhSeenLv = null, fhLvUpPending = false;

  function fhHosts() { return [$("#view-study"), $("#tpDuck")].filter(Boolean); }
  function fhHostMode(h) {
    if (!h) return "";
    if (h.id === "tpDuck") return h.dataset.mode || "";
    const c = h.querySelector("[data-fh='card']");
    return c ? (c.dataset.mode || "") : "";
  }
  // 액션 한 번 — opts.host 를 주면 그 호스트만, 없으면 카드·미니 오리 둘 다
  function fhActPlay(act, opts) {
    if (!act || !Object.prototype.hasOwnProperty.call(FH_ACT_MS, act)) return;
    const ms = (opts && opts.ms) || FH_ACT_MS[act];
    const hosts = (opts && opts.host) ? [opts.host] : fhHosts();
    hosts.forEach(function (h) {
      if (!h) return;
      const k = h.id || (h.className + "");
      const asleep = fhHostMode(h) === "sleep";
      if (fhActT[k]) clearTimeout(fhActT[k]);
      h.setAttribute("data-duck-live", act);
      if (act === "wow" && asleep) {
        h.setAttribute("data-duck-woke", "");
        if (h.id === "view-study") fhCondWake(true);
      } else if (act !== "wow") {
        h.removeAttribute("data-duck-woke");
      }
      fhActT[k] = setTimeout(function () {
        h.removeAttribute("data-duck-live");
        if (act === "wow" && asleep) {
          // 깜짝 깬 여운 — 3.5초는 깨어 있다가 다시 졸음 컷으로 돌아간다
          fhActT[k] = setTimeout(function () {
            h.removeAttribute("data-duck-woke");
            if (h.id === "view-study") fhCondWake(false);
            fhActT[k] = 0;
            duckBlinkLoop();
          }, 3500);
        } else {
          fhActT[k] = 0;
        }
        duckBlinkLoop();
      }, ms);
    });
    if (!(opts && opts.host) || opts.host.id === "view-study") fhSayFlash(act);   // 오리 한마디도 같이
  }
  // 졸음 컨디션 배지 — 깜짝 깼을 때만 잡시 문구를 바꿔 준다(카드가 다시 그려지면 어차피 원래대로).
  function fhCondWake(on) {
    const card = document.querySelector('[data-fh="card"]');
    const el = card && card.querySelector('[data-fh="cond"]');
    if (!el) return;
    if (on) {
      el.innerHTML = '<span class="fh-ci" aria-hidden="true">😳</span>깜짝 깨어남 · 다시 졸려 합니다';
    } else {
      const td = fhToday();
      const m = FH_MODES[td.mode];
      el.innerHTML = '<span class="fh-ci" aria-hidden="true">' + m.icon + '</span>' + esc(m.text);
    }
  }
  // 카드 오리를 톡 — 졸음이면 깜짝(!), 아니면 갸우뚱 → 만세 → 조수 빼꼼을 돌아가며
  function duckTap() {
    const now = Date.now();
    if (now - fhTapAt < 180) return;
    fhTapAt = now;
    if (fhHostMode($("#view-study")) === "sleep") { fhActPlay("wow"); return; }
    fhActPlay(FH_ACT_TAPS[fhTapIdx++ % FH_ACT_TAPS.length]);
  }
  // 완벽 · 레슨 완주 같은 축하 — 미니 오리는 바로, #study 카드는 돌아왔을 때 한 번 더(30초 안)
  function fhCelebrate(isBig) {
    fhCelebrateAt = Date.now();
    fhActPlay(isBig ? "evolve" : "fanfare");
  }
  function fhCelebrateEcho() {
    if (!fhCelebrateAt || Date.now() - fhCelebrateAt > 30000) return;
    fhCelebrateAt = 0;
    fhActPlay("fanfare", { host: $("#view-study") });
  }
  // 레벨업 감지 — 누적 순공부가 늘어 새 단계로 올라갔을 때만 진화 축하
  function fhCheckLv(lv) {
    if (fhSeenLv === null) { fhSeenLv = lv; return; }
    if (lv > fhSeenLv) fhLvUpPending = true;
    fhSeenLv = lv;
  }
  // 액션 소품 레이어 — 카드(.fh-act)·미니 오리(.tp-act)가 같은 마크업을 쓴다.
  // (날개 위/아래 · 땀 · ! · ? · 하트 2 · 별 5) — 실제로는 data-duck-live 에 맞는 것만 보인다.
  // 날개는 기합·팡파르·진화에만 쓰고, 만세(cheer)는 하트만 보여 준다. 빼꼼(peek)은 조수 레이어(.fh-chickw)가 맡는다.
  function fhActHtml(cls) {
    return '<span class="' + cls + ' duckfx" aria-hidden="true">' +
      '<i class="fa w wl up"></i><i class="fa w wl dn"></i>' +
      '<i class="fa w wr up"></i><i class="fa w wr dn"></i>' +
      '<i class="fa sweat"></i><i class="fa bang"></i><i class="fa ques"></i>' +
      '<i class="fa heart h1"></i><i class="fa heart h2"></i>' +
      '<i class="fa star s1"></i><i class="fa star s2"></i><i class="fa star s3"></i>' +
      '<i class="fa star s4"></i><i class="fa star s5"></i>' +
      '</span>';
  }

  /* ================= 3. 계산 ================= */

  function nftcDoneItems() { return ITEMS.filter(it => S.nftc[it.code].first).length; }
  // 단원 1회독을 마쳤으면 주제 수 전부, 아직이라도 세부 주제를 일부 체크했으면 그 비율만큼 즉시 반영한다.
  function nftcDoneTopics() {
    return ITEMS.reduce((a, it) => {
      if (S.nftc[it.code] && S.nftc[it.code].first) return a + it.n;
      const total = subCardsOf(it.code).length;
      const done = subDone(it.code);
      if (total > 0 && done > 0) return a + Math.min(it.n, Math.round(done / total * it.n));
      return a;
    }, 0);
  }

  function dueOf(code, days) {
    const s = S.nftc[code];
    return s.first ? addDays(s.first, days) : null;
  }
  function cardsByCode(code) { return CARDS.filter(c => c.code === code && c.kind !== "num"); }
  function dueCardsByCode(code) { return cardsByCode(code).filter(c => cardDue(c, S.cards)); }
  // 2026-12-15 — +3/+7/+14일 단원 체크가 사라져 '오늘 복습'은 카드 연동 기준으로만 판단한다.
  // 1회독을 아직 체크하지 않았거나 카드가 없는 단원은 오늘 복습에 올리지 않는다.
  function needsReview(code) {
    if (!S.nftc[code] || !S.nftc[code].first) return false;
    const linked = cardsByCode(code);
    return linked.some(c => cardDue(c, S.cards));
  }
  function reviewCodes() { return ITEMS.filter(it => needsReview(it.code)); }
  function topicsDueReview() { return reviewCodes().reduce((a, it) => a + it.n, 0); }

  function tapeDoneCount() { return TAPES.filter(t => S.tape[t.id].done).length; }
  function nextTape() {
    for (let i = 0; i < TAPES.length; i++) {
      const t = TAPES[i];
      if (!t.alt && !S.tape[t.id].done) return t;
    }
    return null;
  }
  function nextNftc() { return ITEMS.find(it => !S.nftc[it.code].first) || null; }

  function examProgress(sub) {
    const arr = S.exam[sub.id];
    let done = 0;
    arr.forEach(u => STAGE4.forEach(st => { if (u[st.k]) done++; }));
    const total = arr.length * STAGE4.length;
    return { done, total, pct: total ? Math.round(done / total * 100) : 0 };
  }
  function examPct(kind) {
    let done = 0, total = 0;
    SUBJECTS.filter(s => s.exam === kind).forEach(s => { const p = examProgress(s); done += p.done; total += p.total; });
    return { done, total, pct: total ? Math.round(done / total * 100) : 0 };
  }
  function weakestSubject(kind) {
    let best = null;
    SUBJECTS.filter(s => s.exam === kind).forEach(s => {
      const p = examProgress(s);
      if (!best || p.pct < best.pct) best = { sub: s, pct: p.pct };
    });
    return best;
  }

  /* ================= 4. 화면 상태 ================= */
  const TITLES = {
    overview: ["전체 대시보드", "2027년 제27회 소방시설관리사 — 오늘 할 것부터."],
    map: ["🧭 합격 지도", "2027 합격 마스터 지도 — 1/1 → 9/4 전략 상황실 · 3단계 로드맵 · 기출 구조 · 1차 4과목 · 6대 덩어리 · 오늘 루틴"],
    study: ["공부 기록", "초시계로 잰 공부시간을 매일 쌓고, 최근 14일·월별·전체·8주 단위로 확인합니다"],
    nftc: ["NFTC 암기 진도", "34개 NFTC · 179개 주제 · 1회독 체크 + 암기카드 복습 연동"],
    cards: ["암기카드", CARDS.length + "장 · 질문 → 두문자 힌트 → 정본 조문 · 1·3·7·14일 망각곡선"],
    outline: ["🦴 설비 뼈대 인출", "설비명만 보고 설치기준 목차 전체를 백지로 떠올린 뒤 정본 목차와 자동 대조합니다"],
    game: ["🎮 두문자 퍼즐 · 수치·OX 타임어택 · 🚨 현장 점검", "선택한 단원 전체를 한 번씩(📋 순서대로 · 🔀 랜덤) — 두문자 순서 조립 · 제목↔두문자 4쌍씩 연속 · ⚡정답마다 +4초 수치·OX · 🚨현장 점검"],
    drill: ["🦉 소방링고 · 조문 집중 훈련", "조문 1개를 ① 워밍업 → ② 핵심어 빈칸 → ③ 어구 블록 조립 3단계로 — 조문 전체를 문장별로, 틀린 단계는 레슨 끝에서 다시"],
    exam: ["시험·과목 관리", "2027 개편 기준 1차 4과목 · 2차 2과목 체크리스트"],
    law: ["⚖️ 법령 지도", "소방 관계법령 21개 별표·별지 한눈에 — 4단 계층 · 통암기 6 · 기출 비중 · 보고 흐름 · law.go.kr 원문 링크"],
    mech: ["💧 소방기계 강의 · Ch01 유체이론", "BURNING UP 1차 2과목 소방기계 점검실무 8~27쪽 — 1타 강사 시점 4단원 웹 강의 + 교재 오타 5곳 + 01~30번 해법 연결표(정답 접힘)"],
    kit: ["암기테이프 · 주의노트 · 백업", "출퇴근 41편 + 자필노트, 정본 함정, JSON 백업"]
  };
  let view = "overview";
  let kitTab = "tape";
  let cardFilter = "today";
  let missTagFilter = null;      // 실수 유형 필터 키(num·mnem·clue·order) — null이면 전체
  let showFutureCards = false;   // true면 미래 복습일 카드도 덱에 포함
  let clozeMode = false;         // true면 일반 암기카드도 빈칸 퀴즈 모드로 출제
  let recallDrafts = {};         // 카드별 세션 내 백지 인출 메모
  let recallMemoHeight = (function () {
    try {
      const v = parseInt(localStorage.getItem("fx27_recall_h") || "", 10);
      return v >= 48 && v <= 800 ? v : 0;
    } catch (e) { return 0; }
  })();
  let recallResizeObserver = null;
  function saveRecallMemoHeight(el) {
    if (!el || !el.style || !el.style.height) return;
    const h = Math.round(parseFloat(el.style.height));
    if (h >= 48 && h <= 800 && h !== recallMemoHeight) {
      recallMemoHeight = h;
      try { localStorage.setItem("fx27_recall_h", String(h)); } catch (e) {}
    }
  }
  /* ---------- 🎤 백지 인출 음성 입력 (Web Speech API) ----------
     ①문제·②두문자 단계의 메모(#recallMemo)에 말로 받아 적는다.
     기존 메모는 지우지 않고 뒤에 이어 붙이며, 확정(final)된 문장만 recallDrafts 에 쌓는다.
     말로 "줄바꿈·다음 줄·엔터"라고 하면 줄을 바꾸고, "첫째·둘째…" 같은 서수는 앞에 줄바꿈을 넣어 항목별로 나눈다.
     카드 이동·단계 넘김·탭 전환·앱이 뒤로 갈 때 녹음을 멈추고 확정분은 남긴다. */
  const recallMic = { rec: null, active: false, want: false, cardId: null, step: 0, base: "", interim: "", restarts: 0, msg: "" };
  // 3순위 · ③단계 '빠진 키워드 재인출 체크' — 그 카드를 보는 동안만 가볍게 기억한다(저장 안 함).
  const kwRecheck = { cardId: null, all: [], said: "", manual: {}, rec: null, active: false, want: false, interim: "", restarts: 0, msg: "" };
  const RECALL_MIC_NOSUP = "이 브라우저는 음성 입력을 지원하지 않아요 — 키보드로 적어 주세요.";
  const RECALL_MIC_DENY = "마이크 권한이 필요합니다 — 주소창의 마이크를 허용해 주세요.";
  const RECALL_MIC_NOCAP = "마이크를 찾지 못했어요 — 기기 마이크를 확인해 주세요.";
  const RECALL_MIC_STOPPED = "음성 입력이 멈췄어요 — 다시 눌러 주세요.";
  const RECALL_MIC_DONE = "녹음 종료되었습니다.";
  // 녹음 중에만 보이는 한 줄 명령어 안내
  const RECALL_MIC_HINT = '음성 명령: “줄바꿈” · “첫째~여덟째” 자동 줄바꿈 · “괄호 열고”·“괄호 닫고” · “두문자 보기”·“정답 보기” · “다음 카드” · “다시 채점”·“애매 채점”·“알겠음 채점”·“완벽 채점” · “방금 지워” · “다 지워” · “녹음 끝”';

  function recallMicCtor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }
  // 말로 한 줄바꿈 명령 — "줄바꿈" · "다음 줄" · "다음줄" · "엔터". 어절 경계에서만 명령으로 본다.
  const RECALL_NL_CMD_RE = /(?:줄\s*바꿈|다음\s*줄|엔터(?:\s*키)?)(?=\s|[,.]|$)/g;
  // 말로 한 괄호 명령 — "괄호 열고/열기"·"가로 열고/열기" → "(", "괄호 닫고/닫기"·"가로 닫고/닫기" → ")"
  //   공백 유무와 뒤에 붙은 쉼표·마침표까지 함께 먹는다("( ," 처럼 괄호에 구두점이 붙지 않게).
  const RECALL_OPEN_CMD_RE = /(?:괄호|가로)[ \t]*(?:열고|열기|열어)[ \t]*[,.]?/g;
  const RECALL_CLOSE_CMD_RE = /(?:괄호|가로)[ \t]*(?:닫고|닫기|닫아)[ \t]*[,.]?/g;
  // 말로 한 서수 — 항목이 바뀌는 자리라 앞에 줄바꿈을 넣는다.
  const RECALL_ORD_RE = /첫째|둘째|셋째|넷째|다섯째|여섯째|일곱째|여덟째/g;
  function micNorm(t) {
    // 줄바꿈(\n)은 남기고 나머지 공백만 한 칸으로 접는다.
    return String(t == null ? "" : t)
      .replace(/\r\n?/g, "\n")
      .replace(/[^\S\n]+/g, " ")
      .replace(/ ?\n ?/g, "\n")
      .replace(/\n{2,}/g, "\n");
  }
  function micTrimEnd(t) {
    return micNorm(t).replace(/[ \t]+$/, "");
  }
  function micParens(t) {
    // 괄호 명령이 만든 ( ) 의 공백을 정리한다.
    //   "(" 앞 — 앞에 글자가 있으면 1칸 띄우고, 줄 머리면 붙이지 않는다.
    //   "(" 뒤 — 불필요한 공백을 없앤다("비상전원 ( 내연기관" → "비상전원 (내연기관").
    //   ")" 앞 — 공백을 없앤다("제외한다 )" → "제외한다)").
    let s = String(t == null ? "" : t);
    if (!/\(|\)/.test(s)) return s;
    s = s.replace(/[ \t]*\([ \t]*/g, "(");
    s = s.replace(/([^\s\n(])\(/g, "$1 (");
    s = s.replace(/[ \t]*\)/g, ")");
    s = s.replace(/\)([^\s\n.,;:!?)\]}])/g, ") $1");
    return s;
  }
  function micSaid(raw) {
    // 확정 문장에서 용어·단위를 정본 표기로 고치고, 괄호·줄바꿈 명령을 기호로 바꾼다.
    return micParens(micNorm(micTermFix(raw)
      .replace(RECALL_OPEN_CMD_RE, "(")
      .replace(RECALL_CLOSE_CMD_RE, ")")
      .replace(RECALL_NL_CMD_RE, "\n")));
  }
  /* ---------- 1순위 · 소방 용어·단위 자동 교정 사전 ----------
     ko-KR 음성 엔진이 자주 띄어 쓰거나 비슷한 소리로 오인식하는 표기를 cards.js 정본 표기로 바꾼다.
     왼쪽 정규식은 띄어쓰기 변형을 함께 집고, 오른쪽은 정본 표기다. */
  const RECALL_FIX = [
    // 온도 — “25도씨”·“260 도 씨” → “25℃”. “씨”가 붙은 경우에만 바꾼다(“10도” 같은 각도·조사는 그대로).
    [/(\d+(?:\.\d+)?)\s*도\s*씨/g, "$1℃"],
    // 단위·기호 (긴 단위를 먼저)
    [/분당\s*리터|리터\s*(?:퍼|퍼\s*미닛|per)\s*미닛/gi, "L/min"],
    [/밀리\s*리터/gi, "mL"],
    [/메가\s*파스칼/gi, "MPa"],
    [/킬로\s*파스칼/gi, "kPa"],
    [/세제곱\s*미터|입방\s*미터/gi, "㎥"],
    [/제곱\s*미터|평방\s*미터|평방미터/gi, "㎡"],
    [/밀리\s*미터/gi, "mm"],
    [/센티\s*미터/gi, "cm"],
    [/데시\s*벨/gi, "dB"],
    [/퍼\s*센트/gi, "%"],
    [/(\d)[ \t]*프로(?![가-힣])/g, "$1%"],
    [/(^|[\s(])프로(?=\s|$)/g, "$1%"],
    [/(\d)[ \t]*리터(?![가-힣])/g, "$1L"],
    [/(^|[\s(])리터(?=\s|$)/g, "$1L"],
    // 소방 용어·오인식
    [/체적\s*운전|체절\s*운전/gi, "체절운전"],
    [/유수\s*검지\s*장치|유수\s*검지/gi, "유수검지장치"],
    [/이상\s*화\s*탄소|이산화\s*탄소/gi, "이산화탄소"],
    [/이상화탄소/gi, "이산화탄소"],
    [/옥내\s*소화전/gi, "옥내소화전"],
    [/옥외\s*소화전/gi, "옥외소화전"],
    [/간이\s*스프링\s*쿨러|간이\s*스프링클러/gi, "간이스프링클러"],
    [/스프링\s*쿨러\s*설비/gi, "스프링클러설비"],
    [/스프링\s*쿨러/gi, "스프링클러"],
    [/자동\s*화재\s*탐지/gi, "자동화재탐지"],
    [/특별\s*피난\s*계단/gi, "특별피난계단"],
    [/가압\s*수조\s*방식/gi, "가압수조방식"],
    [/가압\s*수조/gi, "가압수조"],
    [/옥상\s*수조\s*방식/gi, "옥상수조방식"],
    [/옥상\s*수조/gi, "옥상수조"],
    [/압력\s*수조\s*방식/gi, "압력수조방식"],
    [/압력\s*수조/gi, "압력수조"],
    [/고가\s*수조/gi, "고가수조"],
    [/가압\s*송수\s*장치/gi, "가압송수장치"],
    [/방화\s*구획/gi, "방화구획"],
    [/방화\s*댐퍼/gi, "방화댐퍼"],
    [/감압\s*밸브/gi, "감압밸브"],
    [/알람\s*밸브/gi, "알람밸브"],
    [/일제\s*개방\s*밸브/gi, "일제개방밸브"],
    [/프리\s*액션/gi, "프리액션"],
    [/비상\s*전원/gi, "비상전원"],
    [/상용\s*전원/gi, "상용전원"],
    [/예비\s*전원/gi, "예비전원"],
    [/감시\s*제어반/gi, "감시제어반"],
    [/시각\s*경보\s*장치/gi, "시각경보장치"],
    [/연기\s*감지기/gi, "연기감지기"],
    [/열\s*감지기/gi, "열감지기"],
    [/제연\s*설비/gi, "제연설비"],
    [/배출\s*풍도/gi, "배출풍도"],
    [/비상\s*조명등/gi, "비상조명등"],
    [/소화\s*약제/gi, "소화약제"],
    [/자동\s*폐쇄\s*장치/gi, "자동폐쇄장치"]
  ];
  // 한글 수 + 단위 → 숫자+"단위"("이천 ㎡" → "2,000㎡", "십오 분" → "15분")
  const RECALL_NUM_UNIT_RE = /([영공일이삼사오육칠팔구십백천만]{2,})[ \t]*(?=도\s*씨|㎡|㎥|mm|cm|MPa|kPa|dB|kg|L|%|분|초|개소|개|회|종|배|도|층)/g;
  // 한글 수(이십오·이백육십…) + “도씨/도 씨” — “씨”가 붙은 경우에만 ℃ 로 바꾼다.
  const RECALL_KO_TEMP_RE = /([영공일이삼사오육칠팔구십백천만]{2,})\s*도\s*씨/g;
  function micCommaNum(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  function micTermFix(raw) {
    let s = String(raw == null ? "" : raw);
    // 한글 수 + “도씨/도 씨” → “25℃” 를 먼저 (예: “이십오 도씨”) — 아래 한글 수 변환보다 앞서야 한다.
    s = s.replace(RECALL_KO_TEMP_RE, function (m, ko) {
      const n = kwKo2num(ko);
      return n === null ? m : micCommaNum(n) + "℃";
    });
    RECALL_FIX.forEach(function (p) { s = s.replace(p[0], p[1]); });
    s = s.replace(RECALL_NUM_UNIT_RE, function (m, ko) {
      const n = kwKo2num(ko);
      return n === null ? m : micCommaNum(n);
    });
    // “25 도 씨” 처럼 한글 수 변환 뒤에 남은 숫자+도씨도 한 번 더 정리한다.
    s = s.replace(/(\d+(?:\.\d+)?)\s*도\s*씨/g, "$1℃");
    return s;
  }
  /* ---------- 2순위 · 말로 단계 넘기기 ----------
     "두문자 보기"·"정답 보기"·"다음 카드" 처럼 두 어절이 붙은 명령만 본다(조문 본문 "다음의 기준"과 겹치지 않게). */
  const RECALL_NAV_CMDS = [
    { re: /(?:두문자|힌트)\s*보기/, act: "hint" },
    { re: /(?:정답)\s*보기|(?:조문)\s*보기|채점\s*하기/, act: "answer" },
    { re: /다음\s*카드|넘어가기/, act: "next" }
  ];
  function recallVoiceNav(raw) {
    const t = micNorm(raw);
    if (!t) return null;
    for (let i = 0; i < RECALL_NAV_CMDS.length; i++) {
      const c = RECALL_NAV_CMDS[i];
      if (c.re.test(t)) return { act: c.act, text: t.replace(c.re, " ") };
    }
    return null;
  }
  function micOrdinalSplit(s) {
    // 메모에 내용이 이어진 상태에서 "첫째·둘째…"가 나오면 그 앞에 \n 을 넣어 항목별로 나눈다.
    const src = String(s || "");
    if (!src) return "";
    let out = "", last = 0, m;
    RECALL_ORD_RE.lastIndex = 0;
    while ((m = RECALL_ORD_RE.exec(src)) !== null) {
      const i = m.index, word = m[0];
      const before = i > 0 ? src.charAt(i - 1) : "";
      const after = src.charAt(i + word.length) || "";
      // 어절 안('열두째' 등)이거나 뒤에 조사가 붙은 문장 내 참조('첫째에')는 그대로 둔다.
      if (before && !/[\s,]/.test(before)) continue;
      if (after && !/[\s,]/.test(after)) continue;
      const head = src.slice(last, i).replace(/[ \t]+$/, "");
      // 메모가 비었거나 이미 줄 머리면 줄을 또 나누지 않는다.
      if (!head || /\n$/.test(head)) continue;
      // '위 첫째에 해당하지 않는' 같은 앞 문장 참조는 나누지 않는다.
      if (/(?:^|\s)위$/.test(head)) continue;
      out += head + "\n";
      last = i;
    }
    return out + src.slice(last);
  }
  function micAppendText(base, raw) {
    // 확정 문장을 기존 메모 뒤에 잇는다 — 줄바꿈 앞뒤 공백 정리, 중복 빈 줄 방지.
    const cur = micTrimEnd(base);
    const add = micSaid(raw).replace(/^ /, "");   // 줄 앞 빈칸은 두지 않는다(\n 으로 시작하는 줄바꿈은 그대로)
    if (!add.trim() && !/\n/.test(add)) return cur;
    let out;
    if (!cur) out = add.replace(/^\n+/, "");            // 메모가 비면 앞 빈 줄은 만들지 않는다
    else if (/\n$/.test(cur)) out = cur + add.replace(/^\n+/, "");  // 직전이 줄바꿈 — 빈 줄을 겹치지 않는다
    else out = cur + (/^\n/.test(add) ? "" : " ") + add;
    return micOrdinalSplit(micParens(out.replace(/\n{2,}/g, "\n").replace(/[ \t]+\n/g, "\n").replace(/\n[ \t]+/g, "\n")));
  }
  function micPreview(base, interim) {
    // 중간 결과 미리보기 — 서수 줄나눔·괄호는 그대로 보여 주고, 나머지 명령어는 공백으로 접는다.
    const add = micNorm(String(interim == null ? "" : interim)
      .replace(RECALL_NL_CMD_RE, " ")
      .replace(RECALL_STOP_CMD, " ")
      .replace(RECALL_CLEAR_CMD, " ")
      .replace(RECALL_UNDO_CMD, " ")).trim();
    return add ? micAppendText(base, add) : micTrimEnd(base);
  }
  // 말로 한 지우기 명령 — "방금 지워"(직전에 붙인 덩어리 되돌리기) · "다 지워"(전체 비우기)
  const RECALL_UNDO_CMD = /(?:방금\s*지워|방금\s*취소|한\s*줄\s*지워)/;
  const RECALL_CLEAR_CMD = /(?:다\s*지워|전체\s*삭제|전체\s*지워|전부\s*지워|모두\s*지워)/;
  // 말로 한 녹음 종료 명령 — 두 어절 명령만 본다(짧은 "끝" 한 글자로는 멈추지 않는다).
  const RECALL_STOP_CMD = /(?:녹음\s*끝|입력\s*끝|녹음\s*중지|입력\s*완료)/;
  const recallUndoStack = {};   // 카드별 되돌리기 지점 — 음성으로 이어 붙이기 전 상태
  let recallMsgTimer = null;

  function recallUndoPush(id, val) {
    if (!id) return;
    const st = recallUndoStack[id] || (recallUndoStack[id] = []);
    const v = micTrimEnd(val || "");
    if (st.length && st[st.length - 1] === v) return;
    st.push(v);
    if (st.length > 30) st.shift();
  }
  function recallDropLastChunk(s) {
    // 되돌릴 지점이 없을 때의 안전망 — 마지막 줄, 줄이 없으면 마지막 문장을 뗀다.
    const t = micTrimEnd(s);
    if (!t) return "";
    const nl = t.lastIndexOf("\n");
    if (nl > 0) return t.slice(0, nl).replace(/[ \t]+$/, "");
    const m = t.match(/^(.*[.?!])\s+[^.?!]*$/);
    if (m && m[1].replace(/[ \t]+$/, "")) return m[1].replace(/[ \t]+$/, "");
    return "";
  }
  function recallVoiceErase(raw) {
    // 지우기 명령이 들어 있으면 그 말통은 적지 않는다(남은 말은 같이 버린다).
    const t = micNorm(raw);
    if (!t) return "";
    if (RECALL_CLEAR_CMD.test(t)) return "clear";
    if (RECALL_UNDO_CMD.test(t)) return "undo";
    return "";
  }
  function recallMicFlashMsg(msg) {
    recallMic.msg = msg || "";
    recallMicBtnPaint();
    if (recallMsgTimer) clearTimeout(recallMsgTimer);
    recallMsgTimer = setTimeout(function () {
      recallMsgTimer = null;
      if (recallMic.msg === (msg || "")) { recallMic.msg = ""; recallMicBtnPaint(); }
    }, 1800);
  }
  function recallClearBtnPaint() {
    const btn = $("#recallClearBtn");
    if (!btn) return;
    const el = $("#recallMemo");
    const has = !!(el && String(el.value || "").trim());
    btn.disabled = !has;
    btn.classList.toggle("off", !has);
  }
  /* ---------- ✏️ 백지 인출 메모 자동 변환 — '..' → '·' · '[[' → '「' · ']]' → '」' · 'm2'/'ㅡ2' → '㎡' · 'm3'/'ㅡ3' → '㎥' · '숫자+도씨' → '℃' · 'ㅡㅔㅁ'/'mpa' → 'MPa' · 'ㅕㅡ'/'um' → '㎛' · 'ㅡㅐㅗㅡ'/'mohm' → '㏁' · 'ㅐㅗㅡ'/'ohm' → 'Ω' · 'ㅇㅠ'/'db' → 'dB' · 'ㅏㅎ'/'kg' → 'kg' · 'ㅣ/ㅡㅑㅜ'/'l/min' → 'L/min' · 'ㅣㅌ'/'lx' → 'lx' · 'ㅊㅡ'/'cm' → 'cm' · 'mm2'/'ㅡㅡ2'/'mㅡ2' → '㎟' · '숫자+ㅡ' → 'm' · '숫자+ㅡㅡ'/'숫자+mㅡ' → 'mm' ----------
     'ㅡㅔㅁ' 은 한글 자판에서 'mpa' 를 친 것이다 — 'ㅡㅔㅁ'·영문 소문자 'mpa' 는 'MPa' 로 바꾼다.
     바로 앞이 숫자·공백·문장 시작일 때만(단독) 바꾸고 'cmpa' 같은 다른 영단어 일부는 그대로 둔다.
     ('2.5ㅡㅔㅁ'→'2.5MPa' · '4.2 ㅡㅔㅁ'→'4.2 MPa' · '2.5mpa'→'2.5MPa' · '2.5 mpa'→'2.5 MPa')
     'ㅕㅡ' 은 한글 자판에서 'um' 을 친 것이다 — 'ㅕㅡ'·영문 소문자 'um' 은 '㎛'(U+339B) 로 바꾼다.
     같은 경계 조건(앞이 숫자·공백·문장 시작)만 바꾸고 'sum'·'drum'·'가um'·'가ㅕㅡ' 는 그대로 둔다.
     ('400ㅕㅡ'→'400㎛' · '400 ㅕㅡ'→'400 ㎛' · '400um'→'400㎛' · '400 um'→'400 ㎛')
     'ㅡㅐㅗㅡ'·'ㅐㅗㅡ' 는 한글 자판에서 'mohm'·'ohm' 을 친 것이다 — 'mohm'(대소문자 무관) 은 '㏁'(U+33C1),
     'ohm'(대소문자 무관) 은 'Ω'(U+03A9) 로 바꾼다. 긴 패턴('mohm'·'ㅡㅐㅗㅡ')을 먼저 보고, 같은 경계 조건만
     바꾼다 — 'cohm'·'kohm'·'가ohm'·'가ㅐㅗㅡ' 는 그대로 둔다.
     ('0.1mohm'→'0.1㏁' · '0.1 ㅡㅐㅗㅡ'→'0.1 ㏁' · '10ohm'→'10Ω' · '10 ㅐㅗㅡ'→'10 Ω')
     'ㅇㅠ' 는 한글 자판에서 'db' 를 친 것이다 — 'ㅇㅠ'·영문 'db'(대소문자 무관) 는 'dB' 로 바꾼다.
     같은 경계 조건(앞이 숫자·공백·문장 시작)만 바꾸고 이미 정확한 'dB' 면 건드리지 않는다 — 'adb'·'가db'·'가ㅇㅠ' 는 그대로 둔다.
     ('70db'→'70dB' · '70 db'→'70 dB' · '70DB'→'70dB' · '70ㅇㅠ'→'70dB' · '70 ㅇㅠ'→'70 dB' · '70ㅇㅠ이상'→'70dB이상' · '70dB' 그대로)
     'ㅏㅎ' 는 한글 자판에서 'kg' 를 친 것이다 — 'ㅏㅎ'·영문 'kg'(대소문자 무관) 는 'kg' 로 바꾼다.
     같은 경계 조건(앞이 숫자·공백·문장 시작)만 바꾸고 이미 정확한 'kg' 면 건드리지 않는다 — 'k' 다음 'g' 조합이나 '7kg 이하'·'7kg을' 은 그대로 둔다.
     ('7ㅏㅎ'→'7kg' · '7 ㅏㅎ'→'7 kg' · '10.5ㅏㅎ'→'10.5kg' · 'ㅏㅎ'→'kg' · '7ㅏㅎ 이하'→'7kg 이하' · '7kg' 그대로)
     'ㅣ/ㅡㅑㅜ' 는 한글 자판에서 'l/min' 을 친 것이다 — 'ㅣ/ㅡㅑㅜ'·영문 'l/min'(대소문자 무관) 은 'L/min' 로 바꾼다.
     같은 경계 조건(앞이 숫자·공백·문장 시작)만 바꾸고 이미 정확한 'L/min' 면 건드리지 않는다 — 'ml/min'·'al/min'·'가l/min'·'가ㅣ/ㅡㅑㅜ' 는 그대로 둔다.
     ('130l/min'→'130L/min' · '130 l/min'→'130 L/min' · '130L/MIN'→'130L/min' · '130ㅣ/ㅡㅑㅜ'→'130L/min' · '130 ㅣ/ㅡㅑㅜ'→'130 L/min' · '130ㅣ/ㅡㅑㅜ이상'→'130L/min이상' · '130L/min' 그대로)
     'ㅣㅌ' 는 한글 자판에서 'lx' 를 친 것이다 — 'ㅣㅌ'·영문 'lx'(대소문자 무관) 는 소문자 'lx' 로 바꾼다.
     같은 경계 조건(앞이 숫자·공백·문장 시작)만 바꾸고 이미 정확한 'lx' 면 건드리지 않는다 — 'alx'·'가lx'·'가ㅣㅌ' 는 그대로 둔다(한국어 단어 '룩스'도 그대로).
     ('10lx'→'10lx' · '10 ㅣㅌ'→'10 lx' · '1.5ㅣㅌ'→'1.5lx' · '10LX'→'10lx' · '10Lx'→'10lx' · '10ㅣㅌ이상'→'10lx이상' · '10lx' 그대로)
     'ㅊㅡ' 는 한글 자판에서 'cm' 을 친 것이다 — 'ㅊㅡ'·영문 'cm'(대소문자 무관) 는 소문자 'cm' 로 바꾼다.
     같은 경계 조건(앞이 숫자·공백·문장 시작)만 바꾸고 이미 정확한 'cm' 면 건드리지 않는다 — 'acm'·'가cm'·'가ㅊㅡ'·'kcm' 는 그대로 둔다.
     ('30CM'→'30cm' · '30Cm'→'30cm' · '30cM'→'30cm' · '30cm' 그대로 · '10ㅊㅡ'→'10cm' · '10ㅊㅡ이상'→'10cm이상' · 'cm2'·'cm3' 는 ㎡·㎥ 로 바꾸지 않는다)
     'mm2'·'ㅡㅡ2'·'mㅡ2' 는 한글 자판에서 'mm2' 를 친 것이다 — 'mm2'(대소문자 무관)·'ㅡㅡ2'·'mㅡ2' 는 '㎟'(U+339F) 로 바꾼다.
     같은 경계 조건(앞이 숫자·공백·문장 시작)만 바꾸고 'xmm2'·'가mm2'·'가ㅡㅡ2'·'cmm2' 는 그대로 둔다.
     ('325mm2'→'325㎟' · '325MM2'→'325㎟' · '325ㅡㅡ2'→'325㎟' · '325mㅡ2'→'325㎟' · 'mm2'→'㎟' · '325mm2로'→'325㎟로' · 'ㅡㅡ2'·'mㅡ2' 규칙이 먼저라 'ㅡ2'→'㎡' 와 겹치지 않는다 · 'cm2'·'cm3'·'mm3' 그대로)
     'ㅡ' 는 한글 자판에서 'm' 을 친 것이다 — 숫자 바로 뒤 'ㅡ' → 'm', 'ㅡㅡ' → 'mm' 로 바꾼다.
     바로 앞 글자가 숫자([0-9])일 때만 바꾼다 — 문장 시작 'ㅡ', 공백 뒤 ' ㅡ', 한글 뒤 '가ㅡ', 영문 뒤 'aㅡ' 는 그대로 둔다.
     ('10ㅡ'→'10m' · '1.5ㅡ'→'1.5m' · '0.3ㅡ'→'0.3m' · '10ㅡㅡ'→'10mm' · '10mㅡ'→'10mm' · '10mm' 그대로)
     한 글자씩 치면 첫 'ㅡ'가 먼저 'm' 으로 바뀐 뒤 이어 치는 글자와 이어지므로, 숫자 뒤 'mㅔㅁ' → 'MPa', 'mㅐㅗㅡ' → '㏁' 도 'ㅡㅔㅁ'·'ㅡㅐㅗㅡ' 와 똑같이 바꾼다.
     ('2.5mㅔㅁ'→'2.5MPa' · '0.1mㅐㅗㅡ'→'0.1㏁' · '10m2'→'10㎡' · '10m3'→'10㎥' · '10ㅡ이상'→'10m이상' · '10mㅡ이상'→'10mm이상')
     커서 바로 앞 두 글자가 변환 대상이 되는 순간 그 두 글자만 한 글자 기호로 바꾸고
     커서를 바뀐 기호 바로 뒤에 둔다. 문장 중간에 끼워 넣어도 그 자리만 바뀌고 뒤 텍스트는 그대로다.
     소수점("1.5")·마침표 하나는 건드리지 않는다.
     'm2'·'m3' 는 바로 앞 글자가 영문자면(mm2·cm2·km2) 바꾸지 않는다 — 숫자·공백·한글·줄 시작 뒤만 바꾼다.
     'ㅡ2'·'ㅡ3' 은 한글 자판에서 한영 전환 없이 'ㅡ' + '2'/'3' 을 친 경우다(앞 글자와 무관하게 바꾼다).
     '도씨' 는 바로 앞 글자가 숫자일 때만 '℃'(U+2103)로 바꾼다 — '김도씨'·'도씨' 같은 이름·단어는 그대로 둔다.
     IME 무관 보조 단축키로 숫자 뒤 'c..'·'C..' 도 '℃' 로 바꾼다('79c..' → '79℃', 한영 전환 없이 치는 경우).
     법령명 낫표는 '..' → '·' 와 같이 경계 조건 없이 어디서든 두 글자 '[[' → '「'(U+300C), ']]' → '」'(U+300D) 로 바꾼다.
     ('[[소방시설법]]' → '「소방시설법」' · '따른 [[전기설비기술기준]]에' → '따른 「전기설비기술기준」에')
     한글 IME 조합 중에는 값을 건드리지 않고(조합이 깨진다) 조합이 끝난 뒤(compositionend)에 적용한다.
     대상은 백지 인출 메모(#recallMemo)뿐이다. */
  const RECALL_MIDDOT = "\u00b7";
  const RECALL_LBRACKET = "\u300c";  // 「 (홑낫표 여는)
  const RECALL_RBRACKET = "\u300d";  // 」 (홑낫표 닫는)
  const RECALL_SQM = "\u33a1", RECALL_CUM = "\u33a5", RECALL_DEG_C = "\u2103";
  const RECALL_AUTO_PAIRS = { "..": RECALL_MIDDOT, "[[": RECALL_LBRACKET, "]]": RECALL_RBRACKET, "m2": RECALL_SQM, "m3": RECALL_CUM, "\u31612": RECALL_SQM, "\u31613": RECALL_CUM };
  const RECALL_MPA = "MPa";
  const RECALL_MPA_JAMO = "\u3161\u3154\u3141";  // 'ㅡㅔㅁ' = 한글 자판으로 'mpa' 를 친 것
  const RECALL_MICRO = "\u339b";  // ㎛ (마이크로미터)
  const RECALL_UM_JAMO = "\u3155\u3161";  // 'ㅕㅡ' = 한글 자판으로 'um' 을 친 것
  const RECALL_MEGAOHM = "\u33c1";  // ㏁ (메가옴)
  const RECALL_OHM = "\u03a9";      // Ω (옴)
  const RECALL_MOHM_JAMO = "\u3161\u3150\u3157\u3161";  // 'ㅡㅐㅗㅡ' = 한글 자판으로 'mohm' 을 친 것
  const RECALL_OHM_JAMO = "\u3150\u3157\u3161";         // 'ㅐㅗㅡ' = 한글 자판으로 'ohm' 을 친 것
  const RECALL_DB = "dB";           // 데시벨 — 대문자 B 로 적는다
  const RECALL_DB_JAMO = "\u3147\u3160";  // 'ㅇㅠ' = 한글 자판으로 'db' 를 친 것
  const RECALL_KG = "kg";           // 킬로그램 — 소문자 kg
  const RECALL_KG_JAMO = "\u314f\u314e";  // 'ㅏㅎ' = 한글 자판으로 'kg' 를 친 것
  const RECALL_LPM = "L/min";           // 리터/분 — 대문자 L
  const RECALL_LPM_JAMO = "\u3163/\u3161\u3151\u315c";  // 'ㅣ/ㅡㅑㅜ' = 한글 자판으로 'l/min' 을 친 것
  const RECALL_LX = "lx";           // 럭스(조도) — 소문자 lx
  const RECALL_LX_JAMO = "\u3163\u314c";  // 'ㅣㅌ' = 한글 자판으로 'lx' 를 친 것
  const RECALL_CM = "cm";           // 센티미터 — 소문자 cm
  const RECALL_CM_JAMO = "\u314a\u3161";  // 'ㅊㅡ' = 한글 자판으로 'cm' 를 친 것
  const RECALL_SQMM = "\u339f";     // ㎟ (제곱밀리미터)
  const RECALL_MM2_JAMO2 = "\u3161\u31612";     // 'ㅡㅡ2' = 한글 자판으로 'mm2' 를 친 것
  const RECALL_MM2_M_JAMO = "m\u31612";         // 'mㅡ2' = 첫 'ㅡ'가 'm' 으로 바뀐 뒤 'ㅡ2'를 이어 친 것
  const RECALL_DASH_JAMO = "\u3161";     // 'ㅡ' = 한글 자판으로 'm' 을 친 것 (숫자 바로 뒤에서만)
  const RECALL_MM_JAMO = "\u3161\u3161";  // 'ㅡㅡ' = 한글 자판으로 'mm' 을 친 것
  const RECALL_M_UNIT = "m", RECALL_MM_UNIT = "mm";
  const RECALL_MPA_M_JAMO = "m\u3154\u3141";          // 'mㅔㅁ' = 첫 'ㅡ'가 'm' 으로 바뀐 뒤 'ㅔㅁ'을 이어 친 것
  const RECALL_MOHM_M_JAMO = "m\u3150\u3157\u3161";       // 'mㅐㅗㅡ' = 첫 'ㅡ'가 'm' 으로 바뀐 뒤 'ㅐㅗㅡ'를 이어 친 것
  const RECALL_IME_SETTLE_MS = 30;  // compositionend 뒤 OS IME 후속 키 처리 사이클과 겹치지 않게 두는 여유
  // macOS 데스크톱(Chrome·Safari)만 — 한글 IME(NSTextInputClient) 조합 상태를 blur 로 끊는다.
  // 아이폰·아이패드(터치)에서는 blur 가 소프트 키보드를 내리므로 적용하지 않는다.
  const RECALL_MAC_IME = (function () {
    try {
      const ua = navigator.userAgent || "";
      if (/iPhone|iPad|iPod/i.test(ua)) return false;
      if ((navigator.maxTouchPoints || 0) > 0) return false;
      const p = navigator.platform || (navigator.userAgentData && navigator.userAgentData.platform) || "";
      return /Mac/i.test(p);
    } catch (e) { return false; }
  })();
  const RECALL_HANGUL_RE = /[\uac00-\ud7a3\u3131-\u318e]/;
  let recallImeEl = null;        // 지금 한글 IME 조합 중인 메모칸(조합 중에는 변환을 미룬다)
  let recallImeSettling = null;  // compositionend 직후 같은 사이클에 오는 input — 아직 IME 커밋이 끝나지 않은 것으로 본다
  let recallImePending = null;   // 조합 중이라 바로 못 바꾼 자리 { el, s, e, old, rep } — 조합이 끝나면 바꾼다
  let recallImeTimer = 0;
  function recallAutoSym(el, start) {
    const pair = el.value.slice(start - 2, start);
    // '도씨' 는 커서 바로 앞 3글자가 [0-9]도씨 일 때만 — 바로 앞 글자가 숫자가 아니면 건드리지 않는다.
    if (pair === "도씨") return /[0-9]/.test(el.value.charAt(start - 3)) ? RECALL_DEG_C : "";
    const sym = RECALL_AUTO_PAIRS[pair];
    if (!sym) return "";
    // 'm2'·'m3' 바로 앞이 영문자면(mm2·cm2·km2 등) 단위가 아니라 이름의 일부로 보고 건드리지 않는다.
    if ((pair === "m2" || pair === "m3") && /[a-zA-Z]/.test(el.value.charAt(start - 3))) return "";
    // 'ㅡ2'·'ㅡ3' 바로 앞이 'ㅊ' 이면 'ㅊㅡ'(한글 자판 cm) + 숫자 — cm 뒤 숫자이므로 ㎡·㎥ 로 바꾸지 않는다('10ㅊㅡ2' → '10cm2').
    if ((pair === "\u31612" || pair === "\u31613") && el.value.charAt(start - 3) === "\u314a") return "";
    // 'ㅡ2' 바로 앞이 'ㅡ'·'m' 인 경우는 'ㅡㅡ2'·'mㅡ2'(㎟ 규칙)가 먼저 본다 — 경계에 막힌 '가ㅡㅡ2'·'가mㅡ2' 를 ㎡ 로 잘못 바꾸지 않는다.
    if (pair === "\u31612" && /[\u3161mM]/.test(el.value.charAt(start - 3))) return "";
    return sym;
  }
  function recallMpaBoundary(v, s) {
    // 'ㅡㅔㅁ'·'mpa'·'mohm'·'ohm' 바로 앞이 문장 시작·공백·숫자일 때만 단위로 바꾼다 — 'cmpa'·'kmpa'·'cohm'·'kohm' 같은 다른 영단어 일부는 제외.
    if (s <= 0) return true;
    return /[\s0-9]/.test(v.charAt(s - 1));
  }
  function recallOhmRep(seg) {
    // 길이 4: 'ㅡㅐㅗㅡ'(한글 자판 mohm)·'mohm'(대소문자 무관) → ㏁ · 길이 3: 'ㅐㅗㅡ'(한글 자판 ohm)·'ohm'(대소문자 무관) → Ω.
    if (seg.length === 4) {
      if (seg === RECALL_MOHM_JAMO || seg.toLowerCase() === "mohm") return RECALL_MEGAOHM;
    } else if (seg.length === 3) {
      if (seg === RECALL_OHM_JAMO || seg.toLowerCase() === "ohm") return RECALL_OHM;
    }
    return "";
  }
  function recallSqmmRep(seg) {
    // 길이 3: 'mm2'(대소문자 무관)·'ㅡㅡ2'(한글 자판 mm2)·'mㅡ2'(첫 'ㅡ'가 'm' 으로 바뀐 뒤 이어 친 것) → ㎟.
    if (/^mm2$/i.test(seg) || seg === RECALL_MM2_JAMO2 || seg === RECALL_MM2_M_JAMO) return RECALL_SQMM;
    return "";
  }
  function recallLpmRep(seg) {
    // 길이 5: 'ㅣ/ㅡㅑㅜ'(한글 자판 l/min)·'l/min'(대소문자 무관) → L/min.
    // 이미 정확한 'L/min' 면 건드리지 않는다('130L/min' 유지, 불필요한 치환·커서 이동 방지).
    if (seg === RECALL_LPM) return "";
    if (seg === RECALL_LPM_JAMO || seg.toLowerCase() === "l/min") return RECALL_LPM;
    return "";
  }
  function recallAutoCand(el, afterIme) {
    // 커서 기준으로 지금 바꿀 자리 { s, e, old, rep } 를 찾는다. 없으면 null.
    const start = el.selectionStart, end = el.selectionEnd;
    if (typeof start !== "number" || start !== end) return null;
    const v = el.value;
    // IME 무관 보조 단축키: 숫자 뒤 'c..'·'C..' → '℃' ('79c..' → '79℃').
    // 같은 '..' 두 글자가 '..' → '·' 규칙에도 걸리므로 반드시 그 검사보다 먼저 본다.
    if (start >= 4 && /[0-9][cC]\.\.$/.test(v.slice(start - 4, start))) {
      return { s: start - 3, e: start, old: v.slice(start - 3, start), rep: RECALL_DEG_C };
    }
    // 'ㅡㅔㅁ'(한글 자판 mpa)·영문 소문자 'mpa' → 'MPa' — 숫자·공백·문장 시작 뒤 단독일 때만.
    if (start >= 3) {
      const tri = v.slice(start - 3, start);
      if ((tri === RECALL_MPA_JAMO || tri === "mpa") && recallMpaBoundary(v, start - 3)) {
        return { s: start - 3, e: start, old: tri, rep: RECALL_MPA };
      }
    }
    // 'mohm'·'ㅡㅐㅗㅡ'(한글 자판 mohm)·'ohm'·'ㅐㅗㅡ'(한글 자판 ohm) → ㏁·Ω (영문 대소문자 무관).
    // 긴 패턴('mohm'·'ㅡㅐㅗㅡ')을 짧은 패턴('ohm'·'ㅐㅗㅡ')보다 먼저 본다 — 숫자·공백·문장 시작 뒤 단독일 때만.
    if (start >= 4) {
      const quad = v.slice(start - 4, start);
      const rep4 = recallOhmRep(quad);
      if (rep4 && recallMpaBoundary(v, start - 4)) return { s: start - 4, e: start, old: quad, rep: rep4 };
    }
    if (start >= 3) {
      const tri2 = v.slice(start - 3, start);
      const rep3 = recallOhmRep(tri2);
      if (rep3 && recallMpaBoundary(v, start - 3)) return { s: start - 3, e: start, old: tri2, rep: rep3 };
    }
    // 'ㅣ/ㅡㅑㅜ'(한글 자판 l/min)·영문 'l/min'(대소문자 무관) → 'L/min' — 숫자·공백·문장 시작 뒤 단독일 때만.
    // 'ml/min'·'al/min'·'가l/min'·'가ㅣ/ㅡㅑㅜ' 는 앞 글자에 막혀 그대로 두고, 이미 정확한 'L/min' 도 건드리지 않는다.
    if (start >= 5) {
      const q5 = v.slice(start - 5, start);
      const r5 = recallLpmRep(q5);
      if (r5 && recallMpaBoundary(v, start - 5)) return { s: start - 5, e: start, old: q5, rep: r5 };
    }
    // 'mm2'·'MM2'·'ㅡㅡ2'·'mㅡ2' → '㎟'(U+339F) — 길이 3 패턴이라 'm2'/'ㅡ2'(㎡) 검사보다 먼저 본다.
    // 숫자·공백·문장 시작 뒤 단독일 때만 — 'xmm2'·'가mm2'·'가ㅡㅡ2'·'cmm2' 는 그대로 둔다.
    if (start >= 3) {
      const sq = v.slice(start - 3, start);
      const rsq = recallSqmmRep(sq);
      if (rsq && recallMpaBoundary(v, start - 3)) return { s: start - 3, e: start, old: sq, rep: rsq };
    }
    if (start >= 2) {
      const pair = v.slice(start - 2, start);
      // 'ㅕㅡ'(한글 자판 um)·영문 소문자 'um' → '㎛' — 숫자·공백·문장 시작 뒤 단독일 때만.
      if ((pair === RECALL_UM_JAMO || pair === "um") && recallMpaBoundary(v, start - 2)) {
        return { s: start - 2, e: start, old: pair, rep: RECALL_MICRO };
      }
      // 'ㅇㅠ'(한글 자판 db)·영문 'db'(대소문자 무관) → 'dB' — 숫자·공백·문장 시작 뒤 단독일 때만.
      // 이미 정확한 'dB' 면 건드리지 않는다(불필요한 치환·커서 이동 방지).
      if (pair !== RECALL_DB && (pair === RECALL_DB_JAMO || pair.toLowerCase() === "db") && recallMpaBoundary(v, start - 2)) {
        return { s: start - 2, e: start, old: pair, rep: RECALL_DB };
      }
      // 'ㅏㅎ'(한글 자판 kg)·영문 'kg'(대소문자 무관) → 'kg' — 숫자·공백·문장 시작 뒤 단독일 때만.
      // 이미 정확한 'kg' 면 건드리지 않는다('7kg 이하'·'7kg을' 유지, 불필요한 치환·커서 이동 방지).
      if (pair !== RECALL_KG && (pair === RECALL_KG_JAMO || pair.toLowerCase() === "kg") && recallMpaBoundary(v, start - 2)) {
        return { s: start - 2, e: start, old: pair, rep: RECALL_KG };
      }
      // 'ㅣㅌ'(한글 자판 lx)·영문 'lx'(대소문자 무관) → 'lx' — 숫자·공백·문장 시작 뒤 단독일 때만.
      // 이미 정확한 'lx' 면 건드리지 않는다('10lx'·'10lx이상' 유지, 불필요한 치환·커서 이동 방지).
      if (pair !== RECALL_LX && (pair === RECALL_LX_JAMO || pair.toLowerCase() === "lx") && recallMpaBoundary(v, start - 2)) {
        return { s: start - 2, e: start, old: pair, rep: RECALL_LX };
      }
      // 'ㅊㅡ'(한글 자판 cm)·영문 'cm'(대소문자 무관) → 'cm' — 숫자·공백·문장 시작 뒤 단독일 때만.
      // 이미 정확한 'cm' 면 건드리지 않는다('30cm'·'10cm이상' 유지, 불필요한 치환·커서 이동 방지).
      if (pair !== RECALL_CM && (pair === RECALL_CM_JAMO || pair.toLowerCase() === "cm") && recallMpaBoundary(v, start - 2)) {
        return { s: start - 2, e: start, old: pair, rep: RECALL_CM };
      }
      // 방어: macOS 한글 IME 가 마지막 글자를 한 번 더 커밋해 '79℃씨' 가 된 경우 — '℃씨' 만 '℃' 로 되돌린다('℃' 뒤의 다른 글자는 건드리지 않는다).
      if (pair === RECALL_DEG_C + "씨" && /[0-9]/.test(v.charAt(start - 3))) return { s: start - 2, e: start, old: pair, rep: RECALL_DEG_C };
      const sym = recallAutoSym(el, start);
      if (sym) return { s: start - 2, e: start, old: pair, rep: sym };
    }
    // 숫자 바로 뒤 한글 자판 'ㅡ' → 'm' · 'ㅡㅡ'/'mㅡ' → 'mm' · 'mㅔㅁ' → 'MPa' · 'mㅐㅗㅡ' → '㏁'
    // ('ㅡ' 가 먼저 'm' 으로 바뀐 뒤 이어 친 경우) — 긴 패턴부터 보고, 바로 앞이 숫자([0-9])일 때만 바꾼다.
    // 'ㅡ2'·'ㅡ3'·'m2'·'m3' 는 위 recallAutoSym 에서 먼저 처리된다(10ㅡ2→10㎡ · 10m3→10㎥).
    if (start >= 5) {
      const qm = v.slice(start - 4, start);
      if (qm === RECALL_MOHM_M_JAMO && /[0-9]/.test(v.charAt(start - 5))) {
        return { s: start - 4, e: start, old: qm, rep: RECALL_MEGAOHM };
      }
    }
    if (start >= 4) {
      const tm2 = v.slice(start - 3, start);
      if (tm2 === RECALL_MPA_M_JAMO && /[0-9]/.test(v.charAt(start - 4))) {
        return { s: start - 3, e: start, old: tm2, rep: RECALL_MPA };
      }
    }
    if (start >= 3) {
      const pm = v.slice(start - 2, start);
      if ((pm === RECALL_MM_JAMO || pm === "m" + RECALL_DASH_JAMO) && /[0-9]/.test(v.charAt(start - 3))) {
        return { s: start - 2, e: start, old: pm, rep: RECALL_MM_UNIT };
      }
    }
    if (start >= 2 && v.charAt(start - 1) === RECALL_DASH_JAMO && /[0-9]/.test(v.charAt(start - 2))) {
      return { s: start - 1, e: start, old: RECALL_DASH_JAMO, rep: RECALL_M_UNIT };
    }
    // IME 조합이 스페이스·다음 글자와 함께 한 번에 확정된 경우('25도씨 '·'25도씨.') —
    // 방금 붙은 한 글자는 그대로 두고 바로 앞의 '도씨'(또는 중복 커밋된 '℃씨')만 '℃'로 바꾼다.
    if (afterIme && start >= 3) {
      // '400ㅕㅡ '·'400 um.' 처럼 IME 확정과 함께 뒤에 한 글자가 붙은 경우 — 앞의 'ㅕㅡ'·'um' 만 바꾼다.
      const du = v.slice(start - 3, start - 1);
      if ((du === RECALL_UM_JAMO || du === "um") && recallMpaBoundary(v, start - 3)) {
        return { s: start - 3, e: start - 1, old: du, rep: RECALL_MICRO };
      }
      // '70ㅇㅠ '·'70 db.' 처럼 IME 확정과 함께 뒤에 한 글자가 붙은 경우 — 앞의 'ㅇㅠ'·'db' 만 바꾼다.
      const dd = v.slice(start - 3, start - 1);
      if (dd !== RECALL_DB && (dd === RECALL_DB_JAMO || dd.toLowerCase() === "db") && recallMpaBoundary(v, start - 3)) {
        return { s: start - 3, e: start - 1, old: dd, rep: RECALL_DB };
      }
      // '7ㅏㅎ '·'7 kg.' 처럼 IME 확정과 함께 뒤에 한 글자가 붙은 경우 — 앞의 'ㅏㅎ'·'kg' 만 바꾼다.
      const dk = v.slice(start - 3, start - 1);
      if (dk !== RECALL_KG && (dk === RECALL_KG_JAMO || dk.toLowerCase() === "kg") && recallMpaBoundary(v, start - 3)) {
        return { s: start - 3, e: start - 1, old: dk, rep: RECALL_KG };
      }
      // '10ㅣㅌ '·'10 LX.' 처럼 IME 확정과 함께 뒤에 한 글자가 붙은 경우 — 앞의 'ㅣㅌ'·'lx' 만 바꾼다.
      const dlx = v.slice(start - 3, start - 1);
      if (dlx !== RECALL_LX && (dlx === RECALL_LX_JAMO || dlx.toLowerCase() === "lx") && recallMpaBoundary(v, start - 3)) {
        return { s: start - 3, e: start - 1, old: dlx, rep: RECALL_LX };
      }
      // '10ㅊㅡ '·'30CM.' 처럼 IME 확정과 함께 뒤에 한 글자가 붙은 경우 — 앞의 'ㅊㅡ'·'cm' 만 바꾼다.
      const dcm = v.slice(start - 3, start - 1);
      if (dcm !== RECALL_CM && (dcm === RECALL_CM_JAMO || dcm.toLowerCase() === "cm") && recallMpaBoundary(v, start - 3)) {
        return { s: start - 3, e: start - 1, old: dcm, rep: RECALL_CM };
      }
      // '10ㅡㅡ '·'10mㅡ이상'·'10ㅡ ' 처럼 숫자 뒤 'ㅡㅡ'·'mㅡ'·'ㅡ' 에 꼬리 1자가 붙은 경우 — 앞 토큰만 'mm'·'m' 으로 바꾼다.
      const pm1 = v.slice(start - 3, start - 1);
      if ((pm1 === RECALL_MM_JAMO || pm1 === "m" + RECALL_DASH_JAMO) && /[0-9]/.test(v.charAt(start - 4))) {
        return { s: start - 3, e: start - 1, old: pm1, rep: RECALL_MM_UNIT };
      }
      if (v.charAt(start - 2) === RECALL_DASH_JAMO && /[0-9]/.test(v.charAt(start - 3))) {
        return { s: start - 2, e: start - 1, old: RECALL_DASH_JAMO, rep: RECALL_M_UNIT };
      }
    }
    if (afterIme && start >= 4) {
      const tri = v.slice(start - 4, start - 1);
      // '325mm2 '·'325ㅡㅡ2.' 처럼 IME 확정과 함께 뒤에 한 글자가 붙은 경우 — 앞의 3글자만 '㎟' 로 바꾼다.
      const rsq1 = recallSqmmRep(tri);
      if (rsq1 && recallMpaBoundary(v, start - 4)) return { s: start - 4, e: start - 1, old: tri, rep: rsq1 };
      // '325mm2로'·'325ㅡㅡ2이상'·'325mㅡ2이상' 처럼 IME 확정 뒤에 글자가 0~4자 이어 붙은 경우 — 앞의 3글자만 '㎟' 로 바꾼다.
      // 'ㅡㅡ'·'mㅡ'(→mm)·'ㅡ2'(→㎡) 규칙보다 먼저 본다.
      const tsq = v.slice(Math.max(0, start - 7), start).match(/(?:mm2|ㅡㅡ2|mㅡ2)(\S{0,4})$/i);
      if (tsq) {
        const tok = tsq[0].slice(0, tsq[0].length - tsq[1].length);
        const e = start - tsq[1].length;
        const s = e - 3;
        if (s >= 0 && recallMpaBoundary(v, s)) return { s: s, e: e, old: tok, rep: RECALL_SQMM };
      }
      if (/[0-9]도씨$/.test(tri)) return { s: start - 3, e: start - 1, old: "도씨", rep: RECALL_DEG_C };
      if (/[0-9]℃씨$/.test(tri)) return { s: start - 3, e: start - 1, old: RECALL_DEG_C + "씨", rep: RECALL_DEG_C };
      // '10ㅐㅗㅡ '·'10 ohm.' 처럼 IME 확정과 함께 뒤에 한 글자가 붙은 경우 — 앞의 'ㅐㅗㅡ'·'ohm' 만 바꾼다.
      const ro3 = recallOhmRep(tri);
      if (ro3 && recallMpaBoundary(v, start - 4)) return { s: start - 4, e: start - 1, old: tri, rep: ro3 };
      // '2.5ㅡㅔㅁ '·'2.5 mpa.' 처럼 IME 확정과 함께 뒤에 한 글자가 붙은 경우 — 앞의 'ㅡㅔㅁ'·'mpa' 만 바꾼다.
      if ((tri === RECALL_MPA_JAMO || tri === "mpa") && recallMpaBoundary(v, start - 4)) {
        return { s: start - 4, e: start - 1, old: tri, rep: RECALL_MPA };
      }
      // '2.5mㅔㅁ이상' 처럼 숫자 뒤 'mㅔㅁ' 에 꼬리 1자가 붙은 경우 — 앞의 'mㅔㅁ' 만 'MPa' 로 바꾼다.
      if (tri === RECALL_MPA_M_JAMO && /[0-9]/.test(v.charAt(start - 5))) {
        return { s: start - 4, e: start - 1, old: tri, rep: RECALL_MPA };
      }
      // '2.5ㅡㅔㅁ미만' 처럼 IME 확정 뒤에 글자가 2~4자 이어 붙은 경우 — 앞의 'ㅡㅔㅁ'·'mpa' 만 바꾼다.
      const tm = v.slice(Math.max(0, start - 7), start).match(/(?:ㅡㅔㅁ|mpa)(\S{0,4})$/);
      if (tm) {
        const e = start - tm[1].length;
        const s = e - 3;
        if (s >= 0 && recallMpaBoundary(v, s)) return { s: s, e: e, old: tm[0].slice(0, 3), rep: RECALL_MPA };
      }
      // '400ㅕㅡ이하'·'400um이하' 처럼 IME 확정 뒤에 글자가 1~4자 이어 붙은 경우 — 앞의 'ㅕㅡ'·'um' 만 바꾼다.
      const tu = v.slice(Math.max(0, start - 6), start).match(/(?:ㅕㅡ|um)(\S{0,4})$/);
      if (tu) {
        const e = start - tu[1].length;
        const s = e - 2;
        if (s >= 0 && recallMpaBoundary(v, s)) return { s: s, e: e, old: tu[0].slice(0, 2), rep: RECALL_MICRO };
      }
      // '70ㅇㅠ이상'·'70db이상' 처럼 IME 확정 뒤에 글자가 0~4자 이어 붙은 경우 — 앞의 'ㅇㅠ'·'db' 만 바꾼다.
      // 이미 정확한 'dB' 뒤에 글자가 이어 붙은 경우('70dB이상')는 건드리지 않는다.
      const td = v.slice(Math.max(0, start - 6), start).match(/(?:ㅇㅠ|db)(\S{0,4})$/i);
      if (td) {
        const tok = td[0].slice(0, td[0].length - td[1].length);
        const e = start - td[1].length;
        const s = e - tok.length;
        if (tok !== RECALL_DB && (tok === RECALL_DB_JAMO || tok.toLowerCase() === "db") && s >= 0 && recallMpaBoundary(v, s)) {
          return { s: s, e: e, old: tok, rep: RECALL_DB };
        }
      }
      // '7ㅏㅎ이하'·'7kg이하' 처럼 IME 확정 뒤에 글자가 0~4자 이어 붙은 경우 — 앞의 'ㅏㅎ'·'kg' 만 바꾼다.
      // 이미 정확한 'kg' 뒤에 글자가 이어 붙은 경우('7kg이하'·'7kg을')는 건드리지 않는다.
      const tk = v.slice(Math.max(0, start - 6), start).match(/(?:ㅏㅎ|kg)(\S{0,4})$/i);
      if (tk) {
        const tok = tk[0].slice(0, tk[0].length - tk[1].length);
        const e = start - tk[1].length;
        const s = e - tok.length;
        if (tok !== RECALL_KG && (tok === RECALL_KG_JAMO || tok.toLowerCase() === "kg") && s >= 0 && recallMpaBoundary(v, s)) {
          return { s: s, e: e, old: tok, rep: RECALL_KG };
        }
      }
      // '130ㅣ/ㅡㅑㅜ이상'·'130l/min이상' 처럼 IME 확정 뒤에 글자가 0~4자 이어 붙은 경우 — 앞의 'ㅣ/ㅡㅑㅜ'·'l/min' 만 바꾼다.
      // 이미 정확한 'L/min' 뒤에 글자가 이어 붙은 경우('130L/min이상')는 건드리지 않는다.
      const tl = v.slice(Math.max(0, start - 9), start).match(/(?:ㅣ\/ㅡㅑㅜ|l\/min)(\S{0,4})$/i);
      if (tl) {
        const tok = tl[0].slice(0, tl[0].length - tl[1].length);
        const e = start - tl[1].length;
        const s = e - 5;
        if (tok !== RECALL_LPM && (tok === RECALL_LPM_JAMO || tok.toLowerCase() === "l/min") && s >= 0 && recallMpaBoundary(v, s)) {
          return { s: s, e: e, old: tok, rep: RECALL_LPM };
        }
      }
      // '10ㅣㅌ이상'·'10LX이상' 처럼 IME 확정 뒤에 글자가 0~4자 이어 붙은 경우 — 앞의 'ㅣㅌ'·'lx' 만 바꾼다.
      // 이미 정확한 'lx' 뒤에 글자가 이어 붙은 경우('10lx이상')는 건드리지 않는다.
      const tx = v.slice(Math.max(0, start - 6), start).match(/(?:ㅣㅌ|lx)(\S{0,4})$/i);
      if (tx) {
        const tok = tx[0].slice(0, tx[0].length - tx[1].length);
        const e = start - tx[1].length;
        const s = e - 2;
        if (tok !== RECALL_LX && (tok === RECALL_LX_JAMO || tok.toLowerCase() === "lx") && s >= 0 && recallMpaBoundary(v, s)) {
          return { s: s, e: e, old: tok, rep: RECALL_LX };
        }
      }
      // '10ㅊㅡ이상'·'30CM이하' 처럼 IME 확정 뒤에 글자가 0~4자 이어 붙은 경우 — 앞의 'ㅊㅡ'·'cm' 만 바꾼다.
      // 이미 정확한 'cm' 뒤에 글자가 이어 붙은 경우('10cm이상')는 건드리지 않는다.
      const tcm = v.slice(Math.max(0, start - 6), start).match(/(?:ㅊㅡ|cm)(\S{0,4})$/i);
      if (tcm) {
        const tok = tcm[0].slice(0, tcm[0].length - tcm[1].length);
        const e = start - tcm[1].length;
        const s = e - 2;
        if (tok !== RECALL_CM && (tok === RECALL_CM_JAMO || tok.toLowerCase() === "cm") && s >= 0 && recallMpaBoundary(v, s)) {
          return { s: s, e: e, old: tok, rep: RECALL_CM };
        }
      }
      // '0.1ㅡㅐㅗㅡ이하'·'10ohm미만' 처럼 IME 확정 뒤에 글자가 0~4자 이어 붙은 경우 — 앞의 토큰만 바꾼다.
      // 긴 패턴('mohm'·'ㅡㅐㅗㅡ')이 먼저 잡히도록 교대로 긴 쪽을 앞에 둔다.
      const to = v.slice(Math.max(0, start - 8), start).match(/(?:mohm|ohm|ㅡㅐㅗㅡ|ㅐㅗㅡ)(\S{0,4})$/i);
      if (to) {
        const tok = to[0].slice(0, to[0].length - to[1].length);
        const e = start - to[1].length;
        const s = e - tok.length;
        const ro = recallOhmRep(tok);
        if (s >= 0 && ro && recallMpaBoundary(v, s)) return { s: s, e: e, old: tok, rep: ro };
      }
      // 숫자 뒤 'mㅐㅗㅡ' → '㏁' · 'mㅔㅁ' → 'MPa' · 'ㅡㅡ'/'mㅡ' → 'mm' · 'ㅡ' → 'm' — IME 확정 뒤에 글자가 1~4자 이어 붙은 경우.
      // 긴 패턴부터 보고, 바로 앞이 숫자([0-9])일 때만 바꾼다(뒤에 붙은 글자는 그대로 둔다).
      const tqm = v.slice(Math.max(0, start - 8), start).match(/(mㅐㅗㅡ)(\S{0,4})$/);
      if (tqm) {
        const e = start - tqm[2].length, s = e - 4;
        if (s >= 1 && /[0-9]/.test(v.charAt(s - 1))) return { s: s, e: e, old: RECALL_MOHM_M_JAMO, rep: RECALL_MEGAOHM };
      }
      const tmm = v.slice(Math.max(0, start - 7), start).match(/(mㅔㅁ)(\S{0,4})$/);
      if (tmm) {
        const e = start - tmm[2].length, s = e - 3;
        if (s >= 1 && /[0-9]/.test(v.charAt(s - 1))) return { s: s, e: e, old: RECALL_MPA_M_JAMO, rep: RECALL_MPA };
      }
      const tmm2 = v.slice(Math.max(0, start - 6), start).match(/(ㅡㅡ|mㅡ)(\S{0,4})$/);
      if (tmm2) {
        const e = start - tmm2[2].length, s = e - 2;
        if (s >= 1 && /[0-9]/.test(v.charAt(s - 1))) return { s: s, e: e, old: tmm2[1], rep: RECALL_MM_UNIT };
      }
      const tdm = v.slice(Math.max(0, start - 5), start).match(/ㅡ(\S{0,4})$/);
      if (tdm) {
        const e = start - tdm[1].length, s = e - 1;
        if (s >= 1 && /[0-9]/.test(v.charAt(s - 1))) return { s: s, e: e, old: RECALL_DASH_JAMO, rep: RECALL_M_UNIT };
      }
    }
    if (afterIme && start >= 5) {
      // '0.1ㅡㅐㅗㅡ '·'0.1 mohm.' 처럼 IME 확정과 함께 뒤에 한 글자가 붙은 경우 — 앞의 'ㅡㅐㅗㅡ'·'mohm' 만 바꾼다.
      const quad = v.slice(start - 5, start - 1);
      const ro4 = recallOhmRep(quad);
      if (ro4 && recallMpaBoundary(v, start - 5)) return { s: start - 5, e: start - 1, old: quad, rep: ro4 };
      // '0.1mㅐㅗㅡ미만' 처럼 숫자 뒤 'mㅐㅗㅡ' 에 꼬리 1자가 붙은 경우 — 앞의 'mㅐㅗㅡ' 만 '㏁' 로 바꾼다.
      if (quad === RECALL_MOHM_M_JAMO && /[0-9]/.test(v.charAt(start - 6))) {
        return { s: start - 5, e: start - 1, old: quad, rep: RECALL_MEGAOHM };
      }
    }
    if (afterIme && start >= 6) {
      // '130ㅣ/ㅡㅑㅜ '·'130 l/min.' 처럼 IME 확정과 함께 뒤에 한 글자가 붙은 경우 — 앞의 'ㅣ/ㅡㅑㅜ'·'l/min' 만 바꾼다.
      const q5t = v.slice(start - 6, start - 1);
      const r5t = recallLpmRep(q5t);
      if (r5t && recallMpaBoundary(v, start - 6)) return { s: start - 6, e: start - 1, old: q5t, rep: r5t };
    }
    return null;
  }
  function recallTextReplace(el, cand) {
    // 그 자리만 치환하고 커서는 원래 자리에서 바뀐 글자 수만큼만 옮긴다.
    // macOS 한글 IME(Chrome·Safari)는 setRangeText 로 값을 바꿔도 OS 레벨 조합 버퍼(마지막 '씨')를 비우지 못해
    // 다음 입력('ㅇ'+'ㅡ'+'ㄹ')과 합쳐 '79℃씽ㄹ' 처럼 튀어나온다. 치환 대상에 한글이 있는 경우(도씨·℃씨·ㅡ2·ㅡ3·ㅡㅔㅁ·ㅕㅡ)
    // blur → 치환 → focus 로 NSTextInputClient 조합 상태를 완전히 끊는다(포커스가 떠난 상태면 건드리지 않는다).
    const breakIme = RECALL_MAC_IME && RECALL_HANGUL_RE.test(String(cand.old || "")) && document.activeElement === el;
    const s0 = el.selectionStart, e0 = el.selectionEnd;
    const st = el.scrollTop;
    if (breakIme) el.blur();
    el.setRangeText(cand.rep, cand.s, cand.e, "preserve");
    const putCaret = function () {
      if (typeof s0 === "number" && s0 === e0 && s0 >= cand.e) {
        const c = s0 + cand.rep.length - (cand.e - cand.s);
        if (el.selectionStart !== c || el.selectionEnd !== c) el.setSelectionRange(c, c);
      }
    };
    putCaret();
    if (breakIme) {
      el.focus({ preventScroll: true });
      putCaret();
      el.scrollTop = st;
    }
    return true;
  }
  function recallMidDotApply(el, afterIme) {
    if (!el || el.tagName !== "TEXTAREA") return false;
    const cand = recallAutoCand(el, afterIme);
    if (!cand) return false;
    return recallTextReplace(el, cand);
  }
  // IME 커밋이 완전히 끝난 다음 틱에만 변환한다 — macOS 한글 IME(Chrome·Safari)는 compositionend 핸들러 안에서
  // 값(setRangeText)을 바꾸면 방금 커밋한 마지막 글자('씨')를 한 번 더 커밋해 '79℃씨' 가 된다.
  // 0ms 대신 30ms 여유를 두어 OS IME 의 compositionend + 후속 키 처리 사이클과 겹치지 않게 한다.
  // 아직 다음 글자를 조합 중이면 값을 바꾸면 조합이 깨지므로 바꿀 자리만 기억해 두고 조합이 끝나면 바꾼다.
  function recallImeSchedule(el) {
    if (recallImeTimer) clearTimeout(recallImeTimer);
    recallImeTimer = setTimeout(function () {
      recallImeTimer = 0;
      if (recallImeSettling === el) recallImeSettling = null;
      recallImeFlush(el);
    }, RECALL_IME_SETTLE_MS);
  }
  function recallImeTailCand(v, start) {
    // IME 조합 중인 꼬리 글자(0~4자)는 그대로 두고 그 앞 토큰만 바꿀 자리를 찾는다. 없으면 null.
    // 커서 앞 최대 8글자 안에서 [0-9](도씨|℃씨) 뒤에 조합 중인 글자가 0~4자 붙어 있는 경우
    const m = v.slice(Math.max(0, start - 8), start).match(/[0-9](도씨|℃씨)\S{0,4}$/);
    if (m) {
      const trailing = m[0].length - 1 - m[1].length;
      const e = start - trailing;
      return { s: e - 2, e: e, old: m[1], rep: RECALL_DEG_C };
    }
    // '2.5ㅡㅔㅁ미만' 처럼 'ㅡㅔㅁ'·'mpa' 뒤에 조합 중인 글자가 0~4자 붙어 있는 경우
    const jm = v.slice(Math.max(0, start - 11), start).match(/(?:ㅡㅔㅁ|mpa)(\S{0,4})$/);
    if (jm) {
      const e = start - jm[1].length;
      const s = e - 3;
      if (s >= 0 && recallMpaBoundary(v, s)) return { s: s, e: e, old: jm[0].slice(0, 3), rep: RECALL_MPA };
    }
    // '2.5mㅔㅁ미만' 처럼 숫자 뒤 'mㅔㅁ'('ㅡ'가 먼저 'm'으로 바뀐 뒤 'ㅔㅁ'을 이어 침) 뒤에 조합 중인 글자가 0~4자 붙은 경우
    const jmm = v.slice(Math.max(0, start - 7), start).match(/(mㅔㅁ)(\S{0,4})$/);
    if (jmm) {
      const e = start - jmm[2].length;
      const s = e - 3;
      if (s >= 1 && /[0-9]/.test(v.charAt(s - 1))) return { s: s, e: e, old: RECALL_MPA_M_JAMO, rep: RECALL_MPA };
    }
    // '400ㅕㅡ이하'·'400um이하' 처럼 'ㅕㅡ'·'um' 뒤에 조합 중인 글자가 0~4자 붙어 있는 경우
    const ju = v.slice(Math.max(0, start - 6), start).match(/(?:ㅕㅡ|um)(\S{0,4})$/);
    if (ju) {
      const e = start - ju[1].length;
      const s = e - 2;
      if (s >= 0 && recallMpaBoundary(v, s)) return { s: s, e: e, old: ju[0].slice(0, 2), rep: RECALL_MICRO };
    }
    // '0.1mㅐㅗㅡ미만' 처럼 숫자 뒤 'mㅐㅗㅡ'('ㅡ'가 먼저 'm'으로 바뀐 뒤 'ㅐㅗㅡ'를 이어 침) 뒤에 조합 중인 글자가 0~4자 붙은 경우
    const jmmo = v.slice(Math.max(0, start - 8), start).match(/(mㅐㅗㅡ)(\S{0,4})$/);
    if (jmmo) {
      const e = start - jmmo[2].length;
      const s = e - 4;
      if (s >= 1 && /[0-9]/.test(v.charAt(s - 1))) return { s: s, e: e, old: RECALL_MOHM_M_JAMO, rep: RECALL_MEGAOHM };
    }
    // '130ㅣ/ㅡㅑㅜ이상'·'130l/min이상' 처럼 'ㅣ/ㅡㅑㅜ'·'l/min' 뒤에 조합 중인 글자가 0~4자 붙어 있는 경우
    const jl = v.slice(Math.max(0, start - 9), start).match(/(?:ㅣ\/ㅡㅑㅜ|l\/min)(\S{0,4})$/i);
    if (jl) {
      const tok = jl[0].slice(0, jl[0].length - jl[1].length);
      const e = start - jl[1].length;
      const s = e - 5;
      if (tok !== RECALL_LPM && (tok === RECALL_LPM_JAMO || tok.toLowerCase() === "l/min") && s >= 0 && recallMpaBoundary(v, s)) {
        return { s: s, e: e, old: tok, rep: RECALL_LPM };
      }
    }
    // '0.1ㅡㅐㅗㅡ이하'·'10ohm미만' 처럼 'ㅡㅐㅗㅡ'·'mohm'·'ㅐㅗㅡ'·'ohm' 뒤에 조합 중인 글자가 0~4자 붙어 있는 경우
    const jo = v.slice(Math.max(0, start - 8), start).match(/(?:mohm|ohm|ㅡㅐㅗㅡ|ㅐㅗㅡ)(\S{0,4})$/i);
    if (jo) {
      const tok = jo[0].slice(0, jo[0].length - jo[1].length);
      const e = start - jo[1].length;
      const s = e - tok.length;
      const ro = recallOhmRep(tok);
      if (s >= 0 && ro && recallMpaBoundary(v, s)) return { s: s, e: e, old: tok, rep: ro };
    }
    // '325mm2이상'·'325ㅡㅡ2이상'·'325mㅡ2이상' 처럼 길이 3 패턴 뒤에 조합 중인 글자가 0~4자 붙어 있는 경우 — 앞의 3글자만 '㎟' 로 바꾼다.
    // 'ㅡㅡ'·'mㅡ'(→mm)·'ㅡ2'(→㎡) 규칙보다 먼저 본다.
    const jsq = v.slice(Math.max(0, start - 7), start).match(/(?:mm2|ㅡㅡ2|mㅡ2)(\S{0,4})$/i);
    if (jsq) {
      const tok = jsq[0].slice(0, jsq[0].length - jsq[1].length);
      const e = start - jsq[1].length;
      const s = e - 3;
      if (s >= 0 && recallMpaBoundary(v, s)) return { s: s, e: e, old: tok, rep: RECALL_SQMM };
    }
    // '10ㅡㅡ이상'·'10mㅡ이상'·'10ㅡ이상' 처럼 숫자 뒤 'ㅡㅡ'·'mㅡ'·'ㅡ' 뒤에 조합 중인 글자가 0~4자 붙어 있는 경우
    // 긴 패턴('ㅡㅡ'·'mㅡ')을 짧은 'ㅡ' 보다 먼저 본다.
    const jdd = v.slice(Math.max(0, start - 6), start).match(/(ㅡㅡ|mㅡ)(\S{0,4})$/);
    if (jdd) {
      const e = start - jdd[2].length;
      const s = e - 2;
      if (s >= 1 && /[0-9]/.test(v.charAt(s - 1))) return { s: s, e: e, old: jdd[1], rep: RECALL_MM_UNIT };
    }
    const jd1 = v.slice(Math.max(0, start - 5), start).match(/ㅡ(\S{0,4})$/);
    if (jd1) {
      const e = start - jd1[1].length;
      const s = e - 1;
      if (s >= 1 && /[0-9]/.test(v.charAt(s - 1))) return { s: s, e: e, old: RECALL_DASH_JAMO, rep: RECALL_M_UNIT };
    }
    // '70ㅇㅠ이상'·'70db이상' 처럼 'ㅇㅠ'·'db' 뒤에 조합 중인 글자가 0~4자 붙어 있는 경우
    const jd = v.slice(Math.max(0, start - 6), start).match(/(?:ㅇㅠ|db)(\S{0,4})$/i);
    if (jd) {
      const tok = jd[0].slice(0, jd[0].length - jd[1].length);
      const e = start - jd[1].length;
      const s = e - tok.length;
      if (tok !== RECALL_DB && (tok === RECALL_DB_JAMO || tok.toLowerCase() === "db") && s >= 0 && recallMpaBoundary(v, s)) {
        return { s: s, e: e, old: tok, rep: RECALL_DB };
      }
    }
    // '7ㅏㅎ이하'·'7kg이하' 처럼 'ㅏㅎ'·'kg' 뒤에 조합 중인 글자가 0~4자 붙어 있는 경우
    const jk = v.slice(Math.max(0, start - 6), start).match(/(?:ㅏㅎ|kg)(\S{0,4})$/i);
    if (jk) {
      const tok = jk[0].slice(0, jk[0].length - jk[1].length);
      const e = start - jk[1].length;
      const s = e - tok.length;
      if (tok !== RECALL_KG && (tok === RECALL_KG_JAMO || tok.toLowerCase() === "kg") && s >= 0 && recallMpaBoundary(v, s)) {
        return { s: s, e: e, old: tok, rep: RECALL_KG };
      }
    }
    // '10ㅣㅌ이상'·'10LX이상' 처럼 'ㅣㅌ'·'lx' 뒤에 조합 중인 글자가 0~4자 붙어 있는 경우
    const jx = v.slice(Math.max(0, start - 6), start).match(/(?:ㅣㅌ|lx)(\S{0,4})$/i);
    if (jx) {
      const tok = jx[0].slice(0, jx[0].length - jx[1].length);
      const e = start - jx[1].length;
      const s = e - 2;
      if (tok !== RECALL_LX && (tok === RECALL_LX_JAMO || tok.toLowerCase() === "lx") && s >= 0 && recallMpaBoundary(v, s)) {
        return { s: s, e: e, old: tok, rep: RECALL_LX };
      }
    }
    // '10ㅊㅡ이상'·'10CM이하' 처럼 'ㅊㅡ'·'cm' 뒤에 조합 중인 글자가 0~4자 붙어 있는 경우
    const jcm = v.slice(Math.max(0, start - 6), start).match(/(?:ㅊㅡ|cm)(\S{0,4})$/i);
    if (jcm) {
      const tok = jcm[0].slice(0, jcm[0].length - jcm[1].length);
      const e = start - jcm[1].length;
      const s = e - 2;
      if (tok !== RECALL_CM && (tok === RECALL_CM_JAMO || tok.toLowerCase() === "cm") && s >= 0 && recallMpaBoundary(v, s)) {
        return { s: s, e: e, old: tok, rep: RECALL_CM };
      }
    }
    return null;
  }
  function recallImeFlush(el) {
    if (!el || !el.isConnected || (el.id !== "recallMemo" && el.id !== "outlineMemo")) return false;
    if (recallImeEl === el) {
      if ((!recallImePending || recallImePending.el !== el) && el.selectionStart === el.selectionEnd) {
        const cand = recallImeTailCand(el.value, el.selectionStart);
        if (cand) recallImePending = { el: el, s: cand.s, e: cand.e, old: cand.old, rep: cand.rep };
      }
      return false;
    }
    let changed = false;
    const p = recallImePending;
    recallImePending = null;
    if (p && p.el === el && el.value.slice(p.s, p.e) === p.old) changed = recallTextReplace(el, p);
    if (recallMidDotApply(el, true)) changed = true;
    if (changed) { if (el.id === "outlineMemo") outlineMemoChanged(el); else recallMemoChanged(el); }
    return changed;
  }
  function recallMemoChanged(t) {
    const id = t.getAttribute && t.getAttribute("data-id");
    if (id) recallDrafts[id] = t.value;
    // 녹음 중에 직접 고치면 그 내용을 새 기준으로 삼는다(다음 말한 문장은 뒤에 붙는다).
    if (recallMic.active && recallMic.cardId === id) { recallMic.base = t.value; recallMic.interim = ""; }
    recallClearBtnPaint();
  }
  function recallErase(kind, quiet) {
    // 음성 지우기 — kind: "undo"(직전 덩어리) · "clear"(전체)
    const id = recallMic.cardId || paintedCardId;
    if (!id) return;
    const cur = micTrimEnd(recallDrafts[id] || recallMic.base || "");
    if (kind === "undo") {
      const st = recallUndoStack[id] || [];
      const prev = st.length ? st.pop() : recallDropLastChunk(cur);
      recallDrafts[id] = prev;
      recallMic.base = prev;
      recallMic.interim = "";
      if (!quiet) recallMicFlashMsg(prev ? "방금 붙인 줄을 지웠어요" : "메모를 비웠어요");
    } else {
      recallUndoPush(id, cur);
      recallDrafts[id] = "";
      recallMic.base = "";
      recallMic.interim = "";
      if (!quiet) recallMicFlashMsg("메모를 비웠어요");
    }
    const el = $("#recallMemo");
    if (el) el.value = micTrimEnd(recallMic.base);
    recallClearBtnPaint();
    recallMicBtnPaint();
  }
  function recallClearMemo() {
    // 메모 위 '지우기' 버튼 — 한 번에 비운다(비어 있으면 조용히 넘어간다).
    const id = paintedCardId;
    if (!id) return;
    const el = $("#recallMemo");
    const cur = micTrimEnd((el ? el.value : "") || recallDrafts[id] || "");
    if (!cur.trim()) { recallClearBtnPaint(); return; }
    recallUndoPush(id, cur);
    recallDrafts[id] = "";
    if (recallMic.cardId === id) { recallMic.base = ""; recallMic.interim = ""; }
    if (el) el.value = "";
    recallClearBtnPaint();
    recallMicFlashMsg("메모를 비웠어요");
  }
  function recallMicOnThisCard() {
    return !!(recallMic.cardId && paintedCardId === recallMic.cardId && recallMic.step === cardStep);
  }
  function recallMicBtnPaint() {
    const btn = $("#micBtn"), st = $("#micState");
    const on = !!(recallMic.active && recallMicOnThisCard());
    if (btn) {
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      const ico = btn.querySelector(".mic-ico");
      if (ico) ico.textContent = on ? "■" : "🎤";
      const lab = btn.querySelector(".mic-label");
      if (lab) lab.textContent = on ? "녹음 중지" : "말로 입력";
    }
    if (st) {
      st.textContent = on ? (recallMic.msg || "듣는 중…") : (recallMic.msg || "");
      st.classList.toggle("on", on);
    }
    const hint = $("#micHint");
    if (hint) hint.hidden = !on;
  }
  function recallMicMsg(msg) {
    recallMic.msg = msg || "";
    recallMicBtnPaint();
  }
  function recallMicPaint() {
    if (!recallMicOnThisCard()) return;
    const el = $("#recallMemo");
    if (el) {
      const txt = micPreview(recallMic.base, recallMic.interim);
      if (el.value !== txt) el.value = txt;
    }
    recallClearBtnPaint();
    recallMicBtnPaint();
  }
  function recallMicStart() {
    const Ctor = recallMicCtor();
    if (!Ctor) { recallMicMsg(RECALL_MIC_NOSUP); return; }
    if (recallMic.active) return;
    const id = paintedCardId;
    if (!id) return;
    recallMic.active = true;
    recallMic.want = true;
    recallMic.cardId = id;
    recallMic.step = cardStep;
    recallMic.base = micTrimEnd(recallDrafts[id] || "");
    recallMic.interim = "";
    recallMic.restarts = 0;
    recallMic.msg = "";
    let rec;
    try { rec = new Ctor(); } catch (e) { recallMic.active = false; recallMic.want = false; recallMicMsg(RECALL_MIC_NOSUP); return; }
    try {
      rec.lang = "ko-KR";
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
    } catch (e) {}
    rec.onresult = function (ev) {
      if (recallMic.rec !== rec) return;
      let interim = "";
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i];
        if (!r) continue;
        const txt = String((r[0] && r[0].transcript) || "");
        if (r.isFinal) {
          let say = micNorm(txt);
          // 말로 채점 — “다시 채점”·“애매 채점”·“알겠음 채점”·“완벽 채점”은 메모에 남기지 않고 바로 채점한다.
          const vgNow = voiceGradeMatch(say, false);
          if (vgNow) { recallMic.restarts = 0; performVoiceGrade(vgNow.g); return; }
          let stopNow = false;
          if (RECALL_STOP_CMD.test(say)) { say = say.replace(RECALL_STOP_CMD, " "); stopNow = true; }
          const er = recallVoiceErase(say);
          if (er) recallErase(er, false);
          else {
            // "두문자 보기"·"정답 보기"·"다음 카드" — 구문은 메모에 남기지 않고 앞의 말만 저장한 뒤 넘어간다.
            const nav = stopNow ? null : recallVoiceNav(say);
            if (nav) say = nav.text;
            if (say.trim()) {
              if (recallMic.cardId) recallUndoPush(recallMic.cardId, micTrimEnd(recallMic.base));
              recallMic.base = micAppendText(recallMic.base, say);
            }
            if (nav) {
              if (recallMic.cardId) recallDrafts[recallMic.cardId] = micTrimEnd(recallMic.base);
              recallMicNavGo(nav.act);
            }
          }
          recallMic.restarts = 0;
          if (stopNow) recallMicStop(true, RECALL_MIC_DONE);
        } else interim += txt;
      }
      recallMic.interim = interim;
      if (recallMic.cardId) recallDrafts[recallMic.cardId] = micTrimEnd(recallMic.base);
      recallMicPaint();
    };
    rec.onerror = function (ev) {
      if (recallMic.rec !== rec) return;
      const err = ev && ev.error ? String(ev.error) : "";
      if (err === "not-allowed" || err === "service-not-allowed") recallMicStop(true, RECALL_MIC_DENY);
      else if (err === "audio-capture") recallMicStop(true, RECALL_MIC_NOCAP);
      // no-speech·network·aborted 는 조용히 넘긴다(onend 에서 이어 듣는다).
    };
    rec.onend = function () {
      if (recallMic.rec !== rec || !recallMic.want) return;
      recallMic.restarts += 1;
      if (recallMic.restarts > 40) { recallMicStop(true, RECALL_MIC_STOPPED); return; }
      // 한 번 말하고 저절로 끝나면(모바일 브라우저가 흔하다) 조용히 다시 듣는다.
      setTimeout(function () {
        if (recallMic.rec !== rec || !recallMic.want) return;
        try { rec.start(); } catch (e) { recallMicStop(true, RECALL_MIC_STOPPED); }
      }, 150);
    };
    recallMic.rec = rec;
    try { rec.start(); }
    catch (e) { recallMic.rec = null; recallMic.active = false; recallMic.want = false; recallMicMsg(RECALL_MIC_STOPPED); return; }
    recallMicPaint();
  }
  function recallMicStop(commit, msg) {
    const was = recallMic.active;
    recallMic.want = false;
    recallMic.active = false;
    const rec = recallMic.rec;
    recallMic.rec = null;
    if (rec) {
      try { rec.onresult = null; rec.onerror = null; rec.onend = null; rec.stop(); } catch (e) {}
    }
    recallMic.interim = "";
    if (was && commit !== false && recallMic.cardId) {
      const txt = micTrimEnd(recallMic.base);
      if (txt) recallDrafts[recallMic.cardId] = txt;
    }
    recallMic.base = recallMic.cardId ? micTrimEnd(recallDrafts[recallMic.cardId] || "") : "";
    recallMic.msg = msg || "";
    recallMicPaint();
  }
  function recallMicToggle() {
    if (recallMic.active) { recallMicStop(true, ""); return; }
    recallMicStart();
  }
  function recallMicNavGo(act) {
    // 말로 단계·카드 넘기기 — 앞의 본문은 이미 recallDrafts 에 저장돼 있고,
    // paintStage 가 단계가 바뀌는 것을 보고 녹음을 안전하게 멈춘다.
    const deck = cardDeck();
    if (!deck.length) return;
    if (act === "hint") {
      if (cardStep === 0) { advanceCard(); toast("② 두문자 단계 — 말한 앞부분은 메모에 남겼습니다"); }
      else if (cardStep === 1) toast("이미 ② 두문자 단계입니다");
      else toast("지금은 ③ 정본 조문 단계입니다");
      return;
    }
    if (act === "answer") {
      if (cardStep < 2) {
        cardStep = 2;
        paintStage();
        toast("③ 정본 조문 단계 — 말한 앞부분은 메모에 남겼습니다");
      } else toast("이미 ③ 정본 조문 단계입니다");
      return;
    }
    if (act === "next") {
      moveCard(1);
      toast("다음 카드 — 말한 앞부분은 메모에 남겼습니다");
    }
  }
  function recallToolsHtml(c) {
    const on = !!(recallMic.active && recallMic.cardId === c.id && recallMic.step === cardStep);
    const has = !!String(recallDrafts[c.id] || "").trim();
    return '<div class="recall-tools">' +
      '<button class="mic-btn' + (on ? " on" : "") + '" id="micBtn" type="button" data-act="mic-toggle" aria-pressed="' + (on ? "true" : "false") + '" title="마이크에 대고 말하면 메모에 받아 적습니다">' +
      '<span class="mic-ico" aria-hidden="true">' + (on ? "■" : "🎤") + '</span><span class="mic-label">' + (on ? "녹음 중지" : "말로 입력") + '</span></button>' +
      '<button class="mic-btn clear' + (has ? "" : " off") + '" id="recallClearBtn" type="button" data-act="recall-clear"' + (has ? "" : " disabled") + ' title="메모를 비웁니다">' +
      '<span class="mic-ico" aria-hidden="true">🧹</span><span class="mic-label">지우기</span></button>' +
      cardQHintBtnHtml(c) +
      '<span class="mic-state' + (on ? " on" : "") + '" id="micState" role="status" aria-live="polite">' + esc(on ? (recallMic.msg || "듣는 중…") : (recallMic.msg || "")) + '</span>' +
      '<span class="mic-hint" id="micHint"' + (on ? "" : " hidden") + '>' + esc(RECALL_MIC_HINT) + '</span>' +
      '</div>';
  }

  /* ---------- ③ 정본 조문 키워드 자동 대조 ----------
     소방링고(drills.js)의 빈칸 키워드를 먼저 쓰고, 모자라면 cards.js 정본 본문에서
     숫자+단위와 핵심 법령 용어를 뽑아 채운다. 표기(쉼표·단위·공백·조사)는 정규화해 비교한다. */
  const KW_MAX = 8;
  const KW_DRILL_ENOUGH = 6;
  const KW_TERMS = [
    "특정소방대상물", "옥내소화전설비", "옥외소화전설비", "간이스프링클러설비", "스프링클러설비", "화재조기진압용",
    "자가발전설비", "축전지설비", "전기저장장치", "내연기관", "비상전원", "상용전원", "예비전원", "전원공급",
    "방화구획", "비상조명등", "전용배선", "내화배선", "내열배선", "내화전선", "난연성능", "인입개폐기", "주차단기",
    "변압기", "변전소", "분전반", "전선관", "제어반", "감시제어반", "종합방재반", "수신기", "발신기", "중계기",
    "음향장치", "시각경보장치", "경계구역", "감지기", "연기감지기", "열감지기", "불꽃감지기", "조기반응형",
    "축적기능", "비축적형", "축적형", "우선경보방식", "교차회로방식", "단독경보형감지기", "가압송수장치",
    "가압수조방식", "고가수조", "옥상수조", "압력수조", "저수량", "유효수량", "소화수조", "수원",
    "방수구", "송수구", "흡수구", "채수구", "방수압력", "방수량", "토출량", "정격토출량", "전양정", "양정",
    "체절운전", "충압펌프", "주펌프", "예비펌프", "펌프실", "물올림장치", "주배관", "가지배관", "교차배관",
    "수평주행배관", "성능시험배관", "순환배관", "시험배관", "개폐표시형밸브", "일제개방밸브", "감압밸브",
    "릴리프밸브", "자동배수밸브", "체크밸브", "유수검지장치", "압력스위치", "기동스위치", "유량계", "압력계",
    "수위계", "청소구", "행거", "폐쇄형", "개방형", "방수구역", "살수", "드렌처설비", "헤드",
    "제연설비", "제연경계", "배출풍도", "배출구", "배출량", "배출능력", "방연풍속", "차압", "과압방지장치",
    "공기유입구", "외기취입구", "송풍기", "배풍기", "전동기", "풍도", "댐퍼", "방화댐퍼", "전용의 전선관",
    "특별피난계단", "피난계단", "부속실", "비상용승강기", "승강장", "배연창", "배연설비",
    "소화기구", "소화기", "자동소화장치", "할론", "이산화탄소", "불활성기체", "할로겐화합물", "소화약제",
    "저장용기", "선택밸브", "방출헤드", "기동용기", "안전장치", "파괴판", "압력조정기", "자동폐쇄장치",
    "준비작동식", "습식", "건식", "일제살수식", "프리액션", "바닥면적", "연면적", "지하층", "최상층",
    "지표면", "건축물", "수평거리", "직선거리", "최단거리", "이격거리", "최대허용", "설계농도", "방출시간"
  ].sort(function (a, b) { return b.length - a.length; });
  const KW_NUM_RE = /(\d[\d,]*(?:\.\d+)?)\s*(제곱미터|세제곱미터|밀리미터|센티미터|메가파스칼|킬로파스칼|데시벨|리터|퍼센트|미터|시간|개소|층|mm|cm|MPa|kPa|dB|kg|L|%|분|초|개|회|종|배|도)/g;
  const KW_KO_DIGIT = { "영": 0, "공": 0, "일": 1, "이": 2, "삼": 3, "사": 4, "오": 5, "육": 6, "칠": 7, "팔": 8, "구": 9 };
  const KW_KO_UNIT = { "십": 10, "백": 100, "천": 1000 };

  function kwKo2num(word) {
    let total = 0, cur = 0;
    for (let i = 0; i < word.length; i++) {
      const ch = word.charAt(i);
      if (Object.prototype.hasOwnProperty.call(KW_KO_DIGIT, ch)) cur = KW_KO_DIGIT[ch];
      else if (Object.prototype.hasOwnProperty.call(KW_KO_UNIT, ch)) { cur = (cur || 1) * KW_KO_UNIT[ch]; total += cur; cur = 0; }
      else if (ch === "만") { total = (total + cur) * 10000; cur = 0; }
      else return null;
    }
    return total + cur;
  }
  function kwKoNum(s) {
    // 말로 적은 "이천·삼천·이만" 같은 한글 수를 숫자로 (한 글자 수는 '구분' 같은 낱말과 겹쳐 건드리지 않는다)
    return String(s || "").replace(/([영공일이삼사오육칠팔구십백천만]{2,})(?=\s*(?:제곱미터|세제곱미터|밀리미터|센티미터|메가파스칼|킬로파스칼|리터|퍼센트|미터|시간|층|개소|개|회|종|배|분|초|도|mm|cm|MPa|kPa|dB|L|%))/g, function (m) {
      const n = kwKo2num(m);
      return n === null ? m : String(n);
    });
  }
  function kwNorm(s) {
    let x = String(s || "");
    x = kwKoNum(x);
    x = x.replace(/(\d+)\s*천/g, function (m, d) { return String((+d) * 1000); });   // 3천 → 3000
    x = x.replace(/(\d+)\s*만/g, function (m, d) { return String((+d) * 10000); });  // 2만 → 20000
    x = x.replace(/(\d),(?=\d{3})/g, "$1");                       // 2,000 → 2000
    // 온도 표기 통일 — '830℃'·'830°C'·'830도씨' → '830도' (정본의 '830도'·'40℃' 표기를 모두 같은 값으로 비교한다)
    x = x.replace(/(\d)\s*(?:℃|°\s*[Cc]|도\s*씨|도\s*[Cc])/g, "$1도");
    x = x.replace(/℃|°\s*[Cc]/g, "도");
    x = x.replace(/세제곱미터|㎥|m3/gi, "㎥");   // '세제곱미터' 가 먼저다 — 뒤에 두면 '제곱미터' 로 조각나 '세㎡' 가 된다
    x = x.replace(/제곱미터|㎡|m²|m2/gi, "㎡");
    x = x.replace(/밀리미터|mm/gi, "mm");
    x = x.replace(/센티미터|cm/gi, "cm");
    // 마이크로미터 — '마이크로미터'·'㎛'(U+339B)·'μm'/'µm'·숫자 뒤 'um' 을 같은 토큰 '㎛' 로 통일한다.
    x = x.replace(/마이크로\s*미터|㎛|[μµ]m/gi, "㎛");
    x = x.replace(/(^|[\s0-9])um(?![A-Za-z])/gi, "$1㎛");
    // 옴 — '메가옴'·'㏁'(U+33C1)·'MΩ'/'MΩ'/'mΩ'·'mohm' 을 같은 토큰 '㏁' 으로, '옴'·'Ω'/'Ω'·'ohm' 을 'Ω' 으로 통일한다.
    // 메가옴을 먼저 바꿔야 'mohm' 의 'ohm'·'MΩ' 의 'Ω' 이 일반 옴으로 잘리지 않는다.
    x = x.replace(/메가\s*옴|메가\s*ohm|mega\s*ohm|mohm|[mM]\s*[ΩΩ]|㏁/gi, "㏁");
    x = x.replace(/옴|[ΩΩ]|ohm/gi, "Ω");
    x = x.replace(/메가파스칼|MPa|㎫/gi, "mpa");
    x = x.replace(/킬로파스칼|kPa/gi, "kpa");
    x = x.replace(/데시벨|dB/gi, "db");
    x = x.replace(/퍼센트|%/g, "%");
    x = x.replace(/미터/g, "m");
    x = x.replace(/리터/g, "l");
    x = x.replace(/(\d)\s*L(?![A-Za-z])/g, "$1l");
    // 낫표(「」)는 키워드 대조에서 무시한다 — 메모에 「소방시설법」처럼 적어도 낫표 없는 키워드와 같게 본다.
    x = x.replace(/[\s,·・"'“”‘’「」]+/g, "");
    return x.toLowerCase();
  }
  function kwHit(memoNorm, kwNormText) {
    if (!memoNorm || !kwNormText) return false;
    let from = 0, i;
    while ((i = memoNorm.indexOf(kwNormText, from)) >= 0) {
      const before = i > 0 ? memoNorm.charAt(i - 1) : "";
      const after = memoNorm.charAt(i + kwNormText.length) || "";
      const okBefore = !(/^\d/.test(kwNormText) && /\d/.test(before));
      const okAfter = !(/\d$/.test(kwNormText) && /\d/.test(after));
      if (okBefore && okAfter) return true;
      from = i + 1;
    }
    return false;
  }
  function kwPlain(html) {
    return String(html || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
      .replace(/\s+/g, " ")
      .trim();
  }
  function kwFromDrills(c) {
    const out = [];
    let list = [];
    try { list = Array.isArray(DRILLS) ? DRILLS : []; } catch (e) { list = []; }
    list.forEach(function (d) {
      if (!d || d.card !== c.id || !d.s2 || !d.s2.text) return;
      const re = /\{\{([^}]+)\}\}/g;
      let m;
      while ((m = re.exec(d.s2.text)) !== null) {
        const raw = String(m[1] || "").trim();
        if (raw) out.push(raw);
      }
    });
    return out;
  }
  function kwFromBody(c) {
    const text = kwPlain(c.body);
    const nums = [];
    let m;
    KW_NUM_RE.lastIndex = 0;
    while ((m = KW_NUM_RE.exec(text)) !== null) {
      const raw = String(m[0]).replace(/\s+/g, " ").trim();
      if (raw) nums.push(raw);
    }
    const hits = [];
    KW_TERMS.forEach(function (t) {
      let i = text.indexOf(t);
      while (i >= 0) { hits.push({ t: t, i: i, len: t.length }); i = text.indexOf(t, i + 1); }
    });
    hits.sort(function (a, b) { return b.len - a.len || a.i - b.i; });
    const taken = [], kept = [];
    hits.forEach(function (h) {
      const overlap = taken.some(function (r) { return h.i < r.i + r.len && r.i < h.i + h.len; });
      if (overlap) return;
      taken.push(h);
      kept.push(h);
    });
    kept.sort(function (a, b) { return a.i - b.i; });
    return nums.concat(kept.map(function (h) { return h.t; }));
  }
  function kwKeywords(c) {
    const out = [], seen = [];
    function push(raw) {
      const n = kwNorm(raw);
      if (!n) return false;
      if (seen.some(function (o) { return o === n || o.indexOf(n) >= 0 || n.indexOf(o) >= 0; })) return false;
      seen.push(n);
      out.push({ raw: String(raw).trim(), norm: n });
      return true;
    }
    const drill = kwFromDrills(c).filter(function (r) { return !!kwNorm(r); });
    drill.forEach(function (r) { if (out.length < KW_MAX) push(r); });
    if (out.length < KW_DRILL_ENOUGH && c.body) {
      kwFromBody(c).forEach(function (r) { if (out.length < KW_MAX) push(r); });
    }
    return out.slice(0, KW_MAX);
  }
  function kwCompare(c, draft) {
    const kws = kwKeywords(c || {});
    const memo = kwNorm(draft);
    const hits = [], miss = [];
    kws.forEach(function (k) { (kwHit(memo, k.norm) ? hits : miss).push(k); });
    return { kws: kws, hits: hits, miss: miss, memo: memo };
  }
  function kwExcerpt(draft) {
    const one = String(draft || "").replace(/\s+/g, " ").trim();
    return one.length > 52 ? one.slice(0, 52) + "…" : one;
  }
  function kwMarkHtml(html, miss) {
    if (!miss || !miss.length) return html;
    const forms = [];
    miss.forEach(function (k) { if (k.raw && forms.indexOf(k.raw) < 0) forms.push(k.raw); });
    if (!forms.length) return html;
    forms.sort(function (a, b) { return b.length - a.length; });
    let re;
    try {
      re = new RegExp(forms.map(function (s) {
        return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s*");
      }).join("|"), "g");
    } catch (e) { return html; }
    const wrap = document.createElement("div");
    wrap.innerHTML = String(html || "");
    if (!document.createTreeWalker) return html;
    const walker = document.createTreeWalker(wrap, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let budget = 24;
    const used = {};
    nodes.forEach(function (node) {
      const txt = node.nodeValue || "";
      if (!txt || budget <= 0) return;
      re.lastIndex = 0;
      if (!re.test(txt)) return;
      re.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let last = 0, m;
      while ((m = re.exec(txt)) !== null && budget > 0) {
        if (!m[0]) { re.lastIndex += 1; continue; }
        if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        const key = m[0].replace(/\s+/g, "");
        // 같은 키워드는 본문에서 두 번까지만 표시한다(반복 조문이 너무 붉어지지 않게).
        if ((used[key] || 0) >= 2) {
          frag.appendChild(document.createTextNode(m[0]));
        } else {
          used[key] = (used[key] || 0) + 1;
          const mk = document.createElement("mark");
          mk.className = "kw-miss";
          mk.setAttribute("title", "내 인출에 빠진 키워드");
          mk.textContent = m[0];
          frag.appendChild(mk);
          budget -= 1;
        }
        last = m.index + m[0].length;
      }
      if (last === 0) return;
      if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
      if (node.parentNode) node.parentNode.replaceChild(frag, node);
    });
    return wrap.innerHTML;
  }
  function kwBarHtml(cmp, draft) {
    if (!cmp || !cmp.kws.length) return "";
    const n = cmp.kws.length, hit = cmp.hits.length, miss = cmp.miss.length;
    return '<div class="kwbar" data-kw-hit="' + hit + '" data-kw-total="' + n + '">' +
      '<span class="kw-chip hit' + (miss ? "" : " full") + '">✓ 맞힘 <b>' + hit + '</b>/' + n + '</span>' +
      (miss
        ? '<span class="kw-chip miss">✕ 빠짐 <b>' + miss + '</b></span>'
        : '<span class="kw-chip done">모두 맞힘 🎉</span>') +
      '<span class="kw-memoline" title="내가 적은 인출">✏️ ' + esc(kwExcerpt(draft)) + '</span>' +
      '</div>' +
      kwMissListHtml(cmp);
  }
  /* ---------- 3순위 · ③단계 빠진 키워드 재인출 체크 ----------
     빠진 키워드를 입으로 다시 읊거나 칩을 눌러 확인하면 초록 ✓ 로 바뀌고,
     맞힘/빠짐 숫자와 정본 빨간 줄도 함께 줄어든다. 그 카드를 보는 동안만 기억한다. */
  function kwRecheckExtra(id) {
    if (!kwRecheck.cardId || kwRecheck.cardId !== id) return "";
    const man = Object.keys(kwRecheck.manual).map(function (k) { return kwRecheck.manual[k]; });
    return [kwRecheck.said].concat(man).filter(function (s) { return !!String(s || "").trim(); }).join("\n");
  }
  function kwRecheckClear() {
    kwRecheck.all = [];
    kwRecheck.said = "";
    kwRecheck.manual = {};
    kwRecheck.interim = "";
    kwRecheck.msg = "";
  }
  function kwRecheckStop(msg) {
    kwRecheck.want = false;
    kwRecheck.active = false;
    const rec = kwRecheck.rec;
    kwRecheck.rec = null;
    if (rec) {
      try { rec.onresult = null; rec.onerror = null; rec.onend = null; rec.stop(); } catch (e) {}
    }
    kwRecheck.interim = "";
    kwRecheck.msg = msg || "";
  }
  function kwRecheckLeave() {
    kwRecheckStop("");
    kwRecheck.cardId = null;
    kwRecheckClear();
  }
  function kwRecheckStart() {
    const Ctor = recallMicCtor();
    if (!Ctor) { kwRecheck.msg = RECALL_MIC_NOSUP; kwRecheckPaintState(); return; }
    if (kwRecheck.active) return;
    const id = paintedCardId;
    if (!id || cardStep !== 2) return;
    if (recallMic.active) recallMicStop(true, "");    // 마이크는 한 번에 하나만
    kwRecheck.active = true;
    kwRecheck.want = true;
    kwRecheck.cardId = id;
    kwRecheck.interim = "";
    kwRecheck.msg = "";
    kwRecheck.restarts = 0;
    let rec;
    try { rec = new Ctor(); } catch (e) { kwRecheck.active = false; kwRecheck.want = false; kwRecheck.msg = RECALL_MIC_NOSUP; kwRecheckPaintState(); return; }
    try {
      rec.lang = "ko-KR";
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
    } catch (e) {}
    rec.onresult = function (ev) {
      if (kwRecheck.rec !== rec) return;
      let interim = "", gotFinal = false;
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i];
        if (!r) continue;
        const txt = String((r[0] && r[0].transcript) || "");
        if (r.isFinal) {
          const add = micNorm(micTermFix(txt));
          if (add.trim()) {
            kwRecheck.said = micTrimEnd((kwRecheck.said ? kwRecheck.said + " " : "") + add);
            gotFinal = true;
          }
        } else interim += txt;
      }
      kwRecheck.restarts = 0;
      kwRecheck.interim = micNorm(interim);
      if (gotFinal) paintStage();          // 맞힘/빠짐·칩·빨간 줄을 다시 계산한다
      else kwRecheckPaintState();
    };
    rec.onerror = function (ev) {
      if (kwRecheck.rec !== rec) return;
      const err = ev && ev.error ? String(ev.error) : "";
      if (err === "not-allowed" || err === "service-not-allowed") {
        kwRecheckStop(RECALL_MIC_DENY); kwRecheckPaintState();
      } else if (err === "audio-capture") {
        kwRecheckStop(RECALL_MIC_NOCAP); kwRecheckPaintState();
      }
    };
    rec.onend = function () {
      if (kwRecheck.rec !== rec || !kwRecheck.want) return;
      kwRecheck.restarts += 1;
      if (kwRecheck.restarts > 40) { kwRecheckStop(RECALL_MIC_STOPPED); kwRecheckPaintState(); return; }
      setTimeout(function () {
        if (kwRecheck.rec !== rec || !kwRecheck.want) return;
        try { rec.start(); } catch (e) { kwRecheckStop(RECALL_MIC_STOPPED); kwRecheckPaintState(); }
      }, 150);
    };
    kwRecheck.rec = rec;
    try { rec.start(); }
    catch (e) {
      kwRecheck.rec = null; kwRecheck.active = false; kwRecheck.want = false;
      kwRecheck.msg = RECALL_MIC_STOPPED; kwRecheckPaintState(); return;
    }
    kwRecheckPaintState();
  }
  function kwRecheckToggle() {
    if (kwRecheck.active) { kwRecheckStop(""); paintStage(); return; }
    kwRecheckStart();
    paintStage();
  }
  function kwRecheckChip(raw) {
    if (!raw || !kwRecheck.cardId || kwRecheck.cardId !== paintedCardId || cardStep !== 2) return;
    const key = kwNorm(raw);
    if (kwRecheck.manual[key]) delete kwRecheck.manual[key];
    else kwRecheck.manual[key] = raw;
    paintStage();
  }
  function kwRecheckStateText(cmp) {
    if (kwRecheck.active) {
      if (kwRecheck.interim) return "듣는 중… " + kwRecheck.interim;
      return "빠진 키워드를 입으로 다시 읊어 보세요 — 초록으로 바뀝니다";
    }
    if (kwRecheck.msg) return kwRecheck.msg;
    if (cmp && !cmp.miss.length) return "빠진 키워드를 모두 확인했습니다 ✓";
    return "칩을 누르면 확인함으로 표시됩니다 · 저장하지 않습니다";
  }
  function kwRecheckPaintState() {
    const btn = $("#kwRecheckBtn"), st = $("#kwRecheckState");
    if (btn) {
      btn.classList.toggle("on", !!kwRecheck.active);
      btn.setAttribute("aria-pressed", kwRecheck.active ? "true" : "false");
      const ico = btn.querySelector(".mic-ico");
      if (ico) ico.textContent = kwRecheck.active ? "■" : "🎤";
      const lab = btn.querySelector(".mic-label");
      if (lab) lab.textContent = kwRecheck.active ? "듣는 중지" : "빠진 것만 다시 말하기";
    }
    if (st) st.textContent = kwRecheckStateText(null);
  }
  function kwMissListHtml(cmp) {
    if (!cmp || !cmp.kws.length) return "";
    const list = kwRecheck.all.length ? kwRecheck.all : cmp.miss;
    if (!list.length) return "";
    const anyMiss = cmp.miss.length > 0;
    const chips = list.map(function (k) {
      const ok = kwHit(cmp.memo, k.norm);
      return '<button class="kw-miss-chip' + (ok ? " ok" : "") + '" type="button" data-act="kw-recheck-chip" data-kw="' + esc(k.raw) + '" aria-pressed="' + (ok ? "true" : "false") + '" title="' + (ok ? "확인함 — 다시 누르면 해제" : "눌러서 확인함으로 표시") + '"><b>' + (ok ? "✓ " : "") + esc(k.raw) + '</b></button>';
    }).join("");
    return '<div class="kw-misslist"><span>빠진 키워드</span>' + chips +
      '<em>' + (anyMiss ? "정본에서 빨간 줄로 표시했습니다" : "모두 확인했습니다") + '</em></div>' +
      (anyMiss
        ? '<div class="kw-recheck" id="kwRecheck">' +
            '<button class="mic-btn recheck' + (kwRecheck.active ? " on" : "") + '" id="kwRecheckBtn" type="button" data-act="kw-recheck-toggle" aria-pressed="' + (kwRecheck.active ? "true" : "false") + '">' +
            '<span class="mic-ico" aria-hidden="true">' + (kwRecheck.active ? "■" : "🎤") + '</span><span class="mic-label">' + (kwRecheck.active ? "듣는 중지" : "빠진 것만 다시 말하기") + '</span></button>' +
            '<span class="kw-recheck-state" id="kwRecheckState" role="status" aria-live="polite">' + esc(kwRecheckStateText(cmp)) + '</span>' +
          '</div>'
        : '');
  }


  let relearnQueue = [];         // 당일 '다시' 누른 카드 id 순서(뒤로 미루기용)
  let clozeRelearnQueue = [];    // 빈칸 퀴즈용 별도 재학습 큐
  let cardPos = 0;
  let paintedCardId = null;      // paintStage 가 마지막으로 그린 카드 id(마이크 상태 판정용)
  let subOpen = {};
  let clauseOpen = {};   // 세부 주제별 조문 펼침 상태 (기억만, 저장 안 함)
  let peOpen = {};       // #nftc 최근 기출(24~26회) 접기 펼침 상태 (기억만, 저장 안 함)
  let btListOpen = false; // #exam 밴드스터디 주간테스트 목록 전체 접기 펼침 상태 (기본 접힘, 기억만·저장 안 함)
  let btOpen = {};       // #exam 밴드스터디 주간테스트 주차 접기 펼침 상태 (기억만, 저장 안 함)
  let msOpen = false;    // 🏠 D-Day & 마일스톤 펼침 상태 (기억만, 저장 안 함)
  let msDoneOpen = false; // 🏠 완료된 마일스톤 접힌 목록 펼침 상태 (기억만, 저장 안 함)
  let rmapOpen = false;  // 🏠 2027 전략 · 비율 & 하루 시간표 펼침 상태 (기억만, 저장 안 함)
  let peWrite = {};      // 기출 문항 '백지 써보기' 입력칸 펼침 상태 (기억만)
  let peAns = {};        // 기출 문항 '모범답안 보기' 펼침 상태 (기억만)
  let peDrafts = {};     // 기출 문항 백지 인출 입력값 (세션 내 기억만 — 저장·동기화 안 함)
  let cardStep = 0;   // 0 = 문제 · 1 = 두문자 · 2 = 정본 조문
  let cardSkelOpen = false;   // 2026-12-17 ②단계 숫자·뼈대 힌트 펼침 — 카드가 바뀌면 자동으로 접힌다
  let cardSkelCard = null;    // 마지막으로 ②단계 힌트를 연 카드 id
  let cardQHintOpen = false;  // 2026-12-20 ①·②단계 문제 힌트 접힘 — 카드·단계가 바뀌면 자동으로 접힌다
  let cardQHintKey = null;    // 마지막으로 문제 힌트를 연 '카드id:단계' 키
  let nftcFilter = "all";
  let nftcQuery = "";
  let nftcSort = "order";
  let noteFilter = "all";
  let importPayload = null;
  let resetArmed = false;

  /* ================= 5. 렌더 ================= */

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function paintSaved() {
    const t = today();
    $("#todayLabel").textContent = dateLabel(t);
    const el = $("#footSaved");
    if (!lastSaved) { el.textContent = "이번 방문에 변경 없음"; return; }
    el.textContent = pad(lastSaved.getHours()) + ":" + pad(lastSaved.getMinutes()) + ":" + pad(lastSaved.getSeconds());
  }

  function renderChrome() {
    const t = today();
    const left = diffDays(TARGET, t);
    const dd = $("#sideDday");
    if (dd) dd.textContent = ddayChip(EXAM_DAY_1);
    const dd2 = $("#sideExam2");
    if (dd2) dd2.textContent = "2차 " + dateShort(EXAM_DAY_2) + " · " + ddayChip(EXAM_DAY_2);
    const topics = nftcDoneTopics();
    const pct = Math.round(topics / TOTAL_TOPICS * 100);
    const bar = $("#sideBar");
    if (bar) bar.style.width = pct + "%";
    const sub = $("#sideSub");
    if (sub) sub.textContent = "NFTC 179개 중 " + topics + "개 · 1회독 마감 " + ddayChip(TARGET);

    const top = $("#topDday");
    if (top) top.textContent = "1차 " + ddayChip(EXAM_DAY_1);
    const top2 = $("#topDday2");
    if (top2) top2.textContent = "2차 " + ddayChip(EXAM_DAY_2);
    $("#navOv").textContent = reviewCodes().length;
    $("#navNftc").textContent = nftcDoneItems() + "/34";
    if ($("#navCards")) $("#navCards").textContent = dueCards().length;
    if ($("#navOutline")) $("#navOutline").textContent = outlineDoneCount() + "/" + outlineMainUnits().length;
    if ($("#navGame")) $("#navGame").textContent = (Number(gameStats.A.plays) || 0) + (Number(gameStats.B.plays) || 0) + (Number(gameStats.C.plays) || 0) + (Number(gameStats.D ? gameStats.D.plays : 0) || 0);
    if ($("#navDrill")) $("#navDrill").textContent = drillPoolDone(drillCardPool()) + "/" + drillCardPool().length;
    const e = examPct("1차");
    $("#navExam").textContent = e.pct + "%";
    $("#navKit").textContent = tapeDoneCount() + "/" + TAPES.length;
    if ($("#navStudy")) $("#navStudy").textContent = fmtMinShort(studyMs(studyToday()) + timerElapsed());
    $("#themeIcon").textContent = document.documentElement.dataset.theme === "dark" ? "☀️" : "🌙";
    $("#themeLabel").textContent = document.documentElement.dataset.theme === "dark" ? "라이트 모드" : "다크 모드";
    paintSaved();
  }

  function show(next) {
    if (recallMic.active) recallMicStop(true, "");   // 탭을 옮기면 녹음을 멈춘다
    if (outlineMic.active) outlineMicStop(true, ""); // 뼈대 인출 음성 입력도 함께 멈춘다
    if (kwRecheck.active) kwRecheckStop("");
    // 화면을 벗어나면 음성 채점을 안전하게 정리한다.
    if (next !== view && voiceGrade.active) voiceGradeStop("");
    if (next !== "drill") drillFromCard = null;       // 다른 탭으로 나가면 카드 복귀 지점도 끝난다
    tlClosePop();                                     // 타임라인 편집 팝오버도 닫는다
    if (view === "game" && next !== "game") gameOnLeave();
    if (next === "game" && view !== "game") gameOnEnter();
    view = next;
    Object.keys(TITLES).forEach(k => {
      const v = $("#view-" + k);
      if (v) v.hidden = (k !== next);
      const n = $('.nav-i[data-view="' + k + '"]');
      if (n) {
        n.classList.toggle("on", k === next);
        if (k === next) n.setAttribute("aria-current", "page");
        else n.removeAttribute("aria-current");
      }
    });
    const tt = TITLES[next];
    $("#pageTitle").textContent = tt[0];
    $("#pageLead").textContent = tt[1];
    renderView();
    if (location.hash !== "#" + next) {
      try { history.replaceState(null, "", "#" + next); } catch (e) { }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderView() {
    renderChrome();
    if (view === "overview") renderOverview();
    else if (view === "map") { if (window.FX_MASTER_MAP) window.FX_MASTER_MAP.render(); }
    else if (view === "study") renderStudy();
    else if (view === "nftc") renderNftc();
    else if (view === "cards") renderCards();
    else if (view === "outline") renderOutline();
    else if (view === "game") renderGame();
    else if (view === "drill") renderDrill();
    else if (view === "exam") renderExam();
    else if (view === "law") { if (window.FX_LAW_MAP) window.FX_LAW_MAP.render(); }
    else if (view === "mech") { if (window.FX_MECH_GUIDE) window.FX_MECH_GUIDE.render(); }
    else if (view === "kit") renderKit();
    paintTimer();
  }

  /* ---------- 5.1 overview ---------- */

  /* 마일스톤 완료 체크(넘기기) — fx27_milestone_done[id] = 완료 날짜.
     체크하면 활성 카드 그리드에서 빠져 아래 '완료된 마일스톤 (N)' 접힌 줄로 넘어가고,
     상단 요약의 1차·2차는 체크되지 않은 1차·2차 시험(exam)의 D-day 를 보여 준다. */
  function toggleMilestone(id) {
    const m = MILESTONES.find(x => x.id === id);
    if (!m) return;
    if (S.milestones[id]) {
      delete S.milestones[id];
      save(MILESTONE_KEY, S.milestones);
      if (view === "overview") renderOverview();
      toast("'" + m.key + "' 마일스톤을 되돌렸습니다");
    } else {
      S.milestones[id] = today();
      save(MILESTONE_KEY, S.milestones);
      if (view === "overview") renderOverview();
      toast("'" + m.key + "' 완료 체크 — 완료된 마일스톤으로 넘겼습니다");
    }
  }

  function milestonesHtml() {
    const t = today();
    const done = MILESTONES.filter(m => S.milestones[m.id]);
    const left = MILESTONES.filter(m => !S.milestones[m.id]);
    /* 상단 요약은 남은 1차·2차 시험(exam)의 D-day — 단계(phase)·공고(wait)·1회독 목표(goal)가 끼어들지 않게 한다. */
    const head = left.filter(m => m.kind === "exam").slice(0, 2);
    let sub;
    if (head.length === 0) sub = "남은 주요 일정 없음";
    else sub = head.map(m => (m.id === "round1-exam" ? "1차 " : m.id === "round2-exam" ? "2차 " : "") + esc(m.date ? ddayText(m.date) : "미정")).join(" · ");

    let h = '<details class="sec ms-fold"' + (msOpen ? ' open' : '') + '>' +
      '<summary class="sec-head ms-sum"><h2>D-Day & 마일스톤</h2>' +
      '<span class="sub">' + sub + ' · <span class="ms-tgl"><span class="t-open">펼치기 ▾</span><span class="t-close">접기 ▴</span></span></span></summary>';

    if (left.length) {
      h += '<div class="grid g3 ms-grid" style="margin-top:10px">';
      left.forEach(m => {
        const d = m.date ? ddayText(m.date) : "미정";
        const past = !!m.date && diffDays(m.date, t) < 0;
        h += '<div class="ms ' + m.kind + (past ? ' past' : '') + '" data-ms-card="' + esc(m.id) + '">' +
          '<div class="ms-top"><span class="ms-k">' + esc(m.key) + (past ? '<em class="ms-pasttag">지남</em>' : '') + '</span>' +
          '<button class="ms-chk" type="button" data-act="ms-toggle" data-ms="' + esc(m.id) + '" role="checkbox" aria-checked="false" aria-label="' + esc(m.title) + ' 완료 체크" title="완료 체크 — 완료된 마일스톤으로 넘깁니다"><span class="ms-box" aria-hidden="true">✓</span><span>완료</span></button></div>' +
          '<div class="ms-d">' + esc(d) + '</div>' +
          '<div class="ms-t">' + esc(m.title) + '</div>' +
          '<div class="ms-s">' + (m.date ? esc(dateShort(m.date)) + ' · ' : '') + esc(m.sub) + '</div>' +
          '</div>';
      });
      h += '</div>';
    } else {
      h += '<div class="note ms-empty" style="margin-top:10px">체크되지 않은 마일스톤이 없습니다 — 아래 <b>완료된 마일스톤</b>에서 체크를 풀면 이 자리로 돌아옵니다.</div>';
    }

    if (done.length) {
      h += '<details class="ms-done-fold"' + (msDoneOpen ? ' open' : '') + '>' +
        '<summary class="ms-done-sum"><span class="ms-done-c" aria-hidden="true">✓</span><span class="ms-done-lb">완료된 마일스톤 <b>' + done.length + '</b></span>' +
        '<span class="ms-done-hint"><span class="t-open">펼쳐서 복원 ▾</span><span class="t-close">접기 ▴</span></span></summary>' +
        '<div class="ms-done-list">';
      done.forEach(m => {
        const at = S.milestones[m.id];
        h += '<button class="ms-done-row" type="button" data-act="ms-toggle" data-ms="' + esc(m.id) + '" role="checkbox" aria-checked="true" aria-label="' + esc(m.title) + ' 완료 해제" title="누르면 완료 체크를 풀어 활성 목록으로 되돌립니다">' +
          '<span class="ms-box" aria-hidden="true">✓</span>' +
          '<span class="ms-done-t"><b>' + esc(m.key) + '</b> ' + esc(m.title) + '</span>' +
          '<span class="ms-done-d">' + (m.date ? esc(dateShort(m.date)) + ' · ' + esc(ddayText(m.date)) : '') + (at ? ' · 완료 ' + esc(md(at)) : '') + '</span>' +
          '<span class="ms-done-restore">복원</span></button>';
      });
      h += '</div></details>';
    }
    h += '</details>';
    return h;
  }

  /* 🧭 2027 전략 · 비율 & 하루 시간표 — 2026-12-27 설명회 1~3부 반영 전략 카드의 웹앱 요약(기본 접힘).
     내용은 정적 안내이고 상태는 rmapOpen(메모리)뿐 — 저장 키를 만들지 않는다. */
  function roadmapHtml() {
    let h = '<details class="sec rmap-fold"' + (rmapOpen ? ' open' : '') + '>' +
      '<summary class="sec-head rmap-sum"><h2>🧭 2027 전략 · 비율 &amp; 하루 시간표</h2>' +
      '<span class="sub">1/1~3/31 2차 6 : 1차 4 · 4/24~30 1차 올인 · 5/2~ 2차 올인 · <span class="rmap-tgl"><span class="t-open">펼치기 ▾</span><span class="t-close">접기 ▴</span></span></span></summary>' +
      '<div class="panel rmap-body">' +

      '<div class="rmap-blk"><div class="rmap-h">📊 단계별 비율</div><div class="rmap-ratios">' +
        '<div class="rmap-ratio hot"><span class="rmap-d">1/1~3/31</span><b>2차 6 : 1차 4</b><span class="rmap-s">안전권(1차 60~70점) 시 7 : 3</span></div>' +
        '<div class="rmap-ratio"><span class="rmap-d">4/24~4/30</span><b>1차 올인</b><span class="rmap-s">단, 3월 말 60점 미달 시 4월 전체 올인</span></div>' +
        '<div class="rmap-ratio"><span class="rmap-d">5/2~9/4</span><b>2차 올인</b><span class="rmap-s">표준 점검절차 · 수신기 조작 · 위반 지적+근거 화안기 · 모의고사</span></div>' +
      '</div></div>' +

      '<div class="rmap-blk"><div class="rmap-h">🎯 집중 vs 힘 빼기</div>' +
        '<div class="rmap-focus"><span class="rmap-tag on">집중</span><span class="rmap-chips">' +
          '<span>기계 유체·수리계산</span><span>법령 긴 지문(건축법 소방·초고층법)</span><span>위험물 성상·반응식·소화방법</span><span>별표 4·시행규칙 3·4</span><span>작동·종합점검표·계통도·압력챔버</span>' +
        '</span></div>' +
        '<div class="rmap-focus"><span class="rmap-tag off">힘 빼기</span><span class="rmap-chips">' +
          '<span>법령 개정 이력</span><span>위험물 시설기준</span><span>성능위주설계 대상 목록</span><span>서식 통암기</span>' +
        '</span></div></div>' +

      '<div class="rmap-blk"><div class="rmap-h">🕐 하루 시간표 <small>실측 기억률 기반</small></div><div class="rmap-times">' +
        '<div class="rmap-time am"><b>오전 06~12시</b><span class="rmap-pct">기억률 52.5%</span><span class="rmap-act">화안기·별표 암기</span></div>' +
        '<div class="rmap-time pm"><b>오후 13~18시</b><span class="rmap-pct">1차 집중</span><span class="rmap-act">1차 계산 손풀이·기출</span></div>' +
        '<div class="rmap-time eve"><b>저녁 19~23시</b><span class="rmap-pct">기억률 6.9%</span><span class="rmap-act">새 암기 X·강의·계통도·오답</span></div>' +
      '</div></div>' +
      '</div></details>';
    return h;
  }
  function renderOverview() {
    const t = today();
    const topics = nftcDoneTopics();
    const pct = Math.round(topics / TOTAL_TOPICS * 100);
    const left = diffDays(TARGET, t);
    const remain = TOTAL_TOPICS - topics;
    const perDay = left > 0 ? Math.ceil(remain / left) : remain;
    const rv = reviewCodes();
    const e1 = examPct("1차"), e2 = examPct("2차");
    const nt = nextTape();
    const nn = nextNftc();
    const weak1 = weakestSubject("1차"), weak2 = weakestSubject("2차");

    let h = "";

    /* 오늘 복습 배너 + 공부시간 초시계 (첫 화면 최상단 압축) */
    h += reviewBanner();
    h += studyCardHtml();

    /* 마일스톤 (접기/펼치기로 첫 화면 스크롤 축소 · 완료 체크하면 완료 목록으로 넘김) */
    h += milestonesHtml();

    /* 2027 전략 · 비율 & 하루 시간표 (기본 접힘 — 첫 화면 과밀 방지) */
    h += roadmapHtml();

    /* 종합 진도 */
    h += '<div class="sec"><div class="sec-head"><h2>종합 진도</h2><span class="sub">체크한 만큼 즉시 반영됩니다</span></div><div class="ov-grid">';

    h += '<div class="panel"><div class="ringwrap">' +
      '<div class="ring" style="--p:' + pct + '"><div class="in"><div class="pct">' + pct + '<small>%</small></div><div class="cap">1회독</div></div></div>' +
      '<div class="ringinfo"><b>NFTC 179개 주제</b>' +
      '<span>' + nftcDoneItems() + ' / 34개 NFTC 완료</span>' +
      '<span>12/31까지 ' + (left > 0 ? 'D-' + left : '마감') + '</span>' +
      '<span>하루 <b>' + (remain > 0 ? perDay : 0) + '개</b> 페이스</span>' +
      '</div></div></div>';

    h += '<div class="stats">';
    h += '<div class="stat hot"><div class="k">오늘 복습 단원 (카드 연동)</div><div class="v">' + rv.length + '<small>개</small></div><div class="s">' + (rv.length ? rv.slice(0, 4).map(x => x.code).join(" · ") + (rv.length > 4 ? " 외" : "") : "도래한 카드 없음") + '</div></div>';
    h += '<div class="stat amber"><div class="k">12/31 하루 필요</div><div class="v">' + (remain > 0 ? perDay : 0) + '<small>개</small></div><div class="s">남은 주제 ' + remain + '개</div></div>';
    h += '<div class="stat blue"><div class="k">1차 준비도</div><div class="v">' + e1.pct + '<small>%</small></div><div class="s">' + e1.done + ' / ' + e1.total + ' 항목</div></div>';
    h += '<div class="stat green"><div class="k">2차 준비도</div><div class="v">' + e2.pct + '<small>%</small></div><div class="s">' + e2.done + ' / ' + e2.total + ' 항목</div></div>';
    h += '</div>';
    h += '</div></div>';

    /* 오늘 할 일 */
    h += '<div class="sec"><div class="sec-head"><h2>오늘 할 일</h2><span class="sub">지금 상태에서 자동으로 뽑았습니다</span></div><div class="panel todo">';

    h += '<div class="todo-i"><span class="ti">🃏</span><span class="tk">암기카드</span><span class="tv">' +
      (dueCards().length ? '오늘 복습할 카드 <b>' + dueCards().length + '장</b> — 두문자 힌트로 먼저 떠올리고 정본 조문으로 확인'
                          : '오늘 복습할 카드가 없습니다. 전체 카드를 훑어보세요.') +
      '</span><button class="ta" type="button" data-act="go-cards-today">복습</button></div>';

    /* 🦴 설비 뼈대 인출 추천 1줄 — 미인출 · 70% 미만 · 가장 오래된 설비 하나 */
    const olRec = outlineRecommend()[0];
    h += '<div class="todo-i ol-todo"><span class="ti">🦴</span><span class="tk">뼈대 인출</span><span class="tv">' +
      (olRec
        ? '<b>NFTC ' + esc(olRec.code) + ' ' + esc(olRec.name) + '</b> — ' + esc(olRec.reason) + ' · 설비명만 보고 설치기준 목차를 백지로 대조'
        : '아직 인출 기록이 없습니다 — 설비명만 보고 설치기준 목차를 백지로 떠올려 보세요') +
      '</span>' +
      (olRec ? '<button class="ta" type="button" data-act="ol-start" data-code="' + esc(olRec.code) + '">바로 시작</button>' : '') +
      '<button class="ta" type="button" data-act="view" data-view="outline">뼈대 인출</button></div>';

    h += '<div class="todo-i"><span class="ti">🔁</span><span class="tk">복습</span><span class="tv">' +
      (rv.length ? '<b>' + rv.length + '개</b> 단원의 암기카드가 오늘 복습 도래입니다 — ' + esc(rv.slice(0, 3).map(x => x.code + ' ' + x.name).join(', ')) + (rv.length > 3 ? ' 외' : '')
                 : '오늘 복습 도래한 카드가 없습니다. 1회독 체크를 이어가세요.') +
      '</span>' + (rv.length ? '<button class="ta" type="button" data-act="go-review">복습 목록</button>' : '') + '</div>';

    h += '<div class="todo-i"><span class="ti">🎧</span><span class="tk">다음 테이프</span><span class="tv">' +
      (nt ? '<b>' + esc(nt.ep) + '</b> ' + esc(nt.name) + ' (NFTC ' + esc(nt.code) + ') — 트랙 1부터'
          : '테이프를 모두 청취했습니다 — 복습 낭독으로 돌리세요.') +
      '</span><button class="ta" type="button" data-act="go-tape">테이프</button></div>';

    h += '<div class="todo-i"><span class="ti">📚</span><span class="tk">다음 1회독</span><span class="tv">' +
      (nn ? '<b>' + esc(nn.code) + '</b> ' + esc(nn.name) + ' · ' + nn.n + '주제'
          : '34개 NFTC 1회독을 모두 체크했습니다.') +
      '</span><button class="ta" type="button" data-act="go-nftc">진도표</button></div>';

    h += '<div class="todo-i"><span class="ti">🎯</span><span class="tk">약한 과목</span><span class="tv">' +
      (weak1 ? '1차 <b>' + esc(weak1.sub.name) + '</b> ' + weak1.pct + '%' : '1차 과목 없음') +
      (weak2 ? ' · 2차 <b>' + esc(weak2.sub.name) + '</b> ' + weak2.pct + '%' : '') +
      '</span><button class="ta" type="button" data-act="go-exam">과목 관리</button></div>';

    h += '<div class="todo-i"><span class="ti">🔥</span><span class="tk">2차 주의</span><span class="tv">산출형 계산이 2차 계산 654점의 <b>91.4%</b> — 계산 문항을 매일 1개씩.</span><button class="ta" type="button" data-act="go-exam">근거</button></div>';
    h += '</div></div>';

    /* 핵심 수치 */
    h += '<div class="sec"><div class="sec-head"><h2>기출이 말하는 우선순위</h2><span class="sub">제13~26회 1·2차 전수 분석</span></div><div class="facts">';
    h += '<div class="fact"><div class="fk">2차 점검실무 비중</div><div class="fv">73.7%</div><div class="fs">2,200점 중 1,621점 · 관리실무 17.2% · 폐지·축소 9.1%</div></div>';
    h += '<div class="fact"><div class="fk">2차 산출형 계산</div><div class="fv">29.7%</div><div class="fs">계산 654점 중 91.4%가 산출형 — 공식·단위 훈련</div></div>';
    h += '<div class="fact"><div class="fk">상위 7개 설비</div><div class="fv">52.3%</div><div class="fs">103·203·102·106·107A·501A·501 — 먼저 끝내는 7개</div></div>';
    h += '</div></div>';

    $("#view-overview").innerHTML = h;
  }

  /* ---------- 공부시간 카드 · 화면 ---------- */
  function timerButtonsHtml() {
    return '<div class="sh-btns">' +
      '<button class="btn primary" type="button" data-act="timer-toggle" data-tb="toggle">▶ 시작</button>' +
      '<button class="btn blue" type="button" data-act="timer-save" data-tb="save" hidden>기록 저장</button>' +
      '<button class="btn danger" type="button" data-act="timer-reset" data-tb="reset" hidden>초기화</button>' +
      '</div>';
  }

  function studyCardHtml() {
    const st = studyStats();
    return '<div class="sec"><div class="sec-head"><h2>공부시간</h2>' +
      '<span class="sub">초시계로 재고, 하루 단위로 쌓입니다</span><span class="spacer"></span>' +
      '<button class="linklike" type="button" data-act="go-study">공부 기록 →</button></div>' +
      '<div class="studycard">' +
        '<div class="sc-main">' +
          '<div class="sc-k">오늘 공부 · 초시계</div>' +
          '<div class="sc-time" data-timer="hms">00:00:00</div>' +
          '<div class="sc-state"><span class="tdot" data-timer="stateDot"></span>' +
            '<span data-timer="stateText">대기 중</span><span class="sc-dot">·</span>' +
            '<span>저장됨 <b data-timer="savedToday">0분</b></span></div>' +
          timerButtonsHtml() +
        '</div>' +
        '<div class="sc-side">' +
          '<div class="sc-today"><span>오늘 누적</span><b data-timer="today">0분</b></div>' +
          '<div class="sc-goal"><div class="sc-gbar"><i data-study="goalbar" style="width:0%"></i></div>' +
            '<span data-study="goaltxt">–</span></div>' +
          '<div class="sc-mini">' +
            '<div><span>연속</span><b>' + st.streak + '일</b></div>' +
            '<div><span>이번 주</span><b>' + fmtDur(st.week) + '</b></div>' +
            '<div><span>전체</span><b>' + fmtDur(st.total) + '</b></div>' +
          '</div>' +
        '</div>' +
      '</div></div>';
  }

  function sstat(cls, k, v, s, ttl) {
    return '<div class="sstat' + (cls ? " " + cls : "") + '"' + (ttl ? ' title="' + esc(ttl) + '"' : "") +
      '><span>' + esc(k) + '</span><b>' + v + '</b><em>' + esc(s) + '</em></div>';
  }

  function renderStudy() {
    const t = studyToday();
    const st = studyStats();
    const goal = study.goalMin || 0;
    let h = "";

    h += '<div class="studyhero">' +
      '<div class="sh-l">' +
        '<div class="sc-k">오늘 공부 · 초시계</div>' +
        '<div class="sh-time" data-timer="hms">00:00:00</div>' +
        '<div class="sh-state"><span class="tdot" data-timer="stateDot"></span>' +
          '<span data-timer="stateText">대기 중</span><span class="sc-dot">·</span>' +
          '<span>오늘 저장분 <b data-timer="savedToday">0분</b></span></div>' +
        timerButtonsHtml() +
        '<div class="sh-hint">탭을 옮기거나 새로고침해도 계속 흐릅니다. 자리를 비울 땐 <b>일시정지</b>, 끝나면 <b>기록 저장</b>.</div>' +
      '</div>' +
      '<div class="sh-r">' +
        '<div class="sh-today"><span>오늘 누적</span><b data-timer="today">0분</b></div>' +
        '<div class="sc-goal"><div class="sc-gbar"><i data-study="goalbar" style="width:0%"></i></div>' +
          '<span data-study="goaltxt">–</span></div>' +
        '<div class="sh-todaymeta">' + (goal ? "하루 목표 " + fmtDur(goal * 60000) : "하루 목표 없음") +
          ' · 최근 30일 평균 <b>' + (st.days30 ? fmtDur(st.avg30) : "–") + '</b></div>' +
      '</div>' +
    '</div>';

    h += fhCardHtml();

    h += '<div class="sgrid">' +
      sstat("hot", "연속 공부일", st.streak + "<small>일</small>", "하루 1분 이상 공부한 날") +
      sstat("", "이번 주", fmtDur(st.week), "월요일부터 오늘까지") +
      sstat("", "이번 달", fmtDur(st.month), t.slice(0, 7) + " 1일부터") +
      sstat("", "전체 누적", fmtDur(st.total), "공부한 날 " + st.studied + "일") +
    '</div>';

    h += timelineSectionHtml();
    h += patternSectionHtml();

    h += '<div class="sec"><div class="sec-head"><h2>이번 주</h2><span class="sub">월~일 · 시간:분</span></div>' + studyWeekBars() + '</div>';

    h += studyDaysSectionHtml();
    h += '<div class="sec"><div class="sec-head"><h2>지난 8주</h2><span class="sub">칸을 누르면 그 날 타임라인 · 날짜 수정은 위 기록 보기의 수정</span></div>' + studyHeatmap() + '</div>';

    h += '<div class="sec"><div class="sec-head"><h2>직접 입력 · 목표</h2><span class="sub">타이머를 못 켠 날 보정용</span></div>' + studyFormHtml() + '</div>';

    $("#view-study").innerHTML = h;
    updateStudyCur();
    // 카드를 다시 그린 직후에만 액션을 걸 수 있다(그 전에는 .fh-art 가 없다).
    if (fhLvUpPending) { fhLvUpPending = false; fhActPlay("evolve"); }
    else fhCelebrateEcho();
  }

  function studyWeekBars() {
    const t = studyToday();
    const ws = weekStartIso(t);
    const goal = (study.goalMin || 0) * 60000;
    const vals = [];
    for (let i = 0; i < 7; i++) {
      const d = addDays(ws, i);
      vals.push({ d: d, ms: studyMs(d), future: d > t, today: d === t });
    }
    let max = Math.max(goal, 30 * 60000);
    vals.forEach(v => { if (v.ms > max) max = v.ms; });
    let h = '<div class="wbars">';
    vals.forEach(v => {
      const pct = v.ms > 0 ? Math.max(5, Math.round(v.ms / max * 100)) : 0;
      const dt = v.d.split("-").map(Number);
      const wd = WD[new Date(dt[0], dt[1] - 1, dt[2]).getDay()];
      h += '<div class="wb' + (v.today ? " today" : "") + (v.future ? " future" : "") + (v.ms >= STUDY_DAY_MIN ? " on" : "") + '" title="' + v.d + ' · ' + (v.ms ? fmtDur(v.ms) : "기록 없음") + '">' +
        '<div class="wb-t"><i style="height:' + pct + '%"></i></div>' +
        '<div class="wb-v">' + fmtHM(v.ms) + '</div>' +
        '<div class="wb-d">' + wd + '</div>' +
        '</div>';
    });
    h += '</div>';
    return h;
  }

  // 날짜 한 줄 — 최근 14일·월별·전체 보기에서 같이 쓴다.
  function studyDayRow(d, isToday) {
    const goal = (study.goalMin || 0) * 60000;
    const ms = studyMs(d);
    const off = dayOffTimelineMs(d);
    const pct = goal > 0 ? Math.min(100, Math.round(ms / goal * 100)) : (ms > 0 ? 100 : 0);
    const dt = d.split("-").map(Number);
    const wd = WD[new Date(dt[0], dt[1] - 1, dt[2]).getDay()];
    const ok = ms >= STUDY_DAY_MIN;
    return '<div class="drow' + (isToday ? " today" : "") + (ok ? " ok" : "") + '"' +
        (off >= 60000 ? ' title="' + d + ' · 타임라인 밖 기록 ' + fmtDur(off) + '"' : '') + '>' +
      '<button class="dd ddbtn" type="button" data-act="study-tl" data-date="' + d + '" title="' + d + ' 타임라인 보기">' +
        (isToday ? "오늘" : md(d)) + ' <em>' + wd + '</em></button>' +
      '<span class="dbar"><i style="width:' + pct + '%"></i></span>' +
      '<b class="dv">' + (ok ? "✓ " : "") + (ms ? fmtDur(ms) : "–") +
        (off >= 60000 ? '<i class="offtl" title="타임라인 밖 기록 ' + fmtDur(off) + '">⧗</i>' : '') + '</b>' +
      '<button class="dedit" type="button" data-act="study-edit" data-date="' + d + '">수정</button>' +
      '</div>';
  }

  function studyDayList() {
    const t = studyToday();
    let studied = 0;
    for (let i = 0; i < 14; i++) { if (studyMs(addDays(t, -i)) >= STUDY_DAY_MIN) studied++; }
    let h = '<div class="dsum">' +
      '<span class="bdg on">✓ 공부한 날 ' + studied + '일</span>' +
      '<span class="bdg off">쉰 날 ' + (14 - studied) + '일</span>' +
      '<span class="dsum-note">최근 14일 · 오늘 포함</span></div>';
    h += '<div class="dlist">';
    for (let i = 0; i < 14; i++) {
      const d = addDays(t, -i);
      h += studyDayRow(d, i === 0);
    }
    h += '</div>';
    return h;
  }

  /* ---------- 5.1a-2 기록 보기: 최근 14일 · 월별 · 전체 ---------- */

  // 공부 기록이 있는 날짜(days 있음 또는 sessions 있음) — 최신순.
  function studyRecordedDates() {
    const seen = {};
    Object.keys(study.days || {}).forEach(d => { if (studyMs(d) > 0) seen[d] = 1; });
    Object.keys(study.sessions || {}).forEach(d => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return;
      const list = study.sessions[d];
      if (Array.isArray(list) && list.length) seen[d] = 1;
    });
    return Object.keys(seen).sort().reverse();
  }

  // 기록이 있는 달 + 이번 달(항상 포함) — 최신순.
  function studyMonths() {
    const seen = {};
    seen[studyToday().slice(0, 7)] = 1;
    studyRecordedDates().forEach(d => { seen[d.slice(0, 7)] = 1; });
    return Object.keys(seen).sort().reverse();
  }

  function studyRangeStats(ym) {
    const dates = ym ? studyRecordedDates().filter(d => d.slice(0, 7) === ym) : studyRecordedDates();
    let total = 0, days = 0;
    dates.forEach(d => {
      const ms = studyMs(d);
      total += ms;
      if (ms >= STUDY_DAY_MIN) days++;
    });
    return { dates: dates, total: total, days: days, avg: days ? Math.round(total / days) : 0 };
  }

  function studyDaysSectionHtml() {
    const t = studyToday();
    const views = [["14", "최근 14일"], ["month", "월별"], ["all", "전체"]];
    const sub = dayView === "month" ? "공부한 달을 골라 날짜별로 봅니다"
      : dayView === "all" ? "기록이 있는 날 전부 · 최신순"
      : "공부한 날은 체크, 빈 날은 직접 넣을 수 있습니다";
    let h = '<div class="sec" id="daySec"><div class="sec-head dayhead"><h2>기록 보기</h2>' +
      '<span class="sub">' + esc(sub) + '</span><span class="spacer"></span>' +
      '<span class="tabs" role="group" aria-label="기록 보기 전환">' +
      views.map(v => '<button class="tab' + (dayView === v[0] ? " on" : "") + '" type="button" data-act="day-view" data-view="' + v[0] + '" aria-pressed="' + (dayView === v[0] ? "true" : "false") + '">' + v[1] + '</button>').join("") +
      '</span></div>';

    if (dayView === "month") {
      const months = studyMonths();
      const ym = months.indexOf(dayMonth) >= 0 ? dayMonth : months[0];
      dayMonth = ym;
      const st = studyRangeStats(ym);
      const ymLabel = ym ? ym.slice(0, 4) + "년 " + Number(ym.slice(5, 7)) + "월" : "이번 달";
      h += '<div class="tabs mchips" role="group" aria-label="볼 달 고르기">' +
        months.map(m => '<button class="tab' + (m === ym ? " on" : "") + '" type="button" data-act="day-month" data-month="' + m + '" aria-pressed="' + (m === ym ? "true" : "false") + '">' +
          m.slice(0, 4) + "년 " + Number(m.slice(5, 7)) + "월</button>").join("") +
        '</div>';
      h += '<div class="sgrid sgrid3">' +
        sstat("", "월 합계", fmtDur(st.total), esc(ymLabel) + " · 기록 " + st.dates.length + "일") +
        sstat("", "공부한 날", st.days + "<small>일</small>", "하루 1분 이상") +
        sstat("", "일평균", st.days ? fmtDur(st.avg) : "–", st.days ? "공부한 날 " + st.days + "일 기준" : "기록 없음") +
        '</div>';
      h += st.dates.length
        ? '<div class="dlist" style="margin-top:10px">' + st.dates.map(d => studyDayRow(d, d === t)).join("") + '</div>'
        : '<div class="tlempty" style="margin-top:10px">' + esc(ymLabel) + '에는 아직 기록이 없습니다. 초시계로 공부하고 기록 저장을 누르면 이 달에 쌓입니다.</div>';
    } else if (dayView === "all") {
      const st = studyRangeStats("");
      h += '<div class="sgrid sgrid3">' +
        sstat("", "총 누적", fmtDur(st.total), st.dates.length ? st.dates[st.dates.length - 1] + " ~ " + st.dates[0] : "기록 없음") +
        sstat("", "총 공부 일수", st.days + "<small>일</small>", "하루 1분 이상") +
        sstat("", "일평균", st.days ? fmtDur(st.avg) : "–", st.days ? "공부한 날 " + st.days + "일 기준" : "기록 없음") +
        '</div>';
      h += st.dates.length
        ? '<div class="dlist" style="margin-top:10px">' + st.dates.map(d => studyDayRow(d, d === t)).join("") + '</div>'
        : '<div class="tlempty" style="margin-top:10px">아직 공부 기록이 없습니다. 초시계를 켜고 기록 저장을 누르면 여기에 날짜가 쌓입니다.</div>';
    } else {
      h += studyDayList();
    }
    return h + '</div>';
  }

  function paintDaySection(scroll) {
    const el = $("#daySec");
    if (!el) return;
    el.outerHTML = studyDaysSectionHtml();
    const sec = $("#daySec");
    if (scroll && sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function studyHeatmap() {
    const t = studyToday();
    const weeks = 8;
    const first = addDays(weekStartIso(t), -(weeks - 1) * 7);
    const goal = (study.goalMin || 0) * 60000;
    const base = goal > 0 ? goal : 180 * 60000;
    let cells = "", studied = 0, sum = 0;
    for (let i = 0; i < weeks * 7; i++) {
      const d = addDays(first, i);
      const ms = studyMs(d);
      const future = d > t;
      if (ms >= STUDY_DAY_MIN) studied++;
      if (!future) sum += ms;
      let lv = 0;
      if (ms > 0) {
        const r = ms / base;
        lv = r >= 1 ? 4 : r >= 0.5 ? 3 : r >= 0.25 ? 2 : 1;
      }
      const dt = d.split("-").map(Number);
      const wd = WD[new Date(dt[0], dt[1] - 1, dt[2]).getDay()];
      cells += future
        ? '<span class="hm future"></span>'
        : '<button class="hm lv' + lv + (d === t ? " today" : "") + '" type="button" data-act="study-tl" data-date="' + d + '" title="' + d + ' (' + wd + ') · ' + (ms ? fmtDur(ms) : "기록 없음") + ' · 누르면 타임라인"></button>';
    }
    return '<div class="hmcard"><div class="hmwrap">' +
      '<div class="hmlab"><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span><span>일</span></div>' +
      '<div class="hmgrid">' + cells + '</div></div>' +
      '<div class="hmside"><b>' + studied + '일</b><span>지난 ' + weeks + '주 중 공부한 날</span>' +
        '<div class="hmextra"><span>8주 합계</span><b>' + fmtDur(sum) + '</b></div>' +
        '<div class="hmextra"><span>공부한 날 평균</span><b>' + (studied ? fmtDur(Math.round(sum / studied)) : "–") + '</b></div>' +
        '<div class="hmlegend"><span>적음</span><i class="lv0"></i><i class="lv1"></i><i class="lv2"></i><i class="lv3"></i><i class="lv4"></i><span>많음</span></div>' +
      '</div></div>';
  }

  function studyFormHtml() {
    const t = studyToday();
    return '<div class="studyform" id="studyForm">' +
      '<div class="sf-row">' +
        '<label class="sf-f"><span>날짜</span><input type="date" id="stDate" value="' + t + '" max="' + t + '"></label>' +
        '<label class="sf-f"><span>분</span><input type="number" id="stMin" min="0" max="1440" step="5" value="30" inputmode="numeric"></label>' +
        '<div class="sf-btns">' +
          '<button class="btn primary" type="button" data-act="study-add">+ 추가</button>' +
          '<button class="btn" type="button" data-act="study-set">덮어쓰기</button>' +
          '<button class="btn danger" type="button" data-act="study-clear">지우기</button>' +
        '</div>' +
      '</div>' +
      '<p class="sf-note">선택한 날짜의 지금 기록: <b id="stCur">' + t + ' · 기록 없음</b></p>' +
      '<div class="sf-row goal">' +
        '<label class="sf-f"><span>하루 목표</span><input type="number" id="stGoal" min="0" max="1440" step="10" value="' + (study.goalMin || 0) + '"></label>' +
        '<button class="btn" type="button" data-act="study-goal">목표 저장</button>' +
        '<span class="sf-note">0분으로 두면 목표 없이 기록만 셉니다.</span>' +
      '</div>' +
      '<p class="sf-note">초시계로 잰 시간은 <b>기록 저장을 누른 날</b>에 더해집니다. 여기서 넣는 분은 시각이 없어서 <b>타임라인 밖 기록</b>으로 따로 잡합니다(합계·주간·전체에는 들어 감).</p>' +
    '</div>';
  }

  /* ---------- 5.1b 하루 타임라인 · 시간대별 패턴 ---------- */
  const DAY_MS = 86400000;
  const HP_PARTS = [["새벽", 0, 6], ["오전", 6, 12], ["오후", 12, 18], ["밤", 18, 24]];

  function dayStartMs(iso) {
    const p = iso.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]).getTime();
  }
  // 공부 하루는 새벽 3시에 시작한다 — 타임라인도 03:00 ~ 다음 날 03:00.
  const STUDY_DAY_SHIFT = 3 * 3600000;
  function studyDayStart(iso) { return dayStartMs(iso) + STUDY_DAY_SHIFT; }
  function hmOf(ms) {
    const d = new Date(ms);
    return pad2(d.getHours()) + ":" + pad2(d.getMinutes());
  }
  function wdText(iso) {
    const p = iso.split("-").map(Number);
    return WD[new Date(p[0], p[1] - 1, p[2]).getDay()] + "요일";
  }
  function tlIsoSafe() {
    const t = studyToday();
    return (/^\d{4}-\d{2}-\d{2}$/.test(tlIso) && tlIso <= t) ? tlIso : t;
  }
  function pctAt(ts, base) {
    return Math.max(0, Math.min(100, (ts - base) / DAY_MS * 100)).toFixed(3);
  }
  function pctW(ms) {
    return Math.max(0, Math.min(100, ms / DAY_MS * 100)).toFixed(3);
  }
  function daySessions(iso) {
    const list = (study.sessions && study.sessions[iso]) || [];
    return Array.isArray(list) ? list : [];
  }
  // 지금 초시계가 재고 있는 세션 (일시정지 포함)
  function liveSession() {
    const ms = timerElapsed();
    if (ms <= 0) return null;
    const now = Date.now();
    const s = timer.sessionStartAt || (now - ms);
    const e = timer.running ? now : (timer.pausedAt || now);
    if (e <= s) return null;
    return { s: s, e: e, ms: ms, p: cleanPauses(timer.pauses), live: true, running: timer.running };
  }
  // 일시정지로 끊긴 '실제 연속 집중' 구간들
  function sessionBlocks(ses) {
    const out = [];
    let cur = ses.s;
    (ses.p || []).slice().sort((a, b) => a[0] - b[0]).forEach(q => {
      if (q[0] > cur) out.push([cur, Math.min(q[0], ses.e)]);
      cur = Math.max(cur, q[1]);
    });
    if (ses.e > cur) out.push([cur, ses.e]);
    return out.filter(b => b[1] > b[0]);
  }

  /* ---------- 5.1b2 🦆 무표정 오리 · 20단계 성장 (조작 없이 누적 순공부로 자동 성장) ----------
     fx27_study 의 days·sessions 만 읽어서 그립니다. 새 저장 키를 만들지 않습니다.
     · 진화: 누적 순공부 0 → 1,600시간을 촘촘한 20단계로 나눈 FH_LEVELS (이 한 곳만 고치면 된다).
       초반은 15~40시간 간격으로 자주 진화하고, 조수(병아리)는 Lv.8 190시간에 처음 나온다.
     · 컨디션: 오늘 기록·체류 순공부율(타임라인과 같은 식)·초시계 상태로만 판정 */
  const FH_HOUR = 3600000;
  const FH_LEVELS = [
    { lv: 1, rank: "알 깨는 아기 오리", tag: "아기", need: 0, img: "grow/duck-01", place: "알 껍질" },
    { lv: 2, rank: "첫 아아 오리", tag: "아아", need: 15, img: "grow/duck-02", place: "첫 아아" },
    { lv: 3, rank: "교재 쌓은 오리", tag: "교재", need: 40, img: "grow/duck-03", place: "책상 정리" },
    { lv: 4, rank: "헤드폰 오리", tag: "헤드폰", need: 70, img: "grow/duck-04", place: "몰입 모드" },
    { lv: 5, rank: "연필 꽂은 오리", tag: "연필", need: 100, img: "grow/duck-05", place: "필기 준비" },
    { lv: 6, rank: "안경 쓴 오리", tag: "안경", need: 135, img: "grow/duck-06", place: "정독 모드" },
    { lv: 7, rank: "법전 든 오리", tag: "법전", need: 165, img: "grow/duck-07", place: "조문 정독" },
    { lv: 8, rank: "조수 거느린 오리", tag: "조수", need: 190, img: "grow/duck-08", place: "2인 1조" },
    { lv: 9, rank: "목도리 오리", tag: "목도리", need: 240, img: "grow/duck-09", place: "새벽 3시" },
    { lv: 10, rank: "교재 세 권 오리", tag: "세권", need: 300, img: "grow/duck-10", place: "교재 정복" },
    { lv: 11, rank: "가방 멘 오리", tag: "가방", need: 370, img: "grow/duck-11", place: "출퇴근길" },
    { lv: 12, rank: "안전모 쓴 오리", tag: "안전모", need: 450, img: "grow/duck-12", place: "현장 감각" },
    { lv: 13, rank: "무전기 오리", tag: "무전기", need: 540, img: "grow/duck-13", place: "출동 대기" },
    { lv: 14, rank: "소화기 든 오리", tag: "소화기", need: 650, img: "grow/duck-14", place: "실전 장비" },
    { lv: 15, rank: "은빛 왕관 오리", tag: "은관", need: 780, img: "grow/duck-15", place: "은빛 왕좌" },
    { lv: 16, rank: "조수 왕관 오리", tag: "조수관", need: 920, img: "grow/duck-16", place: "둘이 함께" },
    { lv: 17, rank: "황금 왕관 오리", tag: "금관", need: 1080, img: "grow/duck-17", place: "황금 왕좌" },
    { lv: 18, rank: "빛나는 오리", tag: "반짝", need: 1250, img: "grow/duck-18", place: "합격 기운" },
    { lv: 19, rank: "합격 증서 오리", tag: "증서", need: 1420, img: "grow/duck-19", place: "합격 통지" },
    { lv: 20, rank: "전설의 합격 오리", tag: "전설", need: 1600, img: "grow/duck-20", place: "합격 증서" }
  ];
  const FH_IMG_V = "?v=20261216f";
  const FH_PAUSE_SLEEP = 40 * 60000;   // 일시정지가 이만큼 길면 졸음 모드
  const FH_GOAL_H = 7.5;               // 하루 '동차 안정권' — 배경 축하 톤·말풍선이 이 선을 쓴다
  // 조수(병아리) — Lv.8~14 는 그림에 굽지 않고 이 레이어로 따로 얹는다(공동 액션에서 혼자 한 번 더 폴짝).
  // Lv.1~7 은 같은 그림이 오른쪽 구석에서 빼꼼 내미는 연출에 쓴다 — 오직 터치 3번째 peek 액션에서만 나온다(자동 타이머 없음).
  const FH_CHICK = { from: 7, to: 13, img: "assets/pixel/act/chick", v: "?v=20261216f",
                     peekFrom: 0, peekTo: 6 };
  // 달성한 단계 칩을 눌렀을 때 미리 보는 단계 인덱스. null 이면 지금 모습.
  // 저장(fx27_study·fx27_timer)은 건드리지 않는 화면 상태일 뿐이다.
  let fhPrev = null;

  function fhTotalMs() {
    let t = 0;
    Object.keys(study.days || {}).forEach(k => { t += study.days[k]; });
    return t + timerElapsed();          // 저장 전 측정 중인 몫까지 누적에 넣는다
  }
  function fhLevelIdx(ms) {
    const h = ms / FH_HOUR;
    let idx = 0;
    for (let i = FH_LEVELS.length - 1; i >= 0; i--) { if (h >= FH_LEVELS[i].need) { idx = i; break; } }
    return idx;
  }
  function fhHours(n) {
    return n >= 1000 ? Math.round(n).toLocaleString("ko-KR") : (Math.round(n * 10) / 10).toFixed(1);
  }
  // 단계 경계는 정수로만 보여 준다 (50h · 300h · 1,600h)
  function fhNeed(n) {
    return Math.round(n).toLocaleString("ko-KR") + "h";
  }
  // 그 날의 체류 순공부율 — 타임라인(timelineBodyHtml)과 같은 식을 그대로 씁니다.
  function fhDayRatio(iso) {
    const base = studyDayStart(iso);
    const saved = studyMs(iso);
    const isToday = iso === studyToday();
    const live = isToday ? liveSession() : null;
    const rows = [];
    daySessions(iso).forEach(x => rows.push({ s: x.s, e: x.e, ms: x.ms }));
    if (isToday) daySessions(addDays(iso, 1)).forEach(x => { if (x.s < base + DAY_MS) rows.push({ s: x.s, e: x.e, ms: x.ms }); });
    if (live) rows.push(live);
    let first = 0, last = 0;
    rows.forEach(r => {
      const s = Math.max(r.s, base), e = Math.min(r.e, base + DAY_MS);
      if (e <= s) return;
      first = first ? Math.min(first, s) : s;
      last = last ? Math.max(last, e) : e;
    });
    if (!first) return { saved: saved, stay: 0, drawnMs: 0, ratio: null, live: live };
    const stay = Math.max(0, last - first);
    const drawnMs = Math.min(saved, daySessionMs(iso)) + (live ? live.ms : 0);
    const ratio = stay > 0 ? Math.round(Math.min(1, drawnMs / stay) * 100) : null;
    return { saved: saved, stay: stay, drawnMs: drawnMs, ratio: ratio, live: live };
  }
  // 오늘 컨디션 — 대기 / 열공 / 워밍업 / 졸음
  function fhToday() {
    const iso = studyToday();
    const r = fhDayRatio(iso);
    const savedLive = studyMs(iso) + timerElapsed();
    const running = !!timer.running;
    const pausedMs = (!running && timerElapsed() > 0 && timer.pausedAt) ? Math.max(0, Date.now() - timer.pausedAt) : 0;
    let mode;
    if (running) mode = "hot";
    else if (savedLive >= 60000 && pausedMs >= FH_PAUSE_SLEEP) mode = "sleep";
    else if (savedLive < 60000) mode = "wait";
    else if (r.ratio === null) mode = "warm";       // 시간대 기록이 없어 비율을 못 내는 날(직접 입력)
    else if (r.ratio >= 60) mode = "hot";
    else if (r.ratio >= 45) mode = "warm";
    else mode = "sleep";
    return { mode: mode, ratio: r, todayMs: savedLive, pausedMs: pausedMs, running: running };
  }
  const FH_MODES = {
    wait: { icon: "🌅", text: "알에서 나올 준비 중", alt: "대기" },
    hot: { icon: "🔥", text: "아아 수혈 완료 · 몰입 중", alt: "열공" },
    warm: { icon: "☕", text: "아아 리필 타임", alt: "워밍업" },
    sleep: { icon: "💤", text: "헤드폰 흘러내림… 복귀 시급", alt: "졸음" }
  };
  // b = true 면 2번째 프레임(눈 감은 컷). 두 장을 겹쳐 두고 투명도만 바꿔 깜빡인다.
  function fhImgSrc(lvIdx, mode, b) {
    return "assets/pixel/" + (mode === "sleep" ? "duck-sleepy" : FH_LEVELS[lvIdx].img) + (b ? "-b" : "") + ".png" + FH_IMG_V;
  }
  // 이 단계에서 조수를 어떻게 보여 줄지 — "join"(합류해 서 있음) / "peek"(peek 액션 때 구석에서 빼꼼) / ""(없음)
  function fhChickMode(lvIdx, noPreview) {
    const i = (!noPreview && fhPrev !== null) ? fhPrev : lvIdx;
    if (i >= FH_CHICK.from && i <= FH_CHICK.to) return "join";
    if (i >= FH_CHICK.peekFrom && i <= FH_CHICK.peekTo) return "peek";
    return "";
  }
  // 조수 레이어 마크업 — 스프라이트와 같은 640 프레임 기준 좌표(79.375% · 76.5625%)에 얹는다.
  function fhChickHtml() {
    return '<span class="fh-chickw" data-fh="chickw" aria-hidden="true">' +
      '<img class="fh-chick" data-fh="chick" src="' + FH_CHICK.img + '.png' + FH_CHICK.v + '" width="132" height="120" alt="" decoding="async">' +
      '<img class="fh-chickb" data-fh="chickb" src="' + FH_CHICK.img + '-b.png' + FH_CHICK.v + '" width="132" height="120" alt="" decoding="async">' +
      '</span>';
  }
  /* ---------- 🦆 말풍선 — 지금 상태를 아는 한마디 (2026-12-16) ----------
     · study.days·세션·시계만 읽어 문구를 고른다. 새 저장 키도, 조작도 없다(무조작 성장 원칙).
     · 문구는 한 줄로만 그린다(nowrap) — 문구가 바뀌어도 카드 높이가 들썩이지 않는다. */
  const FH_SAY_ACTS = {
    tilt: { i: "🤔", t: "음?" },
    cheer: { i: "🙌", t: "파이팅!" },
    peek: { i: "🐣", t: "빼꼼!" },
    wow: { i: "😳", t: "화들짝!" },
    fight: { i: "💥", t: "기합!" },
    fanfare: { i: "🎉", t: "축하합니다!" },
    evolve: { i: "✨", t: "한 단계 더!" }
  };
  const FH_SAY_IDLE = [
    { i: "🦆", t: "한 장씩 천천히 가요" },
    { i: "💧", t: "물 한 잔 갈까요?" },
    { i: "📚", t: "저는 여기서 기다릴게요" },
    { i: "🍵", t: "집중은 짧게, 자주" },
    { i: "🕯️", t: "오늘도 쌓이고 있어요" },
    { i: "🪑", t: "자세 한 번 펴 볼까요" }
  ];
  let fhSayTemp = null, fhSayTempT = 0, fhSayAt = 0;
  // 지금 상황의 한마디 — 위에서부터 먼저 맞는 것 하나.
  function fhSayText(td, idx) {
    if (fhSayTemp) return fhSayTemp;
    if (fhPrev !== null) {
      const o = FH_LEVELS[fhPrev];
      return { i: "👀", t: "Lv." + o.lv + " " + o.tag + " 때의 저예요" };
    }
    const hh = new Date().getHours();
    const todayH = td.todayMs / FH_HOUR;
    if (td.mode === "sleep" && td.pausedMs >= FH_PAUSE_SLEEP) return { i: "💤", t: "조금만 쉬었다 갈까요" };
    if (todayH >= FH_GOAL_H) return { i: "🏆", t: "오늘 안정권 " + FH_GOAL_H + "h 돌파!" };
    let miss = 0;
    try { miss = cardTabCount("today-miss"); } catch (e) { miss = 0; }
    if (miss > 0) return { i: "🌙", t: "오늘 흔들림 " + miss + "장 남았어요" };
    const streak = studyStreak();
    if (streak >= 3) return { i: "🔥", t: streak + "일 연속 공부 중!" };
    if (hh >= 23 || hh < 4) return { i: "🌙", t: "늦은 밤, 한 장만 더!" };
    if (todayH > 0 && FH_GOAL_H - todayH <= 1) return { i: "⏳", t: "안정권까지 " + Math.max(1, Math.round((FH_GOAL_H - todayH) * 60)) + "분 남았어요" };
    if (td.mode === "wait") return { i: "🌱", t: "타이머를 켜면 오리가 깨어나요" };
    if (td.running) return { i: "🔥", t: "지금 몰입 중이에요" };
    return FH_SAY_IDLE[Math.floor(Date.now() / 600000) % FH_SAY_IDLE.length];
  }
  // 말풍선만 다시 칠한다(카드 전체를 다시 그리지 않는다).
  function fhSayPaint() {
    const card = document.querySelector('[data-fh="card"]');
    if (!card) return;
    const tx = card.querySelector('[data-fh="saytxt"]'), ic = card.querySelector('[data-fh="sayicon"]');
    if (!tx) return;
    const s = fhSayText(fhToday(), fhLevelIdx(fhTotalMs()));
    if (tx.textContent !== s.t) tx.textContent = s.t;
    if (ic && ic.textContent !== s.i) ic.textContent = s.i;
    const box = card.querySelector('[data-fh="say"]');
    if (box) box.setAttribute("aria-label", "오리 한마디: " + s.t);
  }
  // 터치·공부 이벤트 액션에 맞는 짧은 대사 — 2.2초 보였다가 원래 문구로 돌아온다.
  function fhSayFlash(act) {
    const s = FH_SAY_ACTS[act];
    if (!s) return;
    fhSayTemp = s;
    clearTimeout(fhSayTempT);
    fhSayTempT = setTimeout(function () { fhSayTemp = null; fhSayPaint(); }, 2200);
    fhSayPaint();
  }
  // 문구가 스스로 바뀌는 경우(흔들림 장수·연속 일수 등)만 15초에 한 번 다시 계산한다.
  function fhSayTick() {
    if (fhSayTemp) return;
    const now = Date.now();
    if (now - fhSayAt < 15000) return;
    fhSayAt = now;
    fhSayPaint();
  }
  /* ---------- 🦆 달성 일지 — study.days 를 시간순으로 더해 각 단계에 닿은 날짜 (새 저장 키 없음) ---------- */
  function fhLevelDates() {
    const out = new Array(FH_LEVELS.length).fill("");
    const days = Object.keys(study.days || {}).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d) && studyMs(d) > 0).sort();
    let acc = 0, k = 0;
    for (let i = 0; i < days.length && k < FH_LEVELS.length; i++) {
      acc += studyMs(days[i]);
      while (k < FH_LEVELS.length && acc >= FH_LEVELS[k].need * FH_HOUR) { out[k] = days[i]; k++; }
    }
    if (k < FH_LEVELS.length) {
      const live = timerElapsed();          // 저장 전 측정 중인 오늘 몫
      if (live > 0) {
        acc += live;
        while (k < FH_LEVELS.length && acc >= FH_LEVELS[k].need * FH_HOUR) { out[k] = studyToday(); k++; }
      }
    }
    return out;
  }
  // 배경 톤 — 밤/새벽(22~05시)은 달빛, 오늘 7.5h 를 넘겼으면 은은한 골드 포인트.
  function fhTone(td) {
    const hh = new Date().getHours();
    return { night: hh >= 22 || hh < 5, goal: td.todayMs >= FH_GOAL_H * FH_HOUR };
  }
  /* ---------- 🐤 조수 빼꼼 — 터치 3번째 peek 액션 전용 (2026-12-17) ----------
     · 조수는 Lv.8 에서 합류한다. 그 전(Lv.1~7)에는 peek 액션 때에만 오른쪽 아래 구석에서
       고개를 빼꼼 내민다 — 주기 타이머나 다른 터치와의 연동은 없다(이 한 곳뿐).
     · 상태는 다른 액션과 같은 호스트 data-duck-live="peek" 하나로 굴린다(CSS 가 .fh-chickw 를 움직인다).
     · Lv.8~14 합류 단계에서는 구석 빼꼼 대신 옆에 서 있는 조수가 폴짝 반응한다 — 두 마리로 보이지 않는다. */
  function fhNoteText(td) {
    const r = td.ratio;
    if (td.mode === "wait") return "오늘 기록 없음 — 타이머를 켜면 오리가 알을 깨고 나옵니다";
    const head = "오늘 " + fmtDur(td.todayMs);
    if (r.ratio === null) return head + " · 시간대 기록이 없어 체류 순공부율은 못 냅니다";
    const tail = "체류 " + fmtDur(r.stay) + " 중 공부 " + fmtDur(r.drawnMs) + " · 체류 순공부율 " + r.ratio + "%";
    if (td.mode === "sleep" && td.pausedMs >= FH_PAUSE_SLEEP) return head + " · 일시정지 " + fmtDur(td.pausedMs) + " — 복귀하면 다시 돌아옵니다";
    return head + " · " + tail;
  }
  // 5단계 레일 — 칸 하나가 한 단계, 지금 단계 칸만 채워지는 중입니다.
  function fhRailHtml(h) {
    let s = '<div class="fh-rail">';
    FH_LEVELS.forEach((o, i) => {
      const nx = FH_LEVELS[i + 1];
      const pct = nx ? Math.max(0, Math.min(100, (h - o.need) / (nx.need - o.need) * 100))
        : (h >= o.need ? 100 : 0);
      s += '<i class="fh-seg' + (pct >= 100 ? " full" : h >= o.need ? " on" : "") + '" title="Lv.' + o.lv + " " +
        esc(o.rank) + " · " + fhNeed(o.need) + '"><b style="width:' + pct.toFixed(1) + '%"></b></i>';
    });
    return s + '</div>';
  }
  // 단계 마일스톤 — 어느 화면 폭에서도 한눈에 목표를 보도록 칩 그리드로 깐다.
  // (넓은 화면은 카드 오른쪽 2열, 좁은 화면은 카드 아래쪽 여러 열)
  // 달성한 칸(지금 단계 포함)은 눌러서 그때의 오리 모습을 미리 보는 버튼,
  // 아직 못 넘긴 칸은 잠금(disabled)으로 두어 목표 성취감을 남긴다.
  function fhMilesHtml(idx) {
    const dates = fhLevelDates();
    let s = '<ol class="fh-miles" aria-label="성장 단계 ' + FH_LEVELS.length + '단계 — 달성한 단계를 누르면 그때의 오리 모습을 미리 볼 수 있습니다">';
    FH_LEVELS.forEach((o, i) => {
      const done = i <= idx;
      const pv = fhPrev === i;
      const when = dates[i] ? dates[i] + " 달성 · 누적 " + fhNeed(o.need) : "";
      const label = "Lv." + o.lv + " " + o.rank + (when ? " · " + when : " · 누적 " + fhNeed(o.need));
      const tip = done
        ? label + (when ? "" : "") + (i === idx ? " · 지금 단계 (누르면 현재 모습으로)" : " · 눌러서 이때 모습 보기")
        : "Lv." + o.lv + " " + o.rank + " · " + fhNeed(o.need) + " 를 넘으면 열립니다";
      s += '<li class="' + (i < idx ? "done" : i === idx ? "done now" : "lock") + (pv ? " pv" : "") + '">' +
        '<button class="fm" type="button" data-act="fh-prev" data-lv="' + i + '"' +
          (done ? "" : " disabled aria-disabled=\"true\"") +
          ' aria-pressed="' + (pv ? "true" : "false") + '" aria-label="' + esc(label) + '"' +
          ' title="' + esc(tip) + '">' +
          '<span class="fm-lv">' + o.lv + '</span><b>' + esc(o.tag) + '</b>' +
          '<em>' + fhNeed(o.need) + '</em></button></li>';
    });
    return s + '</ol>';
  }
  // 미리보기 중이면 그 단계 안내 문구, 아니면 빈 문자열.
  function fhPrevTxt() {
    if (fhPrev === null) return "";
    const o = FH_LEVELS[fhPrev];
    const d = fhLevelDates()[fhPrev];
    return "미리보기 · Lv." + o.lv + " " + o.rank + (d ? " · " + d + " 달성" : "") + " · 누적 " + fhNeed(o.need);
  }
  // 스프라이트 두 장(A·B)과 카드 모드 — 미리보기면 그 단계 오리를 졸음 없이 그대로 보여 준다.
  function fhPaintArt(card, idx, td) {
    const art = fhPrev === null ? idx : fhPrev;
    const mode = fhPrev === null ? td.mode : "preview";   // preview 모드에는 CSS 모션이 없다(눈 깜빡임만)
    const o = FH_LEVELS[art];
    const img = card.querySelector('[data-fh="img"]'), imgB = card.querySelector('[data-fh="imgb"]');
    const src = fhImgSrc(art, mode), srcB = fhImgSrc(art, mode, true);
    if (img && img.getAttribute("src") !== src) img.setAttribute("src", src);
    if (imgB && imgB.getAttribute("src") !== srcB) imgB.setAttribute("src", srcB);
    if (img) {
      const alt = fhPrev === null
        ? "Lv." + o.lv + " " + o.rank + " · " + FH_MODES[td.mode].alt + " 상태"
        : "미리보기 · Lv." + o.lv + " " + o.rank;
      if (img.alt !== alt) img.alt = alt;
    }
    if (card.dataset.mode !== mode) card.dataset.mode = mode;
    card.classList.toggle("is-preview", fhPrev !== null);
    // 깜짝 깬(!) 액션용 '깨어 있는 컷' — 컨디션이 졸음일 때만 화면에 나온다(CSS).
    const imgW = card.querySelector('[data-fh="imgw"]');
    const srcW = fhImgSrc(art, "warm");
    if (imgW && imgW.getAttribute("src") !== srcW) imgW.setAttribute("src", srcW);
  }
  // 칩 선택 표시 — 미리보기 중인 칸만 눌린 상태(aria-pressed="true")로 둔다.
  function fhPaintChips(card) {
    card.querySelectorAll(".fh-miles>li").forEach(li => {
      const b = li.querySelector(".fm");
      if (!b) return;
      const pv = fhPrev === Number(b.getAttribute("data-lv"));
      b.setAttribute("aria-pressed", pv ? "true" : "false");
      li.classList.toggle("pv", pv);
    });
  }
  // 달성한 단계 칩을 눌렀을 때 — i 단계를 미리 보거나(null), 같은 칸·지금 칸이면 현재 모습으로 돌아온다.
  function fhShowPreview(i) {
    const idx = fhLevelIdx(fhTotalMs());
    const ok = i !== null && i >= 0 && i < idx;        // 지금 단계(i === idx)·미달성 단계는 미리보기 없음
    fhPrev = (ok && fhPrev !== i) ? i : null;
    const card = document.querySelector('[data-fh="card"]');
    if (!card) return;
    // 조수 레이어가 붙거나 빠지는 단계로 옮기면 마크업이 달라진다 — 카드를 다시 그린다.
    const artEl = card.querySelector('[data-fh="art"]');
    if (artEl && artEl.getAttribute("data-chick") !== fhChickMode(idx)) { renderStudy(); return; }
    const td = fhToday();
    fhPaintArt(card, idx, td);
    const cond = card.querySelector('[data-fh="cond"]'), pv = card.querySelector('[data-fh="pv"]');
    if (cond) cond.hidden = fhPrev !== null;
    if (pv) pv.hidden = fhPrev === null;
    const pvt = card.querySelector('[data-fh="pvtxt"]');
    if (pvt) pvt.textContent = fhPrevTxt();
    fhPaintChips(card);
    fhSayPaint();
    duckBlinkLoop();                                    // 졸음 모드에서 돌아왔을 때 깜빡임 재시작
  }
  function fhCardHtml() {
    const total = fhTotalMs();
    const h = total / FH_HOUR;
    const idx = fhLevelIdx(total);
    if (fhPrev !== null && fhPrev >= idx) fhPrev = null;   // 기록을 지워 단계가 내려가면 미리보기도 닫는다
    const cur = FH_LEVELS[idx];
    fhCheckLv(cur.lv);                                    // 새 단계로 올라갔으면 진화 축하 액션 예약
    const art = fhPrev === null ? idx : fhPrev;
    const artLv = FH_LEVELS[art];
    const next = idx < FH_LEVELS.length - 1 ? FH_LEVELS[idx + 1] : null;
    const td = fhToday();
    const m = FH_MODES[td.mode];
    const mode = fhPrev === null ? td.mode : "preview";
    const left = next ? Math.max(0, next.need - h) : 0;
    const chick = fhChickMode(idx);
    const tone = fhTone(td);
    const dates = fhLevelDates();
    const say = fhSayText(td, idx);
    const nextTxt = next
      ? "다음 목표 Lv." + next.lv + " " + next.rank + "까지 " + fhHours(left) + "h 남음"
      : "최종 단계 · 누적 " + fhHours(cur.need) + "h 돌파";
    return '<div class="sec"><div class="sec-head"><h2>🦆 오리 성장</h2>' +
        '<span class="sub">누적 순공부 시간만큼 무표정 오리가 한 단계씩 자랍니다 — 달성한 단계를 누르면 그때 모습을 볼 수 있고, <b>오리를 톡 누르면 반응</b>합니다</span></div>' +
      '<div class="fhcard' + (fhPrev !== null ? " is-preview" : "") + '" data-fh="card" data-lv="' + cur.lv + '" data-mode="' + mode + '">' +
        // 오리 그림은 버튼처럼 — 탭/클릭/Enter·Space 로 반응(공부 기록과는 무관한 순수 반응).
        '<div class="fh-art" data-fh="art" data-act="duck-tap" data-chick="' + chick + '"' +
          ' data-tone="' + (tone.night ? "night" : "") + '" data-goal="' + (tone.goal ? "1" : "0") + '"' +
          ' role="button" tabindex="0" aria-label="오늘의 오리 — 톡 누르면 반응합니다(공부 기록은 그대로)" title="톡 누르면 오리가 반응합니다 · 공부 기록은 그대로">' +
        // 시간대·목표 배경 포인트 — 밤/새벽은 작은 달·별, 7.5h 달성 뒤에는 은은한 골드 톤(CSS).
        '<span class="fh-sky" data-fh="sky" aria-hidden="true">' +
          '<i class="fh-moon"></i><i class="fh-star fh-star1"></i><i class="fh-star fh-star2"></i><i class="fh-star fh-star3"></i><i class="fh-gstar"></i>' +
        '</span>' +
        '<div class="fh-sprite" data-fh="sprite">' +
          '<img data-fh="img" src="' + fhImgSrc(art, mode) + '" width="640" height="640" loading="lazy" decoding="async" alt="' +
          esc(fhPrev === null ? "Lv." + cur.lv + " " + cur.rank + " · " + m.alt + " 상태" : "미리보기 · Lv." + artLv.lv + " " + artLv.rank) + '">' +
          // 2번째 프레임 — 늘 같이 받아 두고 opacity 만 바꾼다(전환 때 깜빡임 없음).
          '<img class="fh-fb" data-fh="imgb" src="' + fhImgSrc(art, mode, true) + '" width="640" height="640" loading="lazy" decoding="async" alt="" aria-hidden="true">' +
          // 깜짝 깬 컷 — 졸음(!)을 톡 건드렸을 때만 나오는 '깨어 있는' 같은 단계 그림
          '<img class="fh-fw" data-fh="imgw" src="' + fhImgSrc(art, "warm") + '" width="640" height="640" loading="lazy" decoding="async" alt="" aria-hidden="true">' +
        '</div>' +
        (chick ? fhChickHtml() : "") +
        // 8비트 파티클 — 프레임 안 픽셀 도트만. 컨디션(hot/sleep)에 따라 CSS가 켜고 끈다.
        '<span class="fh-fx" data-fh="fx" aria-hidden="true">' +
          '<i class="fh-px fh-spark s1">✦</i><i class="fh-px fh-spark s2">✦</i><i class="fh-px fh-spark s3">✦</i>' +
          '<i class="fh-px fh-zz z1">Z</i><i class="fh-px fh-zz z2">z</i><i class="fh-px fh-zz z3">z</i>' +
        '</span>' +
        fhActHtml("fh-act") +
        '</div>' +
        '<div class="fh-body">' +
          // 오리 한마디 — 늘 한 줄이라 문구가 바뀌어도 카드 높이가 그대로다.
          '<div class="fh-say" data-fh="say"><span class="fh-say-i" data-fh="sayicon" aria-hidden="true">' + (say.i || "💬") + '</span>' +
            '<span class="fh-say-t" data-fh="saytxt">' + esc(say.t) + '</span></div>' +
          '<div class="fh-row1">' +
            '<span class="fh-lv" title="' + esc("Lv." + cur.lv + " " + cur.rank + (dates[idx] ? " · " + dates[idx] + " 달성" : "")) + '">Lv.' + cur.lv + ' / ' + FH_LEVELS.length + '</span>' +
            '<b class="fh-rank">' + esc(cur.rank) + '</b>' +
            '<span class="fh-place">' + esc(cur.place) + '</span>' +
          '</div>' +
          '<div class="fh-cond" data-fh="cond"' + (fhPrev !== null ? " hidden" : "") + '><span class="fh-ci" aria-hidden="true">' + m.icon + '</span>' + esc(m.text) + '</div>' +
          // 미리보기 줄 — 배지 옆 부제 자리에 그 단계 이름과 복귀 버튼을 함께 둔다.
          '<div class="fh-pv" data-fh="pv"' + (fhPrev === null ? " hidden" : "") + '>' +
            '<span class="fh-pvi" aria-hidden="true">👀</span>' +
            '<span class="fh-pvt" data-fh="pvtxt">' + esc(fhPrevTxt()) + '</span>' +
            '<button class="fh-pvb" type="button" data-act="fh-prev-back">현재 모습으로</button>' +
          '</div>' +
          '<div class="fh-hours"><b data-fh="hours">' + fhHours(h) + '</b><span>h 누적 순공부</span>' +
            '<em data-fh="note">' + esc(fhNoteText(td)) + '</em></div>' +
          '<div data-fh="rail">' + fhRailHtml(h) + '</div>' +
          '<div class="fh-next" data-fh="next">' + esc(nextTxt) + '</div>' +
        '</div>' +
        fhMilesHtml(idx) +
      '</div></div>';
  }
  // 1초마다(초시계 tick) 바뀐 값만 다시 칠합니다 — 화면 전체를 다시 그리지 않습니다.
  function paintFirehouse() {
    const card = document.querySelector('[data-fh="card"]');
    if (!card) return;
    const total = fhTotalMs();
    const h = total / FH_HOUR;
    const idx = fhLevelIdx(total);
    const cur = FH_LEVELS[idx];
    const next = idx < FH_LEVELS.length - 1 ? FH_LEVELS[idx + 1] : null;
    const td = fhToday();
    const left = next ? Math.max(0, next.need - h) : 0;
    // 단계나 컨디션이 바뀌면 그때만 카드를 다시 그립니다 (이미지 교체 포함).
    // 미리보기 중에는 카드 모드가 "preview" 라서 매초 다시 그리지 않는다.
    const wantMode = fhPrev === null ? td.mode : "preview";
    if (card.dataset.lv !== String(cur.lv) || card.dataset.mode !== wantMode) { renderStudy(); return; }
    const set = (sel, v) => { const n = card.querySelector(sel); if (n && n.textContent !== v) n.textContent = v; };
    set('[data-fh="hours"]', fhHours(h));
    set('[data-fh="next"]', next ? "다음 목표 Lv." + next.lv + " " + next.rank + "까지 " + fhHours(left) + "h 남음"
      : "최종 단계 · 누적 " + fhHours(cur.need) + "h 돌파");
    set('[data-fh="note"]', fhNoteText(td));
    const rail = card.querySelector('[data-fh="rail"]');
    if (rail) { const html = fhRailHtml(h); if (rail.innerHTML !== html) rail.innerHTML = html; }
    // 배경 톤(밤/골드)은 클래스만 갈아 끼운다 — 다시 그리지 않는다.
    const artEl = card.querySelector('[data-fh="art"]');
    if (artEl) {
      const tone = fhTone(td);
      const wantNight = tone.night ? "night" : "";
      const wantGoal = tone.goal ? "1" : "0";
      if (artEl.getAttribute("data-tone") !== wantNight) artEl.setAttribute("data-tone", wantNight);
      if (artEl.getAttribute("data-goal") !== wantGoal) artEl.setAttribute("data-goal", wantGoal);
    }
    fhSayTick();
  }

  /* ---------- 5.1c 세션 추가 (시작~종료 시각을 직접 넣기) ---------- */
  // "HH:MM" → 그 날 하루(03:00 기준)에서 몇 분 뒤인지. 00:00~02:59는 다음 날 새벽으로 봅니다.
  function tlHmToOff(v) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(v || "").trim());
    if (!m) return null;
    const h = +m[1], mi = +m[2];
    if (h > 23 || mi > 59) return null;
    return ((h * 60 + mi) - 180 + 1440) % 1440;
  }
  function tlOffToHm(off) {
    const m = (((Math.round(Number(off) || 0) + 180) % 1440) + 1440) % 1440;
    return pad2(Math.floor(m / 60)) + ":" + pad2(m % 60);
  }
  // 입력칸을 열었을 때 미리 넣어 둘 시각 — 마지막 세션 뒤에서 30분, 오늘은 지금까지만.
  function tlAddDefaults(iso) {
    const base = studyDayStart(iso);
    const lastEnd = daySessions(iso).reduce((a, x) => Math.max(a, Number(x.e) || 0), 0);
    if (!lastEnd && iso !== studyToday()) return { s: "20:00", e: "21:00" };
    const nowOff = iso === studyToday() ? Math.floor((Date.now() - base) / 60000) : 1440;
    const limit = Math.max(0, Math.min(1440, nowOff));
    let sOff = lastEnd ? Math.round((lastEnd - base) / 60000) : 0;
    if (!(sOff > 0) || sOff >= limit) sOff = Math.max(0, limit - 30);
    const eOff = Math.min(limit, sOff + 30);
    return { s: tlOffToHm(sOff), e: tlOffToHm(eOff) };
  }
  // 이 날 타임라인에 그려지는 모든 시간 구간 — 겹침 확인용(다음 날로 이어진 새벽 세션·측정 중 세션 포함).
  function tlDayIntervals(iso) {
    const base = studyDayStart(iso), end = base + DAY_MS;
    const out = [];
    const push = (s, e, tag) => {
      const cs = Math.max(s, base), ce = Math.min(e, end);
      if (ce > cs) out.push({ s: cs, e: ce, tag: tag });
    };
    daySessions(iso).forEach(x => push(x.s, x.e, "이 날 기록"));
    daySessions(addDays(iso, 1)).forEach(x => { if (x.s < end) push(x.s, x.e, "다음 날로 이어짐"); });
    if (iso === studyToday()) { const lv = liveSession(); if (lv) push(lv.s, lv.e, "측정 중"); }
    return out;
  }
  function tlAddBoxHtml(iso) {
    return '<div class="tladd">' +
        '<label class="tladd-f"><span>시작</span><input id="tlAddS" type="time" step="60" value="' + esc(tlAddS) + '" aria-label="세션 시작 시각"></label>' +
        '<span class="tladd-dash" aria-hidden="true">~</span>' +
        '<label class="tladd-f"><span>종료</span><input id="tlAddE" type="time" step="60" value="' + esc(tlAddE) + '" aria-label="세션 종료 시각"></label>' +
        '<span class="tladd-btns">' +
          '<button class="btn primary" type="button" data-act="tl-add-save">추가</button>' +
          '<button class="btn" type="button" data-act="tl-add-toggle">취소</button>' +
        '</span>' +
        '<p class="tladd-note">' + md(iso) + ' 하루(03:00~다음 날 03:00)에 넣습니다. <b>00:00~02:59</b>는 다음 날 새벽 시각으로 봅니다.' +
          (iso === studyToday() ? ' 지금은 <b>' + hmOf(Date.now()) + '</b>입니다.' : '') + '</p>' +
      '</div>';
  }
  function paintTlAdd() {
    if (view !== "study") return;
    const btn = $("#tlAddBtn"), wrap = $("#tlAddWrap");
    if (btn) {
      btn.textContent = tlAddOpen ? "닫기" : "+ 세션 추가";
      btn.classList.toggle("on", tlAddOpen);
      btn.setAttribute("aria-expanded", tlAddOpen ? "true" : "false");
    }
    if (!wrap) return;
    wrap.hidden = !tlAddOpen;
    wrap.innerHTML = tlAddOpen ? tlAddBoxHtml(tlIsoSafe()) : "";
  }
  function tlAddToggle() {
    tlAddOpen = !tlAddOpen;
    if (tlAddOpen) {
      const d = tlAddDefaults(tlIsoSafe());
      tlAddS = d.s; tlAddE = d.e;
    }
    paintTlAdd();
  }
  function addTlSessionFromForm() {
    const iso = tlIsoSafe();
    const sOff = tlHmToOff(tlAddS), eOff = tlHmToOff(tlAddE);
    if (sOff === null || eOff === null) { toast("시작·종료 시각을 00:00 형태로 넣어 주세요."); return; }
    if (sOff >= eOff) { toast("종료 시각이 시작 시각보다 뒤여야 합니다 (" + tlOffToHm(sOff) + "~" + tlOffToHm(eOff) + ")."); return; }
    const base = studyDayStart(iso);
    const sMs = base + sOff * 60000, eMs = base + eOff * 60000;
    const now = Date.now();
    if (eMs > now) { toast("아직 오지 않은 시각입니다 — 지금은 " + hmOf(now) + "입니다."); return; }
    const dur = eMs - sMs;
    const hit = tlDayIntervals(iso).filter(x => x.s < eMs && x.e > sMs)[0];
    if (hit) {
      toast("이미 " + hmOf(hit.s) + "~" + hmOf(hit.e) + " 기록(" + hit.tag + ")이 있어 겹칩니다 — 겹치지 않게 넣어 주세요.");
      return;
    }
    if (studyMs(iso) + dur > STUDY_DAY_CAP) { toast("하루 기록 상한(24시간)을 넘습니다 — 이 날 합계 " + fmtDur(studyMs(iso)) + "."); return; }
    recordSession(iso, { s: sMs, e: eMs, ms: dur, p: [] });
    setStudyMs(iso, studyMs(iso) + dur);
    saveStudyState();          // 연결된 브라우저면 이 저장이 Gist push 대상이 됩니다
    tlAddOpen = false;
    tlAddS = ""; tlAddE = "";
    refreshStudyUI();
    updateStudyCur();
    const min = Math.round(dur / 60000);
    toast("세션을 추가했습니다 · " + tlOffToHm(sOff) + "~" + tlOffToHm(eOff) + " (" + min + "분)");
  }

  function timelineSectionHtml() {
    const iso = tlIsoSafe();
    const t = studyToday();
    return '<div class="sec" id="tlSec"><div class="sec-head"><h2>하루 타임라인</h2>' +
        '<span class="sub">03:00 ~ 다음 날 03:00 · 언제 공부하고 언제 쉬었는지</span></div>' +
      '<div class="tlcard">' +
        '<div class="tlhead">' +
          '<div class="tlnav">' +
            '<button class="tlb" type="button" data-act="tl-prev" aria-label="이전 날">◀</button>' +
            '<input class="tldate" id="tlDate" type="date" value="' + iso + '" max="' + t + '" aria-label="타임라인 날짜">' +
            '<button class="tlb" type="button" data-act="tl-next" aria-label="다음 날"' + (iso >= t ? " disabled" : "") + '>▶</button>' +
            '<button class="tlb today" type="button" data-act="tl-today"' + (iso === t ? " disabled" : "") + '>오늘</button>' +
          '</div>' +
          '<div class="tlhead-r"><span class="tlwd">' + wdText(iso) + '</span>' +
            '<button class="tlb undo" type="button" data-act="tl-undo"' + (tlHist.length ? "" : " disabled") +
              ' title="' + esc(tlHist.length ? "마지막 편집: " + tlHist[tlHist.length - 1].label + " · 최대 " + TL_HIST_MAX + "단계" : "되돌릴 편집이 없습니다") + '">' +
              "↩ 되돌리기" + (tlHist.length ? " " + tlHist.length : "") + '</button>' +
            '<button class="tlb add' + (tlAddOpen ? " on" : "") + '" type="button" id="tlAddBtn" data-act="tl-add-toggle" aria-expanded="' + (tlAddOpen ? "true" : "false") + '">' +
              (tlAddOpen ? "닫기" : "+ 세션 추가") + '</button>' +
            '<button class="linklike" type="button" data-act="tl-edit">이 날 기록 수정</button></div>' +
        '</div>' +
        '<div class="tladdwrap" id="tlAddWrap"' + (tlAddOpen ? "" : " hidden") + '>' + (tlAddOpen ? tlAddBoxHtml(iso) : "") + '</div>' +
        '<div id="tlBody">' + timelineBodyHtml(iso) + '</div>' +
      '</div></div>';
  }

  function timelineBodyHtml(iso) {
    const base = studyDayStart(iso);
    const saved = studyMs(iso);
    const isToday = iso === studyToday();
    const live = isToday ? liveSession() : null;

    const rows = [];
    daySessions(iso).forEach((x, i) => rows.push({ s: x.s, e: x.e, ms: x.ms, p: x.p || [], live: false, k: i }));
    // 새벽 3시 경계를 걸친 세션: 다음 날 키에 저장됐지만 이 날 밤(03:00 전)에 시작한 몫을 막대 끝에 이어 그린다.
    daySessions(addDays(iso, 1)).forEach(x => {
      if (x.s >= base + DAY_MS) return;
      rows.push({ s: x.s, e: x.e, ms: x.ms, p: x.p || [], live: false, cont: true, fromS: x.s, fromIso: addDays(iso, 1) });
    });
    if (live) rows.push(live);
    rows.sort((a, b) => a.s - b.s);

    const vis = [];
    rows.forEach(r => {
      const s = Math.max(r.s, base), e = Math.min(r.e, base + DAY_MS);
      if (e <= s) return;
      // 저장된 이 날 세션만 편집 대상 — 측정 중(live) · 다음 날 기록(cont) · 3시 경계를 넘은 막대는 읽기 전용.
      const ed = !r.live && !r.cont && !(r.s < base) && !(r.e > base + DAY_MS);
      vis.push({ s: s, e: e, ms: r.ms, p: r.p || [], live: r.live, running: r.running, first: r.s, k: r.k, ed: ed,
        cont: r.cont, fromS: r.fromS, fromIso: r.fromIso, late: r.s < base, spills: r.e > base + DAY_MS });
    });

    let bars = "", prevEnd = 0, prev = null;
    vis.forEach(r => {
      if (prevEnd && r.s - prevEnd >= 60000) {
        const canMerge = !!(prev && prev.ed && r.ed && prev.k != null && r.k != null);
        bars += '<i class="tlgap' + (canMerge ? " can" : "") + '" style="left:' + pctAt(prevEnd, base) + '%;width:' + pctW(r.s - prevEnd) + '%"' +
          (canMerge
            ? ' data-act="tl-gap" data-k1="' + prev.k + '" data-k2="' + r.k + '" title="' + esc(hmOf(prevEnd) + "~" + hmOf(r.s) + " · " + fmtDur(r.s - prevEnd) + " 빈 구간 — 눌러서 이어 붙이기") + '"'
            : ' aria-hidden="true" title="' + esc(hmOf(prevEnd) + "~" + hmOf(r.s) + " 빈 구간") + '"') +
          '></i>';
      }
      let inner = "";
      const span = r.e - r.s;
      (r.p || []).forEach(q => {
        const ps = Math.max(q[0], r.s), pe = Math.min(q[1], r.e);
        if (pe - ps < 1000 || span <= 0) return;
        inner += '<i class="tlpause" style="left:' + ((ps - r.s) / span * 100).toFixed(3) + '%;width:' + ((pe - ps) / span * 100).toFixed(3) + '%"></i>';
      });
      const label = (r.cont ? r.fromIso.slice(5).replace("-", "/") + " " + hmOf(r.fromS) + "부터 이어짐 · " : r.late ? "03:00 이전 시작 · " : "") +
        hmOf(r.s) + "~" + hmOf(r.e) + " · " + fmtDur(r.ms) +
        (r.spills ? " · 03:00 이후로 이어짐" : "") +
        (r.live ? (r.running ? " · 진행 중" : " · 일시정지") : "");
      bars += '<i class="tlseg' + (r.live ? " live" : "") + (r.cont ? " cont" : "") + (r.ed ? " ed" : "") + '"' + (r.live ? ' id="tlLive"' : "") +
        ' style="left:' + pctAt(r.s, base) + '%;width:' + pctW(span) + '%"' +
        (r.ed ? ' data-act="tl-seg" data-k="' + r.k + '" data-s="' + r.first + '" tabindex="0" role="button" aria-label="' +
          esc(hmOf(r.s) + "~" + hmOf(r.e) + " 세션 편집 — 누르면 그 시각에서 자르기") + '"' : "") +
        ' title="' + esc(label + (r.ed ? " · 끝을 끌어 늘리기 · 눌러서 자르기" : "")) + '">' + inner +
        (r.ed ? '<b class="tlh l" data-edge="s" aria-hidden="true"></b><b class="tlh r" data-edge="e" aria-hidden="true"></b>' : "") +
        '</i>';
      prevEnd = r.e;
      prev = r;
    });

    let ticks = "";
    for (let h = 1; h < 24; h++) {
      const hour = (3 + h) % 24;
      ticks += '<i class="tltick' + (hour % 6 === 0 ? " major" : "") + '" style="left:' + (h / 24 * 100).toFixed(3) + '%"></i>';
    }
    const bar = '<div class="tlbarwrap"><div class="tlbar">' + ticks + bars + '</div>' +
      '<div class="tlaxis"><span>3시</span><span>9시</span><span>15시</span><span>21시</span><span>3시</span></div></div>';
    const legend = '<div class="tllegend"><span><i class="sw study"></i>공부</span>' +
      '<span><i class="sw pause"></i>짧은 휴식(일시정지)</span>' +
      '<span><i class="sw gap"></i>세션 사이</span>' +
      (live ? '<span class="tlive" data-tl="live"><i></i>' + (live.running ? "측정 중 " : "일시정지 ") +
        '<b>' + fmtHMS(live.ms) + '</b></span>' : '') + '</div>';
    // 편집 안내 — 저장된 세션이 하나라도 있을 때만 (매일 보는 화면이라 한 줄로 짧게)
    const hint = vis.some(r => r.ed)
      ? '<div class="tlhint">막대 <b>끝을 끌면</b> 늘리기·줄이기 · 막대를 <b>누르면</b> 그 시각에서 자르기 · 세션 사이 <b>빈 구간을 누르면</b> 이어 붙이기 · 실수는 <b>↩ 되돌리기</b></div>'
      : "";

    if (!vis.length) {
      const note = saved > 0
        ? "이 날은 총 " + fmtDur(saved) + " 기록만 있고 시간대별 세션이 없습니다 — 직접 입력했거나 예전에 저장한 기록입니다. 초시계로 저장하면 언제 공부하고 쉬었는지 그려집니다."
        : "이 날의 시간대별 기록이 없습니다. 초시계로 공부하고 저장하면 언제 공부하고 쉬었는지 타임라인이 그려집니다.";
      return bar + legend + '<div class="tlempty">' + note + '</div>';
    }

    let pauseMs = 0, gapMs = 0, first = 0, last = 0, sesMs = 0, nSes = 0, contMs = 0, contN = 0;
    vis.forEach((r, i) => {
      (r.p || []).forEach(q => {
        const ps = Math.max(q[0], r.s), pe = Math.min(q[1], r.e);
        if (pe > ps) pauseMs += pe - ps;
      });
      if (i > 0) { const gap = r.s - vis[i - 1].e; if (gap > 0) gapMs += gap; }
      first = first ? Math.min(first, r.s) : r.s;
      last = last ? Math.max(last, r.e) : r.e;
      if (r.cont) { contMs += Math.max(0, r.e - r.s); contN++; }
      else { sesMs += r.ms; nSes++; }
    });
    const total = saved + (live ? live.ms : 0);
    const stay = Math.max(0, last - first);
    // days 는 하루 합계의 기준값이고, 세션은 그중 타임라인에 그려진 몫이다.
    // 직접 입력·예전 버전 저장분(offMs)은 세션 도형이 없으므로 비율·노트에 따로 적는다.
    const sessStoredMs = daySessionMs(iso);
    const offMs = Math.max(0, saved - sessStoredMs);
    const overMs = Math.max(0, sessStoredMs - saved);
    const drawnMs = Math.min(saved, sessStoredMs) + (live ? live.ms : 0);
    const ratio = stay > 0 ? Math.round(Math.min(1, drawnMs / stay) * 100) : 0;
    // 메인 지표는 체류 기준 순공부율(ratio): 첫 시작~마지막 끝 사이에 앉아 있던 시간 대비 순공부 비율.
    // 세션 기준 집중도(focus)는 일시정지를 뺀 세션 안 비율이라 툴팁 보조로만 적는다.
    const focus = (drawnMs + pauseMs) > 0 ? Math.round(drawnMs / (drawnMs + pauseMs) * 100) : 0;
    const avg = nSes ? Math.round(sesMs / nSes) : 0;
    const contDates = [];
    vis.forEach(r => { if (r.cont && contDates.indexOf(r.fromIso) < 0) contDates.push(r.fromIso); });

    const stats = '<div class="sgrid tlgrid">' +
      sstat("", "총 공부", fmtDur(total), live ? "측정 중 " + fmtDur(live.ms) + " 포함"
        : offMs >= 60000 ? "세션 " + fmtDur(sessStoredMs) + " + 타임라인 밖 " + fmtDur(offMs) : "초시계로 저장한 시간") +
      sstat("", "총 휴식", fmtDur(pauseMs + gapMs), "짧은 휴식 " + fmtDur(pauseMs) + " · 사이 " + fmtDur(gapMs)) +
      sstat("hot", "체류 순공부율", ratio + "<small>%</small>",
        "체류 " + fmtDur(stay) + " 중 공부 " + fmtDur(drawnMs),
        "체류 순공부율 = 순공부 " + fmtDur(drawnMs) + " ÷ 체류 " + fmtDur(stay) + "(첫 시작~마지막 끝). " +
        "세션 집중도(세션 안 순공부 ÷ (순공부 + 일시정지), 일시정지가 없으면 100%)는 " + focus + "%입니다.") +
      sstat("", "집중 세션", nSes + "<small>회</small>", avg ? "평균 " + fmtDur(avg) : "세션 없음") +
      sstat("", "활동 시간대", hmOf(first) + "–" + hmOf(last), "첫 시작 ~ 마지막 종료") +
      '</div>' +
      (contMs >= 60000
        ? '<div class="anote tlnote">다음 날(' + contDates.map(md).join(", ") + ') 03:00 전에 시작한 세션 <b>' + fmtDur(contMs) + '</b>이 막대 끝에 이어져 그려졌습니다 — 그 기록은 다음 날에 들어 있습니다.</div>'
        : '') +
      (offMs >= 60000
        ? '<div class="anote tlnote">이 날은 시간대가 없는 기록 <b>' + fmtDur(offMs) + '</b>이 따로 있습니다 — 직접 입력했거나, 하루 타임라인이 없던 예전 버전에서 저장한 시간입니다. 하루·주간·전체 합계에는 이미 들어 있어요.</div>'
        : overMs >= 60000
          ? '<div class="anote tlnote">세션 합(' + fmtDur(sessStoredMs) + ')이 하루 합계보다 <b>' + fmtDur(overMs) + '</b> 큽니다 — 직접 수정으로 합계를 줄인 날입니다. 세션을 지우면 함께 맞춰집니다.</div>'
          : '');

    let log = '<div class="tllog">';
    vis.forEach(r => {
      const ps = (r.p || []).reduce((a, q) => a + Math.max(0, Math.min(q[1], r.e) - Math.max(q[0], r.s)), 0);
      log += '<div class="tlrow' + (r.live ? " live" : "") + (r.cont ? " cont" : "") + '">' +
        '<span class="tlt">' + (r.cont ? (r.fromIso.slice(5).replace("-", "/") + " ") : "") + hmOf(r.s) + ' ~ ' + hmOf(r.e) + '</span>' +
        '<span class="tlm">' + (r.live ? (r.running ? "진행 중 · " : "일시정지 · ") : r.cont ? "다음 날 기록 · " : "") + fmtDur(r.ms) +
          (ps > 0 ? '<em>휴식 ' + fmtDur(ps) + '</em>' : '') + '</span>' +
        (r.live
          ? '<span class="tlnow">' + (r.running ? "측정 중" : "일시정지") + '</span>'
          : r.cont
            ? '<span class="tlnow">다음 날 기록</span>'
            : '<button class="tldel' + (tlDelArmed === r.first ? " armed" : "") + '" type="button" data-act="tl-del" data-s="' + r.first + '">' +
              (tlDelArmed === r.first ? "정말 삭제" : "삭제") + '</button>') +
        '</div>';
    });
    log += '</div>';

    return bar + legend + hint + stats + log;
  }

  function paintTimeline() {
    if (view !== "study") return;
    const iso = tlIsoSafe();
    const t = studyToday();
    const input = $("#tlDate");
    if (input) { input.value = iso; input.max = t; }
    const nextBtn = $('[data-act="tl-next"]');
    if (nextBtn) nextBtn.disabled = iso >= t;
    const todayBtn = $('[data-act="tl-today"]');
    if (todayBtn) todayBtn.disabled = iso === t;
    const wd = $(".tlwd");
    if (wd) wd.textContent = wdText(iso);
    const body = $("#tlBody");
    if (body) body.innerHTML = timelineBodyHtml(iso);
    tlClosePop();
    paintUndoBtn();
  }

  function tlSet(iso) {
    const t = studyToday();
    tlIso = (/^\d{4}-\d{2}-\d{2}$/.test(iso || "") && iso <= t) ? iso : t;
    tlDelArmed = 0;
    if (tlAddOpen) { const d = tlAddDefaults(tlIso); tlAddS = d.s; tlAddE = d.e; }
    paintTimeline();
    paintTlAdd();
  }

  function openTimeline(iso) {
    const t = studyToday();
    tlIso = (/^\d{4}-\d{2}-\d{2}$/.test(iso || "") && iso <= t) ? iso : t;
    tlDelArmed = 0;
    if (view !== "study") show("study");
    else paintTimeline();
    const sec = $("#tlSec");
    if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    if (sec) {
      sec.classList.remove("flash");
      void sec.offsetWidth;
      sec.classList.add("flash");
    }
  }

  function deleteTlSession(startMs) {
    const iso = tlIsoSafe();
    const list = daySessions(iso);
    const idx = list.findIndex(x => x.s === startMs);
    if (idx < 0) { tlDelArmed = 0; paintTimeline(); return; }
    if (tlDelArmed !== startMs) {
      tlDelArmed = startMs;
      paintTimeline();
      toast("한 번 더 누르면 이 세션을 지웁니다");
      setTimeout(function () { if (tlDelArmed === startMs) { tlDelArmed = 0; paintTimeline(); } }, 4000);
      return;
    }
    const ses = list[idx];
    tlDelArmed = 0;
    const rest = list.slice(0, idx).concat(list.slice(idx + 1));
    if (rest.length) study.sessions[iso] = rest;
    else delete study.sessions[iso];
    setStudyMs(iso, Math.max(0, studyMs(iso) - ses.ms));
    saveStudyState();
    paintTimeline();
    renderChrome();
    paintTimer();
    toast("세션을 지웠습니다 · " + iso + " 합계 " + (studyMs(iso) ? fmtDur(studyMs(iso)) : "0분"));
  }

  /* ---------- 5.1d 타임라인 마우스 편집 — 늘리기·줄이기·자르기·붙이기·되돌리기 ----------
     저장 구조는 그대로 { s, e, ms, p } 와 study.days[iso] 입니다.
     · 편집은 그 날(iso) 세션만 건드리고, 일시정지(p)는 새 [s, e] 안으로 잘라 넣습니다.
     · 하루 합계(days)는 '편집 전 합계 + (바뀐 세션 ms 차이)' 로 맞춥니다 — 타임라인 밖 기록은 건드리지 않습니다.
     · 측정 중(live) 세션과 다음 날에서 넘어온(cont) 세션은 편집할 수 없습니다. */
  const TL_MIN_MS = 60000;      // 한 세션의 최소 길이 (1분)
  const TL_HIST_MAX = 10;       // 되돌리기 최대 10단계
  let tlHist = [];              // [{ iso, sessions, dayMs, label }]
  let tlDrag = null;            // 진행 중인 핸들 드래그
  let tlPop = null;             // 열린 편집 팝오버 상태
  let tlPopEl = null;
  let tlSkipClickAt = 0;        // 드래그 직후 따라오는 click 무시용

  function tlSnap(ms) { return Math.round(ms / TL_MIN_MS) * TL_MIN_MS; }
  function tlClone(list) {
    return (list || []).map(x => ({ s: x.s, e: x.e, ms: x.ms, p: (x.p || []).map(q => [q[0], q[1]]) }));
  }
  function tlPauseSum(list, s, e) {
    let t = 0;
    (list || []).forEach(q => { t += Math.max(0, Math.min(q[1], e) - Math.max(q[0], s)); });
    return t;
  }
  function tlClipPauses(list, s, e) {
    const out = [];
    (list || []).forEach(q => {
      const a = Math.max(q[0], s), b = Math.min(q[1], e);
      if (b - a >= 1000) out.push([a, b]);
    });
    out.sort((x, y) => x[0] - y[0]);
    return out;
  }
  // 세션의 순공부(ms)를 새 [s, e]에 맞춰 다시 계산합니다.
  // 원래 ms 와 (길이 - 일시정지) 의 차이(ms 가 그보다 짧거나 긴 몫)는 그대로 두어 합계를 흔들지 않습니다.
  function tlRefitMs(ses, s, e) {
    const oldActive = Math.max(0, (ses.e - ses.s) - tlPauseSum(ses.p, ses.s, ses.e));
    const slack = Math.round(Number(ses.ms) || 0) - oldActive;
    const p = tlClipPauses(ses.p, s, e);
    const active = Math.max(0, (e - s) - tlPauseSum(p, s, e));
    return { ms: Math.max(0, Math.min(e - s, Math.round(active + slack))), p: p };
  }
  // 이 세션 앞뒤 경계 — 다른 세션(같은 날 · 다음 날 새벽 · 측정 중)과 03:00 경계를 침범하지 않습니다.
  function tlNeighbors(iso, k) {
    const base = studyDayStart(iso), dayEnd = base + DAY_MS;
    const list = daySessions(iso);
    const ses = list[k];
    const out = { base: base, dayEnd: dayEnd, prevEnd: base, nextStart: dayEnd, pk: null, nk: null };
    if (!ses) return out;
    list.forEach((x, i) => {
      if (i === k) return;
      if (x.e <= ses.s + 1000 && x.e > out.prevEnd) { out.prevEnd = x.e; out.pk = i; }
      if (x.s >= ses.e - 1000 && x.s < out.nextStart) { out.nextStart = x.s; out.nk = i; }
    });
    daySessions(addDays(iso, 1)).forEach(x => {
      if (x.s >= dayEnd) return;
      if (x.e <= ses.s + 1000 && x.e > out.prevEnd) { out.prevEnd = x.e; out.pk = null; }
      if (x.s >= ses.e - 1000 && x.s < out.nextStart) { out.nextStart = Math.min(dayEnd, x.s); out.nk = null; }
    });
    if (iso === studyToday()) {
      const lv = liveSession();
      if (lv) {
        if (lv.e <= ses.s + 1000 && lv.e > out.prevEnd) { out.prevEnd = lv.e; out.pk = null; }
        if (lv.s >= ses.e - 1000 && lv.s < out.nextStart) { out.nextStart = lv.s; out.nk = null; }
      }
    }
    return out;
  }
  function paintUndoBtn() {
    const b = $("[data-act='tl-undo']");
    if (!b) return;
    const h = tlHist[tlHist.length - 1];
    if (b.disabled !== !h) b.disabled = !h;
    const txt = "↩ 되돌리기" + (h ? " " + tlHist.length : "");
    if (b.textContent !== txt) b.textContent = txt;
    b.title = h ? "마지막 편집: " + h.label + " · 최대 " + TL_HIST_MAX + "단계" : "되돌릴 편집이 없습니다";
  }
  function tlUndo() {
    const h = tlHist.pop();
    if (!h) { toast("되돌릴 편집이 없습니다"); return; }
    if (!study.sessions || typeof study.sessions !== "object") study.sessions = {};
    if (h.sessions && h.sessions.length) study.sessions[h.iso] = tlClone(h.sessions);
    else delete study.sessions[h.iso];
    setStudyMs(h.iso, h.dayMs);
    saveStudyState();
    tlIso = h.iso;
    tlDelArmed = 0;
    paintTimeline();
    paintDaySection(false);
    renderChrome();
    paintTimer();
    toast("되돌렸습니다 · " + h.label);
  }

  /* 팝오버 — 자르기(막대 클릭) · 붙이기(빈 구간 클릭)용 작은 카드 */
  function tlShowPop(html, x, y) {
    if (!tlPopEl) {
      tlPopEl = document.createElement("div");
      tlPopEl.id = "tlPop";
      tlPopEl.className = "tlpop";
      tlPopEl.setAttribute("role", "dialog");
      tlPopEl.setAttribute("aria-label", "타임라인 세션 편집");
      document.body.appendChild(tlPopEl);
    }
    tlPopEl.innerHTML = html;
    tlPopEl.hidden = false;
    const w = tlPopEl.offsetWidth || 268, h = tlPopEl.offsetHeight || 200;
    const vw = window.innerWidth, vh = window.innerHeight;
    const left = Math.max(8, Math.min(x - w / 2, vw - w - 8));
    let top = y + 14;
    if (top + h > vh - 8) top = Math.max(8, y - h - 14);
    tlPopEl.style.left = Math.round(left) + "px";
    tlPopEl.style.top = Math.round(top) + "px";
  }
  function tlClosePop() {
    if (tlPopEl) { tlPopEl.hidden = true; tlPopEl.innerHTML = ""; }
    tlPop = null;
  }
  function tlEditSession(iso, k, s, e, label) {
    const list = daySessions(iso);
    const ses = list[k];
    if (!ses || (s === ses.s && e === ses.e)) return false;
    const snap = tlClone(list), dayMs = studyMs(iso);
    const fit = tlRefitMs(ses, s, e);
    const msOld = Math.round(Number(ses.ms) || 0);
    ses.s = s; ses.e = e; ses.ms = fit.ms; ses.p = fit.p;
    study.sessions[iso] = list.slice().sort((a, b) => a.s - b.s);
    tlHist.push({ iso: iso, sessions: snap, dayMs: dayMs, label: label });
    if (tlHist.length > TL_HIST_MAX) tlHist = tlHist.slice(-TL_HIST_MAX);
    setStudyMs(iso, Math.max(0, studyMs(iso) + (fit.ms - msOld)));
    saveStudyState();               // 연결된 브라우저면 이 저장이 Gist push 대상이 됩니다
    return true;
  }
  function tlAfterEdit(iso, msg) {
    tlIso = iso;
    paintTimeline();
    paintDaySection(false);
    paintFirehouse();
    renderChrome();
    paintTimer();
    if (msg) toast(msg);
  }

  /* ① 늘리기 / 줄이기 — 막대 양쪽 끝 핸들 드래그 */
  function tlBeginDrag(e) {
    const h = e.target && e.target.closest ? e.target.closest(".tlseg .tlh") : null;
    if (!h) return;
    const seg = h.closest(".tlseg");
    const bar = seg && seg.parentNode;
    if (!seg || !bar || !bar.getBoundingClientRect) return;
    const iso = tlIsoSafe();
    const k = +seg.getAttribute("data-k");
    const ses = daySessions(iso)[k];
    if (!ses) return;
    if (e.button != null && e.button > 0) return;
    e.preventDefault();
    tlClosePop();
    const nb = tlNeighbors(iso, k);
    tlDrag = { iso: iso, k: k, edge: h.getAttribute("data-edge"), ses: ses, bar: bar, seg: seg, nb: nb, handle: h,
      orig: { s: ses.s, e: ses.e, ms: ses.ms, p: (ses.p || []).map(q => [q[0], q[1]]) },
      s: ses.s, e: ses.e, moved: false,
      rect: bar.getBoundingClientRect(), snap: tlClone(daySessions(iso)), dayMs: studyMs(iso) };
    // 포인터를 붙잡아 두면 창 밖에서 손을 떼도 pointerup 이 들어옵니다.
    try { h.setPointerCapture(e.pointerId); } catch (err) { }
    seg.classList.add("dragging");
    seg.querySelectorAll(".tlpause").forEach(n => { n.style.display = "none"; });
    document.body.classList.add("tldragging");
    document.addEventListener("pointermove", tlMoveDrag, { passive: false });
    document.addEventListener("pointerup", tlEndDrag);
    document.addEventListener("pointercancel", tlEndDrag);
    tlPaintDragTip();
  }
  function tlPaintDragTip() {
    const d = tlDrag;
    if (!d) return;
    let el = $("#tlTip");
    if (!el) {
      const wrap = $("#tlBody .tlbarwrap");
      if (!wrap) return;
      el = document.createElement("div");
      el.id = "tlTip";
      el.className = "tltip";
      el.setAttribute("aria-live", "polite");
      wrap.appendChild(el);
    }
    el.textContent = hmOf(d.s) + " ~ " + hmOf(d.e) + " · " + fmtDur(d.e - d.s) + (d.edge === "s" ? " (시작)" : " (끝)");
    const edgeTs = d.edge === "s" ? d.s : d.e;
    el.style.left = Math.max(7, Math.min(93, (edgeTs - d.nb.base) / DAY_MS * 100)) + "%";
    // 막대가 화면 맨 위에 붙어 있으면 툴팁을 막대 아래로 내려서 가려지지 않게 한다.
    el.classList.toggle("below", d.bar.getBoundingClientRect().top < 64);
    el.hidden = false;
  }
  function tlMoveDrag(e) {
    const d = tlDrag;
    if (!d) return;
    e.preventDefault();
    const w = Math.max(1, d.rect.width);
    const raw = d.nb.base + ((e.clientX - d.rect.left) / w) * DAY_MS;
    const ts = tlSnap(raw);
    if (d.edge === "s") {
      const hi = d.e - TL_MIN_MS;
      d.s = Math.max(Math.min(d.nb.prevEnd, hi), Math.min(hi, ts));
    } else {
      const lo = d.s + TL_MIN_MS;
      d.e = Math.max(lo, Math.min(Math.max(lo, d.nb.nextStart), ts));
    }
    if (d.s !== d.orig.s || d.e !== d.orig.e) d.moved = true;
    d.seg.style.left = pctAt(d.s, d.nb.base) + "%";
    d.seg.style.width = pctW(d.e - d.s) + "%";
    tlPaintDragTip();
  }
  function tlEndDrag(e) {
    const d = tlDrag;
    document.removeEventListener("pointermove", tlMoveDrag);
    document.removeEventListener("pointerup", tlEndDrag);
    document.removeEventListener("pointercancel", tlEndDrag);
    document.body.classList.remove("tldragging");
    if (!d) return;
    try { if (d.handle && e) d.handle.releasePointerCapture(e.pointerId); } catch (err) { }
    if (d.seg) {
      d.seg.classList.remove("dragging");
      // 미리보기 중 숨겼던 일시정지를 원래대로 (편집이 적용되면어차피 다시 그려집니다)
      d.seg.querySelectorAll(".tlpause").forEach(n => { n.style.display = ""; });
    }
    const tip = $("#tlTip"); if (tip) tip.hidden = true;
    tlDrag = null;
    tlSkipClickAt = Date.now();
    if (!d.moved) return;
    const ses = daySessions(d.iso)[d.k];
    if (!ses || ses.s !== d.orig.s) return;      // 그 사이 다른 편집이 있으면 건너뜁니다
    const label = hmOf(d.s) + "~" + hmOf(d.e) + " " + (d.edge === "s" ? "시작" : "끝") + " 조정";
    if (!tlEditSession(d.iso, d.k, d.s, d.e, label)) return;
    tlAfterEdit(d.iso, "세션 시간을 고쳤습니다 · " + hmOf(d.s) + "~" + hmOf(d.e) + " (" + fmtDur(d.e - d.s) + ")");
    // 인접 세션에 딱 붙였으면 이어 붙이기 제안 (붙는 쪽 = 끌었던 방향의 이웃)
    const x = e && e.clientX ? e.clientX : 0, y = e && e.clientY ? e.clientY : 0;
    if (d.edge === "e" && d.nb.nk != null && d.e >= d.nb.nextStart - 1000) tlOpenGapPop(d.k, d.nb.nk, x, y, true);
    else if (d.edge === "s" && d.nb.pk != null && d.s <= d.nb.prevEnd + 1000) tlOpenGapPop(d.nb.pk, d.k, x, y, true);
  }

  /* ①-2 미세 조정 — 팝오버의 ±1분 · ±5분 */
  function tlNudge(edge, deltaMin) {
    if (!tlPop || tlPop.kind !== "seg") return;
    const iso = tlIsoSafe(), k = tlPop.k, x = tlPop.x, y = tlPop.y;
    const ses = daySessions(iso)[k];
    if (!ses) { tlClosePop(); return; }
    const nb = tlNeighbors(iso, k);
    let s = ses.s, e = ses.e;
    if (edge === "s") {
      const hi = e - TL_MIN_MS;
      s = Math.max(Math.min(nb.prevEnd, hi), Math.min(hi, tlSnap(s + deltaMin * TL_MIN_MS)));
    } else {
      const lo = s + TL_MIN_MS;
      e = Math.max(lo, Math.min(Math.max(lo, nb.nextStart), tlSnap(e + deltaMin * TL_MIN_MS)));
    }
    if (s === ses.s && e === ses.e) return;
    const label = hmOf(s) + "~" + hmOf(e) + " " + (edge === "s" ? "시작" : "끝") + " " + (deltaMin > 0 ? "+" : "") + deltaMin + "분";
    if (!tlEditSession(iso, k, s, e, label)) return;
    tlAfterEdit(iso, null);
    tlOpenSegPop(k, x, y, null);
  }

  /* ② 자르기 — 막대 본문 클릭 */
  function tlOpenSegPop(k, x, y, clientX, atMs) {
    const iso = tlIsoSafe();
    const ses = daySessions(iso)[k];
    if (!ses) { tlClosePop(); return; }
    const bar = $("#tlBody .tlbar");
    const rect = bar ? bar.getBoundingClientRect() : null;
    let at = atMs != null ? atMs : ses.s + (ses.e - ses.s) / 2;
    if (atMs == null && rect && clientX != null) {
      at = tlSnap(studyDayStart(iso) + ((clientX - rect.left) / Math.max(1, rect.width)) * DAY_MS);
    }
    at = tlSnap(at);
    const canSplit = ses.e - ses.s >= 2 * TL_MIN_MS;
    if (canSplit) at = Math.max(ses.s + TL_MIN_MS, Math.min(ses.e - TL_MIN_MS, at));
    tlPop = { kind: "seg", k: k, x: x, y: y, at: at, iso: iso };
    const rest = tlPauseSum(ses.p, ses.s, ses.e);
    const row = (edge, name) => '<div class="tlpop-nudge"><span>' + name + '</span>' +
      [-5, -1, 1, 5].map(n => '<button type="button" class="tlpop-nb" data-act="tl-nudge" data-edge="' + edge + '" data-n="' + n + '">' + (n > 0 ? "+" : "") + n + '</button>').join("") + '</div>';
    tlShowPop(
      '<div class="tlpop-h"><b>' + (canSplit ? hmOf(at) + "에서 자르기" : "세션 다듬기") + '</b>' +
        '<button class="tlpop-x" type="button" data-act="tl-pop-close" aria-label="닫기">✕</button></div>' +
      '<div class="tlpop-meta">' + hmOf(ses.s) + ' ~ ' + hmOf(ses.e) + ' · ' + fmtDur(ses.e - ses.s) +
        (rest >= 60000 ? ' · 휴식 ' + fmtDur(rest) : "") + (ses.ms < ses.e - ses.s - rest ? " · 순공부 " + fmtDur(ses.ms) : "") + '</div>' +
      (canSplit
        ? '<button class="tlpop-b primary" type="button" data-act="tl-split">✂ ' + hmOf(at) + '에서 둘로 자르기</button>'
        : '<p class="tlpop-note">2분보다 짧아 자를 수 없습니다 — 아래 ± 버튼으로 분 단위를 맞춰 보세요.</p>') +
      row("s", "시작") + row("e", "끝") +
      '<p class="tlpop-note">1분 단위 · 앞뒤 세션과 3시 경계는 넘지 않습니다. 자르기는 총 공부 시간을 그대로 나눕니다.</p>',
      x, y);
  }
  function tlSplit(k, atMs) {
    const iso = tlIsoSafe();
    const list = daySessions(iso);
    const ses = list[k];
    if (!ses) { tlClosePop(); return false; }
    const cut = Math.max(ses.s + TL_MIN_MS, Math.min(ses.e - TL_MIN_MS, tlSnap(atMs)));
    if (!(cut > ses.s && cut < ses.e)) { toast("자를 시각이 너무 가깝습니다"); return false; }
    const msAll = Math.max(0, Math.min(ses.e - ses.s, Math.round(Number(ses.ms) || 0)));
    const p1 = tlClipPauses(ses.p, ses.s, cut), p2 = tlClipPauses(ses.p, cut, ses.e);
    const a1 = Math.max(0, (cut - ses.s) - tlPauseSum(p1, ses.s, cut));
    const a2 = Math.max(0, (ses.e - cut) - tlPauseSum(p2, cut, ses.e));
    const tot = a1 + a2;
    let ms1 = tot > 0 ? Math.round(msAll * a1 / tot) : Math.round(msAll / 2);
    ms1 = Math.max(0, Math.min(cut - ses.s, ms1));
    const ms2 = Math.max(0, Math.min(ses.e - cut, msAll - ms1));
    ms1 = Math.max(0, Math.min(cut - ses.s, msAll - ms2));   // 두 조각의 합 = 원래 ms
    const one = { s: ses.s, e: cut, ms: ms1, p: p1 };
    const two = { s: cut, e: ses.e, ms: ms2, p: p2 };
    const snap = tlClone(list), dayMs = studyMs(iso);
    study.sessions[iso] = list.filter((x, i) => i !== k).concat([one, two]).sort((a, b) => a.s - b.s);
    tlHist.push({ iso: iso, sessions: snap, dayMs: dayMs, label: hmOf(cut) + "에서 자르기" });
    if (tlHist.length > TL_HIST_MAX) tlHist = tlHist.slice(-TL_HIST_MAX);
    saveStudyState();
    tlAfterEdit(iso, hmOf(one.s) + "~" + hmOf(one.e) + " · " + hmOf(two.s) + "~" + hmOf(two.e) + " 둘로 나눴습니다");
    return true;
  }

  /* ③ 붙이기 — 세션 사이 빈 구간 클릭 */
  function tlOpenGapPop(k1, k2, x, y, tight) {
    const iso = tlIsoSafe();
    const list = daySessions(iso);
    const a = list[k1], b = list[k2];
    if (!a || !b || b.s < a.e - 1000) { tlClosePop(); return; }
    const gap = Math.max(0, b.s - a.e);
    tlPop = { kind: "gap", k1: k1, k2: k2, x: x, y: y, iso: iso };
    tlShowPop(
      '<div class="tlpop-h"><b>' + (tight ? "딱 붙였습니다" : hmOf(a.e) + "~" + hmOf(b.s) + " 빈 구간") + '</b>' +
        '<button class="tlpop-x" type="button" data-act="tl-pop-close" aria-label="닫기">✕</button></div>' +
      '<div class="tlpop-meta">' + hmOf(a.s) + '~' + hmOf(a.e) + ' ' + fmtDur(a.ms) + ' + ' + hmOf(b.s) + '~' + hmOf(b.e) + ' ' + fmtDur(b.ms) + '</div>' +
      '<button class="tlpop-b primary" type="button" data-act="tl-merge" data-k1="' + k1 + '" data-k2="' + k2 + '">🔗 ' +
        (gap >= 60000 ? hmOf(a.e) + '~' + hmOf(b.s) + ' 이어 붙이기' : "두 세션 붙이기") + '</button>' +
      '<p class="tlpop-note">' + (gap >= 60000 ? '빈 구간 <b>' + fmtDur(gap) + '</b>은 휴식으로 남기고 두 세션을 <b>한 세션</b>으로 붙입니다.' : '두 세션을 <b>한 세션</b>으로 붙입니다.') +
        ' 총 공부 시간은 그대로입니다.</p>',
      x, y);
  }
  function tlMerge(k1, k2) {
    const iso = tlIsoSafe();
    const list = daySessions(iso);
    const a = list[k1], b = list[k2];
    if (!a || !b || b.s < a.e - 1000) { tlClosePop(); return false; }
    const s = Math.min(a.s, b.s), e = Math.max(a.e, b.e);
    const msOld = Math.round(Number(a.ms) || 0) + Math.round(Number(b.ms) || 0);
    const p = tlClipPauses((a.p || []).concat(b.p || []), s, e);
    if (b.s - a.e >= 1000) p.push([a.e, b.s]);
    p.sort((x, y) => x[0] - y[0]);
    const merged = { s: s, e: e, ms: Math.max(0, Math.min(e - s, msOld)), p: p };
    const snap = tlClone(list), dayMs = studyMs(iso);
    study.sessions[iso] = list.filter((x, i) => i !== k1 && i !== k2).concat([merged]).sort((x, y) => x.s - y.s);
    tlHist.push({ iso: iso, sessions: snap, dayMs: dayMs, label: hmOf(a.e) + "~" + hmOf(b.s) + " 이어 붙이기" });
    if (tlHist.length > TL_HIST_MAX) tlHist = tlHist.slice(-TL_HIST_MAX);
    setStudyMs(iso, Math.max(0, studyMs(iso) + (merged.ms - msOld)));
    saveStudyState();
    tlAfterEdit(iso, "두 세션을 하나로 붙였습니다 · " + hmOf(s) + "~" + hmOf(e) + " (" + fmtDur(e - s) + ")");
    return true;
  }

  // 1초마다: 진행 중인 세션 막대만 늘립니다 (전체 다시 그리지 않음)
  function paintTimelineLive() {
    if (view !== "study" || tlIsoSafe() !== studyToday()) return;
    const live = liveSession();
    const seg = $("#tlLive");
    if (!live) { if (seg) paintTimeline(); return; }   // 타이머가 끝났는데 막대만 남아 있으면 한 번 다시 그립니다
    if (!seg) { paintTimeline(); return; }              // 타이머를 새로 켠 경우 진행 막대 추가
    const base = studyDayStart(studyToday());
    const s = Math.max(live.s, base);
    const e = Math.min(base + DAY_MS, live.running ? Date.now() : live.e);
    if (e <= s) return;
    seg.style.left = pctAt(s, base) + "%";
    seg.style.width = pctW(e - s) + "%";
    const chip = $("[data-tl='live'] b");
    if (chip) { const v = fmtHMS(live.ms); if (chip.textContent !== v) chip.textContent = v; }
  }

  /* ---------- 시간대별 패턴 · 골든타임 · 기억 효율 ---------- */
  function patternRange(days) {
    const t = studyToday();
    const from = addDays(t, -(days - 1));
    const buckets = [];
    for (let i = 0; i < 12; i++) buckets.push({ ms: 0, blocks: 0 });
    const parts = HP_PARTS.map(p => ({ name: p[0], from: p[1], to: p[2], ms: 0, blocks: 0 }));
    let studied = 0, restDays = 0, sessions = 0, blockN = 0, totalMs = 0;

    for (let d = 0; d < days; d++) {
      const iso = addDays(from, d);
      const ms = studyMs(iso);
      if (ms >= STUDY_DAY_MIN) studied++; else restDays++;
      const base = studyDayStart(iso);
      const list = daySessions(iso).slice();
      if (iso === t) { const lv = liveSession(); if (lv) list.push(lv); }
      list.forEach(ses => {
        sessions++;
        sessionBlocks(ses).forEach(b => {
          const bs = Math.max(b[0], base), be = Math.min(b[1], base + DAY_MS);
          if (be <= bs) return;
          const hour = new Date(bs).getHours();
          const bi = Math.floor(hour / 2), pi = Math.min(3, Math.floor(hour / 6));
          const len = be - bs;
          buckets[bi].ms += len;
          buckets[bi].blocks += 1;
          parts[pi].ms += len;
          parts[pi].blocks += 1;
          totalMs += len;
          blockN++;
        });
      });
    }

    let top = null;
    buckets.forEach((b, i) => { if (!top || b.ms > buckets[top].ms) top = i; });
    if (top != null && buckets[top].ms <= 0) top = null;

    let golden = null;
    buckets.forEach((b, i) => {
      if (b.blocks < 1 || b.ms < 20 * 60000) return;
      const avg = b.ms / b.blocks;
      if (!golden || avg > golden.avg) golden = { i: i, avg: avg, blocks: b.blocks, ms: b.ms };
    });

    return {
      days: days, buckets: buckets, parts: parts, studied: studied, restDays: restDays,
      sessions: sessions, blocks: blockN, totalMs: totalMs, top: top, golden: golden
    };
  }

  function bucketLabel(i) {
    return pad2(i * 2) + "~" + pad2(i * 2 + 2) + "시";
  }

  function cardEffHtml() {
    const since = dayStartMs(addDays(studyToday(), -29));
    const logs = (study.cardLogs || []).filter(o => o && o.t >= since);
    const parts = HP_PARTS.map(p => ({ name: p[0], from: p[1], to: p[2], n: 0, pass: 0, sum: 0 }));
    logs.forEach(o => {
      const h = new Date(o.t).getHours();
      const p = parts[Math.min(3, Math.floor(h / 6))];
      p.n++;
      p.sum += o.g + 1;            // 1(다시) ~ 4(완벽)
      if (o.g >= 2) p.pass++;      // 알겠음 · 완벽
    });

    if (!logs.length) {
      return '<div class="effcard"><div class="eff-h"><b>시간대별 암기 효율</b><span>최근 30일</span></div>' +
        '<p class="effempty">암기카드를 평가하면 시간대별 기억 효율이 자동으로 쌓입니다. 평가 시각과 점수만 기록하고 카드 원문은 저장하지 않습니다.</p></div>';
    }

    let best = null;
    parts.forEach(p => { if (p.n >= 3 && (!best || p.pass / p.n > best.pass / best.n)) best = p; });
    let chips = "";
    parts.forEach(p => {
      const rate = p.n ? Math.round(p.pass / p.n * 100) : 0;
      const avg = p.n ? (p.sum / p.n) : 0;
      chips += '<div class="effp' + (p === best ? " hi" : "") + '">' +
        '<span>' + p.name + ' ' + pad2(p.from) + '–' + pad2(p.to) + '시</span>' +
        '<b>' + (p.n ? rate + "%" : "–") + '</b>' +
        '<em>' + (p.n ? p.n + "건 · 평균 " + avg.toFixed(1) + "점" : "기록 없음") + '</em>' +
        '<i class="effbar"><i style="width:' + rate + '%"></i></i></div>';
    });
    const note = best
      ? '기억 효율 최고 시간대: <b>' + best.name + ' ' + pad2(best.from) + '–' + pad2(best.to) + '시 · 통과율 ' + Math.round(best.pass / best.n * 100) + '%</b>' +
        ' · 통과 = 알겠음·완벽'
      : '구간마다 3건 이상 평가되면 가장 잘 외워지는 시간대를 짚어 드립니다 · 통과 = 알겠음·완벽';
    return '<div class="effcard"><div class="eff-h"><b>시간대별 암기 효율</b><span>최근 30일 · 평가 ' + logs.length + '건</span></div>' +
      '<div class="effgrid">' + chips + '</div><p class="effnote">' + note + '</p></div>';
  }

  function patternSectionHtml() {
    const p = patternRange(30);
    const totalDays = p.days;
    const daysBar = '<div class="hpdays"><div class="hpd-top">' +
        '<span>최근 ' + totalDays + '일 공부한 날 <b>' + p.studied + '일</b></span>' +
        '<span>쉰 날 <b>' + p.restDays + '일</b></span></div>' +
      '<div class="hpd-bar"><i style="width:' + Math.round(p.studied / totalDays * 100) + '%"></i></div>' +
      '<span class="hpd-note">오늘 포함 · 하루 ' + Math.round(STUDY_DAY_MIN / 60000) + '분 이상이면 공부한 날</span></div>';

    const maxMs = Math.max.apply(null, p.buckets.map(b => b.ms).concat([1]));
    let bars = "";
    for (let i = 0; i < 12; i++) {
      const b = p.buckets[i];
      const hgt = b.ms > 0 ? Math.max(3, Math.round(b.ms / maxMs * 100)) : 0;
      const avg = b.blocks ? Math.round(b.ms / b.blocks) : 0;
      const cls = p.golden && p.golden.i === i ? " gold" : (p.top === i ? " best" : "");
      bars += '<div class="hpb' + cls + '" title="' + bucketLabel(i) + ' · ' + (b.ms ? fmtDur(b.ms) : "기록 없음") +
        (b.blocks ? " · " + b.blocks + "블록 · 평균 " + fmtDur(avg) + " 연속" : "") + '"><i style="height:' + hgt + '%"></i></div>';
    }
    const axis = '<div class="hpx"><span>0시</span><span>4시</span><span>8시</span><span>12시</span><span>16시</span><span>20시</span><span>24시</span></div>';

    let gold = "";
    if (p.golden) {
      gold = '<div class="hpgold"><span class="hg-k">★ 골든타임</span><b>' + bucketLabel(p.golden.i) + '</b>' +
        '<span>평균 <b>' + fmtDur(Math.round(p.golden.avg)) + '</b> 연속 집중 · 블록 ' + p.golden.blocks + '회 · 합계 ' + fmtDur(p.golden.ms) + '</span></div>';
    } else {
      gold = '<div class="hpgold off"><span class="hg-k">골든타임</span><span>' +
        (p.sessions
          ? "아직 판단할 만큼 블록이 쌓이지 않았습니다" + (p.top != null ? " · 지금은 " + bucketLabel(p.top) + "에 가장 많이 공부" : "")
          : "초시계로 저장하면 가장 집중이 잘 되는 시간대를 찾아 드립니다") + '</span></div>';
    }

    let chips = "";
    p.parts.forEach(pt => {
      const avg = pt.blocks ? Math.round(pt.ms / pt.blocks) : 0;
      const isTop = p.golden && Math.floor(p.golden.i * 2 / 6) === Math.floor(pt.from / 6);
      chips += '<div class="hpp' + (isTop ? " hi" : "") + '"><span>' + pt.name + ' ' + pad2(pt.from) + '–' + pad2(pt.to) + '시</span>' +
        '<b>' + (pt.ms ? fmtDur(pt.ms) : "–") + '</b>' +
        '<em>' + (pt.blocks ? "연속 평균 " + fmtDur(avg) + " · " + pt.blocks + "블록" : "기록 없음") + '</em></div>';
    });

    const chart = p.sessions
      ? '<div class="hpbars">' + bars + '</div>' + axis + '<div class="hpparts">' + chips + '</div>'
      : '<div class="tlempty">최근 30일 동안 초시계로 저장한 세션이 없습니다. 타이머로 저장하면 시간대별 패턴과 골든타임이 쌓입니다.</div>';

    return '<div class="sec"><div class="sec-head"><h2>시간대별 공부 패턴</h2>' +
        '<span class="sub">최근 30일 · 언제 집중이 잘 되는지</span></div>' +
      '<div class="hpcard">' + daysBar + '<div class="hpgoldwrap">' + gold + '</div>' + chart + '</div>' +
      cardEffHtml() + '</div>';
  }

  /* ---------- 5.2 NFTC ---------- */
  function renderNftc() {
    const done = nftcDoneItems(), topics = nftcDoneTopics(), pct = Math.round(topics / TOTAL_TOPICS * 100);
    const rv = reviewCodes().length;
    let h = "";
    h += '<div class="toolbar">' +
      '<div class="tabs" id="nftcTabs">' +
      '<button class="tab on" type="button" data-act="nftc-filter" data-filter="all">전체 <b>' + ITEMS.length + '</b></button>' +
      '<button class="tab" type="button" data-act="nftc-filter" data-filter="today">오늘 복습 <b>' + rv + '</b></button>' +
      '<button class="tab" type="button" data-act="nftc-filter" data-filter="todo">미완료 <b>' + (ITEMS.length - done) + '</b></button>' +
      '<button class="tab" type="button" data-act="nftc-filter" data-filter="done">완료 <b>' + done + '</b></button>' +
      '</div>' +
      '<label class="search"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>' +
      '<input id="nftcQ" type="search" placeholder="NFTC 코드 · 설비명 검색" autocomplete="off" aria-label="검색"></label>' +
      '<select class="sort" id="nftcSort" aria-label="정렬">' +
      '<option value="order">노트 순서</option><option value="desc">분량 많은 순</option><option value="asc">분량 적은 순</option>' +
      '</select>' +
      '</div>' +
      '<div class="toolbar" style="gap:10px">' +
      '<span class="badge top7">2차 TOP7</span><span class="xs muted">2차 52.3% 차지 · 먼저 1회독</span>' +
      '<span class="badge no1">1차 기출 0</span><span class="xs muted">1차 미출제 8개 코드 중 이 표에 있는 것</span>' +
      '<span class="spacer" style="flex:1"></span>' +
      '<span class="xs muted">1회독 ' + done + '/34 · 주제 ' + topics + '/179 · ' + pct + '%</span>' +
      '</div>' +
      '<div class="nlist" id="nftcList"></div>';
    $("#view-nftc").innerHTML = h;
    $("#nftcQ").value = nftcQuery;
    $("#nftcSort").value = nftcSort;
    syncNftcTabs();
    renderNftcList();
  }

  function syncNftcTabs() {
    $$("#nftcTabs .tab").forEach(b => b.classList.toggle("on", b.getAttribute("data-filter") === nftcFilter));
  }

  function nftcVisible() {
    const q = nftcQuery.trim().toLowerCase();
    let arr = ITEMS.filter(it => {
      const s = S.nftc[it.code];
      if (nftcFilter === "today" && !needsReview(it.code)) return false;
      if (nftcFilter === "todo" && s.first) return false;
      if (nftcFilter === "done" && !s.first) return false;
      if (q && it.code.toLowerCase().indexOf(q) < 0 && it.name.toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    if (nftcSort === "desc") arr = arr.slice().sort((a, b) => b.n - a.n);
    if (nftcSort === "asc") arr = arr.slice().sort((a, b) => a.n - b.n);
    return arr;
  }

  function epOf(code) { const t = TAPES.find(x => x.code === code && !x.alt); return t ? t.ep : null; }

  /* ---------- 단원별 세부 문제 (암기카드와 1:1) ---------- */
  /* ---------- 단원별 세부 주제 (조문 펼치기) ---------- */
  const CLAUSES = (window.FX_CLAUSES && typeof window.FX_CLAUSES === "object") ? window.FX_CLAUSES : {};
  const CLAUSE_META = (window.FX_CLAUSE_META && typeof window.FX_CLAUSE_META === "object") ? window.FX_CLAUSE_META : {};
  const CLAUSE_MAP = {};
  Object.keys(CLAUSES).forEach(code => {
    (CLAUSES[code] || []).forEach(it => { if (it && it.id) CLAUSE_MAP[it.id] = { code: code, it: it }; });
  });

  function clauseListOf(code) { return CLAUSES[code] || []; }
  function clauseCard(it) { return it && it.card ? CARDS.find(c => c.id === it.card) : null; }

  // 조문 패널 내용 — 카드가 있으면 카드 본문(정본 조문), 없으면 clauses.js 본문
  function clauseInner(id) {
    const hit = CLAUSE_MAP[id];
    const fallbackCard = !hit ? CARDS.find(c => c.id === id) : null;
    if (!hit && !fallbackCard) return '<p class="cb">조문을 찾지 못했습니다.</p>';
    const it = hit ? hit.it : { ref: fallbackCard.ref || "", hint: fallbackCard.hint || "", body: fallbackCard.body || "" };
    const code = hit ? hit.code : fallbackCard.code;
    const card = hit ? clauseCard(it) : fallbackCard;
    const hint = it.hint || (card && card.hint) || "";
    const body = it.body || (card && card.body) || "";
    const item = ITEMS.find(x => x.code === code);
    const src = (CLAUSE_META[code] && CLAUSE_META[code].src) || ((item ? item.name : "") + " 정본");
    return '<div class="clhead"><span class="clref">조문 ' + esc(it.ref) + '</span>' +
      (hint ? '<span class="clhint">두문자 ' + esc(hint) + '</span>' : '') +
      '<span class="clsrc">' + esc(src) + '</span></div>' +
      '<div class="clbody">' + body + '</div>';
  }

  function clausePanel(id) {
    const open = !!clauseOpen[id];
    return '<div class="clause' + (open ? " open" : "") + '" id="cl-' + esc(id) + '"' + (open ? "" : " hidden") + '>' +
      (open ? clauseInner(id) : "") + '</div>';
  }

  function toggleClause(id) {
    const box = document.getElementById("cl-" + id);
    if (!box) return;
    const open = !clauseOpen[id];
    clauseOpen[id] = open;
    if (open) {
      if (!box.dataset.filled) { box.innerHTML = clauseInner(id); box.dataset.filled = "1"; }
      box.hidden = false;
      box.classList.add("open");
    } else {
      box.hidden = true;
      box.classList.remove("open");
    }
    $$('[data-act="sub-clause"][data-id="' + id + '"]').forEach(b => b.setAttribute("aria-expanded", open ? "true" : "false"));
  }

  // 세부 주제 행이 있는 카드만 센다 — 숫자·계산 카드(kind:"num")는 조문 행이 없어 세부 진도·단원 자동 1회독에서 뺀다.
  function subCardsOf(code) { return CARDS.filter(c => c.code === code && c.kind !== "num"); }
  function subDone(code) { return subCardsOf(code).filter(c => S.sub[c.id] && S.sub[c.id].first).length; }
  /* ---------- 카드 연동 복습 표시 (2026-12-15) ---------- */
  // 세부 주제·단원의 복습 상태는 이제 +3/+7/+14일 체크가 아니라 암기카드(S.cards)의 상태를 그대로 보여 준다.
  function cardRepsOf(c) { const st = S.cards[c.id]; return (st && Number(st.reps)) || 0; }
  function linkedReps(code) { return cardsByCode(code).reduce((a, c) => a + cardRepsOf(c), 0); }

  // 세부 주제 행 — 카드 복습 횟수 + 다음 예정일. 누르면 그 카드로 이동한다.
  function cardRevChip(card) {
    const st = S.cards[card.id];
    const reps = cardRepsOf(card);
    const due = cardDue(card, S.cards);
    const next = st && st.nextReview ? st.nextReview : "";
    const when = (due || !next) ? "오늘 예정" : md(next) + " 예정";
    const cls = reps ? ("crev" + (due ? " due" : "")) : "crev new";
    const a11y = card.title + " — " + (reps ? "복습 " + reps + "회 · " + when : "아직 학습 전 · " + when) + " · 카드 열기";
    return '<button class="' + cls + '" type="button" data-act="go-card" data-id="' + esc(card.id) + '" aria-label="' + esc(a11y) + '" title="' + esc(a11y) + '">' +
      '<em>' + (reps ? "복습 " + reps + "회" : "미학습") + '</em>' +
      '<b>' + when + '</b></button>';
  }

  // 단원 카드 — ✓ 1회독 옆에 단원 누적 카드 복습 요약. 카드가 없는 단원은 1회독 버튼만 남긴다.
  function cardSummary(it) {
    const linked = cardsByCode(it.code);
    if (!linked.length) return "";
    const due = linked.filter(c => cardDue(c, S.cards)).length;
    const reps = linkedReps(it.code);
    return '<button class="stagesum" type="button" data-act="go-cards-code" data-code="' + esc(it.code) + '" title="' + esc(it.name) + ' 암기카드 ' + linked.length + '장 — 카드로 이동 (누적 복습 ' + reps + '회, 오늘 ' + due + '장 도래)">' +
      '<span class="cs-l"><b>카드 ' + linked.length + '장</b><span class="sep">·</span><span>' + (reps ? '누적 복습 ' + reps + '회' : '아직 복습 전') + '</span></span>' +
      '<span class="cs-r' + (due ? ' due' : '') + '">' + (due ? '오늘 ' + due + '장 예정' : '오늘 예정 없음') + '</span>' +
      '</button>';
  }

  function subPanel(it) {
    const list = clauseListOf(it.code);
    const cards = subCardsOf(it.code);
    if (!list.length && !cards.length) return "";
    const open = !!subOpen[it.code];
    const total = list.length || cards.length;
    const done = cards.length ? subDone(it.code) : 0;
    const pct = cards.length ? Math.round(done / cards.length * 100) : 0;
    let h = '<button class="subtoggle' + (open ? " open" : "") + '" type="button" data-act="sub-toggle" data-code="' + esc(it.code) + '" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="sub-' + esc(it.code) + '">' +
      '<span class="chev" aria-hidden="true">▸</span>' +
      '<span class="stl">세부 주제 (' + total + ')</span>' +
      '<span class="stp">' + (cards.length
        ? '<span class="stbar"><i style="width:' + pct + '%"></i></span><b>' + done + ' / ' + cards.length + ' 완료</b>'
        : '<b>정본 조문 ' + total + '개</b>') +
      '</span></button>';
    if (!open) return h;
    h += '<div class="sublist" id="sub-' + esc(it.code) + '">';
    const rows = list.length ? list : cards.map(c => ({ id: c.id, t: c.title, ref: "", card: c.id }));
    rows.forEach((item, i) => {
      const card = clauseCard(item) || (item.card ? null : CARDS.find(c => c.id === item.id));
      if (card) {
        const s = S.sub[card.id];
        const isDone = !!(s && s.first);
        const openCl = !!clauseOpen[item.id];
        h += '<div class="subrow' + (isDone ? " done" : "") + '">' +
          '<button class="scheck' + (isDone ? " on" : "") + '" type="button" data-act="sub-first" data-id="' + esc(card.id) + '" aria-pressed="' + (isDone ? "true" : "false") + '" aria-label="' + esc(card.q) + ' 1회독 완료">✓</button>' +
          '<div class="sq2">' +
          '<button class="sqbtn" type="button" data-act="sub-clause" data-id="' + esc(item.id) + '" aria-expanded="' + (openCl ? "true" : "false") + '" aria-controls="cl-' + esc(item.id) + '">' +
          '<b class="snum">' + (i + 1) + '</b><span class="sqname">' + esc(card.title) + '</span></button>' +
          '<span class="smeta">' + (isDone ? '1회독 ' + md(s.first) + ' · ' : '') + '두문자 ' + esc(card.hint || "없음") +
          (item.ref ? ' <button class="clchip" type="button" data-act="sub-clause" data-id="' + esc(item.id) + '" aria-expanded="' + (openCl ? "true" : "false") + '" aria-controls="cl-' + esc(item.id) + '">조문 ' + esc(item.ref) + '</button>' : '') + '</span></div>' +
          '<div class="srev">' + cardRevChip(card) + '</div>' +
          '</div>' + clausePanel(item.id);
      } else {
        const openCl = !!clauseOpen[item.id];
        h += '<div class="subrow plain">' +
          '<span class="sdot" aria-hidden="true">§</span>' +
          '<div class="sq2">' +
          '<button class="sqbtn" type="button" data-act="sub-clause" data-id="' + esc(item.id) + '" aria-expanded="' + (openCl ? "true" : "false") + '" aria-controls="cl-' + esc(item.id) + '">' +
          '<b class="snum">' + (i + 1) + '</b><span class="sqname">' + esc(item.t) + '</span></button>' +
          '<span class="smeta">조문 ' + esc(item.ref || "") + '</span></div>' +
          '<span class="srev"><button class="clchip" type="button" data-act="sub-clause" data-id="' + esc(item.id) + '" aria-expanded="' + (openCl ? "true" : "false") + '" aria-controls="cl-' + esc(item.id) + '">조문</button></span>' +
          '</div>' + clausePanel(item.id);
      }
    });
    h += '</div>';
    return h;
  }

  /* ---------- 단원별 최근 기출 (24~26회) — past_exams.js ---------- */
  const PAST_EXAMS = (window.FX_PAST_EXAMS && typeof window.FX_PAST_EXAMS === "object") ? window.FX_PAST_EXAMS : {};
  const PE_TYPES = ["원문형", "빈칸형", "점검실무", "계산형"];
  function pastListOf(code) { return Array.isArray(PAST_EXAMS[code]) ? PAST_EXAMS[code] : []; }
  function peTypeCls(t) { return t === "원문형" ? "t-orig" : t === "빈칸형" ? "t-blank" : t === "점검실무" ? "t-insp" : "t-calc"; }

  function pastItemHtml(x) {
    const openW = !!peWrite[x.id], openA = !!peAns[x.id];
    return '<article class="peitem" data-pe="' + esc(x.id) + '">' +
      '<div class="pehead">' +
        '<span class="peb r" data-round="' + esc(String(x.round)) + '">' + esc(String(x.round)) + '회 ' + esc(String(x.period)) + '교시</span>' +
        '<span class="peb sc">' + esc(String(x.score)) + '점</span>' +
        '<span class="peb ty ' + peTypeCls(x.type) + '">' + esc(x.type) + '</span>' +
        '<span class="pelabel">' + esc(x.label || "") + '</span>' +
      '</div>' +
      (x.lead ? '<div class="pelead">' + x.lead + '</div>' : '') +
      '<div class="peq">' + x.q + '</div>' +
      '<div class="peacts">' +
        '<button class="pebtn' + (openW ? ' on' : '') + '" type="button" data-act="pe-write" data-id="' + esc(x.id) + '" aria-expanded="' + (openW ? 'true' : 'false') + '" aria-controls="pew-' + esc(x.id) + '">' + (openW ? '✏️ 백지 닫기' : '✏️ 백지 써보기') + '</button>' +
        '<button class="pebtn ans' + (openA ? ' on' : '') + '" type="button" data-act="pe-ans" data-id="' + esc(x.id) + '" aria-expanded="' + (openA ? 'true' : 'false') + '" aria-controls="pea-' + esc(x.id) + '">' + (openA ? '🙈 모범답안 숨기기' : '👀 모범답안 보기') + '</button>' +
      '</div>' +
      '<div class="pewrite" id="pew-' + esc(x.id) + '"' + (openW ? '' : ' hidden') + '>' +
        '<textarea class="pebox" data-peid="' + esc(x.id) + '" rows="3" placeholder="✏️ 떠올린 답을 여기에 적어 보세요 (저장·채점 없음 — 이 화면에서만 남습니다)" aria-label="' + esc(x.id) + ' 백지 써보기">' + esc(peDrafts[x.id] || '') + '</textarea>' +
      '</div>' +
      '<div class="peans" id="pea-' + esc(x.id) + '"' + (openA ? '' : ' hidden') + '>' +
        '<div class="peans-h">👀 모범답안 <span>현행 기준</span></div>' +
        '<div class="peans-b">' + x.a + '</div>' +
      '</div>' +
      '</article>';
  }

  function pastPanel(it) {
    const list = pastListOf(it.code);
    if (!list.length) return "";
    const open = !!peOpen[it.code];
    const cnt = {};
    list.forEach(x => { cnt[x.type] = (cnt[x.type] || 0) + 1; });
    const sum = PE_TYPES.filter(t => cnt[t]).map(t => t + ' ' + cnt[t]).join(' · ');
    let h = '<button class="petoggle' + (open ? ' open' : '') + '" type="button" data-act="pe-toggle" data-code="' + esc(it.code) + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="pel-' + esc(it.code) + '">' +
      '<span class="chev" aria-hidden="true">▸</span>' +
      '<span class="ptl">최근 기출 (24~26회 · ' + list.length + '건)</span>' +
      '<span class="ptp">' + esc(sum) + '</span></button>';
    if (!open) return h;
    h += '<div class="pelist" id="pel-' + esc(it.code) + '">' + list.map(pastItemHtml).join('') + '</div>';
    return h;
  }

  // '백지 써보기' — 다시 그리지 않고 그 자리에서 입력칸만 열고 닫는다(적은 글 유지).
  function togglePeWrite(id) {
    const box = document.getElementById('pew-' + id);
    if (!box) return;
    const open = box.hidden;
    box.hidden = !open;
    peWrite[id] = open;
    const b = document.querySelector('[data-act="pe-write"][data-id="' + id + '"]');
    if (b) {
      b.classList.toggle('on', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.textContent = open ? '✏️ 백지 닫기' : '✏️ 백지 써보기';
    }
    if (open) { const ta = box.querySelector('textarea'); if (ta) ta.focus(); }
  }

  // '모범답안 보기' — 그 자리에서 답안 패널만 열고 닫는다.
  function togglePeAns(id) {
    const box = document.getElementById('pea-' + id);
    if (!box) return;
    const open = box.hidden;
    box.hidden = !open;
    peAns[id] = open;
    const b = document.querySelector('[data-act="pe-ans"][data-id="' + id + '"]');
    if (b) {
      b.classList.toggle('on', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.textContent = open ? '🙈 모범답안 숨기기' : '👀 모범답안 보기';
    }
  }

  function nftcCard(it) {
    const s = S.nftc[it.code];
    const isDone = !!s.first;
    const late = needsReview(it.code);
    const idx = ITEMS.indexOf(it) + 1;
    const ep = epOf(it.code);
    let h = '<article class="nitem' + (isDone ? " done" : "") + (subOpen[it.code] ? " open" : "") + '" data-code="' + esc(it.code) + '">';
    h += '<div class="nh"><span class="idx">' + idx + '</span><span class="code">' + esc(it.code) + '</span>' +
      '<span class="name">' + esc(it.name) + '</span>' +
      (late ? '<span class="dotdue" title="오늘 복습 도래한 카드가 있습니다"></span>' : '') +
      '<span class="cnt">' + it.n + '주제</span></div>';

    h += '<div class="nb2">';
    if (it.tags.indexOf("top7") >= 0) h += '<span class="badge top7">2차 TOP7</span>';
    if (it.tags.indexOf("no1") >= 0) h += '<span class="badge no1">1차 기출 0</span>';
    if (subCardsOf(it.code).length) h += '<span class="badge sub">세부 ' + subDone(it.code) + '/' + subCardsOf(it.code).length + '</span>';
    else if (clauseListOf(it.code).length) h += '<span class="badge sub">조문 ' + clauseListOf(it.code).length + '</span>';
    if (ep) h += '<button class="epchip" type="button" data-act="copy-ep" data-ep="' + esc(ep) + '" data-name="' + esc(it.name) + '" title="이 설비 암기테이프 요청 문장 복사">🎧 ' + esc(ep) + '</button>';
    h += '</div>';

    h += '<div class="stages">';
    h += '<button class="stg first' + (isDone ? " on" : "") + '" type="button" data-act="nftc-first" aria-pressed="' + (isDone ? "true" : "false") + '">' +
      '<span class="sl"><span class="tk">✓</span>1회독</span><span class="sd">' + (isDone ? md(s.first) : "날짜 기록") + '</span></button>';
    h += cardSummary(it);
    h += '</div>';
    h += subPanel(it);
    h += pastPanel(it);
    h += '<input class="nmemo" type="text" maxlength="80" data-memo="' + esc(it.code) + '" placeholder="약점 · 메모" value="' + esc(s.memo) + '" aria-label="' + esc(it.name) + ' 메모">';
    h += '</article>';
    return h;
  }

  function renderNftcList() {
    const box = $("#nftcList");
    if (!box) return;
    const arr = nftcVisible();
    if (!arr.length) {
      box.innerHTML = '<p class="empty">' +
        (nftcFilter === "today" ? "오늘 복습할 단원이 없습니다. 1회독을 먼저 체크하세요."
          : nftcFilter === "done" ? "아직 1회독 완료한 단원이 없습니다."
            : nftcFilter === "todo" ? "34개 모두 1회독을 마쳤습니다."
              : "검색 결과가 없습니다.") + '</p>';
      return;
    }
    box.innerHTML = arr.map(nftcCard).join("");
  }

  /* ---------- 5.3 exam ---------- */
  function scheduleSection() {
    let h = '<div class="sec"><div class="sec-head"><h2>제27회 시험 일정</h2>' +
      '<span class="sub">' + esc(SCHEDULE_NOTE) + '</span></div><div class="sched">';
    EXAMS.forEach(x => {
      h += '<div class="sx-card"><div class="sx-h"><b>제27회 ' + esc(x.round) + ' 시험</b>' +
        '<span class="sx-d">' + ddayChip(x.day) + '</span></div>' +
        schRow("시험일", x.day, true) +
        schRow("정기 원서접수", x.reg) +
        schRow("빈자리 접수", x.spare) +
        schRow("합격 발표", x.pass) +
        '</div>';
    });
    h += '</div><p class="sched-note">시행일·시행지역은 자격별 <b>최종 시행계획</b>이 우선합니다. 최종 시행계획(통상 1월 말)이 나오면 다시 확인해 반영합니다.</p></div>';
    return h;
  }

  function schRow(k, v, hot) {
    const val = Array.isArray(v) ? dateSpan(v[0], v[1]) : dateShort(v);
    return '<div class="sx-row"><span class="sx-k">' + esc(k) + '</span><span class="sx-v' + (hot ? " hot" : "") + '">' + esc(val) + '</span></div>';
  }

  /* ---------- 9주 밴드스터디 ---------- */
  function bandCounts() {
    let wd = 0, sd = 0;
    BAND_WEEKS.forEach(w => BAND_STAGES.forEach(st => { if (S.band.weeks[w.n][st.k]) wd++; }));
    BAND_SECS.forEach(s => BAND_SEC_STAGES.forEach(st => { if (S.band.secs[s.id][st.k]) sd++; }));
    const wt = BAND_WEEKS.length * BAND_STAGES.length;
    const stT = BAND_SECS.length * BAND_SEC_STAGES.length;
    return { wd: wd, wt: wt, sd: sd, st: stT, pct: Math.round((wd + sd) / (wt + stT) * 100) };
  }

  function bandSection() {
    const c = bandCounts();
    const t = today();
    const d = new Date();
    const dow = d.getDay();
    let cur = null;
    BAND_WEEKS.forEach(w => { if (t >= w.s && t <= w.e) cur = w; });
    let plan;
    if (!cur) plan = (t < BAND_START ? "개강 전 · 12/7(월) 시작" : "9주 과정 종료");
    else {
      const lec = [1, 2, 4, 5].indexOf(dow) >= 0;
      plan = "오늘(" + WD[dow] + ")은 " + (lec ? "강의" : "복습") + (dow === 0 ? " · 19:00 주간테스트" : "");
    }
    const span = BAND_START.replace(/-/g, ".") + " ~ " + BAND_END.replace(/-/g, ".");

    let h = '<div class="sec" id="bandSec"><div class="sec-head"><h2>박호순 점검실무 9주 밴드스터디</h2>' +
      '<span class="sub">' + span + ' · 9주</span>' +
      '<span class="spacer" style="flex:1"></span>' +
      '<span class="xs muted">주차 ' + c.wd + '/' + c.wt + ' · 교재 ' + c.sd + '/' + c.st + '</span></div>';
    h += '<div class="band">';
    h += '<div class="band-meta">' +
      '<span class="bmeta"><b>강의</b>월·화·목·금 저녁</span>' +
      '<span class="bmeta"><b>복습</b>수·토·일</span>' +
      '<span class="bmeta"><b>주간테스트</b>일 19:00</span>' +
      '<span class="band-now">' + (cur ? '<b>' + cur.n + '주차</b> · ' : '') + esc(plan) + '</span></div>';
    h += '<div class="band-bar"><i style="width:' + c.pct + '%"></i></div>';

    h += '<div class="bweeks">';
    BAND_WEEKS.forEach(w => {
      const isCur = cur && cur.n === w.n;
      h += '<div class="bw' + (isCur ? " cur" : "") + '"><span class="bw-n">' + w.n + '주차</span>' +
        '<span class="bw-d">' + md(w.s) + '~' + md(w.e) + '</span>' +
        (isCur ? '<span class="bw-tag">이번 주</span>' : '') +
        '<span class="bw-sp"></span><div class="ust bw-ust">';
      BAND_STAGES.forEach(st => {
        const v = S.band.weeks[w.n][st.k];
        h += '<button class="sbtn' + (v ? " on" : "") + '" type="button" data-act="band-week" data-w="' + w.n + '" data-stage="' + st.k + '" aria-pressed="' + (v ? "true" : "false") + '" title="' + (v ? w.n + '주차 ' + st.label + ' ' + v + ' 체크' : w.n + '주차 ' + st.label + ' 체크') + '">' +
          '<span class="tick">✓</span>' + st.label + '</button>';
      });
      h += '</div></div>';
    });
    h += '</div>';

    BAND_BOOK.forEach(ch => {
      h += '<div class="bch"><div class="bch-h"><b>' + esc(ch.ch) + '</b><span>' + ch.secs.length + '개 절</span></div><div class="units bunits">';
      ch.secs.forEach(sec => {
        const st = S.band.secs[sec.id];
        h += '<div class="unit"><div class="u-h"><div class="u-n">' + esc(sec.t) + '</div>' +
          '<span class="bpage">' + esc(sec.p) + '</span><div class="ust">';
        BAND_SEC_STAGES.forEach(s4 => {
          const on = !!st[s4.k];
          h += '<button class="sbtn' + (on ? " on" : "") + '" type="button" data-act="band-sec" data-id="' + sec.id + '" data-stage="' + s4.k + '" aria-pressed="' + (on ? "true" : "false") + '" title="' + (on ? sec.t + ' ' + s4.label + ' ' + st[s4.k] + ' 체크' : sec.t + ' ' + s4.label + ' 체크') + '">' +
            '<span class="tick">✓</span>' + s4.label + '</button>';
        });
        h += '</div></div>' +
          '<input class="umemo" type="text" maxlength="90" data-bmemo="' + sec.id + '" placeholder="메모 · 진도" value="' + esc(st.memo) + '" aria-label="' + esc(sec.t) + ' 메모"></div>';
      });
      h += '</div></div>';
    });
    h += '<p class="band-note">체크는 누르는 즉시 브라우저에 저장되고, PC·폰 Gist 동기화·JSON 백업에 함께 실립니다. 주차 칩은 <b>강의(그 주 강의 수강)</b> · <b>복습(수·토·일 복습)</b> · <b>테스트(일 19:00)</b>입니다.</p>';
    h += '</div></div>';
    return h;
  }

  /* ---------- 밴드스터디 주간테스트 사례 문제 — band_tests.js ---------- */
  const BAND_TESTS = (window.FX_BAND_TESTS && Array.isArray(window.FX_BAND_TESTS)) ? window.FX_BAND_TESTS : [];

  function bandTestQ(q) {
    const openW = !!peWrite[q.id], openA = !!peAns[q.id];
    return '<article class="peitem btqitem" data-btq="' + esc(q.id) + '">' +
      '<div class="pehead">' +
        '<span class="peb r">' + esc(q.no || "") + '</span>' +
        '<span class="peb sc">' + esc(String(q.score)) + '점</span>' +
      '</div>' +
      '<div class="peq">' + esc(q.q) + '</div>' +
      '<div class="peacts">' +
        '<button class="pebtn' + (openW ? ' on' : '') + '" type="button" data-act="pe-write" data-id="' + esc(q.id) + '" aria-expanded="' + (openW ? 'true' : 'false') + '" aria-controls="pew-' + esc(q.id) + '">' + (openW ? '✏️ 백지 닫기' : '✏️ 백지 써보기') + '</button>' +
        '<button class="pebtn ans' + (openA ? ' on' : '') + '" type="button" data-act="pe-ans" data-id="' + esc(q.id) + '" aria-expanded="' + (openA ? 'true' : 'false') + '" aria-controls="pea-' + esc(q.id) + '">' + (openA ? '🙈 모범답안 숨기기' : '👀 모범답안 보기') + '</button>' +
      '</div>' +
      '<div class="pewrite" id="pew-' + esc(q.id) + '"' + (openW ? '' : ' hidden') + '>' +
        '<textarea class="pebox" data-peid="' + esc(q.id) + '" rows="3" placeholder="✏️ 떠올린 답을 여기에 적어 보세요 (저장·채점 없음 — 이 화면에서만 남습니다)" aria-label="' + esc(q.id) + ' 백지 써보기">' + esc(peDrafts[q.id] || '') + '</textarea>' +
      '</div>' +
      '<div class="peans" id="pea-' + esc(q.id) + '"' + (openA ? '' : ' hidden') + '>' +
        '<div class="peans-h">👀 모범답안 <span>현행 기준</span></div>' +
        '<div class="peans-b">' + q.a + '</div>' +
      '</div>' +
      '</article>';
  }

  function bandTestsSection() {
    if (!BAND_TESTS.length) return "";
    let h = '<div class="sec" id="bandTestSec">' +
      '<button class="sec-head btlist-toggle' + (btListOpen ? ' open' : '') + '" type="button" data-act="bt-list-toggle" aria-expanded="' + (btListOpen ? 'true' : 'false') + '" aria-controls="btListBody">' +
        '<span class="btlt-chev" aria-hidden="true">▸</span>' +
        '<span class="btlt-title">📝 밴드스터디 주간테스트 사례 문제</span>' +
        '<span class="sub">' + BAND_TESTS.length + '건 · ' + BAND_TESTS.map(t => t.week).join(' · ') + '</span>' +
        '<span class="spacer" style="flex:1"></span>' +
        '<span class="xs muted btlt-hint">현행 소방시설법·시행규칙·고시 기준 모범답안 · ' + (btListOpen ? '접기' : '펼치기') + '</span>' +
      '</button>' +
      '<div class="band bttests" id="btListBody"' + (btListOpen ? '' : ' hidden') + '>';
    BAND_TESTS.forEach(t => {
      const open = !!btOpen[t.key];
      h += '<button class="petoggle bttoggle' + (open ? ' open' : '') + '" type="button" data-act="bt-toggle" data-key="' + esc(t.key) + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="btl-' + esc(t.key) + '">' +
        '<span class="chev" aria-hidden="true">▸</span>' +
        '<span class="ptl">' + esc(t.week) + ' (' + esc(t.dateLabel) + ') — ' + esc(t.title) + '</span>' +
        '<span class="ptp">' + esc(String(t.points)) + '점 · ' + esc(String((t.questions || []).length)) + '문항</span></button>';
      h += '<div class="pelist" id="btl-' + esc(t.key) + '"' + (open ? '' : ' hidden') + '>';
      h += '<article class="peitem btcase">' +
        '<div class="pehead">' +
          '<span class="peb r">' + esc(t.week) + '</span>' +
          '<span class="peb sc">' + esc(String(t.points)) + '점</span>' +
          '<span class="peb ty t-insp">' + esc(t.kind || "점검실무 사례") + '</span>' +
          '<span class="pelabel">' + esc(t.dateLabel) + ' · 박호순 점검실무 9주 밴드스터디 주간테스트</span>' +
        '</div>' +
        '<div class="btstem">' + (t.stem || []).map(p => '<p>' + esc(p) + '</p>').join('') + '</div>' +
        '</article>';
      h += (t.questions || []).map(bandTestQ).join('');
      h += '</div>';
    });
    h += '<p class="band-note">2주차(12/20)·1주차(12/13) 주간테스트 사례 문제입니다. 펼친 뒤 소문항마다 <b>✏️ 백지 써보기</b>로 먼저 답을 적고 <b>👀 모범답안 보기</b>로 대조하세요. 적은 글은 저장·채점되지 않고 이 화면에서만 남습니다.</p>';
    h += '</div></div>';
    return h;
  }

  // 목록 전체 접기/펼치기 — 다시 그리지 않고 그 자리에서 펼침만 바꾼다(적은 글 유지).
  function toggleBtList() {
    const box = document.getElementById('btListBody');
    if (!box) return;
    const open = box.hidden;
    box.hidden = !open;
    btListOpen = open;
    const b = document.querySelector('[data-act="bt-list-toggle"]');
    if (b) {
      b.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      const hint = b.querySelector('.btlt-hint');
      if (hint) hint.textContent = '현행 소방시설법·시행규칙·고시 기준 모범답안 · ' + (open ? '접기' : '펼치기');
    }
  }

  // 주차 접기/펼치기 — 다시 그리지 않고 그 자리에서 펼침만 바꾼다(적은 글 유지).
  function toggleBtOpen(key) {
    const box = document.getElementById('btl-' + key);
    if (!box) return;
    const open = box.hidden;
    box.hidden = !open;
    btOpen[key] = open;
    const b = document.querySelector('[data-act="bt-toggle"][data-key="' + key + '"]');
    if (b) {
      b.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
  }

  function renderExam() {
    let h = bandSection();
    h += bandTestsSection();
    h += scheduleSection();
    ["1차", "2차"].forEach(kind => {
      const p = examPct(kind);
      h += '<div class="sec"><div class="sec-head"><h2>' + kind + ' 과목</h2>' +
        '<span class="sub">' + p.done + ' / ' + p.total + ' 항목 · ' + p.pct + '%</span>' +
        '<span class="spacer" style="flex:1"></span>' +
        '<span class="xs muted">이론 · 기출 · 백지 인출 · 산출형 계산</span></div>';
      SUBJECTS.filter(s => s.exam === kind).forEach(sub => {
        const sp = examProgress(sub);
        h += '<div class="subj"><div class="subj-h">' +
          '<span class="sj-k">' + kind + '</span><h3>' + esc(sub.name) + '</h3>' +
          '<span class="sj-d">' + esc(sub.desc) + '</span>' +
          '<span class="subj-p"><span class="pbar"><i style="width:' + sp.pct + '%"></i></span><span class="pv">' + sp.pct + '%</span></span>' +
          '</div><div class="units">';
        sub.units.forEach((u, i) => {
          const st = S.exam[sub.id][i];
          h += '<div class="unit"><div class="u-h"><div class="u-n">' + esc(u.t) + '</div>' +
            (u.hint ? '<span class="u-hint">' + esc(u.hint) + '</span>' : '') +
            '<div class="ust">';
          STAGE4.forEach(s4 => {
            const on = !!st[s4.k];
            h += '<button class="sbtn' + (on ? " on" : "") + '" type="button" data-act="exam-toggle" data-sub="' + sub.id + '" data-unit="' + i + '" data-stage="' + s4.k + '" aria-pressed="' + (on ? "true" : "false") + '">' +
              '<span class="tick">✓</span>' + s4.label + '</button>';
          });
          h += '</div></div>' +
            '<input class="umemo" type="text" maxlength="90" data-umemo="' + sub.id + '" data-unit="' + i + '" placeholder="메모 · 약점" value="' + esc(st.memo) + '" aria-label="' + esc(u.t) + ' 메모"></div>';
        });
        h += '</div></div>';
      });
      h += '</div>';
    });

    /* 인사이트 */
    h += '<div class="sec"><div class="sec-head"><h2>기출 인사이트</h2><span class="sub">2027 별표 6 기준 재분류 추정치 · 출제기준 공고 전</span></div><div class="insight">';

    h += '<div class="ibox"><h4>2차 배점 구조 (2,200점)</h4><div class="is">제16~26회 22교시 512소문항 전수</div><div class="rows">' +
      barRow("점검실무", "73.7%", 73.7, "") +
      barRow("관리실무", "17.2%", 17.2, "b") +
      barRow("폐지·축소", "9.1%", 9.1, "a") +
      '</div><div class="facts2">' +
      '<div class="f2"><b>매 교시 40·30·30점 3문항</b><span>대문항 3개 체제 유지 — 부분점수 설계가 합격을 가른다.</span></div>' +
      '<div class="f2"><b>관리실무 서류 3종 0점</b><span>소방계획서·재난예방 및 피해경감계획서·유지관리계획서는 11년간 0점.</span></div>' +
      '</div></div>';

    h += '<div class="ibox"><h4>1차 실측 비중 (1,250문항)</h4><div class="is">제13~26회 중 10개 회차 · 신 4과목 재분류</div><div class="rows">' +
      barRow("소방안전관리론", "43.7%", 43.7, "") +
      barRow("소방기계 점검실무", "23.4%", 23.4, "b") +
      barRow("소방관계법령", "17.6%", 17.6, "g") +
      barRow("소방전기 점검실무", "13.0%", 13.0, "b") +
      barRow("제외(공사업법)", "2.3%", 2.3, "a") +
      '</div><div class="facts2">' +
      '<div class="f2"><b>1차 법령 36%는 1월 이후</b><span>소방기본법 17.3% + 다중이용업소법 18.6%는 2차와 겹치지 않는다.</span></div>' +
      '<div class="f2"><b>2027 신설은 기출 0문항</b><span>건축물 설비기준 규칙·법령 개정이력 — 1월부터 따로.</span></div>' +
      '</div></div>';

    h += '<div class="ibox"><h4>2차 계산의 성격</h4><div class="is">계산 654점 = 2차의 29.7%</div><div class="rows">' +
      barRow("산출형", "91.4%", 91.4, "") +
      barRow("단순 암기형", "8.6%", 8.6, "a") +
      '</div><div class="facts2">' +
      '<div class="f2"><b>공식 + 단위 + 유효숫자</b><span>수원·양정·방사압력·약제량을 답안 형식으로 쓴다.</span></div>' +
      '<div class="f2"><b>고시 별지 4 점검표</b><span>제26회 1교시에서 점검표·도시기호가 18점.</span></div>' +
      '</div></div>';

    h += '<div class="ibox"><h4>1차 미출제 8개 코드</h4><div class="is">기존 기출 0문항 — 2027 신설 영역과 함께 변수</div><div class="rows">' +
      barRow("미출제 코드", "8개", 8, "a") +
      '</div><div class="facts2">' +
      '<div class="f2"><b>103B · 110 · 207 · 302 · 401 · 602 · 607 · 608</b><span>이번 1차에서 처음 나올 수 있는 코드. NFTC 대본으로 훑어 둔다.</span></div>' +
      '<div class="f2"><b>건축법 12키워드 중 5개 0건</b><span>내화구조·마감재료·직통계단·비상용승강기·배연창은 2차에 나온 적 없음.</span></div>' +
      '</div></div>';

    h += '</div></div>';
    $("#view-exam").innerHTML = h;
  }

  function barRow(label, valText, pct, cls) {
    return '<div class="row"><span class="rl">' + esc(label) + '</span><span class="rb"><i class="' + cls + '" style="width:' + Math.max(2, pct) + '%"></i></span><span class="rv">' + esc(valText) + '</span></div>';
  }

  /* ---------- 5.4 kit ---------- */
  function renderKit() {
    let h = "";
    h += '<div class="subnav">' +
      '<button class="snav' + (kitTab === "tape" ? " on" : "") + '" type="button" data-act="kit-tab" data-tab="tape">🎧 암기테이프 <b>' + tapeDoneCount() + '/' + TAPES.length + '</b></button>' +
      '<button class="snav' + (kitTab === "notes" ? " on" : "") + '" type="button" data-act="kit-tab" data-tab="notes">⚠️ 정본 주의노트 <b>' + NOTES.length + '</b></button>' +
      '<button class="snav' + (kitTab === "backup" ? " on" : "") + '" type="button" data-act="kit-tab" data-tab="backup">💾 백업·복원</button>' +
      '</div>';
    h += '<div id="kitBody"></div>';
    $("#view-kit").innerHTML = h;
    renderKitBody();
  }

  function renderKitBody() {
    const box = $("#kitBody");
    if (!box) return;
    if (kitTab === "tape") {
      box.innerHTML = kitTape();
    }
    else if (kitTab === "notes") box.innerHTML = kitNotes();
    else box.innerHTML = kitBackup();
  }

  function kitTape() {
    const nt = nextTape();
    const done = tapeDoneCount();
    const pct = Math.round(done / TAPES.length * 100);
    let h = "";
    h += '<div class="nextbox"><span class="nk">다음 청취</span><span class="nv">' +
      (nt ? esc(nt.ep) + ' · ' + esc(nt.name) + ' (NFTC ' + esc(nt.code) + ') — 트랙 1부터' : '모두 완료') +
      '</span><span class="ns">' + done + ' / ' + TAPES.length + ' 완료 · ' + pct + '%</span></div>';
    h += '<div class="bar" style="margin:0 0 12px"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="toolbar"><span class="xs muted">체크하면 오늘 날짜가 기록됩니다. 메모에 마지막 트랙을 남겨 두세요.</span></div>';
    h += '<div class="tlist">';
    TAPES.forEach(t => {
      const s = S.tape[t.id];
      const isNext = nt && nt.id === t.id;
      h += '<div class="trow' + (s.done ? " done" : "") + (isNext ? " next" : "") + '">' +
        '<button class="tick" type="button" data-act="tape-toggle" data-tape="' + esc(t.id) + '" aria-pressed="' + (s.done ? "true" : "false") + '" aria-label="' + esc(t.name) + ' 청취 완료">✓</button>' +
        '<span class="ep">' + esc(t.ep) + '</span>' +
        '<span class="tcode">' + esc(t.code) + '</span>' +
        '<span class="tname">' + esc(t.name) + (isNext ? ' <span class="badge info">다음</span>' : '') + '</span>' +
        '<span class="tdate">' + (s.done ? md(s.done) : '–') + '</span>' +
        '<input class="tmemo" type="text" maxlength="70" data-tmemo="' + esc(t.id) + '" placeholder="마지막 트랙 · 메모" value="' + esc(s.memo) + '" aria-label="' + esc(t.name) + ' 메모">' +
        '</div>';
    });
    h += '</div>';
    h += '<div class="note">회차는 <b>ep01~ep41</b>이 교재 1권 41개 NFTC 순서입니다. 통화에서 “이어서 하자”가 나오면 마지막 트랙을 추정하지 말고 위 메모와 이 목록을 먼저 확인하세요. · 옥내소화전은 <b>자필 노트 18트랙</b>, 자동화재탐지설비는 <b>자필 노트 14트랙</b>, 제연설비는 <b>10트랙</b>, 특별피난계단 제연설비(501A)는 <b>12트랙</b>, 이산화탄소소화설비(106)는 <b>8트랙</b>, 할론소화설비(107)는 <b>5트랙</b>, 할로겐화합물 및 불활성기체소화설비(107A)는 <b>5트랙</b>, 간이스프링클러설비(103A)는 <b>1트랙</b>, 화재조기진압용 스프링클러설비(103B)는 <b>2트랙</b>, 소화기구 및 자동소화장치(101)는 <b>6트랙</b>, 물분무소화설비(104)는 <b>2트랙</b>, 미분무소화설비(104A)는 <b>7트랙</b>, 포소화설비(105)는 <b>4트랙</b>, 분말소화설비(108)는 <b>2트랙</b>, 옥외소화전설비(109)는 <b>1트랙</b>입니다, 고체에어로졸소화설비(110)는 <b>10트랙</b>입니다, 비상경보설비 및 단독경보형감지기(201)는 <b>2트랙</b>입니다, 비상방송설비(202)는 <b>1트랙</b>입니다, 자동화재속보설비(204)는 <b>2트랙</b>입니다, 누전경보기(205)는 <b>4트랙</b>입니다, 가스누설경보기(206)는 <b>7트랙</b>입니다, 피난기구(301)는 <b>3트랙</b>입니다, 유도등 및 유도표지(303)는 <b>6트랙</b>입니다, 상수도소화용수설비(401)는 <b>1트랙</b>입니다, 연결송수관설비(502)는 <b>2트랙</b>입니다, 연결살수설비(503)는 <b>2트랙</b>입니다, 비상콘센트설비(504)는 <b>3트랙</b>입니다, 무선통신보조설비(505)는 <b>5트랙</b>입니다, 비상전원수전설비(602)는 <b>3트랙</b>입니다, 도로터널(603)은 <b>7트랙</b>입니다, 고층건축물(604)은 <b>1트랙</b>입니다, 지하구(605)는 <b>7트랙</b>입니다, 전기저장시설(607)은 <b>2트랙</b>입니다.</div>';
    return h;
  }

  function kitNotes() {
    const tags = ["all"].concat(NOTES.map(n => n.tag).filter((v, i, a) => a.indexOf(v) === i));
    let h = '<div class="toolbar"><div class="tabs">';
    tags.forEach(tg => {
      h += '<button class="tab' + (noteFilter === tg ? " on" : "") + '" type="button" data-act="note-filter" data-tag="' + esc(tg) + '">' +
        (tg === "all" ? "전체" : esc(tg)) + ' <b>' + (tg === "all" ? NOTES.length : NOTES.filter(n => n.tag === tg).length) + '</b></button>';
    });
    h += '</div></div>';
    const arr = NOTES.filter(n => noteFilter === "all" || n.tag === noteFilter);
    h += '<div class="ncards">';
    arr.forEach(n => {
      h += '<article class="ncard">' +
        '<div class="nc-h"><span class="badge ' + n.kind + '">' + esc(n.tag) + '</span><span class="badge no1">' + esc(n.code) + '</span></div>' +
        '<h4>' + esc(n.title) + '</h4>' +
        '<p>' + esc(n.body) + '</p>';
      if (n.fix && n.fix.length === 3) {
        h += '<div class="fix"><span>' + esc(n.fix[0]) + '</span><b>' + esc(n.fix[1]) + '</b><span class="arrow">→ ' + esc(n.fix[2]) + '</span></div>';
      }
      h += '<div class="nc-f">' + esc(n.foot) + '</div></article>';
    });
    h += '</div>';
    h += '<div class="note">기준은 국가법령정보센터·소방청 고시의 <b>현행 정본</b>입니다. 2021년 판본이나 교재에 남은 구 조문·구 명칭은 시험장에서 그대로 쓰면 감점입니다.</div>';
    return h;
  }

  function allKeys() {
    const out = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k === "fx27_sync") continue;
        if (k.indexOf("nftc_") === 0 || k.indexOf("fx27") === 0) out.push(k);
      }
    } catch (e) { }
    return out;
  }
  function storageStats() {
    const keys = allKeys();
    let bytes = 0;
    keys.forEach(k => { bytes += (lsGet(k) || "").length + k.length; });
    const nDone = keys.filter(k => k.indexOf("nftc_") === 0).length;
    return { keys: keys.length, bytes: bytes, nftcKeys: nDone };
  }

  function kitBackup() {
    const st = storageStats();
    let h = "";
    h += '<div class="bk">';
    h += '<div class="bkcard"><h3>JSON 내보내기</h3><p>지금 이 브라우저에 저장된 진도 전체(34개 NFTC · 테이프 ' + TAPES.length + ' · 과목 체크리스트 · 9주 밴드스터디 · 암기카드 ' + CARDS.length + '장 복습 기록 · 일별 공부시간)를 파일 하나로 내려받습니다. 다른 PC나 폰에서 불러오면 그대로 이어집니다.</p>' +
      '<div class="btns"><button class="btn primary" type="button" data-act="export">⬇ JSON 내보내기</button></div>' +
      '<div class="bkinfo"><div><span>저장된 키</span><span>' + st.keys + '개</span></div>' +
      '<div><span>NFTC 1회독</span><span>' + nftcDoneItems() + '/34 · ' + nftcDoneTopics() + '/179</span></div>' +
      '<div><span>암기카드</span><span>' + cardsSeen() + '/' + CARDS.length + ' 훑음 · 오늘 ' + cardsTodayCount() + '장</span></div>' +
      '<div><span>공부시간</span><span>오늘 ' + fmtDur(studyMs(studyToday())) + ' · 전체 ' + fmtDur(studyStats().total) + '</span></div>' +
      '<div><span>용량</span><span>' + (st.bytes / 1024).toFixed(1) + ' KB</span></div>' +
      '<div><span>마지막 저장</span><span>' + ($("#footSaved") ? $("#footSaved").textContent : "–") + '</span></div></div></div>';

    h += '<div class="bkcard"><h3>PC ↔ 폰 동기화</h3><p>진도와 암기카드 복습 기록을 GitHub <b>비공개 Gist</b>에 자동 저장합니다. 토큰은 이 브라우저에만 보관됩니다.</p>' +
      '<div class="btns"><button class="btn blue" type="button" data-act="sync-open">☁ 동기화 설정</button></div>' +
      '<div class="bkinfo"><div><span>상태</span><span id="syncStateText">' + (sync.token ? "연결됨" : "로컬 전용") + '</span></div>' +
      '<div><span>마지막 동기화</span><span>' + (sync.lastPushAt ? esc(timeText(sync.lastPushAt)) : "–") + '</span></div></div></div>';

    h += '<div class="bkcard"><h3>불러오기(복원)</h3><p>내보낸 JSON 파일을 고르면 무엇이 들어 있는지 먼저 보여 줍니다. <b>적용</b>을 눌러야 실제로 덮어씁니다.</p>' +
      '<div class="btns"><button class="btn blue" type="button" data-act="import">⬆ 파일 고르기</button>' +
      '<input id="fileInput" type="file" accept="application/json,.json" hidden></div>' +
      '<div id="importPreview"></div></div>';
    h += '</div>';

    h += '<div class="note"><b>자동 저장</b> · 체크·메모는 누르는 즉시 이 브라우저(localStorage)에 저장됩니다. 서버로 보내지 않습니다.<br>' +
      '<b>같은 키 이름</b> · NFTC 진도는 앱 속 진도표와 같은 <code>nftc_102</code> 키·형식으로 저장됩니다(사이트끼리 이동은 위 JSON 사용).<br>' +
      '<b>주의</b> · 브라우저 방문 기록·사이트 데이터를 지우면 함께 사라집니다. 시험 전에는 한 번씩 내보내 두세요.</div>';

    h += '<div class="sec"><div class="sec-head"><h2>초기화</h2><span class="sub">이 브라우저의 기록만 지웁니다</span></div>' +
      '<div class="card"><p class="sm muted" style="margin-bottom:10px">34개 NFTC 체크, 테이프 ' + TAPES.length + '개, 과목 체크리스트, 암기카드 복습 기록, 공부시간 기록, 메모가 모두 지워지고 처음 상태(102 1회독 · ep01~ep05 완료)로 돌아갑니다.</p>' +
      '<button class="btn danger" type="button" data-act="reset">' + (resetArmed ? "정말 지우려면 한 번 더 누르세요" : "모든 기록 지우기") + '</button></div></div>';

    return h;
  }

  /* ================= 5.5 암기카드 · 복습 알림 ================= */

  function activeCardMap() { return clozeMode ? S.clozeCards : S.cards; }
  function activeCardKey() { return clozeMode ? "fx27_cloze_cards" : "fx27_cards"; }
  function activeRelearnQueue() { return clozeMode ? clozeRelearnQueue : relearnQueue; }
  function setActiveRelearnQueue(q) { if (clozeMode) clozeRelearnQueue = q; else relearnQueue = q; }
  function cardState(id) { return activeCardMap()[id] || null; }
  function cardDue(c, map) {
    const st = (map || activeCardMap())[c.id];
    if (!st || !st.nextReview) return true;
    return diffDays(today(), st.nextReview) >= 0;
  }

  /* ---------- 2026-12-13 오늘 흔들린 카드 (저녁 10분 재확인) ----------
     당일 채점에서 '모름(다시, 0)'이나 '어려움(애매, 1)'이 나온 카드를 그날 저녁까지 모아 둔다.
     기준은 카드 상태에 남는 todayMiss(날짜) 한 값 — fx27_cards·fx27_cloze_cards에 함께 실려
     Gist 동기화로 오전에 폰에서 푼 카드가 저녁 PC의 같은 목록에 뜬다.
     재학습에서 '좋음' 이상을 받아도 todayMiss는 지우지 않는다(오늘 하루 목록 유지).
     이 탭 안에서 '좋음' 이상으로 다시 채점하면 missDone(날짜)이 붙어 목록에서 빠진다. */
  function markTodayMiss(id) {
    const d = today();
    if (S.cards[id] && S.cards[id].todayMiss !== d) { S.cards[id].todayMiss = d; save("fx27_cards", S.cards); }
    if (S.clozeCards[id] && S.clozeCards[id].todayMiss !== d) { S.clozeCards[id].todayMiss = d; save("fx27_cloze_cards", S.clozeCards); }
  }

  function missedTodayState(st) {
    if (!st) return false;
    const d = today();
    if (st.missDone === d) return false;                 // 오늘 저녁 재확인까지 끝낸 카드
    if (st.todayMiss === d) return true;
    if (st.relearn && st.last === d) return true;        // '다시'만 누르고 아직 재학습 전
    return st.last === d && (st.grade === 0 || st.grade === 1);   // todayMiss가 없던 예전 기록 보완
  }

  function todayMissedCardIds() {
    return CARDS.filter(c => missedTodayState(S.cards[c.id]) || missedTodayState(S.clozeCards[c.id])).map(c => c.id);
  }

  // 정렬용 — 오늘 '모름(0)'이었던 카드를 '어려움(1)'보다 앞에 둔다.
  function missSeverity(id) {
    const d = today();
    let g = 9;
    [S.cards[id], S.clozeCards[id]].forEach(st => {
      if (!st || st.missDone === d) return;
      if (st.todayMiss === d || (st.last === d && st.grade === 0) || (st.relearn && st.last === d)) g = Math.min(g, 0);
      else if (st.last === d && st.grade === 1) g = Math.min(g, 1);
    });
    return g;
  }
  function dueCards() { return CARDS.filter(c => cardDue(c, S.cards)); }
  function cardsSeen() { const m = activeCardMap(); return CARDS.filter(c => { const s = m[c.id]; return s && s.reps > 0; }).length; }
  function cardsTodayCount() { const m = activeCardMap(); return CARDS.filter(c => { const s = m[c.id]; return s && s.last === today(); }).length; }

  function calcNextAnki(st, g) {
    const curIv = st ? (Number(st.interval) || 0) : 0;
    const curEase = st && typeof st.ease === "number" ? st.ease : 2.5;
    let nextIv = 0;
    let nextEase = curEase;
    if (g === 0) {
      nextIv = 0;
      nextEase = Math.max(1.3, +(curEase - 0.2).toFixed(2));
    } else if (g === 1) {
      nextEase = Math.max(1.3, +(curEase - 0.15).toFixed(2));
      // 애매(Hard)는 '오늘(0) · 애매(1) · 확실(3) · 완벽(7)'의 사다리를 지킨다.
      // 처음 보는 카드·'오늘'로 리셋된 카드(curIv 0)에서 확실과 같은 3일이 되지 않게 1일로 둔다.
      if (curIv <= 0) nextIv = 1;
      else if (curIv === 1) nextIv = 2;
      else nextIv = Math.max(curIv + 1, Math.round(curIv * 1.2));
    } else if (g === 2) {
      if (curIv <= 0) nextIv = 3;
      else if (curIv <= 3) nextIv = 7;
      else nextIv = Math.round(curIv * curEase);
    } else {
      nextEase = Math.min(3.0, +(curEase + 0.15).toFixed(2));
      if (curIv <= 0) nextIv = 7;
      else if (curIv <= 6) nextIv = 14;
      else nextIv = Math.round(curIv * curEase * 1.3);
    }
    if (nextIv > 90) nextIv = 90;
    return { days: nextIv, ease: nextEase };
  }

  function isLeech(st) { return !!(st && (Number(st.lapses) || 0) >= 3); }

  /* ---------- 2026-12-13 실수 유형 태그 (숫자·두문자·단서·순서) ----------
     반복해서 '다시/애매'가 뜨는 카드는 보통 한 지점만 뚫린다. ③ 정본 조문 단계에서
     '걸린 포인트' 칩을 한 번 누르면 카드 상태 st.missTags 에 유형이 남고,
     다음 복습에 카드 헤더 배지·① 문제 화면 '지난번 걸린 곳' 안내로 먼저 뜨며
     취약(거머리)·오늘 흔들림 탭에서 유형별로 모아 풀 수 있다.
     복습 일정(nextReview·interval)은 건드리지 않는다. */
  function missTagDef(k) { for (let i = 0; i < MISS_TAGS.length; i++) if (MISS_TAGS[i].k === k) return MISS_TAGS[i]; return null; }
  function missTagsOf(id) {
    const st = activeCardMap()[id];
    if (!st || !Array.isArray(st.missTags)) return [];
    return MISS_TAGS.map(t => t.k).filter(k => st.missTags.indexOf(k) >= 0);
  }
  function hasMissTags(id) { return missTagsOf(id).length > 0; }
  function toggleMissTag(id, k) {
    if (!id || !missTagDef(k)) return;
    const m = activeCardMap();
    const st = m[id] || { nextReview: null, interval: 0, reps: 0, last: null, grade: null, ease: 2.5, lapses: 0, relearn: false };
    const cur = Array.isArray(st.missTags) ? st.missTags.slice() : [];
    const pos = cur.indexOf(k);
    if (pos >= 0) cur.splice(pos, 1); else cur.push(k);
    st.missTags = MISS_TAGS.map(t => t.k).filter(x => cur.indexOf(x) >= 0);   // 정해진 순서로
    m[id] = st;
    save(activeCardKey(), m);
  }

  // ③ 정본 조문·빈칸 모드 하단의 '걸린 포인트' 칩 바
  function missTagBar(id) {
    const sel = missTagsOf(id);
    return '<div class="miss-tag-bar">' +
      '<span class="mtb-l">걸린 포인트</span>' +
      MISS_TAGS.map(t => {
        const on = sel.indexOf(t.k) >= 0;
        return '<button class="mtb' + (on ? ' on' : '') + '" type="button" data-act="miss-tag" data-id="' + esc(id) + '" data-tag="' + t.k + '"' +
          ' aria-pressed="' + (on ? 'true' : 'false') + '" title="' + esc(t.desc) + '">' + t.icon + ' ' + t.label + '</button>';
      }).join('') +
      '</div>';
  }

  // 취약(거머리)·오늘 흔들림 탭의 실수 유형 필터 — 걸린 카드가 있으면 다른 탭에서도 보여 준다.
  function missTagFilterVisible() {
    if (missTagFilter) return true;                                        // 걸려 있으면 언제든 해제할 수 있게
    if (cardFilter === "leech" || cardFilter === "today-miss") return true;
    return cardDeckBase(cardFilter).some(c => hasMissTags(c.id));
  }
  function missTagFilterBar() {
    if (!missTagFilterVisible()) return '';
    const cur = missTagFilter || '';
    return '<div class="miss-filter"><span class="mf-l">실수 유형</span>' +
      '<button class="mfc' + (!cur ? ' on' : '') + '" type="button" data-act="miss-tag-filter" data-tag="" aria-pressed="' + (!cur ? 'true' : 'false') + '">전체</button>' +
      MISS_TAGS.map(t => '<button class="mfc' + (cur === t.k ? ' on' : '') + '" type="button" data-act="miss-tag-filter" data-tag="' + t.k + '" aria-pressed="' + (cur === t.k ? 'true' : 'false') + '">' + t.icon + ' ' + t.label + '</button>').join('') +
      '</div>';
  }

  /* ---------- Anki식 부하 분산 ----------
     다음 복습일을 고정 날짜로 꽂지 않고, 전후 범위 안에서 그날 예정 카드가 가장 적은 날로 보낸다. */
  function activeDueCounts() {
    const m = activeCardMap();
    const out = {};
    Object.keys(m).forEach(id => {
      const st = m[id];
      if (!st || !st.nextReview) return;
      out[st.nextReview] = (out[st.nextReview] || 0) + 1;
    });
    return out;
  }

  function balancedNextDays(nextIv, baseIso) {
    const base = baseIso || today();
    if (!(nextIv >= 1)) return nextIv;
    let lo, hi;
    // 2026-12-30: '애매'(1일·2일)도 1~3일·2~4일 안에서 그날 예정 카드가 가장 적은 날로 보낸다(동률이면 1일·2일에 가까운 날).
    if (nextIv === 1) { lo = 1; hi = 3; }
    else if (nextIv === 2) { lo = 2; hi = 4; }
    else if (nextIv <= 4) { lo = Math.max(2, nextIv - 1); hi = nextIv + 1; }
    else if (nextIv <= 14) { lo = nextIv - 1; hi = nextIv + 2; }
    else { const span = Math.max(2, Math.round(nextIv * 0.1)); lo = nextIv - span; hi = nextIv + span; }
    const counts = activeDueCounts();
    let best = nextIv, bestN = Infinity;
    for (let d = lo; d <= hi; d++) {
      const n = counts[addDays(base, d)] || 0;
      if (n < bestN || (n === bestN && Math.abs(d - nextIv) < Math.abs(best - nextIv))) { best = d; bestN = n; }
    }
    if (best > 90) best = 90;          // SM-2 간격 상한과 같게
    return Math.max(1, best);
  }

  /* ---------- 2026-12-30f FSRS-6 기본 엔진 (외부 라이브러리·CDN 없음, 순수 JS) ----------
     공식 출처(bbe87273):
       · https://github.com/open-spaced-repetition/ts-fsrs/blob/bbe87273/packages/fsrs/src/constant.ts  (default_w 21개 · S_MIN · FSRS6_DEFAULT_DECAY)
       · https://github.com/open-spaced-repetition/ts-fsrs/blob/bbe87273/packages/fsrs/src/algorithm.ts  (computeDecayFactor · forgetting_curve · init/next stability·difficulty·next_state)
       · https://github.com/open-spaced-repetition/fsrs4anki/wiki/The-Algorithm  (FSRS-6 Default parameters · Formula)
     공식 기본 파라미터 21개(w[0..20])를 학습 없이 그대로 쓴다 — 추측값 없음.
       w0..w3   초기 안정성(다시·애매·알겠음·완벽)      w4..w7   초기 난이도·계단·평균회귀
       w8..w10  기억 성공 뒤 안정성              w11..w14 망각 뒤 안정성
       w15,w16  애매 벌점·완벽 보너스              w17..w19 같은 날 복습(단기)   w20  망각곡선 decay
     수식(ts-fsrs algorithm.ts 와 같은 연산 순서):
       decay = -w20,  factor = 0.9^(1/decay) - 1   (R(S,S)=0.90 보장)
       R(t,S) = (1 + factor·t/S)^decay
       I(r,S) = S·(r^(1/decay) - 1)/factor         (원하는 기억률 r 에 닿는 일수)
       초기: S0(G)=max(w[G-1],0.1), D0(G)=w4 - e^((G-1)·w5) + 1
       복습(t>0): R=R(t,S)
         G=1(다시) S' = clamp(min(S/e^(w17·w18), w11·D^-w12·((S+1)^w13-1)·e^(w14·(1-R))), 0.001, 36500)
         G=2..4    S' = clamp(S·(1 + e^w8·(11-D)·S^-w9·(e^(w10·(1-R))-1)·h·b), 0.001, 36500)
                   h=w15(G=2 애매), b=w16(G=4 완벽)
       같은 날(t=0): S' = clamp(S·S^-w19·e^(w17·(G-3+w18)) … G>=2 는 계수 max(·,1)), 0.001, 36500
       난이도: D' = clamp(w7·D0(4) + (1-w7)·(D + (-w6·(G-3))·(10-D)/9), 1, 10)
     이 앱의 g(0 다시·1 애매·2 알겠음·3 완벽)는 FSRS 등급 G=g+1(1 Again~4 Easy)로 옮긴다.
     g=0(다시)은 기존 UX대로 0일 오늘 재학습 — 간격 계산에 쓰지 않고 상태(S·D)만 갱신한다. */
  const FSRS6_W = Object.freeze([
    0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666,
    0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658,
    0.1542
  ]);
  const FSRS_S_MIN = 0.001, FSRS_S_MAX = 36500;
  const FSRS_MAX_INTERVAL = 90;                       // 이 앱의 최대 간격(일) — 예상 일수·저장 nextReview 공용 상한
  const FSRS_DECAY = -FSRS6_W[20];
  const FSRS_FACTOR = +(Math.exp(Math.pow(FSRS_DECAY, -1) * Math.log(0.9)) - 1).toFixed(8);

  function fsrsClamp(x, lo, hi) { return x < lo ? lo : x > hi ? hi : x; }
  function fsrsForgettingCurve(t, s) {                // R(t,S) — 8자리 반올림(ts-fsrs 와 같게)
    if (!(s > 0)) return 0;
    return +(Math.pow(1 + (FSRS_FACTOR * Math.max(0, t)) / s, FSRS_DECAY)).toFixed(8);
  }
  function fsrsInitStability(G) { return Math.max(FSRS6_W[G - 1], 0.1); }
  // ts-fsrs init_difficulty 와 같이 원값을 돌려준다(G=4 의 D0(4)≈-4.77 은 평균회귀 항으로만 쓰이고 상태는 1~10 으로 클램프).
  function fsrsInitDifficulty(G) { return FSRS6_W[4] - Math.exp((G - 1) * FSRS6_W[5]) + 1; }
  function fsrsNextDifficulty(d, G) {
    const delta = -FSRS6_W[6] * (G - 3);
    const nextD = d + (delta * (10 - d)) / 9;
    return +fsrsClamp(FSRS6_W[7] * fsrsInitDifficulty(4) + (1 - FSRS6_W[7]) * nextD, 1, 10).toFixed(8);
  }
  function fsrsNextRecallStability(d, s, r, G) {
    const hardPenalty = G === 2 ? FSRS6_W[15] : 1;
    const easyBonus = G === 4 ? FSRS6_W[16] : 1;
    return +fsrsClamp(s * (1 + Math.exp(FSRS6_W[8]) * (11 - d) * Math.pow(s, -FSRS6_W[9]) * (Math.exp((1 - r) * FSRS6_W[10]) - 1) * hardPenalty * easyBonus), FSRS_S_MIN, FSRS_S_MAX).toFixed(8);
  }
  function fsrsNextForgetStability(d, s, r) {
    return +fsrsClamp(FSRS6_W[11] * Math.pow(d, -FSRS6_W[12]) * (Math.pow(s + 1, FSRS6_W[13]) - 1) * Math.exp((1 - r) * FSRS6_W[14]), FSRS_S_MIN, FSRS_S_MAX).toFixed(8);
  }
  function fsrsNextShortTermStability(s, G) {
    const sinc = Math.pow(s, -FSRS6_W[19]) * Math.exp(FSRS6_W[17] * (G - 3 + FSRS6_W[18]));
    const masked = G >= 2 ? Math.max(sinc, 1) : sinc;   // 알겠음·완벽은 같은 날이라도 S 를 줄이지 않는다
    return +fsrsClamp(s * masked, FSRS_S_MIN, FSRS_S_MAX).toFixed(8);
  }
  function fsrsNextState(prev, elapsedDays, G) {
    if (!prev || !(prev.s > 0)) return { s: +fsrsInitStability(G).toFixed(8), d: +fsrsClamp(fsrsInitDifficulty(G), 1, 10).toFixed(8) };
    const s = fsrsClamp(prev.s, FSRS_S_MIN, FSRS_S_MAX);
    const d = fsrsClamp(prev.d, 1, 10);
    const t = Math.max(0, Math.round(Number(elapsedDays) || 0));
    const r = fsrsForgettingCurve(t, s);
    let ns = fsrsNextRecallStability(d, s, r, G);
    if (G === 1) ns = +fsrsClamp(Math.min(s / Math.exp(FSRS6_W[17] * FSRS6_W[18]), fsrsNextForgetStability(d, s, r)), FSRS_S_MIN, FSRS_S_MAX).toFixed(8);
    if (t === 0) ns = fsrsNextShortTermStability(s, G);
    return { s: ns, d: fsrsNextDifficulty(d, G) };
  }
  function fsrsIntervalDays(s, retention) {
    const r = Number(retention);
    const req = (r > 0 && r <= 1) ? r : 0.9;
    const mod = (Math.pow(req, 1 / FSRS_DECAY) - 1) / FSRS_FACTOR;   // I(r,S)/S
    return Math.min(Math.max(1, Math.round(s * mod)), FSRS_MAX_INTERVAL);
  }

  /* ---------- 스케줄러 설정 (fx27_sched) — FSRS-6 기본 ON · 목표 기억률 0.90 · 섞어 풀기 ON ----------
     Gist 동기화(SYNC_EXACT)·JSON 백업에 함께 실린다. 없거나 깨진 값이면 기본값으로 동작. */
  const SCHED_KEY = "fx27_sched";
  const SCHED_DEFAULT = Object.freeze({ scheduler: "fsrs6", retention: 0.9, interleave: true });
  let schedPref = { scheduler: SCHED_DEFAULT.scheduler, retention: SCHED_DEFAULT.retention, interleave: SCHED_DEFAULT.interleave };
  function loadSchedPref() {
    const o = readJSON(SCHED_KEY);
    const p = { scheduler: SCHED_DEFAULT.scheduler, retention: SCHED_DEFAULT.retention, interleave: SCHED_DEFAULT.interleave };
    if (o && typeof o === "object") {
      if (o.scheduler === "sm2" || o.scheduler === "fsrs6") p.scheduler = o.scheduler;
      const r = Number(o.retention);
      if (r === 0.85 || r === 0.9 || r === 0.92) p.retention = r;
      if (typeof o.interleave === "boolean") p.interleave = o.interleave;
    }
    return p;
  }
  function saveSchedPref(patch) {
    schedPref = Object.assign({}, schedPref, patch || {});
    save(SCHED_KEY, schedPref);
  }
  function schedulerMode() { return schedPref.scheduler === "sm2" ? "sm2" : "fsrs6"; }
  function desiredRetention() { return schedPref.retention === 0.85 || schedPref.retention === 0.92 ? schedPref.retention : 0.9; }

  /* ---------- SM-2 기록 승계(최초 1회) ----------
     기존 카드의 nextReview·interval·ease·lapses·last·reps·missTags 는 전환만으로는 하나도 건드리지 않는다.
     그 카드를 처음 FSRS-6로 채점할 때만, 기존 interval·ease·lapses 에서 FSRS 상태(S·D)를 역산한다:
       · 신규(curIv<=0 또는 reps===0) → FSRS 초기 상태(S0·D0(G))
       · 학습한 카드(curIv>0) → S = clamp(curIv, 0.4, 90)
         D = clamp(9.5 - (ease-1.3)·(7/1.7) + min(lapses,4)·0.3, 1, 10)   (ease 1.3→9.5 · 2.5→~4.56 · 3.0→2.5) */
  function fsrsValidState(f) {
    return !!(f && typeof f === "object" && Number(f.s) > 0 && Number(f.d) >= 1 && Number(f.d) <= 10);
  }
  function fsrsDifficultyFromEase(ease, lapses) {
    const e = fsrsClamp(typeof ease === "number" ? ease : 2.5, 1.3, 3.0);
    const lp = Math.min(4, Math.max(0, Number(lapses) || 0));
    return +fsrsClamp(9.5 - (e - 1.3) * (7 / 1.7) + lp * 0.3, 1, 10).toFixed(8);
  }
  function fsrsFromLegacy(st) {
    if (!st) return null;
    const curIv = Number(st.interval) || 0;
    const reps = Number(st.reps) || 0;
    if (curIv <= 0 || reps === 0) return null;     // 신규 카드 → FSRS 초기 상태
    return { s: +fsrsClamp(curIv, 0.4, 90).toFixed(8), d: fsrsDifficultyFromEase(st.ease, st.lapses) };
  }
  function fsrsPrevState(st) {
    if (!st) return null;
    if (fsrsValidState(st.fsrs)) return { s: Number(st.fsrs.s), d: Number(st.fsrs.d) };
    return fsrsFromLegacy(st);
  }
  function fsrsElapsedDays(st, baseIso) {
    if (!st) return 0;
    const a = String(st.last || ""), b = String((st.fsrs && st.fsrs.last) || "");
    const ref = /^\d{4}-\d{2}-\d{2}$/.test(a) ? a : (/^\d{4}-\d{2}-\d{2}$/.test(b) ? b : "");
    if (ref) return Math.max(0, diffDays(baseIso, ref));   // st.last 로부터 base(오늘)까지, 최소 0(같은 날 복습)
    return Math.max(0, Number(st.interval) || 0);           // last 가 없는 옛 기록은 간격을 경과일로 본다
  }

  // 평가 버튼의 예상 일수와 저장될 실제 날짜를 같은 계산으로 맞춘다.
  function planNextReview(st, g, baseIso) {
    const base = baseIso || today();
    const nx = calcNextAnki(st, g);
    if (schedulerMode() === "fsrs6") {
      // ease 갱신 규칙은 SM-2 와 함께 두어, SM-2 로 되돌려도 이어서 쓸 수 있게 한다(토글 원복 가능).
      const ns = fsrsNextState(fsrsPrevState(st), fsrsElapsedDays(st, base), g + 1);
      const fstate = { s: ns.s, d: ns.d, last: base };
      if (g === 0) return { iso: addDays(base, 0), days: 0, ease: nx.ease, fsrs: fstate, rawDays: 0, shifted: false };
      const rawDays = fsrsIntervalDays(ns.s, desiredRetention());
      const days = balancedNextDays(rawDays, base);           // 부하 분산 — 동률이면 FSRS 추천 일수에 가까운 날 우선
      return { iso: addDays(base, days), days: days, ease: nx.ease, fsrs: fstate, rawDays: rawDays, shifted: days !== rawDays };
    }
    // SM-2 모드 — 기존 계산 그대로
    // '다시'(g=0)는 언제나 오늘 재학습(0일) — 분산하지 않는다.
    // '애매'(g=1)의 1일·2일(새 카드·curIv<=0 → 1일, curIv=1 → 2일)도 2026-12-30부터는
    // 1~3일·2~4일 범위에서 가장 한가한 날로 보낸다. 3일 이상은 기존 범위 그대로.
    if (g === 0 || !(nx.days >= 1)) return { iso: addDays(base, nx.days), days: nx.days, ease: nx.ease, shifted: false };
    const days = balancedNextDays(nx.days, base);
    return { iso: addDays(base, days), days: days, ease: nx.ease, shifted: days !== nx.days };
  }

  // 엔진 검증용 읽기 전용 훅 — 수식·파라미터를 그대로 내보인다(앱 로직은 이 객체를 쓰지 않는다).
  window.FX_FSRS = Object.freeze({
    VERSION: "FSRS-6", W: FSRS6_W, DECAY: FSRS_DECAY, FACTOR: FSRS_FACTOR, MAX_INTERVAL: FSRS_MAX_INTERVAL,
    forgettingCurve: fsrsForgettingCurve, initStability: fsrsInitStability, initDifficulty: fsrsInitDifficulty,
    nextDifficulty: fsrsNextDifficulty, nextRecallStability: fsrsNextRecallStability,
    nextForgetStability: fsrsNextForgetStability, nextShortTermStability: fsrsNextShortTermStability,
    nextState: fsrsNextState, intervalDays: fsrsIntervalDays, fromLegacy: fsrsFromLegacy,
    difficultyFromEase: fsrsDifficultyFromEase
  });

  /* ---------- 2026-12-12 몰림 1회 분산 ----------
     12-12에 카드가 몰려 있으면 12-12~12-14 합계가 고르도록 다시 나눈다.
     일반 암기카드(fx27_cards)와 빈칸 퀴즈 덱(fx27_cloze_cards)은 따로 저장되므로 각각 따로 나눈다.
     Gist를 직접 고칠 수 없는 기기(브라우저)에서도 같은 결과가 나오도록 앱이 스스로 보정한다.
     나뉜 뒤에는 다시 돌지 않는다 — 남은 12-12 물량이 지난번 결과와 같으면 건너뛴다(여러 번 실행해도 결과 동일). */
  const REBALANCE_KEY = "fx27_rebalance_20261212";               // 일반 암기카드 (v=20261210a에서 1회 실행)
  const REBALANCE_CLOZE_KEY = "fx27_rebalance_cloze_20261212";   // 빈칸 퀴즈 덱 — 기록을 따로 두어 일반 카드만 나눈 기기에서도 이번에 실행된다
  const PILE_DAYS = ["2026-12-12", "2026-12-13", "2026-12-14"];

  function rebalanceDeckPile1212(key, memMap, flagKey, minPile) {
    if (today() > PILE_DAYS[0]) return null;          // 지난 날짜는 건드리지 않는다
    const raw = readJSON(key);
    if (!raw || typeof raw !== "object") return null;
    const pile = Object.keys(raw).filter(id => raw[id] && raw[id].nextReview === PILE_DAYS[0]);
    if (pile.length < minPile) return null;            // 이미 나뉘었거나 몰림이 없다
    const prev = readJSON(flagKey);
    // 지난번에 나눈 뒤 12-12에 남긴 장수와 지금 몰린 장수가 같으면 이미 끝난 상태다.
    if (prev && prev.days && Number(prev.days[PILE_DAYS[0]]) === pile.length) return null;
    const load = {}, moved = {};
    load[PILE_DAYS[0]] = 0;
    PILE_DAYS.slice(1).forEach(d => {
      load[d] = Object.keys(raw).filter(id => raw[id] && raw[id].nextReview === d).length;
    });
    PILE_DAYS.forEach(d => { moved[d] = 0; });
    pile.sort().forEach(id => {
      let pick = PILE_DAYS[0];
      PILE_DAYS.forEach(d => { if (load[d] < load[pick]) pick = d; });
      const st = raw[id];
      const last = /^\d{4}-\d{2}-\d{2}$/.test(String(st.last || "")) ? String(st.last) : today();
      st.nextReview = pick;
      st.interval = Math.max(1, diffDays(pick, last));   // 이후 SM-2 계산과 어긋나지 않게
      load[pick] += 1;
      moved[pick] += 1;
      if (memMap && memMap[id]) { memMap[id].nextReview = st.nextReview; memMap[id].interval = st.interval; }
    });
    lsSet(key, JSON.stringify(raw));
    lsSet(flagKey, JSON.stringify({ at: Date.now(), total: pile.length, days: moved }));
    return { total: pile.length, days: moved };
  }

  // 일반 카드(20장 이상)와 빈칸 퀴즈(15장 이상)를 한 번에 점검한다.
  function rebalancePiles1212() {
    const out = [];
    const a = rebalanceDeckPile1212("fx27_cards", S.cards, REBALANCE_KEY, 20);
    if (a) out.push(Object.assign({ deck: "일반 카드" }, a));
    const b = rebalanceDeckPile1212("fx27_cloze_cards", S.clozeCards, REBALANCE_CLOZE_KEY, 15);
    if (b) out.push(Object.assign({ deck: "빈칸 퀴즈" }, b));
    return out.length ? out : null;
  }

  function rebalanceText(list, tail) {
    return "토요일(12/12)에 몰린 " + list.map(r => r.deck + " " + r.total + "장").join(" · ") +
      "을 12~14일로 고르게 " + (tail || "나눴습니다");
  }

  /* ---------- 2026-12-30 향후 2주치 몰림 1회 분산 (시간 순서 보존 순차 채우기) ----------
     12-30~1-12 14일 중 한 날에 일반 암기카드가 몰려 있으면(최대-최소 4장 이상, 최대 13장 이상)
     원래 복습일이 빠른(급한) 카드부터 시간 순서를 지켜, 앞 날부터 차례로 채운다.
     전체 N장을 앞 날부터 base+1장(앞 rem일)·base장(나머지)으로 정원을 정해 ids 앞쪽부터 그대로 꽂으므로
     카드는 원래 날짜보다 뒤로만 밀리고(앞 날로 당겨지지 않는다), 오늘 몫은 원래 오늘 카드가 먼저 채운다.
     미학습(null)과 1-13 이후 카드는 건드리지 않는다.
     나뉜 기기에는 flag(fx27_rebalance_20261230b)를 남겨 다시 돌지 않고,
     다른 기기에서 이미 나눠 올린 데이터(max-min < 4)도 건드리지 않는다.
     2026-12-30a 라운드 로빈이 남긴 옛 flag(fx27_rebalance_20261230)는 syncNow()에서
     Gist 원본을 다시 받아와 이 방식으로 고쳐 올리는 데 쓴다. */
  const REBALANCE_2W_KEY = "fx27_rebalance_20261230b";
  const REBALANCE_2W_KEY_OLD = "fx27_rebalance_20261230";   // 12-30a 라운드 로빈 기록(복구 판별용)
  const REBALANCE_2W_START = "2026-12-30";
  const REBALANCE_2W_DAYS = 14;
  const REBALANCE_2W_UNTIL = "2027-01-02";      // 이 날까지만 실행한다

  function rebalanceTwoWeeks1230(opts) {
    if (today() > REBALANCE_2W_UNTIL) return null;          // 지난 뒤에는 건드리지 않는다
    if (lsGet(REBALANCE_2W_KEY) && !(opts && opts.ignoreFlag)) return null;   // 이 기기에서는 이미 한 번 나눴다
    const raw = readJSON("fx27_cards");
    if (!raw || typeof raw !== "object") return null;
    const dates = [];
    for (let i = 0; i < REBALANCE_2W_DAYS; i++) dates.push(addDays(REBALANCE_2W_START, i));
    const inWin = {};
    dates.forEach(d => { inWin[d] = 0; });
    const ids = Object.keys(raw).filter(id => raw[id] && inWin.hasOwnProperty(String(raw[id].nextReview || "")));
    if (!ids.length) return null;
    ids.forEach(id => { inWin[raw[id].nextReview]++; });
    const counts = dates.map(d => inWin[d]);
    const mx = Math.max.apply(null, counts), mn = Math.min.apply(null, counts);
    // 이미 고르게 나뉜 상태(다른 기기에서 나눠 pushGist한 데이터를 받아 온 경우 등)는 다시 섞지 않는다.
    if (mx - mn < 4 || mx < 13) return null;

    // 원래 nextReview가 오름차순, 같으면 id 오름차순 — 급한 카드가 앞쪽 날에 간다.
    ids.sort((a, b) => {
      const ra = raw[a].nextReview, rb = raw[b].nextReview;
      if (ra !== rb) return ra < rb ? -1 : 1;
      return a < b ? -1 : a > b ? 1 : 0;
    });
    // 시간 순서 보존 순차 채우기: 앞 날부터 정원(base+1장, 모자란 날은 base장)만큼 ids 앞쪽부터 차례로 꽂는다.
    const base = Math.floor(ids.length / REBALANCE_2W_DAYS), rem = ids.length % REBALANCE_2W_DAYS;
    const moved = {};
    dates.forEach(d => { moved[d] = 0; });
    let cur = 0;
    for (let i = 0; i < dates.length && cur < ids.length; i++) {
      const pick = dates[i];
      const cap = base + (i < rem ? 1 : 0);
      for (let k = 0; k < cap && cur < ids.length; k++, cur++) {
        const id = ids[cur];
        const st = raw[id];
        const last = /^\d{4}-\d{2}-\d{2}$/.test(String(st.last || "")) ? String(st.last) : today();
        st.nextReview = pick;
        st.interval = Math.max(1, diffDays(pick, last));   // 이후 SM-2 계산과 어긋나지 않게
        moved[pick] += 1;
        if (S.cards && S.cards[id]) { S.cards[id].nextReview = st.nextReview; S.cards[id].interval = st.interval; }
      }
    }
    lsSet("fx27_cards", JSON.stringify(raw));
    lsSet(REBALANCE_2W_KEY, JSON.stringify({ at: Date.now(), total: ids.length, days: moved }));
    try { localStorage.removeItem(REBALANCE_2W_KEY_OLD); } catch (e) { }
    return { total: ids.length, days: moved };
  }

  function rebalance2wText(r) {
    const ns = Object.keys(r.days).map(k => r.days[k]);
    const mn = Math.min.apply(null, ns), mx = Math.max.apply(null, ns);
    const per = mn === mx ? (mn + "장") : (mn + "~" + mx + "장");
    return "2주치 복습 " + r.total + "장을 하루 " + per + "으로 고르게 나눴습니다";
  }

  /* ---------- 2026-12-30f 섞어 풀기(인터리빙) ----------
     '오늘 복습'·'전체'·'오늘 흔들림'·'취약(거머리)'처럼 여러 설비가 섞인 덱에서
     같은 설비(c.code) 카드가 연달아 나오지 않도록 섞는다.
     · 날짜 문자열을 시드로 한 결정론적 설비 순서 → 새로고침·채점 뒤에도 순서가 안정적이다.
     · 매 단계 '직전과 다른 설비' 중 남은 장수가 가장 많은 설비를 고른다(동률이면 날짜 시드 순위).
       같은 설비가 이어지는 쌍이 가능한 한 가장 적다.
     · 단일 설비 탭(NFTC 605 등)·숫자 탭·토글 OFF 에서는 기존 순서를 그대로 둔다. */
  function interleaveEligible(filter) {
    const f = filter || cardFilter;
    return f === "today" || f === "today-miss" || f === "all" || f === "leech";
  }
  function interleaveActive() { return !!schedPref.interleave && interleaveEligible(cardFilter); }
  function seededOrder(arr, seedStr) {
    // xmur3 해시 + mulberry32 PRNG — 같은 날짜 시드면 항상 같은 순서
    let h = 1779033703 ^ seedStr.length;
    for (let i = 0; i < seedStr.length; i++) {
      h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    let a = h >>> 0;
    const rnd = function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }
  function interleaveDeck(arr) {
    if (!arr || arr.length < 3) return arr;
    const groups = {}, codes = [], remain = {};
    arr.forEach(c => {
      const k = String(c.code);
      if (!groups[k]) { groups[k] = []; codes.push(k); }
      groups[k].push(c);
    });
    if (codes.length < 2) return arr;                 // 단일 설비 — 기존 순서 유지
    const rank = {};
    seededOrder(codes, "fx27-interleave-" + today() + ":" + (cardFilter || "")).forEach((k, i) => { rank[k] = i; });
    const pos = {};
    codes.forEach(k => { pos[k] = 0; remain[k] = groups[k].length; });
    const out = [];
    let last = "";
    while (out.length < arr.length) {
      let pick = "";
      codes.forEach(k => {
        if (remain[k] <= 0 || k === last) return;
        if (!pick || remain[k] > remain[pick] || (remain[k] === remain[pick] && rank[k] < rank[pick])) pick = k;
      });
      if (!pick) {
        // 남은 설비가 직전 설비뿐이면(불가피한 연속) 그 설비를 이어 낸다.
        codes.forEach(k => { if (remain[k] > 0 && (!pick || rank[k] < rank[pick])) pick = k; });
      }
      out.push(groups[pick][pos[pick]++]);
      remain[pick]--;
      last = pick;
    }
    return out;
  }

  function cardDeckBase(filter) {
    const f = filter || cardFilter;
    const missSet = Object.create(null);
    if (f === "today-miss") todayMissedCardIds().forEach(id => { missSet[id] = true; });
    const arr = CARDS.filter(c => {
      if (f === "all" || f === "today") return true;
      if (f === "today-miss") return missSet[c.id] === true;
      if (f === "num") return c.kind === "num";
      if (f === "leech") return isLeech(activeCardMap()[c.id]);
      return c.code === f;
    });
    // 실수 유형 필터는 탭 위에 한 겹 더 — 걸려 있으면 그 유형이 붙은 카드만 남긴다.
    if (!missTagFilter) return arr;
    return arr.filter(c => missTagsOf(c.id).indexOf(missTagFilter) >= 0);
  }

  function cardDeck() {
    const m = activeCardMap();
    const rq = activeRelearnQueue();
    const missMode = cardFilter === "today-miss";
    let arr = cardDeckBase(cardFilter);
    // 오늘 흔들린 카드는 오늘 이미 채점해 nextReview가 미래로 잡혀 있으므로 대기 여부와 무관하게 모두 낸다.
    if (!missMode && (cardFilter === "today" || !showFutureCards)) {
      arr = arr.filter(c => cardDue(c, m));
    }
    arr = arr.slice().sort((a, b) => {
      const sa = m[a.id];
      const sb = m[b.id];
      if (missMode) {
        const qa = missSeverity(a.id);
        const qb = missSeverity(b.id);
        return qa - qb;
      }
      const ra = sa && sa.relearn ? 1 : 0;
      const rb = sb && sb.relearn ? 1 : 0;
      if (ra !== rb) return ra - rb;   // 당일 재학습 카드는 뒤로
      if (ra === 1 && rb === 1) {
        const qa = rq.indexOf(a.id);
        const qb = rq.indexOf(b.id);
        if (qa !== qb) return qa - qb;
      }
      if (cardFilter === "today") {
        const ka = sa && sa.nextReview ? sa.nextReview : today();
        const kb = sb && sb.nextReview ? sb.nextReview : today();
        return ka < kb ? -1 : ka > kb ? 1 : 0;
      }
      return 0;
    });
    if (interleaveActive()) {
      // 당일 재학습(relearn) 카드는 기존처럼 뒤에 두고, 나머지를 설비 섞어 풀기로 인터리빙한다.
      const head = [], tail = [];
      arr.forEach(c => { const s = m[c.id]; if (s && s.relearn) tail.push(c); else head.push(c); });
      arr = interleaveDeck(head).concat(tail);
    }
    return arr;
  }

  function hiddenFutureCount(filter) {
    const base = cardDeckBase(filter);
    return base.filter(c => !cardDue(c)).length;
  }

  /* ---------- 2026-12-18 향후 5일 복습 예정 한 줄 ----------
     '내일 몇 장인가'를 묻던 자리를 화면에 그대로 얹는다 — 차트·카드 박스 없이 한 줄만.
     일반 암기카드(CARDS · S.cards)만 센다(빈칸 퀴즈 덱은 섞지 않는다).
     그 날짜의 nextReview가 정확히 그 날인 카드만 세고, 오늘 도래·밀린 카드는 넣지 않는다.
     저장 키를 만들지 않고, 채점·초기화로 nextReview가 바뀌면 syncCardTabs()가 이 줄을 다시 칠한다. */
  function upcomingCardDays(n) {
    const dates = [];
    for (let i = 1; i <= n; i++) dates.push(addDays(today(), i));
    const cnt = {};
    dates.forEach(d => { cnt[d] = 0; });
    CARDS.forEach(c => {
      const st = S.cards[c.id];
      if (!st || !st.nextReview) return;
      if (Object.prototype.hasOwnProperty.call(cnt, st.nextReview)) cnt[st.nextReview]++;
    });
    return dates.map((d, i) => {
      const p = d.split("-").map(Number);
      const wd = WD[new Date(p[0], p[1] - 1, p[2]).getDay()];
      return {
        iso: d,
        day: i === 0 ? "내일" : i === 1 ? "모레" : null,
        md: md(d),
        wd: wd,
        n: cnt[d]
      };
    });
  }

  function upcomingCardsHtml() {
    const rows = upcomingCardDays(5);
    const total = rows.reduce((a, r) => a + r.n, 0);
    const items = rows.map(r => {
      const head = r.day
        ? r.day + '<span class="up-d">(' + r.md + ')</span>'
        : r.md + '(' + r.wd + ')';
      return '<span class="up-i">' + head + ' <b>' + r.n + '</b>장</span>';
    });
    return '<span class="up-k">복습 예정</span>' +
      '<span class="up-list">' + items.join('<span class="up-sep">·</span>') + '</span>' +
      (total ? '' : '<span class="up-none">향후 5일은 비어 있습니다</span>');
  }

  function upcomingCardsLine() {
    return '<div class="upcoming" id="upcomingLine" aria-label="향후 5일 암기카드 복습 예정">' + upcomingCardsHtml() + '</div>';
  }

  function paintUpcomingLine() {
    const el = $("#upcomingLine");
    if (el) el.innerHTML = upcomingCardsHtml();
  }

  /* ---------- 대시보드 배너 ---------- */
  function reviewBanner() {
    const rv = reviewCodes();
    const due = dueCards();
    const newN = due.filter(c => { const s = S.cards[c.id]; return !s || !s.reps; }).length;
    const hot = (due.length + rv.length) > 0;
    const topics = nftcDoneTopics();
    const pct = Math.round(topics / TOTAL_TOPICS * 100);
    const unitTxt = rv.length
      ? "카드 복습 도래 " + rv.length + "개 단원 — " + rv.slice(0, 3).map(x => x.code).join(" · ") + (rv.length > 3 ? " 외" : "")
      : "오늘 도래한 카드 복습 없음";
    return '<button class="revbanner' + (hot ? " hot" : "") + '" type="button" data-act="go-cards-today">' +
      '<span class="rb-l"><span class="rb-k">오늘 복습</span><span class="rb-v">' + due.length + '<small>장</small></span></span>' +
      '<span class="rb-m">' +
        '<b>암기카드 ' + due.length + '장' + (newN ? ' <span class="rb-new">새 카드 ' + newN + '</span>' : '') + '</b>' +
        '<span>' + esc(unitTxt) + '</span>' +
        '<span class="rb-s">' + (cardsTodayCount() ? '오늘 ' + cardsTodayCount() + '장 처리함 · ' : '') + '1회독 ' + nftcDoneItems() + '/34 · 주제 ' + topics + '/179 (' + pct + '%) · 1·3·7·14일 망각곡선' + '</span>' +
      '</span>' +
      '<span class="rb-go">복습 시작 →</span>' +
      '</button>';
  }

  /* ---------- 암기카드 화면 ---------- */
  function cardTabCount(f) {
    const base = cardDeckBase(f);
    if (f === "today-miss") return base.length;          // 남은 저녁 재확인 장수 그대로
    if (f === "today" || !showFutureCards) return base.filter(c => cardDue(c)).length;   // filter 가 인덱스를 map 으로 넘기지 않게
    return base.length;
  }

  function syncCardTabs() {
    $$("#cardTabs .tab").forEach(b => {
      const f = b.getAttribute("data-filter");
      b.classList.toggle("on", f === cardFilter);
      const cnt = b.querySelector("b");
      if (cnt) cnt.textContent = cardTabCount(f);
    });
    const futBtn = $("#futureCardsBtn");
    if (futBtn) {
      const hid = hiddenFutureCount(cardFilter);
      futBtn.classList.toggle("on", showFutureCards);
      futBtn.setAttribute("aria-pressed", showFutureCards ? "true" : "false");
      futBtn.style.display = (cardFilter === "today" || cardFilter === "today-miss") ? "none" : "";
      futBtn.innerHTML = showFutureCards
        ? '대기 카드 숨기기 (' + hid + '장)'
        : '대기 카드 포함 보기 (' + hid + '장)';
    }
    const clozeBtn = $("#clozeModeBtn");
    if (clozeBtn) {
      clozeBtn.classList.toggle("on", clozeMode);
      clozeBtn.setAttribute("aria-pressed", clozeMode ? "true" : "false");
      clozeBtn.textContent = clozeMode ? "✏️ 빈칸 퀴즈 ON" : "✏️ 빈칸 퀴즈";
    }
    paintUpcomingLine();   // 채점·초기화로 nextReview가 바뀌면 향후 5일 숫자도 바로 갱신
  }

  /* ---------- 2026-12-30f 복습 스케줄러 · 섞어 풀기 미니 설정 바 ----------
     스케줄러: FSRS-6(기본) / SM-2 즉시 전환 — 버튼 예상 일수가 바로 다시 계산된다.
     목표 기억률: 85% / 90%(기본) / 92% — FSRS-6 모드에서만 반영. 최대 간격 90일 표시. */
  function schedBar() {
    const mode = schedulerMode();
    const ret = desiredRetention();
    const fsrsOn = mode === "fsrs6";
    const chip = (act, attr, val, label, on, title, disabled) =>
      '<button class="sbc' + (on ? " on" : "") + '" type="button" data-act="' + act + '" ' + attr + '="' + val + '" aria-pressed="' + (on ? "true" : "false") + '"' +
      (title ? ' title="' + esc(title) + '"' : '') + (disabled ? ' disabled' : '') + '>' + label + '</button>';
    return '<div class="schedbar" id="schedBar" role="group" aria-label="복습 스케줄러 설정">' +
      '<span class="sb-g"><span class="sb-l">스케줄러</span>' +
        chip("sched-set", "data-sched", "fsrs6", "FSRS-6", fsrsOn, "FSRS-6 공식 엔진 — 안정성(S)·난이도(D)와 망각곡선으로 간격을 정합니다(기본)") +
        chip("sched-set", "data-sched", "sm2", "SM-2", !fsrsOn, "기존 Anki식 SM-2 간격") +
      '</span>' +
      '<span class="sb-g"><span class="sb-l">목표 기억률</span>' +
        [0.85, 0.9, 0.92].map(r => {
          const on = !fsrsOn ? false : Math.abs(ret - r) < 1e-9;
          return '<button class="sbc' + (on ? " on" : "") + (fsrsOn ? "" : " dim") + '" type="button" data-act="sched-ret" data-ret="' + r + '" aria-pressed="' + (on ? "true" : "false") + '"' +
            ' title="원하는 기억률 — 높을수록 간격이 짧아집니다"' + (fsrsOn ? "" : " disabled") + '>' + Math.round(r * 100) + '%</button>';
        }).join('') +
      '</span>' +
      '<span class="sb-max">최대 간격 <b>' + FSRS_MAX_INTERVAL + '일</b></span>' +
      '<span class="spacer" style="flex:1"></span>' +
      '<button class="sbc sb-mix' + (schedPref.interleave ? " on" : "") + '" id="interleaveBtn" type="button" data-act="toggle-interleave" aria-pressed="' + (schedPref.interleave ? "true" : "false") + '"' +
        ' title="같은 설비 카드가 연달아 나오지 않게 섞어 풉니다(' + (interleaveEligible(cardFilter) ? '이 탭 적용' : '단일 설비·숫자 탭에서는 기존 순서 유지') + ')">🔀 섞어 풀기 ' + (schedPref.interleave ? "ON" : "OFF") + '</button>' +
      '</div>';
  }
  function refreshSchedBar() {
    const el = $("#schedBar");
    if (el) el.outerHTML = schedBar();
  }

  function renderCards() {
    const tabBtn = (f, label) => '<button class="tab' + (cardFilter === f ? " on" : "") + '" type="button" data-act="card-filter" data-filter="' + f + '">' + label + ' <b>' + cardTabCount(f) + '</b></button>';
    const missN = cardTabCount("today-miss");
    const missTab = '<button class="tab miss' + (cardFilter === "today-miss" ? " on" : "") + (missN ? " hot" : "") + '" type="button" data-act="card-filter" data-filter="today-miss" title="오늘 모름·어려움으로 채점한 카드 — 저녁 10분 재확인">🌙 오늘 흔들림 <b>' + missN + '</b></button>';
    const hid = hiddenFutureCount(cardFilter);

    let h = "";
    h += '<div class="toolbar"><div class="tabs" id="cardTabs">' +
      tabBtn("today", "오늘 복습") +
      missTab +
      tabBtn("all", "전체") +
      tabBtn("102", "NFTC 102") +
      tabBtn("103", "NFTC 103") +
      tabBtn("203", "NFTC 203") +
      tabBtn("501", "NFTC 501") +
      tabBtn("501A", "NFTC 501A") +
      tabBtn("106", "NFTC 106") +
      tabBtn("107", "NFTC 107") +
      tabBtn("107A", "NFTC 107A") +
      tabBtn("103A", "NFTC 103A") +
      tabBtn("103B", "NFTC 103B") +
      tabBtn("101", "NFTC 101") +
      tabBtn("104", "NFTC 104") +
      tabBtn("104A", "NFTC 104A") +
      tabBtn("105", "NFTC 105") +
      tabBtn("108", "NFTC 108") +
      tabBtn("109", "NFTC 109") +
      tabBtn("110", "NFTC 110") +
      tabBtn("201", "NFTC 201") +
      tabBtn("202", "NFTC 202") +
      tabBtn("204", "NFTC 204") +
      tabBtn("205", "NFTC 205") +
      tabBtn("206", "NFTC 206") +
      tabBtn("301", "NFTC 301") +
      tabBtn("303", "NFTC 303") +
      tabBtn("401", "NFTC 401") +
      tabBtn("502", "NFTC 502") +
      tabBtn("503", "NFTC 503") +
      tabBtn("504", "NFTC 504") +
      tabBtn("505", "NFTC 505") +
      tabBtn("602", "NFTC 602") +
      tabBtn("603", "NFTC 603") +
      tabBtn("604", "NFTC 604") +
      tabBtn("605", "NFTC 605") +
      tabBtn("607", "NFTC 607") +
      tabBtn("num", "숫자·계산") +
      tabBtn("leech", "취약(거머리)") +
      '</div><span class="spacer" style="flex:1"></span>' +
      '<button class="btn' + (clozeMode ? " on" : "") + '" id="clozeModeBtn" type="button" data-act="toggle-cloze-mode" aria-pressed="' + (clozeMode ? "true" : "false") + '">' +
      (clozeMode ? '✏️ 빈칸 퀴즈 ON' : '✏️ 빈칸 퀴즈') + '</button>' +
      '<button class="btn' + (showFutureCards ? " on" : "") + '" id="futureCardsBtn" type="button" data-act="toggle-future-cards" aria-pressed="' + (showFutureCards ? "true" : "false") + '"' + ((cardFilter === "today" || cardFilter === "today-miss") ? ' style="display:none"' : '') + '>' +
      (showFutureCards ? '대기 카드 숨기기 (' + hid + '장)' : '대기 카드 포함 보기 (' + hid + '장)') + '</button>' +
      '<span class="xs muted kbonly">Space 단계 넘기기 · 1~4 난이도 · ←→ 카드 이동</span></div>';
    h += schedBar();
    h += '<div class="deckbar"><div class="db-l"><b id="deckCount">–</b><span id="deckSub">–</span></div>' +
      '<div class="db-track"><i id="deckBar"></i></div>' +
      '<div class="db-r" id="deckToday">–</div></div>';

    h += upcomingCardsLine();

    h += '<div id="missFilterSlot">' + missTagFilterBar() + '</div>';

    h += '<div id="cardStage" class="cstage"></div>';
    h += notifySection();

    h += '<div class="sec"><div class="sec-head"><h2>카드 목록</h2><span class="sub">누르면 그 카드로 이동합니다</span><span class="spacer"></span><span class="xs muted">두문자 · 정본 조문 · 다음 복습일</span></div>' +
      '<div class="clist" id="deckList"></div></div>';

    $("#view-cards").innerHTML = h;
    paintStage();
  }

  function paintDeckMeta(deck) {
    const n = deck.length;
    const seen = deck.filter(c => { const s = activeCardMap()[c.id]; return s && s.reps > 0; }).length;
    const el = $("#deckCount");
    if (el) el.textContent = "이 덱 " + n + "장";
    const sub = $("#deckSub");
    if (sub) sub.textContent = cardFilter === "today-miss"
      ? "저녁 10분 재확인 — 이 탭에서 '좋음' 이상을 누르면 목록에서 빠집니다"
      : "훑은 카드 " + seen + "/" + n + " · 전체 " + cardsSeen() + "/" + CARDS.length;
    const bar = $("#deckBar");
    if (bar) bar.style.width = (n ? Math.round(seen / n * 100) : 0) + "%";
    const td = $("#deckToday");
    if (td) td.textContent = "오늘 " + cardsTodayCount() + "장 완료";
  }

  function splitClauseBlocks(html) {
    const blocks = [];
    const re = /<div\s+class="cloze-tblwrap"[\s\S]*?<\/div>|<p(?:\s+[^>]*)?>[\s\S]*?<\/p>/gi;
    let last = 0, m;
    while ((m = re.exec(String(html || ""))) !== null) {
      if (m.index > last) {
        const gap = html.slice(last, m.index).trim();
        if (gap) blocks.push({ html: gap, isP: false, isHead: false, isNumbered: false });
      }
      const chunk = m[0];
      const isP = /^<p[\s>]/i.test(chunk);
      const isHead = /^<p\s+class="cl"/i.test(chunk);
      const plain = chunk.replace(/<[^>]+>/g, "").trim();
      const isNumbered = /^(?:첫째|둘째|셋째|넷째|다섯째|여섯째|일곱째|여덟째|아홉째|열째)[,\s]|^(?:\d+\.|[가-하]\.|[①-⑩])/.test(plain);
      blocks.push({ html: chunk, isP: isP, isHead: isHead, isNumbered: isNumbered, plain: plain });
      last = re.lastIndex;
    }
    if (last < String(html || "").length) {
      const tail = html.slice(last).trim();
      if (tail) blocks.push({ html: tail, isP: false, isHead: false, isNumbered: false });
    }
    const hasNumbered = blocks.some(b => b.isNumbered);
    let itemIdx = 0;
    blocks.forEach((b, i) => {
      if (b.isHead || !b.isP) { b.itemIdx = -1; return; }
      if (hasNumbered) {
        b.itemIdx = b.isNumbered ? itemIdx++ : -1;
      } else {
        const isIntro = i === 0 && /(?:기준에\s*따라|다음\s*각\s*호|다음\s*표와|설치할\s*것\.)$/.test(b.plain || "");
        b.itemIdx = isIntro ? -1 : itemIdx++;
      }
    });
    return { blocks: blocks, total: itemIdx };
  }

  function countTargetItems(c) {
    if (!c || !c.body || c.kind === "num") return 0;
    return splitClauseBlocks(c.body).total;
  }

  function renderMarkableBody(c, st) {
    const parsed = splitClauseBlocks(c.body);
    if (!parsed.blocks.length) return c.body;
    const weakSet = {};
    (st && Array.isArray(st.weakItems) ? st.weakItems : []).forEach(i => { weakSet[i] = true; });
    return parsed.blocks.map(b => {
      if (b.itemIdx < 0) return b.html;
      const isWeak = !!weakSet[b.itemIdx];
      return '<div class="citem' + (isWeak ? ' weak' : '') + '">' +
        '<div class="citem-body">' + b.html + '</div>' +
        '<button class="cweak-btn' + (isWeak ? ' on' : '') + '" type="button" data-act="toggle-weak-item" data-id="' + esc(c.id) + '" data-idx="' + b.itemIdx + '" title="이 항만 약점 표시" aria-pressed="' + (isWeak ? 'true' : 'false') + '">!</button>' +
        '</div>';
    }).join("");
  }

  function toggleWeakItem(id, idx) {
    if (!id || !Number.isFinite(idx)) return;
    const st = S.cards[id] || { nextReview: null, interval: 0, reps: 0, last: null, grade: null, ease: 2.5, lapses: 0, relearn: false };
    const arr = Array.isArray(st.weakItems) ? st.weakItems.slice() : [];
    const pos = arr.indexOf(idx);
    if (pos >= 0) arr.splice(pos, 1);
    else arr.push(idx);
    arr.sort((a, b) => a - b);
    st.weakItems = arr;
    S.cards[id] = st;
    save("fx27_cards", S.cards);
    paintStage();
  }

  /* ---------- 2026-12-17 ②단계 숫자·뼈대 힌트 ----------
     카드 정본(body)을 항목·줄(블록)로 나눠, 각 블록에서 숫자·단위·등급·예외 키워드만
     자동으로 뽑아 "1) 25㎡ · 1단위 · K급 / 2) 50㎡ · 600V · 750V" 처럼 압축한다.
     정본 문장 전체는 보여 주지 않는다 — 숫자·단위·예외 단서만 짚어 주는 힌트다. */
  const SKEL_NUM_RE = /\d[\d,]*(?:\.\d+)?\s*(?:㎡|m2|㎥|m3|제곱미터|세제곱미터|mm|cm|km|m|L|ℓ|리터|kg|MPa|kPa|Pa|kV|V|mA|A|kW|W|%|퍼센트|℃|시간|개월|분|초|일|년|층|단위|배|회)(?:\s*(?:이하|이상|미만|초과))?(?:\s*(?:은|는)?\s*\d+\s*개)?/g;
  const SKEL_GRADE_RE = /[A-Za-z]급/g;
  const SKEL_EX_RE = /그러하지\s*아니하다|다만|제외한다|제외|예외|한정|할\s*수\s*있다/g;
  function skelPlain(html) {
    return String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  function skelTokensOf(plain) {
    const found = [];
    const pushAll = function (re) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(plain)) !== null) {
        let t = String(m[0]).replace(/\s+/g, " ").trim();
        // 「10㎡ 이하는 1개」 → 「10㎡ 이하 1개」처럼 조사는 떼어 낸다.
        t = t.replace(/(이하|이상|미만|초과)(은|는)\s*/g, "$1 ").trim();
        if (t) found.push({ i: m.index, t: t });
      }
    };
    pushAll(SKEL_NUM_RE);
    pushAll(SKEL_GRADE_RE);
    pushAll(SKEL_EX_RE);
    found.sort(function (a, b) { return a.i - b.i || a.t.length - b.t.length; });
    const out = [], seen = {};
    found.forEach(function (o) {
      const k = o.t.replace(/\s+/g, "");
      if (seen[k]) return;
      seen[k] = 1;
      out.push(o.t);
    });
    return out;
  }
  function cardSkeletonHints(c) {
    if (!c || !c.body) return [];
    const parsed = splitClauseBlocks(c.body);
    const blocks = [];
    (parsed.blocks || []).forEach(function (b) {
      const plain = skelPlain(b.plain != null ? b.plain : b.html);
      if (plain) blocks.push(plain);
    });
    if (!blocks.length) {
      const plain = skelPlain(c.body);
      if (plain) blocks.push(plain);
    }
    const numLines = [], exLines = [];
    blocks.forEach(function (plain) {
      const toks = skelTokensOf(plain);
      if (!toks.length) return;
      const numToks = toks.filter(function (t) { return /\d/.test(t) || /[A-Za-z]급/.test(t); });
      if (numToks.length) numLines.push(numToks.slice(0, 4));
      else {
        // '다만'만 홀로 남는 항목은 뼈대가 아닌 군더더기라 뺀다.
        const exToks = toks.filter(function (t) { return t !== "다만"; });
        if (exToks.length) exLines.push(exToks.slice(0, 4));
      }
    });
    // 숫자·등급 토큰이 있는 항목을 먼저 보여 주고, 그런 항목이 없을 때만 예외 키워드만 있는 항목을 쓴다.
    return numLines.length ? numLines : exLines;
  }
  function cardSkelHintHtml(c) {
    const lines = cardSkeletonHints(c);
    if (!lines.length) return '<span class="skel-none">숫자·수치 뼈대가 없는 조문입니다 — 두문자와 핵심 용어로 외우세요.</span>';
    return lines.slice(0, 8).map(function (toks, i) {
      return '<span class="skel-item"><b>' + (i + 1) + ')</b> ' + esc(toks.join(" · ")) + '</span>';
    }).join('<span class="skel-sep" aria-hidden="true"> / </span>') +
      (lines.length > 8 ? '<span class="skel-sep"> …</span>' : '');
  }
  /* 이 카드에 대응하는 소방링고 레슨(수작업 우선, 없으면 자동 생성). 숫자·계산 카드는 레슨이 없다. */
  function cardDrillLesson(c) {
    if (!c || !c.body || !c.title || !c.q) return null;
    if (/^(num-|ta-|ins-)/.test(c.id)) return null;
    return drillLessonForCard(c);
  }
  function cardDrillChipHtml(c) {
    const lesson = cardDrillLesson(c);
    if (!lesson) return "";
    return '<button class="btn cd-drill chip" type="button" data-act="card-to-drill" data-id="' + esc(c.id) + '" title="이 조문을 소방링고 3단계(워밍업 → 핵심어 빈칸 → 어구 블록)로 먼저 익힙니다">🦉 이 조문 링고로 먼저 익히기</button>';
  }
  function cardDrillBtnHtml(c) {
    const lesson = cardDrillLesson(c);
    if (!lesson) return "";
    return '<div class="card-drill-row"><button class="btn cd-drill" type="button" data-act="card-to-drill" data-id="' + esc(c.id) + '" title="이 조문을 소방링고 3단계(워밍업 → 핵심어 빈칸 → 어구 블록)로 먼저 익힙니다">🦉 이 조문 링고로 먼저 익히기</button></div>';
  }
  /* 2026-12-20 문제(q) 끝에 붙던 항목·포함 내용 힌트는 cards.js 의 qHint 로 옮겼다.
     두문자(c.hint)와 별개 필드다 — qHint 가 있는 카드에만 💡 힌트 보기 토글을 붙인다.
     2026-12-20c: 힌트 보기 버튼은 백지 인출 툴바(🎤 말로 입력 · 🧹 지우기)와 같은 한 줄에 두고,
     펼친 패널만 툴바 바로 아래(메모칸 위)에 연다 — 접혀 있을 때 세로 높이를 늘리지 않는다. */
  function cardQHintBtnHtml(c) {
    if (!c || !c.qHint) return "";
    return '<button class="qhint-toggle' + (cardQHintOpen ? ' on' : '') + '" id="cardQHintBtn" type="button" data-act="card-qhint-toggle" aria-expanded="' + (cardQHintOpen ? 'true' : 'false') + '" aria-controls="cardQHintPanel">' + (cardQHintOpen ? '💡 힌트 숨기기' : '💡 힌트 보기') + '</button>';
  }
  function cardQHintPanelHtml(c) {
    if (!c || !c.qHint) return "";
    return '<div class="qhint-panel" id="cardQHintPanel" role="note"' + (cardQHintOpen ? '' : ' hidden') + '>💡 힌트: ' + esc(c.qHint) + '</div>';
  }
  function cardQHintHtml(c) {
    // 툴바 한 줄이 없는 빈칸(cloze) 모드 카드용 — 버튼과 패널을 한 묶음으로.
    if (!c || !c.qHint) return "";
    return '<div class="qhint" id="cardQHint">' + cardQHintBtnHtml(c) + cardQHintPanelHtml(c) + '</div>';
  }
  function toggleCardQHint() {
    if (!$("#cardQHintBtn")) return;
    cardQHintOpen = !cardQHintOpen;
    paintStage();
  }
  /* 2026-12-28d NFTC 602 그림 2.2.1.5 결선도 — cards.js 에서 diagram: "nftc602" 를 단 카드만
     ③ 정본 조문(정답 공개) 단계에서 인라인 SVG 2장(전용·공용 전력용변압기)을 보여 준다.
     ① 문제·② 두문자·빈칸 퀴즈에서는 도면이 정답 스포일러가 되므로 그리지 않는다.
     문자열은 전부 정적 SVG — 카드 데이터·사용자 입력을 넣지 않는다. */
  const NFTC602_DIAGRAM_HTML =
    '<div class="diagram-wrap" role="group" aria-label="NFTC 602 그림 2.2.1.5 고압 또는 특별고압 수전의 전기회로 결선도">' +
      '<div class="diagram-legend"><span class="lg-fire"><i></i>소방회로 (소방부하)</span><span class="lg-norm"><i></i>일반회로 (일반부하)</span></div>' +
      '<div class="diagram-grid">' +
        '<figure class="diagram-card">' +
          '<figcaption class="dg-title"><b>1.</b> 전용의 전력용변압기에서 소방부하에 전원을 공급하는 경우</figcaption>' +
          '<svg class="dg-svg" viewBox="0 0 470 320" role="img" aria-label="전용 변압기 결선도 — 인입구 배선, CB10(또는 PF10), 소방 가지 CB11(또는 PF11)-Tr1-CB21(또는 F21)-소방부하, 일반 가지 CB12(또는 PF12)-Tr2-CB22(또는 F22)-일반부하">' +
            '<circle class="dg-open" cx="225" cy="16" r="5"/>' +
            '<line class="dg-line" x1="225" y1="21" x2="225" y2="36"/>' +
            '<text class="dg-sub" x="238" y="21">인입구 배선</text>' +
            '<rect class="dg-box" x="201" y="36" width="48" height="40" rx="5"/>' +
            '<circle class="dg-coil" cx="225" cy="48" r="6"/>' +
            '<circle class="dg-coil" cx="225" cy="64" r="6"/>' +
            '<text x="257" y="61">CB10(또는 PF10)</text>' +
            '<path class="dg-line" d="M225 76 V94 M120 94 H330 M120 94 V106 M330 94 V106"/>' +
            '<g class="dg-fire">' +
              '<rect class="dg-box" x="96" y="106" width="48" height="40" rx="5"/>' +
              '<circle class="dg-coil" cx="120" cy="118" r="6"/>' +
              '<circle class="dg-coil" cx="120" cy="134" r="6"/>' +
              '<text x="150" y="131">CB11(또는 PF11)</text>' +
              '<line class="dg-line" x1="120" y1="146" x2="120" y2="159"/>' +
              '<circle class="dg-coil" cx="113" cy="172" r="13"/>' +
              '<circle class="dg-coil" cx="127" cy="172" r="13"/>' +
              '<text x="150" y="177">Tr1</text>' +
              '<line class="dg-line" x1="120" y1="185" x2="120" y2="199"/>' +
              '<circle class="dg-open" cx="120" cy="203" r="4"/>' +
              '<path class="dg-line" d="M120 207 Q133 220 120 233"/>' +
              '<circle class="dg-open" cx="120" cy="237" r="4"/>' +
              '<text x="150" y="224">CB21(또는 F21)</text>' +
              '<line class="dg-line" x1="120" y1="241" x2="120" y2="258"/>' +
              '<path class="dg-arrow" d="M108 262 H132 L120 281 Z"/>' +
              '<text class="dg-load" x="120" y="300" text-anchor="middle">소방부하</text>' +
            '</g>' +
            '<g>' +
              '<rect class="dg-box" x="306" y="106" width="48" height="40" rx="5"/>' +
              '<circle class="dg-coil" cx="330" cy="118" r="6"/>' +
              '<circle class="dg-coil" cx="330" cy="134" r="6"/>' +
              '<text x="360" y="131">CB12(또는 PF12)</text>' +
              '<line class="dg-line" x1="330" y1="146" x2="330" y2="159"/>' +
              '<circle class="dg-coil" cx="323" cy="172" r="13"/>' +
              '<circle class="dg-coil" cx="337" cy="172" r="13"/>' +
              '<text x="360" y="177">Tr2</text>' +
              '<line class="dg-line" x1="330" y1="185" x2="330" y2="199"/>' +
              '<circle class="dg-open" cx="330" cy="203" r="4"/>' +
              '<path class="dg-line" d="M330 207 Q343 220 330 233"/>' +
              '<circle class="dg-open" cx="330" cy="237" r="4"/>' +
              '<text x="360" y="224">CB22(또는 F22)</text>' +
              '<line class="dg-line" x1="330" y1="241" x2="330" y2="258"/>' +
              '<path class="dg-arrow" d="M318 262 H342 L330 281 Z"/>' +
              '<text class="dg-load" x="330" y="300" text-anchor="middle">일반부하</text>' +
            '</g>' +
          '</svg>' +
        '</figure>' +
        '<figure class="diagram-card">' +
          '<figcaption class="dg-title"><b>2.</b> 공용의 전력용변압기에서 소방부하에 전원을 공급하는 경우</figcaption>' +
          '<svg class="dg-svg" viewBox="0 0 470 330" role="img" aria-label="공용 변압기 결선도 — 인입구 배선, CB10(또는 PF10), Tr, 소방 가지 CB21(또는 PF21)-소방부하, 일반 가지 CB22(또는 PF22)에서 두 갈래 CB(또는 F)-일반부하">' +
            '<circle class="dg-open" cx="215" cy="16" r="5"/>' +
            '<line class="dg-line" x1="215" y1="21" x2="215" y2="36"/>' +
            '<text class="dg-sub" x="228" y="21">인입구 배선</text>' +
            '<rect class="dg-box" x="191" y="36" width="48" height="40" rx="5"/>' +
            '<circle class="dg-coil" cx="215" cy="48" r="6"/>' +
            '<circle class="dg-coil" cx="215" cy="64" r="6"/>' +
            '<text x="247" y="61">CB10(또는 PF10)</text>' +
            '<line class="dg-line" x1="215" y1="76" x2="215" y2="92"/>' +
            '<circle class="dg-coil" cx="208" cy="105" r="13"/>' +
            '<circle class="dg-coil" cx="222" cy="105" r="13"/>' +
            '<text x="247" y="110">Tr</text>' +
            '<path class="dg-line" d="M215 118 V132 M110 132 H320 M110 132 V146 M320 132 V146"/>' +
            '<g class="dg-fire">' +
              '<circle class="dg-open" cx="110" cy="150" r="4"/>' +
              '<path class="dg-line" d="M110 154 Q123 167 110 180"/>' +
              '<circle class="dg-open" cx="110" cy="184" r="4"/>' +
              '<text x="140" y="172">CB21(또는 PF21)</text>' +
              '<line class="dg-line" x1="110" y1="188" x2="110" y2="204"/>' +
              '<path class="dg-arrow" d="M98 208 H122 L110 227 Z"/>' +
              '<text class="dg-load" x="110" y="246" text-anchor="middle">소방부하</text>' +
            '</g>' +
            '<g>' +
              '<circle class="dg-open" cx="320" cy="150" r="4"/>' +
              '<path class="dg-line" d="M320 154 Q333 167 320 180"/>' +
              '<circle class="dg-open" cx="320" cy="184" r="4"/>' +
              '<text x="350" y="172">CB22(또는 PF22)</text>' +
              '<line class="dg-line" x1="320" y1="188" x2="320" y2="204"/>' +
              '<path class="dg-line" d="M200 204 H420 M200 204 V218 M420 204 V218"/>' +
              '<circle class="dg-open" cx="200" cy="222" r="4"/>' +
              '<path class="dg-line" d="M200 226 Q213 239 200 252"/>' +
              '<circle class="dg-open" cx="200" cy="256" r="4"/>' +
              '<text x="230" y="244">CB(또는 F)</text>' +
              '<line class="dg-line" x1="200" y1="260" x2="200" y2="272"/>' +
              '<path class="dg-arrow" d="M188 276 H212 L200 295 Z"/>' +
              '<text class="dg-load" x="200" y="314" text-anchor="middle">일반부하</text>' +
              '<circle class="dg-open" cx="420" cy="222" r="4"/>' +
              '<path class="dg-line" d="M420 226 Q433 239 420 252"/>' +
              '<circle class="dg-open" cx="420" cy="256" r="4"/>' +
              '<text x="390" y="244" text-anchor="end">CB(또는 F)</text>' +
              '<line class="dg-line" x1="420" y1="260" x2="420" y2="272"/>' +
              '<path class="dg-arrow" d="M408 276 H432 L420 295 Z"/>' +
              '<text class="dg-load" x="420" y="314" text-anchor="middle">일반부하</text>' +
            '</g>' +
          '</svg>' +
        '</figure>' +
      '</div>' +
      '<div class="dg-cap">※ 정본 그림 2.2.1.5의 공용 변압기 도면은 <b>CB21(또는 F21)·CB22(또는 F22)</b>, 같은 그림의 2나 문장은 <b>CB21(또는 PF21)·CB22(또는 F22)</b>로 적혀 있습니다. 위 도면은 자필 노트 결선도 표기(PF21·PF22)를 그대로 따른 것입니다.</div>' +
    '</div>';
  /* diagram: "nftc602" 카드만 — ③ 정본 조문(정답 공개) 단계에서만 호출한다. */
  function diagramHtml(c) {
    if (!c || c.diagram !== "nftc602") return "";
    return NFTC602_DIAGRAM_HTML;
  }
  /* 2026-12-28f NFTC 602-4 결선도 빈칸 SVG 퀴즈 — diagram: "nftc602" 카드의 ① 앞면(정본 보기 전)에서만.
     기존 '두문자 없음' 회색 박스·백지 인출 메모 대신, ③ 정본 SVG 2장과 같은 뼈대(전선·기호·인입구 배선·소방부하·일반부하) 위에
     기기 라벨 자리 13곳을 빈칸 버튼(슬롯)으로 두고, 아래 보기 칩(셔플·여러 번 사용 가능)을 탭해 채운다.
     슬롯은 보이는 SVG 뼈대 위에 절대 위치(%)로 얹고, 상태는 세션 메모리(dqState)에만 둔다 — localStorage 새 키 없음. */
  const DQ_W = 470, DQ_H = { 1: 320, 2: 330 };
  const DQ_SLOTS = [
    { d: 1, x: 232, y: 56, w: 120, ans: "CB10(또는 PF10)" },
    { d: 1, x: 128, y: 126, w: 120, ans: "CB11(또는 PF11)" },
    { d: 1, x: 128, y: 172, w: 64, ans: "Tr1" },
    { d: 1, x: 128, y: 220, w: 120, ans: "CB21(또는 F21)" },
    { d: 1, x: 342, y: 126, w: 120, ans: "CB12(또는 PF12)" },
    { d: 1, x: 342, y: 172, w: 64, ans: "Tr2" },
    { d: 1, x: 342, y: 220, w: 120, ans: "CB22(또는 F22)" },
    { d: 2, x: 232, y: 56, w: 120, ans: "CB10(또는 PF10)" },
    { d: 2, x: 232, y: 105, w: 64, ans: "Tr" },
    { d: 2, x: 128, y: 172, w: 120, ans: "CB21(또는 PF21)" },
    { d: 2, x: 342, y: 172, w: 120, ans: "CB22(또는 PF22)" },
    { d: 2, x: 180, y: 242, w: 110, ans: "CB(또는 F)" },
    { d: 2, x: 302, y: 242, w: 110, ans: "CB(또는 F)" }
  ];
  const DQ_CHIPS = ["CB10(또는 PF10)", "CB11(또는 PF11)", "CB12(또는 PF12)", "Tr1", "Tr2",
    "CB21(또는 F21)", "CB22(또는 F22)", "CB21(또는 PF21)", "CB22(또는 PF22)", "Tr", "CB(또는 F)"];
  const DQ_SVG_1 =
    '<svg class="dg-svg dq-svg" viewBox="0 0 470 320" aria-hidden="true" focusable="false">' +
      '<circle class="dg-open" cx="200" cy="16" r="5"/>' +
      '<line class="dg-line" x1="200" y1="21" x2="200" y2="36"/>' +
      '<text class="dg-sub" x="213" y="21">인입구 배선</text>' +
      '<rect class="dg-box" x="176" y="36" width="48" height="40" rx="5"/>' +
      '<circle class="dg-coil" cx="200" cy="48" r="6"/>' +
      '<circle class="dg-coil" cx="200" cy="64" r="6"/>' +
      '<path class="dg-line" d="M200 76 V94 M96 94 H310 M96 94 V106 M310 94 V106"/>' +
      '<g class="dg-fire">' +
        '<rect class="dg-box" x="72" y="106" width="48" height="40" rx="5"/>' +
        '<circle class="dg-coil" cx="96" cy="118" r="6"/>' +
        '<circle class="dg-coil" cx="96" cy="134" r="6"/>' +
        '<line class="dg-line" x1="96" y1="146" x2="96" y2="159"/>' +
        '<circle class="dg-coil" cx="89" cy="172" r="13"/>' +
        '<circle class="dg-coil" cx="103" cy="172" r="13"/>' +
        '<line class="dg-line" x1="96" y1="185" x2="96" y2="199"/>' +
        '<circle class="dg-open" cx="96" cy="203" r="4"/>' +
        '<path class="dg-line" d="M96 207 Q109 220 96 233"/>' +
        '<circle class="dg-open" cx="96" cy="237" r="4"/>' +
        '<line class="dg-line" x1="96" y1="241" x2="96" y2="258"/>' +
        '<path class="dg-arrow" d="M84 262 H108 L96 281 Z"/>' +
        '<text class="dg-load" x="96" y="300" text-anchor="middle">소방부하</text>' +
      '</g>' +
      '<g>' +
        '<rect class="dg-box" x="286" y="106" width="48" height="40" rx="5"/>' +
        '<circle class="dg-coil" cx="310" cy="118" r="6"/>' +
        '<circle class="dg-coil" cx="310" cy="134" r="6"/>' +
        '<line class="dg-line" x1="310" y1="146" x2="310" y2="159"/>' +
        '<circle class="dg-coil" cx="303" cy="172" r="13"/>' +
        '<circle class="dg-coil" cx="317" cy="172" r="13"/>' +
        '<line class="dg-line" x1="310" y1="185" x2="310" y2="199"/>' +
        '<circle class="dg-open" cx="310" cy="203" r="4"/>' +
        '<path class="dg-line" d="M310 207 Q323 220 310 233"/>' +
        '<circle class="dg-open" cx="310" cy="237" r="4"/>' +
        '<line class="dg-line" x1="310" y1="241" x2="310" y2="258"/>' +
        '<path class="dg-arrow" d="M298 262 H322 L310 281 Z"/>' +
        '<text class="dg-load" x="310" y="300" text-anchor="middle">일반부하</text>' +
      '</g>' +
    '</svg>';
  const DQ_SVG_2 =
    '<svg class="dg-svg dq-svg" viewBox="0 0 470 330" aria-hidden="true" focusable="false">' +
      '<circle class="dg-open" cx="200" cy="16" r="5"/>' +
      '<line class="dg-line" x1="200" y1="21" x2="200" y2="36"/>' +
      '<text class="dg-sub" x="213" y="21">인입구 배선</text>' +
      '<rect class="dg-box" x="176" y="36" width="48" height="40" rx="5"/>' +
      '<circle class="dg-coil" cx="200" cy="48" r="6"/>' +
      '<circle class="dg-coil" cx="200" cy="64" r="6"/>' +
      '<line class="dg-line" x1="200" y1="76" x2="200" y2="92"/>' +
      '<circle class="dg-coil" cx="193" cy="105" r="13"/>' +
      '<circle class="dg-coil" cx="207" cy="105" r="13"/>' +
      '<path class="dg-line" d="M200 118 V132 M96 132 H310 M96 132 V146 M310 132 V146"/>' +
      '<g class="dg-fire">' +
        '<circle class="dg-open" cx="96" cy="150" r="4"/>' +
        '<path class="dg-line" d="M96 154 Q109 167 96 180"/>' +
        '<circle class="dg-open" cx="96" cy="184" r="4"/>' +
        '<line class="dg-line" x1="96" y1="188" x2="96" y2="204"/>' +
        '<path class="dg-arrow" d="M84 208 H108 L96 227 Z"/>' +
        '<text class="dg-load" x="96" y="246" text-anchor="middle">소방부하</text>' +
      '</g>' +
      '<g>' +
        '<circle class="dg-open" cx="310" cy="150" r="4"/>' +
        '<path class="dg-line" d="M310 154 Q323 167 310 180"/>' +
        '<circle class="dg-open" cx="310" cy="184" r="4"/>' +
        '<line class="dg-line" x1="310" y1="188" x2="310" y2="204"/>' +
        '<path class="dg-line" d="M150 204 H440 M150 204 V218 M440 204 V218"/>' +
        '<circle class="dg-open" cx="150" cy="222" r="4"/>' +
        '<path class="dg-line" d="M150 226 Q163 239 150 252"/>' +
        '<circle class="dg-open" cx="150" cy="256" r="4"/>' +
        '<line class="dg-line" x1="150" y1="260" x2="150" y2="272"/>' +
        '<path class="dg-arrow" d="M138 276 H162 L150 295 Z"/>' +
        '<text class="dg-load" x="150" y="314" text-anchor="middle">일반부하</text>' +
        '<circle class="dg-open" cx="436" cy="222" r="4"/>' +
        '<path class="dg-line" d="M436 226 Q449 239 436 252"/>' +
        '<circle class="dg-open" cx="436" cy="256" r="4"/>' +
        '<line class="dg-line" x1="436" y1="260" x2="436" y2="272"/>' +
        '<path class="dg-arrow" d="M424 276 H448 L436 295 Z"/>' +
        '<text class="dg-load" x="436" y="314" text-anchor="middle">일반부하</text>' +
      '</g>' +
    '</svg>';
  let dqState = null;   // { cardId, vals[13], sel, graded[13]|null, chips[11], collab } — 세션 메모리

  function dqNorm(v) { return normCloze(v); }
  function dqEnsure(id) {
    if (!dqState || dqState.cardId !== id) {
      dqState = { cardId: id, vals: DQ_SLOTS.map(function () { return ""; }), sel: null, graded: null,
        chips: gameShuffle(DQ_CHIPS), collab: false };
    }
    return dqState;
  }
  function dqFilledCount() {
    return dqState ? dqState.vals.filter(function (v) { return !!v; }).length : 0;
  }
  function dqSlotStyle(s) {
    return 'left:' + (s.x / DQ_W * 100).toFixed(3) + '%;top:' + (s.y / DQ_H[s.d] * 100).toFixed(3) + '%;width:' + (s.w / DQ_W * 100).toFixed(3) + '%;';
  }
  function dqSlotClass(i) {
    const st = dqState, v = st.vals[i] || "";
    return "dq-slot" + (v ? " filled" : "") + (st.sel === i ? " sel" : "") + (st.graded ? (st.graded[i] ? " ok" : " err") : "");
  }
  function dqSlotInner(i) {
    const st = dqState, v = st.vals[i] || "";
    if (st.graded) return esc(v || "—") + '<span class="dq-mark" aria-hidden="true">' + (st.graded[i] ? "✓" : "✕") + '</span>';
    if (v) return esc(v);
    return '<span class="dq-num">' + (i + 1) + '</span>';
  }
  function dqChipsHtml() {
    return dqState.chips.map(function (v) {
      return '<button class="dq-chip" type="button" data-act="dq-chip" data-val="' + esc(v) + '" title="빈칸을 누른 뒤 이 칩을 누르면 채워집니다 (같은 칩을 여러 번 사용할 수 있어요)">' + esc(v) + '</button>';
    }).join("");
  }
  function dqFigHtml(d, titleHtml) {
    const st = dqState;
    let slots = "";
    DQ_SLOTS.forEach(function (s, i) {
      if (s.d !== d) return;
      slots += '<button class="' + dqSlotClass(i) + '" type="button" data-act="dq-slot" data-slot="' + i + '" style="' + dqSlotStyle(s) + '" aria-label="빈칸 ' + (i + 1) + '" aria-pressed="' + (st.sel === i ? "true" : "false") + '">' + dqSlotInner(i) + '</button>';
    });
    return '<figure class="diagram-card dq-fig">' +
      '<figcaption class="dg-title">' + titleHtml + '</figcaption>' +
      '<div class="dq-stage">' + (d === 1 ? DQ_SVG_1 : DQ_SVG_2) + slots + '</div>' +
      '</figure>';
  }
  function diagramQuizHtml(c) {
    const st = dqEnsure(c.id);
    return '<div class="dq" id="dqQuiz" role="group" aria-label="602-4 결선도 빈칸 퀴즈 — 빈칸 13곳을 보기 칩으로 채우세요">' +
      '<div class="diagram-legend"><span class="lg-fire"><i></i>소방회로 (소방부하)</span><span class="lg-norm"><i></i>일반회로 (일반부하)</span>' +
        '<span class="dq-prog" id="dqProg">' + dqFilledCount() + ' / ' + DQ_SLOTS.length + ' 칸</span></div>' +
      '<div class="dq-grid">' +
        dqFigHtml(1, '<b>1.</b> 전용의 전력용변압기에서 소방부하에 전원을 공급하는 경우') +
        dqFigHtml(2, '<b>2.</b> 공용의 전력용변압기에서 소방부하에 전원을 공급하는 경우') +
      '</div>' +
      '<div class="dq-pal" role="group" aria-label="보기 칩 — 빈칸을 누른 뒤 탭">' +
        '<div class="dq-pal-t">🧩 보기 칩 <span>— 빈칸을 누른 뒤 탭 (같은 칩을 여러 번 사용할 수 있어요)</span></div>' +
        '<div class="dq-chips" id="dqChips">' + dqChipsHtml() + '</div>' +
      '</div>' +
      '<div class="dq-bar">' +
        '<button class="btn primary" type="button" data-act="dq-check">채점하기</button>' +
        '<button class="btn" type="button" data-act="dq-reset">다시 풀기</button>' +
        '<button class="btn blue" type="button" data-act="dq-reveal">정답·정본 보기</button>' +
        '<span class="dq-res" id="dqRes" aria-live="polite"></span>' +
      '</div>' +
      '<div class="dq-wrong" id="dqWrong" hidden></div>' +
      '<label class="dq-collab"><input type="checkbox" id="dqCollab"' + (st.collab ? ' checked' : '') + '><span><b>🤝 보호협조 확인</b> — 일반회로 사고 때 소방부하가 함께 차단되지 않도록 차단 순서(선택차단)와 소방 분기 용량을 확인했나요?</span></label>' +
      '</div>';
  }
  function dqSyncDom() {
    const root = $("#dqQuiz"), st = dqState;
    if (!root || !st) return;
    root.querySelectorAll(".dq-slot").forEach(function (b) {
      const i = +b.getAttribute("data-slot"), v = st.vals[i] || "";
      b.className = dqSlotClass(i);
      b.setAttribute("aria-label", "빈칸 " + (i + 1) + " — " + (v || "비어 있음"));
      b.setAttribute("aria-pressed", st.sel === i ? "true" : "false");
      if (st.graded && !st.graded[i]) b.setAttribute("title", "정답: " + DQ_SLOTS[i].ans);
      else b.removeAttribute("title");
      b.innerHTML = dqSlotInner(i);
    });
    const used = {};
    st.vals.forEach(function (v) { if (v) used[dqNorm(v)] = true; });
    root.querySelectorAll(".dq-chip").forEach(function (c) {
      c.classList.toggle("used", !!used[dqNorm(c.getAttribute("data-val") || "")]);
    });
    const prog = $("#dqProg");
    if (prog) prog.textContent = dqFilledCount() + " / " + DQ_SLOTS.length + " 칸";
    const res = $("#dqRes"), wrong = $("#dqWrong");
    if (res && wrong) {
      wrong.hidden = true; wrong.innerHTML = "";
      res.className = "dq-res"; res.textContent = "";
      if (st.graded) {
        const n = DQ_SLOTS.length, ok = st.graded.filter(Boolean).length;
        res.textContent = ok === n ? "🎉 전부 정답! " + ok + " / " + n : ok + " / " + n + " 정답";
        res.className = "dq-res " + (ok === n ? "ok" : "err");
        if (ok < n) {
          const w = [];
          st.graded.forEach(function (b, i) { if (!b) w.push("<b>" + (i + 1) + "번</b> " + esc(DQ_SLOTS[i].ans)); });
          wrong.innerHTML = "✏️ 오답 칸의 정답 → " + w.join(" · ");
          wrong.hidden = false;
        }
      }
    }
    dqFitSlots();
  }
  function dqFitSlots() {
    const root = $("#dqQuiz");
    if (!root) return;
    root.querySelectorAll(".dq-slot").forEach(function (b) {
      b.style.fontSize = "";
      let fs = parseFloat(getComputedStyle(b).fontSize) || 12, guard = 0;
      while (b.clientWidth > 0 && b.scrollWidth > b.clientWidth && fs > 6.5 && guard++ < 24) {
        fs = Math.round((fs - 0.5) * 10) / 10;
        b.style.fontSize = fs + "px";
      }
    });
  }
  function dqPickSlot(i) {
    const st = dqState;
    if (!st || !(i >= 0 && i < DQ_SLOTS.length)) return;
    if (st.vals[i]) { st.vals[i] = ""; st.graded = null; }   // 채운 칸을 다시 누르면 비우고 바로 교체 선택
    st.sel = i;
    dqSyncDom();
  }
  function dqPickChip(val) {
    const st = dqState;
    if (!st || !val) return;
    let i = st.sel;
    if (i == null || st.vals[i]) {
      i = st.vals.findIndex(function (v) { return !v; });
      if (i < 0) { toast("모든 칸이 채워졌어요 — 바꿀 칸을 먼저 눌러 주세요"); return; }
    }
    st.vals[i] = val;
    st.graded = null;
    // 다음 빈칸을 자동 선택 (뒤쪽부터, 없으면 앞쪽)
    let next = -1;
    for (let k = i + 1; k < st.vals.length; k++) { if (!st.vals[k]) { next = k; break; } }
    if (next < 0) for (let k = 0; k < i; k++) { if (!st.vals[k]) { next = k; break; } }
    st.sel = next;
    dqSyncDom();
  }
  function dqCheck() {
    const st = dqState;
    if (!st) return;
    if (dqFilledCount() === 0) { toast("빈칸을 먼저 채워 주세요 — 빈칸을 누르고 보기 칩을 탭"); return; }
    st.graded = st.vals.map(function (v, i) {
      return dqNorm(v) !== "" && dqNorm(v) === dqNorm(DQ_SLOTS[i].ans);
    });
    st.sel = null;
    dqSyncDom();
  }
  function dqReset() {
    const st = dqState;
    if (!st) return;
    st.vals = DQ_SLOTS.map(function () { return ""; });
    st.sel = null;
    st.graded = null;
    st.chips = gameShuffle(DQ_CHIPS);
    const box = $("#dqChips");
    if (box) box.innerHTML = dqChipsHtml();
    dqSyncDom();
    toast("빈칸을 비우고 보기 칩을 다시 섞었어요");
  }
  function dqReveal() {
    if (cardStep < 2) cardStep = 2;
    paintStage();
    const boxEl = $("#cardStage");
    if (boxEl && boxEl.scrollIntoView) { try { boxEl.scrollIntoView({ block: "start", behavior: "smooth" }); } catch (e) {} }
  }
  /* diagram: "nftc602" 카드 앞면 — 빈칸 퀴즈 영역 안쪽 클릭이 카드 뒤집기(card-flip)로 새지 않게 stopPropagation. */
  function dqMount(c) {
    const root = $("#dqQuiz");
    if (!root) return;
    dqEnsure(c.id);
    root.addEventListener("click", function (e) {
      e.stopPropagation();
      const b = e.target.closest ? e.target.closest("[data-act]") : null;
      if (!b || !root.contains(b)) return;
      const act = b.getAttribute("data-act");
      if (act === "dq-slot") dqPickSlot(+b.getAttribute("data-slot"));
      else if (act === "dq-chip") dqPickChip(b.getAttribute("data-val") || "");
      else if (act === "dq-check") dqCheck();
      else if (act === "dq-reset") dqReset();
      else if (act === "dq-reveal") dqReveal();
    });
    root.addEventListener("change", function (e) {
      if (e.target && e.target.id === "dqCollab" && dqState) dqState.collab = !!e.target.checked;
    });
    dqSyncDom();
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { if ($("#dqQuiz")) dqFitSlots(); });
    }
  }
  /* 2026-12-26 NFTC 401 — 카드 본문 뒤에 신설된 기준이 있는 카드의 주의 박스.
     cards.js 의 note(요약) · src(정본 출처)를 ③ 정본 조문·빈칸 카드 아래에 보여 준다. */
  function cardNoteHtml(c) {
    if (!c || !c.note) return "";
    return '<div class="cardnote" role="note"><div class="cardnote-t">' + esc(c.note) + '</div>' +
      (c.src ? '<div class="cardnote-s">출처 · ' + esc(c.src) + '</div>' : '') + '</div>';
  }

  function paintStage() {
    const box = $("#cardStage");
    if (!box) return;
    const fslot = $("#missFilterSlot");
    if (fslot) fslot.innerHTML = missTagFilterBar();
    const deck = cardDeck();
    paintDeckMeta(deck);

    // 카드가 바뀌거나 단계를 넘기면(다음·이전·뒤집기·채점·필터 변경) 녹음을 멈춘다 — 말한 확정분은 recallDrafts 에 남는다.
    const curCard = deck.length ? deck[Math.max(0, Math.min(cardPos, deck.length - 1))] : null;
    // ②단계 숫자·뼈대 힌트 — 카드가 바뀌거나 ②단계를 벗어나면 자동으로 다시 접는다.
    const skelSame = cardSkelOpen && cardStep === 1 && curCard && curCard.id === cardSkelCard;
    if (!skelSame) cardSkelOpen = false;
    if (cardStep === 1 && curCard) cardSkelCard = curCard.id;
    // ①·②단계 문제 힌트 — 카드가 바뀌거나 단계를 넘기면 자동으로 다시 접는다.
    const qHintKey = curCard ? curCard.id + ":" + cardStep : "";
    const qHintSame = cardQHintOpen && curCard && qHintKey === cardQHintKey;
    if (!qHintSame) cardQHintOpen = false;
    if (curCard) cardQHintKey = qHintKey;
    if (recallMic.cardId) {
      if (!curCard || curCard.id !== recallMic.cardId || recallMic.step !== cardStep) recallMicStop(true, "");
    }
    // ③ 빠진 키워드 재인출 체크도 카드를 벗어나거나 단계가 바뀌면 닫는다(보는 동안만).
    if (kwRecheck.cardId && (!curCard || curCard.id !== kwRecheck.cardId || cardStep !== 2)) kwRecheckLeave();
    // ③ 말로 채점 대기 상태도 카드·단계를 벗어나면 멈춘다.
    if (voiceGrade.active && (!curCard || curCard.id !== voiceGrade.cardId || cardStep !== 2)) voiceGradeStop("");

    // 실수 유형 필터 때문에 덱이 비었을 때는 '오늘 다 했다'가 아니라 유형 안내를 보여 준다.
    if (!deck.length && missTagFilter) {
      const ft = missTagDef(missTagFilter);
      box.innerHTML = '<div class="cempty">' +
        '<b>' + (ft ? ft.icon + ' ' + esc(ft.label) : '') + ' 유형이 붙은 카드가 이 덱에 없습니다.</b>' +
        '<span>③ 정본 조문 아래 <b>걸린 포인트</b> 칩으로 카드에 실수 유형을 남겨 두면 여기에 모입니다.</span>' +
        '<div class="btns" style="justify-content:center;gap:8px;flex-wrap:wrap">' +
        '<button class="btn" type="button" data-act="miss-tag-filter" data-tag="">전체 유형 보기</button>' +
        (cardFilter !== "leech" ? '<button class="btn" type="button" data-act="card-filter" data-filter="leech">취약(거머리)으로 이동</button>' : '') +
        '</div></div>';
      paintDeckList(deck);
      return;
    }

    if (!deck.length && cardFilter === "today-miss") {
      box.innerHTML = '<div class="cempty">' +
        '<b>오늘 흔들린 카드가 없습니다!</b>' +
        '<span>오전에 \'모름\'이나 \'어려움\'으로 채점한 카드가 여기에 자동으로 모여 저녁 10분 복습용으로 제공됩니다.</span>' +
        '<div class="btns" style="justify-content:center;gap:8px;flex-wrap:wrap">' +
        '<button class="btn" type="button" data-act="card-filter" data-filter="today">오늘 복습으로 이동</button>' +
        '<button class="btn" type="button" data-act="card-filter" data-filter="all">전체 덱으로 이동</button>' +
        '</div></div>';
      paintDeckList(deck);
      return;
    }
    if (!deck.length) {
      const hid = hiddenFutureCount(cardFilter);
      box.innerHTML = '<div class="cempty">' +
        '<b>' + (hid > 0 ? "이 덱의 오늘 복습을 모두 마쳤습니다!" : "이 덱에 카드가 없습니다.") + '</b>' +
        '<span>' + (hid > 0 ? hid + "장이 다음 복습일까지 대기 중입니다. 설정된 날짜가 오면 자동으로 다시 나옵니다." : "필터를 바꿔 보세요.") + '</span>' +
        '<div class="btns" style="justify-content:center;gap:8px;flex-wrap:wrap">' +
        (hid > 0 && cardFilter !== "today" ? '<button class="btn" type="button" data-act="toggle-future-cards">대기 카드 ' + hid + '장 포함 보기</button>' : '') +
        (hid > 0 ? '<button class="btn" type="button" data-act="reset-deck-due">이 덱 오늘 복습으로 초기화</button>' : '') +
        (cardFilter !== "all" ? '<button class="btn" type="button" data-act="card-filter" data-filter="all">전체 덱으로 이동</button>' : '') +
        '</div></div>';
      paintDeckList(deck);
      return;
    }
    if (cardPos >= deck.length) cardPos = 0;
    if (cardPos < 0) cardPos = deck.length - 1;

    const c = deck[cardPos];
    const st = cardState(c.id);
    let dueTag;
    if (st && st.relearn) dueTag = '<span class="cdue relearn">재학습</span>';
    else if (!st || !st.nextReview) dueTag = '<span class="cdue new">새 카드</span>';
    else if (cardDue(c)) dueTag = '<span class="cdue">오늘 복습</span>';
    else dueTag = '<span class="cdue next">' + esc(md(st.nextReview)) + ' 예정</span>';
    const leechTag = isLeech(st) ? '<span class="cdue leech">거머리 · ' + st.lapses + '회 오답</span>' : '';
    const targetN = countTargetItems(c);
    const targetTag = targetN >= 2 ? '<span class="cdue target">🎯 목표 ' + targetN + '항목</span>' : '';
    const weakCnt = st && Array.isArray(st.weakItems) ? st.weakItems.length : 0;
    const weakTag = weakCnt > 0 ? '<span class="cdue weakcnt">약점 ' + weakCnt + '항</span>' : '';
    const missTags = missTagsOf(c.id);
    const missBadges = missTags.map(k => {
      const t = missTagDef(k);
      return '<span class="cdue mt" title="지난번 걸린 포인트">' + t.icon + ' ' + esc(t.short) + '</span>';
    }).join("");

    const stepDots = '<span class="stepdots" title="' + (cardStep + 1) + '/3 단계">' +
      '<i class="' + (cardStep >= 0 ? "on" : "") + '"></i>' +
      '<i class="' + (cardStep >= 1 ? "on" : "") + '"></i>' +
      '<i class="' + (cardStep >= 2 ? "on" : "") + '"></i></span>';

    const codeCls = c.code === "102" ? "c102" : c.code === "203" ? "c203" : c.code === "501" ? "c501" : c.code === "106" ? "c106" : c.code === "107" ? "c107" : c.code === "107A" ? "c107a" : c.code === "103A" ? "c103a" : c.code === "103B" ? "c103b" : c.code === "101" ? "c101" : c.code === "104" ? "c104" : c.code === "104A" ? "c104a" : c.code === "105" ? "c105" : c.code === "108" ? "c108" : c.code === "109" ? "c109" : c.code === "110" ? "c110" : c.code === "201" ? "c201" : c.code === "202" ? "c202" : c.code === "204" ? "c204" : c.code === "205" ? "c205" : c.code === "206" ? "c206" : c.code === "301" ? "c301" : c.code === "303" ? "c303" : c.code === "401" ? "c401" : c.code === "502" ? "c502" : c.code === "503" ? "c503" : c.code === "504" ? "c504" : c.code === "505" ? "c505" : c.code === "602" ? "c602" : c.code === "603" ? "c603" : c.code === "604" ? "c604" : c.code === "605" ? "c605" : c.code === "607" ? "c607" : "c103";
    const codeLabel = "NFTC " + esc(c.code);
    const head = '<div class="scard-top">' +
      '<span class="badge ' + codeCls + '">' + codeLabel + '</span>' +
      (c.kind === "num" ? '<span class="cdue" style="background:rgba(37,99,235,.12);color:#1d4ed8">🔢 숫자</span>' : '') +
      '<span class="sunit">' + esc(c.unit) + '</span>' +
      '<span class="strack">트랙 ' + c.track + '</span>' +
      stepDots +
      '<span class="spacer"></span>' + missBadges + targetTag + weakTag + leechTag + dueTag +
      '<span class="spos">' + (cardPos + 1) + ' / ' + deck.length + '</span>' + cardDrillChipHtml(c) + '</div>';

    let h = "";
    const isCloze = (c.kind === "num" && c.clozeBody) || (clozeMode && c.body);
    const isDqQuiz = !isCloze && c.diagram === "nftc602";
    if (isCloze) {
      const tpl = c.clozeBody || autoClozeTemplate(c.body);
      const isNum = c.kind === "num";
      let idx = 0;
      const bodyHtml = tpl.replace(/\{\{([^}]+)\}\}/g, function (_, ans) {
        const len = Math.max(3, Math.min(12, ans.length * (/[가-힣]/.test(ans) ? 2 : 1) + 1));
        const i = idx++;
        return '<span class="cloze-wrap"><input class="cloze-in" type="text" inputmode="' + (isNum ? "decimal" : "text") + '" autocomplete="off" data-ans="' + esc(ans) + '" data-ci="' + i + '" style="width:' + len + 'ch" aria-label="빈칸 ' + (i + 1) + '"><span class="cloze-ans" hidden>' + esc(ans) + '</span></span>';
      });
      h += '<article class="scard back cloze-card">' + head +
        '<div class="sq small">' + esc(c.q) + '</div>' +
        cardQHintHtml(c) +
        (c.hint ? '<details class="mnem" style="margin-bottom:8px"><summary style="cursor:pointer">💡 두문자 힌트 보기</summary><b style="margin-left:8px">' + esc(c.hint) + '</b></details>' : '') +
        '<div class="cbody cloze-body">' + bodyHtml + '</div>' +
        '<div class="cloze-bar">' +
          '<button class="btn on" type="button" data-act="cloze-check">채점하기</button>' +
          '<button class="btn" type="button" data-act="cloze-reset">다시 풀기</button>' +
          '<span class="cloze-res" id="clozeRes"></span>' +
        '</div>' +
        (c.ref ? '<div class="cref">근거 · ' + esc(c.ref) + '</div>' : '') +
        cardNoteHtml(c) +
        missTagBar(c.id) +
        '<div class="grades">' +
          GRADES.map(g => {
            const pl = planNextReview(st, g.g);
            const subTxt = pl.days === 0 ? "오늘 다시" : pl.shifted ? pl.days + "일·분산" : pl.days + "일";
            return '<button class="gbtn ' + g.cls + '" type="button" data-act="card-grade" data-g="' + g.g + '">' +
              '<b>' + g.label + '</b><small>' + subTxt + '</small><em>' + g.key + '</em></button>';
          }).join("") +
        '</div>' +
        '<div class="sflip">빈칸 채우고 <kbd>Enter</kbd> 또는 <b>채점하기</b> → 난이도 선택</div>' +
        '</article>';
    } else if (isDqQuiz && cardStep < 2) {
      // 2026-12-28f diagram: "nftc602" 카드 일면 — '두문자 없음' 회색 박스·백지 인출 메모 대신 결선도 빈칸 SVG 퀴즈.
      const missHint = missTags.length
        ? '<div class="miss-hint"><span>⚠️ 지난번 걸린 곳</span><b>' + missTags.map(k => { const t = missTagDef(k); return t.icon + ' ' + esc(t.label); }).join(' · ') + '</b></div>'
        : '';
      h += '<article class="scard front dq-card">' + head +
        '<div class="sq small">' + esc(c.q) + '</div>' +
        missHint +
        diagramQuizHtml(c) +
        '<div class="stepnote" style="margin-top:8px"><b>① 결선도 빈칸</b> — 빈칸을 누르고 보기 칩을 탭해 채운 뒤 <b>채점하기</b>. 정답은 <b>정답·정본 보기</b>로 확인하세요.</div>' +
        '<div class="sflip">이 화면에서는 <kbd>Space</kbd>로 넘어가지 않습니다 — <b>정답·정본 보기</b> 버튼을 누르세요</div>' +
        '</article>';
    } else if (cardStep === 0) {
      const draft = recallDrafts[c.id] || "";
      const memoStyle = recallMemoHeight ? ' style="height:' + recallMemoHeight + 'px"' : '';
      // ① 문제 화면 — 답은 가리지 않고 '지난번 걸린 곳'만 은은하게 알려 준다.
      const missHint = missTags.length
        ? '<div class="miss-hint"><span>⚠️ 지난번 걸린 곳</span><b>' + missTags.map(k => { const t = missTagDef(k); return t.icon + ' ' + esc(t.label); }).join(' · ') + '</b></div>'
        : '';
      h += '<article class="scard front" data-act="card-flip">' + head +
        '<div class="sq">' + esc(c.q) + '</div>' +
        missHint +
        '<div class="recall-wrap">' + recallToolsHtml(c) + cardQHintPanelHtml(c) + '<textarea class="recall-box" id="recallMemo" data-id="' + esc(c.id) + '" rows="2" placeholder="✏️ 백지 인출 메모 (선택) — 답 보기 전에 떠올린 두문자·키워드를 적어 보세요"' + memoStyle + '>' + esc(draft) + '</textarea></div>' +
        '<div class="stepnote"><b>① 문제</b> — 먼저 답의 항목' + (targetN >= 2 ? '(' + targetN + '개)' : '') + '을 떠올려 보세요. 두문자는 다음 단계에서 나옵니다.</div>' +
        '<div class="sflip">카드나 <kbd>Space</kbd>를 눌러 <b>② 두문자</b> 보기</div>' +
        '</article>';
    } else if (cardStep === 1) {
      const draft = recallDrafts[c.id] || "";
      const memoStyle = recallMemoHeight ? ' style="height:' + recallMemoHeight + 'px"' : '';
      h += '<article class="scard mid" data-act="card-flip">' + head +
        '<div class="sq small">' + esc(c.q) + '</div>' +
        (c.hint
          ? '<div class="mnembig"><span>② 두문자</span><b>' + esc(c.hint) + '</b></div>' +
            '<div class="stepnote">이 두문자로 항목을 떠올린 뒤 정본 조문으로 확인하세요.</div>'
          : '<div class="mnembig none"><span>② 두문자</span><b>두문자 없음</b><em>표·숫자로 외우는 카드입니다</em></div>') +
        '<div class="skel-hint" id="cardSkelHint">' +
          '<button class="skel-toggle' + (cardSkelOpen ? ' on' : '') + '" id="cardSkelBtn" type="button" data-act="card-skel-toggle" aria-expanded="' + (cardSkelOpen ? 'true' : 'false') + '" aria-controls="cardSkelPanel">🔢 숫자·뼈대 힌트 보기</button>' +
          '<div class="skel-panel" id="cardSkelPanel"' + (cardSkelOpen ? '' : ' hidden') + '>' + cardSkelHintHtml(c) + '</div>' +
        '</div>' +
        '<div class="recall-wrap">' + recallToolsHtml(c) + cardQHintPanelHtml(c) + '<textarea class="recall-box" id="recallMemo" data-id="' + esc(c.id) + '" rows="2" placeholder="✏️ 백지 인출 메모 (선택) — 두문자를 보고 떠올린 키워드를 적어 보세요"' + memoStyle + '>' + esc(draft) + '</textarea></div>' +
        '<div class="sflip">카드나 <kbd>Space</kbd>를 눌러 <b>③ 정본 조문</b> 보기</div>' +
        '</article>';
    } else {
      const draft = (recallDrafts[c.id] || "").trim();
      // ③단계 재인출 체크 상태는 이 카드를 보는 동안만 유지한다.
      if (!kwRecheck.cardId || kwRecheck.cardId !== c.id) {
        kwRecheckStop("");
        kwRecheckClear();
        kwRecheck.cardId = c.id;
      }
      const reExtra = kwRecheckExtra(c.id);
      const cmpText = (draft + (reExtra ? "\n" + reExtra : "")).trim();
      // ①·②단계에서 적은(또는 말한) 인출과 정본을 키워드 단위로 자동 대조한다.
      const kcmp = cmpText ? kwCompare(c, cmpText) : null;
      // 처음 빠진 목록을 기억해 두면, 다시 읊어 맞힌 키워드도 칩에 남아 초록 ✓ 로 바뀐다.
      if (!kwRecheck.all.length && kcmp && kcmp.miss.length) {
        kwRecheck.all = kcmp.miss.map(function (k) { return { raw: k.raw, norm: k.norm }; });
      }
      if (kcmp && !kcmp.miss.length && kwRecheck.active) kwRecheckStop("빠진 키워드를 모두 확인했습니다");
      const markSrc = renderMarkableBody(c, st);
      const bodyHtml = '<div class="cbody">' + (kcmp && kcmp.miss.length ? kwMarkHtml(markSrc, kcmp.miss) : markSrc) + '</div>';
      h += '<article class="scard back' + (draft ? " has-draft" : "") + '">' + head +
        '<div class="mnem"><span>③ 두문자</span><b>' + esc(c.hint || "없음") + '</b></div>' +
        (kcmp ? kwBarHtml(kcmp, draft) : '') +
        (draft
          ? '<div class="compare-grid">' +
              '<div class="compare-left"><div class="recall-compare"><span>📝 내가 적은 인출</span><pre>' + esc(draft) + '</pre></div></div>' +
              '<div class="compare-right"><div class="cbody-label">📖 정본 조문</div>' + bodyHtml + '</div>' +
            '</div>'
          : bodyHtml) +
        (c.ref ? '<div class="cref">근거 · ' + esc(c.ref) + '</div>' : '') +
        diagramHtml(c) +
        cardNoteHtml(c) +
        '<div class="mic-row">' + micStageBtnsHtml(c) + '</div>' +
        micStageHintHtml(c) +
        missTagBar(c.id) +
        '<div class="grades">' +
          GRADES.map(g => {
            const pl = planNextReview(st, g.g);
            const subTxt = pl.days === 0 ? "오늘 다시" : pl.shifted ? pl.days + "일·분산" : pl.days + "일";
            return '<button class="gbtn ' + g.cls + '" type="button" data-act="card-grade" data-g="' + g.g + '">' +
              '<b>' + g.label + '</b><small>' + subTxt + '</small><em>' + g.key + '</em></button>';
          }).join("") +
        '</div>' +
        '<div class="sflip">숫자 <kbd>1</kbd>~<kbd>4</kbd> 로 난이도 선택 — 자동으로 다음 카드</div>' +
        '</article>';
    }

    const revealLabel = (isDqQuiz && cardStep < 2) ? "③ 정본 조문 보기" : cardStep === 0 ? "② 두문자 보기 (Space)" : cardStep === 1 ? "③ 정본 조문 보기 (Space)" : "① 앞면부터 (Space)";
    h += '<div class="cardnav">' +
      '<button class="btn" type="button" data-act="card-prev">← 이전</button>' +
      '<button class="btn" type="button" data-act="card-flip">' + revealLabel + '</button>' +
      '<button class="btn" type="button" data-act="card-next">다음 카드 →</button>' +
      (!cardDue(c) ? '<button class="btn" type="button" data-act="reset-card-due" data-id="' + esc(c.id) + '">오늘 다시 보기(초기화)</button>' : '') +
      '</div>';

    box.innerHTML = h;
    paintedCardId = c.id;
    if (isDqQuiz && cardStep < 2) dqMount(c);
    if (recallMic.active) recallMicBtnPaint();
    const memoEl = $("#recallMemo");
    if (memoEl) {
      if (recallResizeObserver) recallResizeObserver.disconnect();
      if (typeof ResizeObserver !== "undefined") {
        recallResizeObserver = new ResizeObserver(function () { saveRecallMemoHeight(memoEl); });
        recallResizeObserver.observe(memoEl);
      }
      memoEl.addEventListener("mouseup", function () { saveRecallMemoHeight(memoEl); });
      memoEl.addEventListener("touchend", function () { saveRecallMemoHeight(memoEl); });
      recallClearBtnPaint();
    }
    paintDeckList(deck);
  }

  function paintDeckList(deck) {
    const box = $("#deckList");
    if (!box) return;
    if (!deck.length) { box.innerHTML = '<p class="empty">표시할 카드가 없습니다.</p>'; return; }
    box.innerHTML = deck.map((c, i) => {
      const st = cardState(c.id);
      let s;
      if (st && st.relearn) s = '<span class="cs due">재학습</span>';
      else if (!st || !st.nextReview) s = '<span class="cs new">새 카드</span>';
      else if (cardDue(c)) s = '<span class="cs due">오늘</span>';
      else s = '<span class="cs">' + esc(md(st.nextReview)) + '</span>';
      const lmark = isLeech(st) ? '<span class="cdue leech" title="누적 오답 ' + st.lapses + '회">거머리</span>' : '';
      return '<button class="crow' + (i === cardPos ? " on" : "") + '" type="button" data-act="card-jump" data-pos="' + i + '">' +
        '<span class="ccode">' + esc(c.code) + '</span>' +
        '<span class="cq">' + esc(c.q) + '</span>' +
        lmark + s + '</button>';
    }).join("");
  }

  // 문제(0) → 두문자(1) → 정본 조문(2) 순차 공개
  function advanceCard() {
    const deck = cardDeck();
    if (!deck.length) return;
    const c = deck[cardPos];
    if (cardStep === 0) cardStep = c.hint ? 1 : 2;
    else if (cardStep === 1) cardStep = 2;
    else cardStep = 0;
    paintStage();
  }

  function stepBack() {
    if (cardStep > 0) {
      const deck = cardDeck();
      const cc = deck.length ? deck[Math.max(0, Math.min(cardPos, deck.length - 1))] : null;
      // 결선도 카드(두문자 없음)는 ③ 정본에서 ←를 누르면 두문자 없는 ② 단계를 건너뛰고 ① 빈칸 퀴즈로 돌아간다.
      if (cardStep === 2 && cc && cc.diagram === "nftc602" && !cc.hint) cardStep = 0;
      else cardStep -= 1;
      paintStage(); return;
    }
    moveCard(-1);
  }

  function moveCard(delta) {
    const deck = cardDeck();
    if (!deck.length) return;
    cardPos = (cardPos + delta + deck.length) % deck.length;
    cardStep = 0;
    paintStage();
  }

  function gradeCard(c, g) {
    const gr = GRADES[g];
    if (!c || !gr) return;
    const prevDeck = cardDeck();
    const oldIdx = prevDeck.findIndex(x => x.id === c.id);
    const m = activeCardMap();
    const st = m[c.id] || { nextReview: null, interval: 0, reps: 0, last: null, grade: null, ease: 2.5, lapses: 0, relearn: false };
    const plan = planNextReview(st, g);
    st.interval = plan.days;
    st.ease = plan.ease;
    if (plan.fsrs) st.fsrs = plan.fsrs;   // FSRS-6 상태 { s, d, last } — SM-2 모드에서는 기존 fsrs 상태를 그대로 둔다
    st.reps = (Number(st.reps) || 0) + 1;
    st.last = today();
    st.grade = g;
    if (g <= 1) st.missDone = null;                        // 다시 흔들리면 저녁 목록에 되살린다
    else if (cardFilter === "today-miss") st.missDone = today();   // 이 탭에서 재확인을 마친 카드
    if (g === 0) {
      st.lapses = (Number(st.lapses) || 0) + 1;
      st.relearn = true;
      st.nextReview = today();
      setActiveRelearnQueue(activeRelearnQueue().filter(id => id !== c.id).concat([c.id]));
    } else {
      st.relearn = false;
      st.nextReview = plan.iso;      // 부하 분산으로 고른 날
      setActiveRelearnQueue(activeRelearnQueue().filter(id => id !== c.id));
    }
    m[c.id] = st;
    if (g <= 1) markTodayMiss(c.id);                       // 오늘 흔들린 카드로 기록(오늘 하루 유지)
    if (!clozeMode) delete recallDrafts[c.id];
    save(activeCardKey(), m);
    logCardGrade(g);   // 시간대별 암기 효율용 — 시각과 점수만

    const deck = cardDeck();
    if (!deck.length) {
      cardPos = 0;
    } else if (g === 0) {
      // 재학습 카드는 큐 뒤로 밀리고, 현재 자리에서 다음 카드를 이어서 표시
      cardPos = Math.min(Math.max(0, oldIdx), deck.length - 1);
      if (deck[cardPos].id === c.id && deck.length > 1) cardPos = 0;
    } else {
      const stillIdx = deck.findIndex(x => x.id === c.id);
      if (stillIdx >= 0) cardPos = (stillIdx + 1) % deck.length;
      else cardPos = Math.min(Math.max(0, oldIdx), deck.length - 1);
    }
    cardStep = 0;
    if (g === 0) toast("다시 · 오늘 세션 마지막에 한 번 더 나옵니다" + (st.lapses >= 3 ? " (거머리 카드)" : ""));
    else toast(gr.label + " · " + st.interval + "일 뒤(" + md(st.nextReview) + ")까지 덱에서 숨겼습니다");
    syncCardTabs();
    paintStage();
    renderChrome();
    if (g === 3) fhCelebrate(false);        // '완벽' — 오리 축하 액션(다른 탭에서도 미니 오리가 바로 반응)
  }

  function gradeByKey(n) {
    const deck = cardDeck();
    if (!deck.length) return;
    if (cardStep < 2) { toast("먼저 정본 조문까지 보세요 (Space)"); return; }
    gradeCard(deck[cardPos], n - 1);
  }

  /* ---------- 알림 설정 ---------- */
  function notifyTime() {
    const t = lsGet("fx27_notify_time");
    return /^\d{2}:\d{2}$/.test(t || "") ? t : NOTIFY_DEFAULT;
  }
  function notifyPerm() {
    return (typeof Notification !== "undefined") ? Notification.permission : "unsupported";
  }

  function notifySection() {
    const perm = notifyPerm();
    const label = perm === "granted" ? "켜짐" : perm === "denied" ? "차단됨" : perm === "unsupported" ? "지원 안 함" : "꺼짐";
    let h = '<div class="sec"><div class="sec-head"><h2>복습 알림</h2><span class="sub">브라우저 알림 + 캘린더(.ics)로 백그라운드 보완</span></div><div class="agrid">';

    h += '<div class="acard"><div class="ac-h"><span>브라우저 알림</span><span class="pill' + (perm === "granted" ? " on" : "") + '">' + label + '</span></div>' +
      '<p>복습할 카드가 있는 날, 정한 시각에 알림을 띄웁니다. 알림은 이 사이트를 열어 둔 동안 동작합니다.</p>' +
      '<div class="btns">';
    if (perm === "granted") {
      h += '<button class="btn blue" type="button" data-act="notify-test">테스트 알림</button>';
    } else if (perm === "denied") {
      h += '<button class="btn" type="button" disabled>권한 차단됨</button>';
    } else if (perm === "unsupported") {
      h += '<button class="btn" type="button" disabled>이 브라우저는 지원 안 함</button>';
    } else {
      h += '<button class="btn blue" type="button" data-act="notify-request">알림 켜기</button>';
    }
    h += '</div>' +
      (perm === "denied" ? '<div class="anote">주소창 왼쪽 자물쇠 → 알림 → 허용으로 바꾸면 켜집니다.</div>' : '') +
      (perm === "granted" ? '<div class="anote">오늘 알림 발송: ' + (lsGet("fx27_notify_last") === today() ? "보냄" : "아직") + '</div>' : '') +
      '</div>';

    h += '<div class="acard"><div class="ac-h"><span>알림 시각</span></div>' +
      '<p>매일 이 시각에 오늘 복습 분량을 알려 줍니다.</p>' +
      '<div class="btns"><input class="timein" id="notifyTime" type="time" value="' + esc(notifyTime()) + '" aria-label="알림 시각">' +
      '<button class="btn" type="button" data-act="notify-save">시각 저장</button></div>' +
      '<div class="anote">아이폰은 홈 화면에 추가한 웹앱에서만 브라우저 알림이 됩니다.</div></div>';

    h += '<div class="acard"><div class="ac-h"><span>캘린더 내보내기</span><span class="pill">.ics</span></div>' +
      '<p>암기카드 다음 복습일을 아이폰·PC 캘린더 일정으로 내려받습니다. 사이트를 닫아도 알림이 울립니다.</p>' +
      '<div class="btns"><button class="btn primary" type="button" data-act="ics">복습 일정 .ics 내려받기</button></div>' +
      '<div class="anote">받은 파일을 열면 캘린더에 바로 추가됩니다.</div></div>';

    h += '</div>' +
      '<div class="note">웹앱은 정적 사이트라 앱을 닫은 뒤의 푸시는 보내지 못합니다. 그래서 <b>캘린더(.ics)</b>를 함께 내보냅니다. 체크·복습 기록은 이 브라우저의 <code>localStorage</code>에만 저장됩니다.</div></div>';
    return h;
  }

  function requestNotify() {
    if (typeof Notification === "undefined") { toast("이 브라우저는 알림을 지원하지 않습니다."); return; }
    try {
      const p = Notification.requestPermission(function (res) { afterNotifyPermission(res); });
      if (p && typeof p.then === "function") p.then(afterNotifyPermission);
    } catch (e) {
      toast("알림 권한을 요청하지 못했습니다: " + e.message);
    }
  }
  function afterNotifyPermission(res) {
    if (view === "cards") renderCards();
    if (res === "granted") { toast("알림을 켰습니다 · 매일 " + notifyTime()); notifyTick(); }
    else if (res === "denied") toast("알림이 차단되었습니다. 자물쇠 아이콘에서 허용으로 바꿔 주세요.");
  }

  function testNotify() {
    const body = "지금 복습할 암기카드 " + dueCards().length + "장 · 카드 복습 도래 " + reviewCodes().length + "개 단원";
    try {
      new Notification("복습 시간입니다", { body: body, tag: "fx27-test" });
      toast("테스트 알림을 보냈습니다");
    } catch (e) {
      toast("알림을 띄우지 못했습니다: " + e.message);
    }
  }

  function notifyTick() {
    if (notifyPerm() !== "granted") return;
    const now = new Date();
    const parts = notifyTime().split(":");
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), +parts[0], +parts[1], 0, 0);
    if (now.getTime() < target.getTime()) return;
    if (lsGet("fx27_notify_last") === today()) return;
    const due = dueCards().length, units = reviewCodes().length;
    if (!due && !units) return;
    try {
      new Notification("오늘 복습 " + due + "장 · 단원 " + units + "개", {
        body: "암기카드 " + due + "장, 카드 복습 도래 " + units + "개 단원이 기다립니다.",
        tag: "fx27-" + today()
      });
    } catch (e) { return; }
    lsSet("fx27_notify_last", today());
  }

  /* ---------- 캘린더 .ics ---------- */
  function icsText(s) {
    return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  }
  function icsFold(line) {
    const enc = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;
    const bytesOf = ch => enc ? enc.encode(ch).length : 1;
    const out = [];
    let cur = "", used = 0, first = true;
    for (const ch of line) {
      const b = bytesOf(ch);
      if (used + b > (first ? 74 : 73)) { out.push(cur); cur = ch; used = b; first = false; }
      else { cur += ch; used += b; }
    }
    out.push(cur);
    return out.join("\r\n ");
  }
  function icsStamp() {
    const d = new Date();
    return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + "T" +
      pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + "Z";
  }

  function buildIcs() {
    const time = notifyTime().split(":");
    const start = pad(+time[0]) + pad(+time[1]) + "00";
    const endMin = (+time[0]) * 60 + (+time[1]) + 30;
    const end = pad(Math.floor(endMin / 60) % 24) + pad(endMin % 60) + "00";
    const stamp = icsStamp();
    const events = [];

    // 단원 +3/+7/+14일 복습 일정은 2026-12-15 단계 체크 제거와 함께 내보내지 않는다 — 남은 복습 일정은 암기카드 nextReview 하나로 통일.
    const byDate = {};
    CARDS.forEach(c => {
      const st = S.cards[c.id];
      if (!st || !st.nextReview) return;
      (byDate[st.nextReview] = byDate[st.nextReview] || []).push(c);
    });
    Object.keys(byDate).sort().forEach(d => {
      if (diffDays(d, today()) < 0) return;
      const list = byDate[d];
      const codes = {};
      list.forEach(c => { codes[c.code] = (codes[c.code] || 0) + 1; });
      const parts = Object.keys(codes).sort().map(k => gameCodeLabel(k) + " " + codes[k] + "장").join(" · ");
      events.push({
        uid: "fx27-cards-" + d.replace(/-/g, "") + "@fire-exam-2027",
        date: d,
        title: "[소방] 암기카드 복습 " + list.length + "장",
        desc: parts + " — 웹앱 암기카드 탭에서 오늘 복습을 엽니다."
      });
    });

    const lines = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//fire-exam-2027//review//KO",
      "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "X-WR-CALNAME:소방시설관리사 2027 복습", "X-WR-TIMEZONE:Asia/Seoul"
    ];
    events.forEach(e => {
      lines.push("BEGIN:VEVENT");
      lines.push("UID:" + e.uid);
      lines.push("DTSTAMP:" + stamp);
      lines.push("DTSTART:" + e.date.replace(/-/g, "") + "T" + start);
      lines.push("DTEND:" + e.date.replace(/-/g, "") + "T" + end);
      lines.push("SUMMARY:" + icsText(e.title));
      lines.push("DESCRIPTION:" + icsText(e.desc));
      lines.push("BEGIN:VALARM", "TRIGGER:-PT0M", "ACTION:DISPLAY", "DESCRIPTION:" + icsText(e.title), "END:VALARM");
      lines.push("END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    return { body: lines.map(icsFold).join("\r\n") + "\r\n", count: events.length };
  }

  function exportIcs() {
    const built = buildIcs();
    if (!built.count) { toast("내보낼 복습 일정이 없습니다. 먼저 1회독 체크나 카드 복습을 기록하세요."); return; }
    const name = "소방시설관리사-복습알림-" + today() + ".ics";
    try {
      const blob = new Blob([built.body], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast(built.count + "개 일정을 담은 .ics를 내려받았습니다");
    } catch (e) {
      toast("내보내기에 실패했습니다: " + e.message);
    }
  }

  function cardCurrent() {
    const deck = cardDeck();
    if (!deck.length) return null;
    return deck[Math.max(0, Math.min(cardPos, deck.length - 1))];
  }

  /* ---------- 말로 채점 ----------
     마이크가 켜져 있을 때 "다시 채점·애매 채점·알겠음 채점·완벽 채점"을 알아듣고,
     ③ 정본 화면의 '🎤 말로 채점' 대기 상태에서는 "다시·애매·알겠음·완벽" 한 마디로도 채점한다. */
  const voiceGrade = { active: false, want: false, rec: null, cardId: null, msg: "", restarts: 0 };
  const VOICE_GRADE_SUFFIX = [
    { re: /(?:다시|모름)\s*채점/, g: 0 },
    { re: /(?:애매|어려움)\s*채점/, g: 1 },
    { re: /(?:알겠음|좋음)\s*채점/, g: 2 },
    { re: /완벽\s*채점/, g: 3 }
  ];
  const VOICE_GRADE_WORD = [
    { re: /^(?:다시|모름)$/, g: 0 },
    { re: /^(?:애매|어려움)$/, g: 1 },
    { re: /^(?:알겠음|좋음)$/, g: 2 },
    { re: /^완벽$/, g: 3 }
  ];
  function voiceGradeNorm(raw) {
    return micNorm(raw).replace(/[.,!?~]/g, " ").replace(/\s+/g, " ").trim();
  }
  function voiceGradeMatch(raw, allowBare) {
    const t = voiceGradeNorm(raw);
    if (!t) return null;
    for (let i = 0; i < VOICE_GRADE_SUFFIX.length; i++) {
      if (VOICE_GRADE_SUFFIX[i].re.test(t)) return { g: VOICE_GRADE_SUFFIX[i].g };
    }
    if (allowBare) {
      for (let i = 0; i < VOICE_GRADE_WORD.length; i++) {
        if (VOICE_GRADE_WORD[i].re.test(t)) return { g: VOICE_GRADE_WORD[i].g };
      }
    }
    return null;
  }
  function performVoiceGrade(g) {
    const c = cardCurrent();
    if (!c || !GRADES[g]) return false;
    if (recallMic.active) recallMicStop(true, "");
    if (voiceGrade.active) voiceGradeStop("");
    gradeCard(c, g);
    return true;
  }
  function voiceGradeStart() {
    const Ctor = recallMicCtor();
    if (!Ctor) { toast(RECALL_MIC_NOSUP); return; }
    if (voiceGrade.active) return;
    if (cardStep !== 2) { toast("③ 정본 조문 화면에서만 말로 채점할 수 있어요"); return; }
    const id = paintedCardId;
    if (!id) return;
    voiceGrade.active = true; voiceGrade.want = true; voiceGrade.cardId = id;
    voiceGrade.msg = ""; voiceGrade.restarts = 0;
    let rec;
    try { rec = new Ctor(); } catch (e) { voiceGrade.active = false; voiceGrade.want = false; toast(RECALL_MIC_NOSUP); return; }
    try { rec.lang = "ko-KR"; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1; } catch (e) {}
    rec.onresult = function (ev) {
      if (voiceGrade.rec !== rec) return;
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i];
        if (!r || !r.isFinal) continue;
        const txt = String((r[0] && r[0].transcript) || "");
        const vg = voiceGradeMatch(txt, true);
        if (vg) { voiceGrade.restarts = 0; performVoiceGrade(vg.g); return; }
      }
    };
    rec.onerror = function (ev) {
      if (voiceGrade.rec !== rec) return;
      const err = ev && ev.error ? String(ev.error) : "";
      if (err === "not-allowed" || err === "service-not-allowed") voiceGradeStop(RECALL_MIC_DENY);
      else if (err === "audio-capture") voiceGradeStop(RECALL_MIC_NOCAP);
    };
    rec.onend = function () {
      if (voiceGrade.rec !== rec || !voiceGrade.want) return;
      voiceGrade.restarts += 1;
      if (voiceGrade.restarts > 40) { voiceGradeStop(RECALL_MIC_STOPPED); return; }
      setTimeout(function () {
        if (voiceGrade.rec !== rec || !voiceGrade.want) return;
        try { rec.start(); } catch (e) { voiceGradeStop(RECALL_MIC_STOPPED); }
      }, 150);
    };
    voiceGrade.rec = rec;
    try { rec.start(); } catch (e) { voiceGrade.rec = null; voiceGrade.active = false; voiceGrade.want = false; toast(RECALL_MIC_STOPPED); return; }
    paintStage();
  }
  function voiceGradeStop(msg) {
    const was = voiceGrade.active;
    voiceGrade.want = false; voiceGrade.active = false;
    const rec = voiceGrade.rec; voiceGrade.rec = null;
    if (rec) { try { rec.onresult = null; rec.onerror = null; rec.onend = null; rec.stop(); } catch (e) {} }
    voiceGrade.msg = msg || "";
    if (msg) toast(msg);
    if (was && paintedCardId) {
      const btn = $("#voiceGradeBtn"), st = $("#voiceGradeState");
      if (btn) { btn.classList.remove("on"); btn.setAttribute("aria-pressed", "false"); btn.textContent = "🎤 말로 채점"; }
      if (st) { st.textContent = msg || ""; st.classList.remove("on"); }
      const hint = $("#voiceGradeHint"); if (hint) hint.hidden = true;
    }
  }
  function voiceGradeToggle() {
    if (voiceGrade.active) { voiceGradeStop(""); paintStage(); return; }
    voiceGradeStart();
  }
  function cardDrillBtnInline(c) { return cardDrillBtnHtml(c); }
  function micStageBtnsHtml(c) {
    const vgOn = !!(voiceGrade.active && voiceGrade.cardId === c.id && cardStep === 2);
    return '<button class="mic-btn grade-mic' + (vgOn ? " on" : "") + '" id="voiceGradeBtn" type="button" data-act="voice-grade-toggle" aria-pressed="' + (vgOn ? "true" : "false") + '" title="‘다시’·‘애매’·‘알겠음’·‘완벽’이라고 말해 채점합니다">' + (vgOn ? "■ 말로 채점 중지" : "🎤 말로 채점") + '</button>' +
      '<span class="mic-state' + (vgOn ? " on" : "") + '" id="voiceGradeState" role="status" aria-live="polite">' + esc(vgOn ? (voiceGrade.msg || "듣는 중… ‘다시·애매·알겠음·완벽’") : (voiceGrade.msg || "")) + '</span>';
  }
  function micStageHintHtml(c) {
    const vgOn = !!(voiceGrade.active && voiceGrade.cardId === c.id && cardStep === 2);
    return vgOn ? '<div class="mic-hint" id="voiceGradeHint">음성 채점: “다시” · “애매” · “알겠음” · “완벽” (또는 “다시 채점”) — 이 화면에서만 동작합니다.</div>' : '';
  }

  /* ================= 5.55 두문자 퍼즐 (🎮 게임) =================
     · 문제 풀은 cards.js 의 hint 를 그때그때 읽어 만든다 — 새 단원·카드를 추가하면 게임에도 자동으로 들어온다.
     · 점수·콤보·최단 시간은 fx27_game_stats 한 키에만 쌓는다.
       암기카드 복습 일정(fx27_cards · fx27_cloze_cards · fx27_sub)은 게임이 건드리지 않는다.
     · 결과 화면에서 사용자가 직접 '[! 약점 마킹]'을 누를 때만 그 카드의 weakItems 에 항목 번호가 더해진다
       (nextReview·interval·ease 등 복습 일정 값은 그대로 다시 기록한다). */

  const GAME_KEY = "fx27_game_stats";
  const GAME_UNITS = [
    { code: "all", label: "전체" },
    { code: "102", label: "102 옥내소화전" },
    { code: "103", label: "103 스프링클러" },
    { code: "203", label: "203 자동화재탐지" },
    { code: "501", label: "501 제연" },
    { code: "501A", label: "501A 특별피난계단 제연" },
    { code: "106", label: "106 이산화탄소" },
    { code: "107", label: "107 할론" },
    { code: "107A", label: "107A 청정소화약제" },
    { code: "101", label: "101 소화기구" },
    { code: "104", label: "104 물분무" },
    { code: "104A", label: "104A 미분무" },
    { code: "105", label: "105 포소화설비" },
    { code: "108", label: "108 분말소화설비" },
    { code: "109", label: "109 옥외소화전설비" },
    { code: "110", label: "110 고체에어로졸소화설비" },
    { code: "201", label: "201 비상경보설비" },
    { code: "202", label: "202 비상방송설비" },
    { code: "204", label: "204 자동화재속보설비" },
    { code: "205", label: "205 누전경보기" },
    { code: "206", label: "206 가스누설경보기" },
    { code: "301", label: "301 피난기구" },
    { code: "303", label: "303 유도등 및 유도표지" },
    { code: "401", label: "401 상수도소화용수설비" },
    { code: "502", label: "502 연결송수관설비" },
    { code: "503", label: "503 연결살수설비" },
    { code: "504", label: "504 비상콘센트설비" },
    { code: "505", label: "505 무선통신보조설비" },
    { code: "602", label: "602 비상전원수전설비" },
    { code: "603", label: "603 도로터널" },
    { code: "604", label: "604 고층건축물" },
    { code: "605", label: "605 지하구" },
    { code: "607", label: "607 전기저장시설" }
  ];
  /* 단원 코드 → 표시 이름 */
  function gameCodeLabel(code) {
    return "NFTC " + code;
  }
  /* ---------- 2026-12-17 게임 스마트 필터 (🔥 흔들린 조문 · 🔢 숫자·수치 약점) ----------
     새 저장 키를 만들지 않고 fx27_cards(암기카드 상태)만 읽어 출제 범위를 좁힌다.
     · 흔들린 조문 = lapses > 0(오답 누적) 또는 최근 난이도 다시(0)·어려움(1), 재학습 대기, 오늘 흔들림
     · 숫자·수치 약점 = '걸린 포인트' 태그(missTags)에 num 이 찍힌 카드 */
  const GAME_SMART_UNITS = [
    { code: "wobble", label: "🔥 흔들린 조문", empty: "아직 흔들린 조문이 없습니다 — 전체 문제로 플레이할 수 있어요" },
    { code: "numweak", label: "🔢 숫자·수치 약점", empty: "아직 숫자·수치 약점으로 표시한 조문이 없습니다 — 전체 문제로 플레이할 수 있어요" }
  ];
  function gameSmartDef(code) {
    for (let i = 0; i < GAME_SMART_UNITS.length; i++) if (GAME_SMART_UNITS[i].code === code) return GAME_SMART_UNITS[i];
    return null;
  }
  function gameWobbleSet() {
    const d = today();
    const set = {};
    CARDS.forEach(function (c) {
      const st = S.cards[c.id];
      if (!st) return;
      if ((Number(st.lapses) || 0) > 0 || st.grade === 0 || st.grade === 1 || st.relearn ||
          st.todayMiss === d || (st.last === d && (st.grade === 0 || st.grade === 1))) set[c.id] = true;
    });
    return set;
  }
  function gameNumWeakSet() {
    const set = {};
    CARDS.forEach(function (c) {
      const st = S.cards[c.id];
      if (st && Array.isArray(st.missTags) && st.missTags.indexOf("num") >= 0) set[c.id] = true;
    });
    return set;
  }
  function gameSmartSetFor(code) {
    if (code === "wobble") return gameWobbleSet();
    if (code === "numweak") return gameNumWeakSet();
    return null;
  }
  function gameSmartMatch() { return gameSmartSetFor(gameUnit); }
  function gameUnitName(code) {
    if (code === "all") return "전체 단원";
    const sd = gameSmartDef(code);
    if (sd) return sd.label;
    return gameCodeLabel(code) + " 단원";
  }
  function gameSmartCount(code) {
    const sm = gameSmartSetFor(code);
    if (!sm) return 0;
    const gcards = gameAllCards();
    let n = 0;
    CARDS.forEach(function (c) {
      if (!sm[c.id]) return;
      const ab = gcards.some(function (x) { return x.id === c.id; }) && gamePlayable(c);
      const cl = TIME_BANK.some(function (q) { return q.cardId === c.id; });
      const ins = INSPECT_BANK.some(function (q) { return q.cardId === c.id; });
      if (ab || cl || ins) n++;
    });
    return n;
  }
  /* 한 판은 '선택한 단원 전체'를 카드 순서대로 끝까지 도는 것이 기본이다(랜덤 5문제로 끊지 않는다). */
  const GAME_PAIR_N = 4;       // 모드 B 한 라운드 짝 수 — 단원 전체를 4쌍씩 이어서 완주
  const GAME_PENALTY = 2;      // 모드 B 실수 1회 = +2초
  const GAME_AUTO_NEXT = 8000; // 모드 A 정답 확인 후 자동 진행
  const GAME_MAX_TOKENS = 20;  // 모드 A/B 한 문제의 최대 토큰 수 — 한 글자씩 쪼개도 기존 카드가 빠지지 않는 상한

  /* 모드 C · 수치·OX 타임어택 — 문항은 cards.js 의 FX_TIMEATTACK 에서 읽는다. */
  const TIME_BANK = Array.isArray(window.FX_TIMEATTACK) ? window.FX_TIMEATTACK : [];
  const TIME_SECONDS = 60;      // 시작 제한시간
  const TIME_GAIN_SEC = 4;      // 정답 1개마다 +4초(상한 없이 누적)
  const TIME_FEED_RIGHT = 260;  // 정답 피드백 뒤 다음 문제까지
  const TIME_FEED_WRONG = 1000; // 오답 정답 근거를 보여 주는 시간

  let gameMode = null;         // null(모드 선택) | "A" | "B" | "C" | "D"
  let gameUnit = "all";
  let gameOrder = "seq";       // "seq"(📋 순서대로, 기본) | "random"(🔀 랜덤 출제) — 새 저장 키 없이 세션 메모리
  let gameA = null;
  let gameB = null;
  let gameC = null;
  let gameD = null;            // 모드 D · 현장 점검 (아래 5.55-D 에서 다룬다)
  let gameTick = null;         // 모드 B 타이머
  let gameAuto = null;         // 모드 A 자동 진행
  let gameCTimer = null;       // 모드 C 카운트다운
  let gameCFeed = null;        // 모드 C 피드백 뒤 다음 문제
  let gamePauseAt = 0;         // 다른 탭에 다녀온 시간은 기록에서 뺀다
  const GAME_TOKENS = {};      // 카드별 토큰 캐시

  // v2 — 모든 모드를 '단원 전체 순차'로 바꿔 한 판 길이가 달라졌다. 모드 B 최단 시간은 다시 잰다.
  const STATS_V = 2;

  function blankCBucket() {
    return { plays: 0, bestScore: 0, bestRight: 0, bestCombo: 0, byUnit: {} };
  }
  function readCBucket(v) {
    const out = blankCBucket();
    if (!v || typeof v !== "object") return out;
    out.plays = Number(v.plays) || 0;
    out.bestScore = Number(v.bestScore) || 0;
    out.bestRight = Number(v.bestRight) || 0;
    out.bestCombo = Number(v.bestCombo) || 0;
    if (v.byUnit && typeof v.byUnit === "object") {
      Object.keys(v.byUnit).forEach(k => {
        const u = v.byUnit[k];
        if (!u || typeof u !== "object") return;
        out.byUnit[k] = {
          plays: Number(u.plays) || 0,
          bestScore: Number(u.bestScore) || 0,
          bestRight: Number(u.bestRight) || 0,
          bestCombo: Number(u.bestCombo) || 0
        };
      });
    }
    return out;
  }

  function blankGameStats() {
    return {
      v: STATS_V, updated: null,
      A: { plays: 0, bestScore: 0, bestCombo: 0, byUnit: {} },
      B: { plays: 0, bestTime: null, byUnit: {} },
      C: blankCBucket(),
      D: { plays: 0, bestScore: 0, bestGrade: null, byUnit: {} }
    };
  }

  function loadGameStats() {
    const st = blankGameStats();
    const o = readJSON(GAME_KEY);
    if (!o || typeof o !== "object") return st;
    const oldV = Number(o.v) || 1;
    st.updated = typeof o.updated === "string" ? o.updated : null;
    if (o.A && typeof o.A === "object") {
      st.A.plays = Number(o.A.plays) || 0;
      st.A.bestScore = Number(o.A.bestScore) || 0;
      st.A.bestCombo = Number(o.A.bestCombo) || 0;
      if (o.A.byUnit && typeof o.A.byUnit === "object") {
        Object.keys(o.A.byUnit).forEach(k => {
          const v = o.A.byUnit[k];
          if (!v || typeof v !== "object") return;
          st.A.byUnit[k] = {
            plays: Number(v.plays) || 0,
            bestScore: Number(v.bestScore) || 0,
            bestCombo: Number(v.bestCombo) || 0
          };
        });
      }
    }
    if (o.B && typeof o.B === "object") {
      st.B.plays = Number(o.B.plays) || 0;
      st.B.bestTime = Number.isFinite(Number(o.B.bestTime)) && o.B.bestTime !== null ? Number(o.B.bestTime) : null;
      if (o.B.byUnit && typeof o.B.byUnit === "object") {
        Object.keys(o.B.byUnit).forEach(k => {
          const v = o.B.byUnit[k];
          if (!v || typeof v !== "object") return;
          st.B.byUnit[k] = {
            plays: Number(v.plays) || 0,
            bestTime: Number.isFinite(Number(v.bestTime)) && v.bestTime !== null ? Number(v.bestTime) : null
          };
        });
      }
    }
    if (oldV < STATS_V) {
      // 옛 기록은 5문제·4쌍 판이라 새 '단원 전체' 판과 길이가 다르다 — 모드 B 최단 시간은 비교가 안 되므로 비운다.
      st.B.bestTime = null;
      Object.keys(st.B.byUnit).forEach(k => { st.B.byUnit[k].bestTime = null; });
    }
    st.C = readCBucket(o.C);
    if (o.D && typeof o.D === "object") {
      st.D.plays = Number(o.D.plays) || 0;
      st.D.bestScore = Number(o.D.bestScore) || 0;
      st.D.bestGrade = typeof o.D.bestGrade === "string" ? o.D.bestGrade : null;
      if (o.D.byUnit && typeof o.D.byUnit === "object") {
        Object.keys(o.D.byUnit).forEach(k => {
          const v = o.D.byUnit[k];
          if (!v || typeof v !== "object") return;
          st.D.byUnit[k] = {
            plays: Number(v.plays) || 0,
            bestScore: Number(v.bestScore) || 0,
            bestGrade: typeof v.bestGrade === "string" ? v.bestGrade : null
          };
        });
      }
    }
    return st;
  }

  let gameStats = loadGameStats();

  function gameRecA() {
    if (!gameStats.A.byUnit[gameUnit]) gameStats.A.byUnit[gameUnit] = { plays: 0, bestScore: 0, bestCombo: 0 };
    return gameStats.A.byUnit[gameUnit];
  }
  function gameRecB() {
    if (!gameStats.B.byUnit[gameUnit]) gameStats.B.byUnit[gameUnit] = { plays: 0, bestTime: null };
    return gameStats.B.byUnit[gameUnit];
  }
  function gameRecCBucket() {
    const bag = gameStats.C;
    if (!bag.byUnit[gameUnit]) bag.byUnit[gameUnit] = { plays: 0, bestScore: 0, bestRight: 0, bestCombo: 0 };
    return bag.byUnit[gameUnit];
  }
  function gameRecC() {
    return gameRecCBucket();
  }
  function gameRecD() {
    if (!gameStats.D.byUnit[gameUnit]) gameStats.D.byUnit[gameUnit] = { plays: 0, bestScore: 0, bestGrade: null };
    return gameStats.D.byUnit[gameUnit];
  }

  /* ---------- 두문자 토큰화 ----------
     "축·전·자"                    → 축 · 전 · 자
     "설치장소 7연2, 바3 / 설치제외 둘·하·가" → 설치장소 · 7연2 · 바3 · 설치제외 · 둘 · 하 · 가
     "특(정·펄·불·가)·실"          → 특 · 정 · 펄 · 불 · 가 · 실
     "가·10·최·고·지 (또는 …)"      → 가 · 10 · 최 · 고 · 지   (괄호는 보충 설명으로 따로)
     "직 5 장 1/2, 공집위"          → 직 · 5 · 장 · 1/2 · 공집위  (공백 없는 '/'는 값의 일부)

     2026-12-17l — 게임(모드 A·B)은 두문자를 **한 글자씩** 낸다: splitHangul=true 로 부르면
     순수 한글 음절 덩어리(차배바가 · 물고운 · 화초점문시공 …)를 글자마다 쪼갠다.
     숫자·영문·기호가 섞인 값(7연2 · 1/2 · 10cm · 260℃ · P형 · 60331-1)은 숫자가 깨지지 않도록
     한 덩어리로 그대로 둔다. 암기카드·소방링고가 쓰는 c.hint 원문은 건드리지 않는다. */
  const HINT_HANGUL_ONLY = /^[가-힣]+$/;
  function hintParts(hint, splitHangul) {
    let s = String(hint == null ? "" : hint);
    const notes = [];
    // 앞에 공백이 있는 괄호는 보충 설명이라 토큰에서 분리한다. 글자에 붙은 괄호("특(정·펄…)")는 토큰 경계로만 쓴다.
    s = s.replace(/(\s)[(（]([^()（）]*)[)）]/g, function (m, sp, inner) {
      const t = String(inner).replace(/\s+/g, " ").trim();
      if (t) notes.push(t);
      return " ";
    });
    // 공백이 붙은 '/'만 구분자로 본다 — "1/2", "7연2/바3" 같은 값은 한 토큰으로 남긴다.
    s = s.replace(/\s*\/\s*/g, function (m) { return /\s/.test(m) ? "|" : m; });
    s = s.replace(/[·,、]/g, "|")
         .replace(/[—–]/g, "|")
         .replace(/[()（）\[\]{}]/g, "|");
    // 2026-12-26 — 두문자 안의 하이픈("피길-호관표" 등)은 묶음 구분자로 본다(숫자 사이 하이픈 "60331-1"은 그대로).
    s = s.replace(/([가-힣])[-‐‑](?=[가-힣])/g, "$1|");
    const skip = { "또는": 1, "또": 1, "및": 1, "그리고": 1 };
    const tokens = [];
    s.split(/[\s|]+/).forEach(raw => {
      const t = String(raw).replace(/^[.\-]+/, "").replace(/\.+$/, "").trim();
      if (!t || skip[t]) return;
      if (splitHangul && t.length > 1 && HINT_HANGUL_ONLY.test(t)) {
        for (let k = 0; k < t.length; k++) tokens.push(t.charAt(k));
        return;
      }
      // 2026-12-21e — 공백 없이 한글 음절 덩어리 뒤에 숫자가 붙은 두문자(출제보조표전방50)는
      // 한글은 한 글자씩, 숫자 덩어리(50)는 한 토큰으로 따로 낸다. '외5'·'7연2'·'20분'처럼
      // 한 글자+숫자거나 숫자가 앞/안에 있는 값은 기존처럼 한 토큰 그대로 둔다.
      if (splitHangul) {
        const hm = t.match(/^([가-힣]{2,})([0-9]+)$/);
        if (hm) {
          for (let k = 0; k < hm[1].length; k++) tokens.push(hm[1].charAt(k));
          tokens.push(hm[2]);
          return;
        }
      }
      tokens.push(t);
    });
    return { tokens: tokens, note: notes.join(" · ") };
  }

  function gameAllCards() {
    return CARDS.filter(c => c && c.hint && c.kind !== "num" && !/^num-/.test(c.id) && c.title);
  }
  function gameTokensOf(c) {
    // 게임은 두문자를 한 글자씩 낸다(숫자·단위가 붙은 값은 한 덩어리) — 2026-12-17l
    if (!GAME_TOKENS[c.id]) GAME_TOKENS[c.id] = hintParts(c.hint, true);
    return GAME_TOKENS[c.id].tokens;
  }
  // 2~20토큰 · 토큰 길이 12자 이하 · '=' 같은 계산 기호가 없는 카드만 게임에 쓴다.
  //  한 글자씩 쪼개면 토큰 수가 2~3배가 되므로 상한을 10 → 20으로 올렸다(기존에 나오던 카드가 빠지지 않게).
  function gamePlayable(c) {
    const t = gameTokensOf(c);
    if (t.length < 2 || t.length > GAME_MAX_TOKENS) return false;
    return t.every(x => x.length <= 12 && x.indexOf("=") < 0);
  }
  function gamePool() {
    const all = gameAllCards();
    const sm = gameSmartMatch();
    if (sm) return all.filter(c => sm[c.id]);
    return gameUnit === "all" ? all : all.filter(c => c.code === gameUnit);
  }
  function gameProblems() { return gamePool().filter(gamePlayable); }
  function gameUnitCount(code) {
    const sm = gameSmartSetFor(code);
    if (sm) return gameAllCards().filter(c => sm[c.id] && gamePlayable(c)).length;
    return gameAllCards().filter(c => (code === "all" || c.code === code) && gamePlayable(c)).length;
  }

  // 모드 C 문항 — cards.js 의 FX_TIMEATTACK 에서 단원별로 고른다.
  function gameCProblems() {
    const sm = gameSmartMatch();
    if (sm) return TIME_BANK.filter(q => sm[q.cardId]);
    return TIME_BANK.filter(q => gameUnit === "all" || q.code === gameUnit);
  }
  function gameCUnitCount(code) {
    const sm = gameSmartSetFor(code);
    if (sm) return TIME_BANK.filter(q => sm[q.cardId]).length;
    return TIME_BANK.filter(q => code === "all" || q.code === code).length;
  }

  function gameShuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- 🔀 출제 순서 (2026-12-18c) ----------
     · 기본값은 📋 순서대로 — 카드 데이터 순서 그대로라 기존 동작과 100% 같다.
     · 🔀 랜덤 출제를 켜면 **네 모드(A·B·C·D) 모두** 문제 배열을 gameShuffle 로 섞어 낸다.
       문제 수는 그대로 — 선택한 단원의 문제를 빠짐없이 한 번씩 낸다(랜덤 5문제로 끊지 않는다).
     · 저장 키를 새로 만들지 않는다(세션 메모리) — 새로고침하면 📋 순서대로 로 돌아간다. */
  function gameOrderPool(arr) {
    return gameOrder === "random" ? gameShuffle(arr) : arr.slice();
  }
  function gameOrderWord(seqWord, randomWord) {
    return gameOrder === "random" ? randomWord : seqWord;
  }
  // 지금 판이 아직 도는 중인지(결과 화면·모드 선택 화면과 구분).
  function gameIsPlaying() {
    if (gameMode === "A") return !!(gameA && !gameA.ended);
    if (gameMode === "B") return !!(gameB && !gameB.done);
    if (gameMode === "C") return !!(gameC && !gameC.ended);
    if (gameMode === "D") return !!(gameD && !gameD.ended);
    return false;
  }
  function gameStartMode(m) {
    if (m === "B") gameStartB(); else if (m === "C") gameStartC(); else if (m === "D") gameStartD(); else gameStartA();
  }
  /* 순서 토글 — 모드 선택 화면이나 결과 화면에서는 상태만 바꾸고,
     플레이 도중이면 헷갈리지 않게 그 모드를 새 순서로 처음부터 다시 시작한다(다시 하기와 같은 규칙). */
  function gameSetOrder(o) {
    const next = o === "random" ? "random" : "seq";
    if (next === gameOrder) return;
    gameOrder = next;
    const playing = gameIsPlaying() ? gameMode : null;
    if (playing) gameStartMode(playing);
    else renderGame();
    toast(next === "random" ? "🔀 랜덤 출제 — 단원 전체를 무작위 순서로 한 번씩 냅니다" : "📋 순서대로 — 카드 순서대로 단원 전체를 한 번씩 냅니다");
  }

  // 함정 토큰 — 같은 카드가 아닌 다른 카드의 토큰에서 고른다(정답에 없는 것만).
  //  2026-12-17l: 게임은 두문자를 한 글자씩 내므로 함정도 **한 글자**를 먼저 고르고,
  //  같은 단원(같은 NFTC) 카드의 글자를 먼저 쓴다 — 다른 단원 글자가 섞이면 티가 나서 연습이 안 된다.
  //  같은 단원·한 글자 함정이 모자랄 때만 전체 카드·다른 길이 토큰으로 넘어간다.
  function gameDecoys(answer, cardId, n) {
    const answerSet = {};
    answer.forEach(t => { answerSet[t] = 1; });
    const wantSingle = answer.some(t => t.length === 1);
    const card = CARDS.find(c => c.id === cardId);
    const near = [], far = [];   // near: 같은 단원 / far: 그 밖의 카드
    gameAllCards().forEach(c => {
      if (c.id === cardId) return;
      if (card && c.code === card.code) near.push(c); else far.push(c);
    });
    const seen = {};
    function collect(cards, singleOnly) {
      const out = [];
      cards.forEach(c => {
        gameTokensOf(c).forEach(t => {
          if (answerSet[t] || t.length > 5 || seen[t]) return;
          if (singleOnly && t.length !== 1) return;
          seen[t] = 1;
          out.push(t);
        });
      });
      return out;
    }
    const pick = [];
    const groups = wantSingle
      ? [[near, true], [far, true], [near, false], [far, false]]
      : [[near, false], [far, false]];
    for (let k = 0; k < groups.length && pick.length < n; k++) {
      const cand = gameShuffle(collect(groups[k][0], groups[k][1])).slice(0, n - pick.length);
      for (let j = 0; j < cand.length; j++) pick.push(cand[j]);
    }
    return pick;
  }

  function clearGameTimers() {
    if (gameTick) { clearInterval(gameTick); gameTick = null; }
    if (gameAuto) { clearTimeout(gameAuto); gameAuto = null; }
    if (gameCTimer) { clearInterval(gameCTimer); gameCTimer = null; }
    if (gameCFeed) { clearTimeout(gameCFeed); gameCFeed = null; }
  }
  function gameOnLeave() {
    // 모드 C 는 판을 살려 두고 시계만 멈춘다 — 돌아오면 이어서 센다.
    if (gameMode === "C") gameCPause();
    else clearGameTimers();
    if (!gamePauseAt) gamePauseAt = Date.now();
  }
  function gameOnEnter() {
    if (!gamePauseAt) return;
    const gap = Date.now() - gamePauseAt;
    gamePauseAt = 0;
    if (gameA && !gameA.ended) gameA.startedAt += gap;
    if (gameB && !gameB.done) gameB.startedAt += gap;
    if (gameD && !gameD.ended) gameD.startedAt += gap;
    if (gameMode === "C") gameCResume();
  }
  function gameExit() {
    clearGameTimers();
    gamePauseAt = 0;
    gameMode = null; gameA = null; gameB = null; gameC = null; gameD = null;
    renderGame();
  }

  /* ---------- 모드 A · 두문자 순서 조립 ---------- */
  function gameStartA() {
    const pool = gameProblems();
    if (!pool.length) { toast("이 단원에는 아직 게임으로 낼 카드가 없습니다."); return; }
    clearGameTimers();
    gamePauseAt = 0;
    gameB = null; gameC = null; gameD = null;
    gameMode = "A";
    gameA = {
      queue: gameOrderPool(pool),   // 선택한 단원의 카드를 순서대로(🔀 이면 섞어서) 한 번씩
      i: 0, score: 0, combo: 0, maxCombo: 0, mistakes: 0,
      wrong: {}, shown: {}, passed: {},      // 실수한 조문 · 정답을 본 조문 · 건너뛴 조문
      reveals: 0, passes: 0,
      startedAt: Date.now(), elapsed: 0, ended: false, cur: null, newBest: false
    };
    gameANext();
    renderGame();
  }

  function gameANext() {
    const a = gameA;
    if (!a) return;
    const c = a.queue[a.i];
    const answer = gameTokensOf(c);
    const decoys = gameDecoys(answer, c.id, 2);
    a.cur = {
      card: c,
      answer: answer,
      placed: [],          // [{ t, i }]
      pool: gameShuffle(answer.map(t => ({ t: t, used: false })).concat(decoys.map(t => ({ t: t, used: false })))),
      wrong: 0,
      done: false
    };
  }

  function gameTapToken(i) {
    const a = gameA;
    if (!a || !a.cur || a.cur.done) return;
    const p = a.cur.pool[i];
    if (!p || p.used) return;
    const idx = a.cur.placed.length;
    if (idx >= a.cur.answer.length) return;
    const btn = $('#gTokens .gtok[data-i="' + i + '"]');
    if (p.t === a.cur.answer[idx]) {
      p.used = true;
      a.cur.placed.push({ t: p.t, i: i });
      a.score += 10 + Math.min(a.combo, 5) * 2;
      a.combo += 1;
      if (a.combo > a.maxCombo) a.maxCombo = a.combo;
      if (btn) { btn.classList.add("used"); btn.disabled = true; }
      const slot = $('#gSlots .gslot[data-idx="' + idx + '"]');
      if (slot) {
        slot.textContent = p.t;
        slot.classList.add("on", "pop");
        slot.disabled = false;
      }
      gameHud();
      if (a.cur.placed.length >= a.cur.answer.length) gameADone();
    } else {
      a.mistakes += 1;
      a.cur.wrong += 1;
      a.combo = 0;
      a.wrong[a.cur.card.id] = (a.wrong[a.cur.card.id] || 0) + 1;
      if (btn) {
        btn.classList.add("bad");
        setTimeout(function () { if (btn && btn.parentNode) btn.classList.remove("bad"); }, 460);
      }
      gameHud();
    }
  }

  function gameHud() {
    const a = gameA;
    if (!a) return;
    const s = $("#gScore"), c = $("#gCombo"), m = $("#gMistakes");
    if (s) s.textContent = a.score;
    if (c) c.textContent = a.combo;
    if (m) m.textContent = a.mistakes;
  }

  function gameUndoSlot(idx) {
    const a = gameA;
    if (!a || !a.cur || a.cur.done || a.cur.revealed) return;
    if (!Number.isFinite(idx) || idx < 0 || idx >= a.cur.placed.length) return;
    while (a.cur.placed.length > idx) {
      const pl = a.cur.placed.pop();
      if (a.cur.pool[pl.i]) a.cur.pool[pl.i].used = false;
    }
    paintGameStage();
  }

  function gameADone() {
    const a = gameA;
    if (!a || !a.cur) return;
    a.cur.done = true;
    if (a.cur.wrong === 0) a.score += 20;
    paintGameStage();
    clearTimeout(gameAuto);
    gameAuto = setTimeout(function () { gameAdvance(); }, GAME_AUTO_NEXT);
  }

  /* 💡 정답보기 · ⏭ 패스 (2026-12-18c)
     두문자를 몰라 막혔을 때만 쓰는 도움 — 콤보만 끊고 점수는 주지 않는다(정답을 봤으니 기록도 남기지 않는다). */
  function gameAReveal() {
    const a = gameA;
    if (!a || !a.cur || a.cur.done) return;
    const cur = a.cur;
    clearTimeout(gameAuto); gameAuto = null;
    cur.placed = cur.answer.map(t => ({ t: t, i: -1 }));
    cur.done = true;
    cur.revealed = true;
    a.combo = 0;
    a.reveals = (Number(a.reveals) || 0) + 1;
    a.shown[cur.card.id] = 1;
    gameHud();
    paintGameStage();
  }

  function gameASkip() {
    const a = gameA;
    if (!a || !a.cur || a.cur.done) return;
    clearTimeout(gameAuto); gameAuto = null;
    a.combo = 0;
    a.passes = (Number(a.passes) || 0) + 1;
    a.passed[a.cur.card.id] = 1;
    a.i += 1;
    if (a.i >= a.queue.length) { gameAFinish(); return; }
    gameANext();
    paintGameStage();
  }

  function gameAdvance() {
    clearTimeout(gameAuto); gameAuto = null;
    const a = gameA;
    if (!a || !a.cur || !a.cur.done) return;
    a.i += 1;
    if (a.i >= a.queue.length) { gameAFinish(); return; }
    gameANext();
    paintGameStage();
  }

  function gameAFinish() {
    clearGameTimers();
    const a = gameA;
    a.elapsed = Math.max(1, Math.round((Date.now() - a.startedAt) / 1000));
    a.ended = true;
    const rec = gameRecA();
    rec.plays += 1;
    a.newBest = a.score > rec.bestScore;
    if (a.newBest) rec.bestScore = a.score;
    if (a.maxCombo > rec.bestCombo) rec.bestCombo = a.maxCombo;
    gameStats.A.plays = (Number(gameStats.A.plays) || 0) + 1;
    if (a.score > (Number(gameStats.A.bestScore) || 0)) gameStats.A.bestScore = a.score;
    if (a.maxCombo > (Number(gameStats.A.bestCombo) || 0)) gameStats.A.bestCombo = a.maxCombo;
    gameStats.updated = new Date().toISOString();
    save(GAME_KEY, gameStats);
    renderGame();
  }

  /* ---------- 모드 B · 제목 ↔ 두문자 짝맞추기 (단원 전체를 4쌍씩 이어서) ---------- */
  function gameBRoundCount(n) { return Math.max(1, Math.ceil(n / GAME_PAIR_N)); }

  // 라운드 번호에 해당하는 카드를 카드 순서대로 잘라 4쌍(마지막 라운드는 1~4쌍)을 새로 편다.
  function gameBDeal() {
    const b = gameB;
    if (!b) return;
    const from = b.round * GAME_PAIR_N;
    const picked = b.pool.slice(from, from + GAME_PAIR_N);
    b.cards = picked;
    b.left = gameShuffle(picked);
    b.right = gameShuffle(picked);
    b.matched = {};
    b.selL = null; b.selR = null;
    b.badL = null; b.badR = null;
    b.locked = false; b.roundDone = false; b.revealRound = false;
  }

  function gameStartB() {
    const pool = gameProblems();
    if (pool.length < 2) {
      toast("이 단원은 짝맞추기에 쓸 카드가 2장보다 적습니다.");
      return;
    }
    clearGameTimers();
    gamePauseAt = 0;
    gameA = null; gameC = null; gameD = null;
    gameMode = "B";
    gameB = {
      pool: gameOrderPool(pool),  // 카드 순서대로(🔀 이면 섞어서) 4쌍씩 묶어 간다
      rounds: gameBRoundCount(pool.length),
      round: 0,
      cards: [], left: [], right: [],
      matched: {}, wrongIds: {},
      shown: {}, skipped: {},     // 정답을 본 카드 · 건너뛴 카드
      reveals: 0, passes: 0, skippedRounds: 0, assisted: false, revealRound: false,
      selL: null, selR: null,
      badL: null, badR: null, locked: false, roundDone: false,
      doneCards: 0,
      mistakes: 0, startedAt: Date.now(), final: 0, done: false, newBest: false
    };
    gameBDeal();
    renderGame();
  }

  function gameBNextRound() {
    const b = gameB;
    if (!b || b.done || !b.roundDone) return;
    b.round += 1;
    gameBDeal();
    paintGameStage();
  }

  function gameBElapsed() {
    const b = gameB;
    if (!b) return 0;
    if (b.done) return b.final;
    return Math.max(0, (Date.now() - b.startedAt) / 1000) + b.mistakes * GAME_PENALTY;
  }
  function gameBTick() {
    const el = $("#gbClock");
    if (!el || !gameB || gameB.done) return;
    el.textContent = gameBElapsed().toFixed(1) + "초";
  }

  function gameTapLeft(id) {
    const b = gameB;
    if (!b || b.done || b.locked || b.matched[id]) return;
    if (b.selL === id) { b.selL = null; paintGameStage(); return; }
    b.selL = id;
    if (b.selR) gameBEval(); else paintGameStage();
  }
  function gameTapRight(id) {
    const b = gameB;
    if (!b || b.done || b.locked || b.matched[id]) return;
    if (b.selR === id) { b.selR = null; paintGameStage(); return; }
    b.selR = id;
    if (b.selL) gameBEval(); else paintGameStage();
  }
  function gameBEval() {
    const b = gameB;
    if (!b || !b.selL || !b.selR) return;
    if (b.selL === b.selR) {
      b.matched[b.selL] = true;
      b.selL = null; b.selR = null;
      if (Object.keys(b.matched).length >= b.cards.length) {
        b.doneCards += b.cards.length;
        if (b.round + 1 >= b.rounds) { gameBFinish(); return; }
        b.roundDone = true;      // 이 라운드 클리어 — 다음 라운드로 (시계는 계속 간다)
        paintGameStage();
        return;
      }
      paintGameStage();
      return;
    }
    b.mistakes += 1;
    b.wrongIds[b.selL] = 1;
    b.wrongIds[b.selR] = 1;
    b.locked = true;
    b.badL = b.selL; b.badR = b.selR;
    paintGameStage();
    setTimeout(function () {
      if (!gameB || gameB !== b) return;
      b.locked = false; b.selL = null; b.selR = null; b.badL = null; b.badR = null;
      paintGameStage();
    }, 520);
  }
  /* 💡 정답보기 · ⏭ 패스 (2026-12-18c, 모드 B는 라운드 단위)
     · 정답보기: 이 라운드의 남은 짝을 정답으로 다 채우고 라운드 결과로 넘긴다.
     · 패스: 남은 짝을 그대로 두고 바로 다음 라운드로 넘긴다(남은 라운드가 없으면 결과).
     · 둘 다 `assisted` 로 표시해 **최단 시간 신기록에서는 제외**한다(시간 왜곡 방지). */
  function gameBReveal() {
    const b = gameB;
    if (!b || b.done || b.roundDone) return;
    const rest = b.cards.filter(c => !b.matched[c.id]);
    rest.forEach(c => { b.matched[c.id] = true; b.shown[c.id] = 1; });
    b.assisted = true;
    b.reveals = (Number(b.reveals) || 0) + 1;
    b.doneCards += b.cards.length;
    b.selL = null; b.selR = null; b.badL = null; b.badR = null;
    if (b.round + 1 >= b.rounds) { gameBFinish(); return; }
    b.roundDone = true;
    b.revealRound = true;
    paintGameStage();
  }

  function gameBSkip() {
    const b = gameB;
    if (!b || b.done || b.roundDone) return;
    const rest = b.cards.filter(c => !b.matched[c.id]);
    rest.forEach(c => { b.matched[c.id] = true; b.skipped[c.id] = 1; });
    b.assisted = true;
    b.passes = (Number(b.passes) || 0) + 1;
    b.skippedRounds = (Number(b.skippedRounds) || 0) + 1;
    b.doneCards += b.cards.length;
    b.selL = null; b.selR = null; b.badL = null; b.badR = null;
    if (b.round + 1 >= b.rounds) { gameBFinish(); return; }
    b.round += 1;
    gameBDeal();
    paintGameStage();
    toast("⏭ 라운드를 건너뛰었습니다 — 최단 시간 기록에서는 제외됩니다");
  }

  function gameBFinish() {
    clearGameTimers();
    const b = gameB;
    b.done = true;
    b.final = Math.round(((Date.now() - b.startedAt) / 1000 + b.mistakes * GAME_PENALTY) * 10) / 10;
    const rec = gameRecB();
    rec.plays += 1;
    // 💡 정답보기·⏭ 패스를 쓴 판은 시간이 짧게 나올 수 있으니 최단 시간 신기록에서 제외한다.
    b.newBest = !b.assisted && (rec.bestTime === null || b.final < rec.bestTime);
    if (b.newBest) rec.bestTime = b.final;
    gameStats.B.plays = (Number(gameStats.B.plays) || 0) + 1;
    if (!b.assisted && (gameStats.B.bestTime === null || gameStats.B.bestTime === undefined || b.final < Number(gameStats.B.bestTime))) {
      gameStats.B.bestTime = b.final;
    }
    gameStats.updated = new Date().toISOString();
    save(GAME_KEY, gameStats);
    renderGame();
  }

  /* ---------- 모드 C · ⚡ 수치·OX 타임어택 ----------
     · 문항은 cards.js 의 FX_TIMEATTACK(102·103·203·501 카드의 수치·기준만 옮긴 것)에서 단원별로 뽑아
       선택한 단원의 문항을 '처음부터 끝까지 순서대로'(🔀 랜덤 출제면 섞어서) 전부 낸다(랜덤 5문제로 끊지 않는다).
     · 60초로 시작하고, 정답을 맞힐 때마다 남은 시간이 +4초 늘어난다(상한 없음) — 계속 풀 수 있다.
       오답에는 시간이 붙지 않는다. 남은 시간이 0이 되거나 그 단원 문항을 모두 풀면 끝난다.
     · 점수·최다 정답·최고 콤보는 fx27_game_stats 의 C 에만 쌓는다. 복습 일정은 건드리지 않는다. */
  function gameCLeft() {
    const c = gameC;
    if (!c) return 0;
    const at = c.paused ? c.pauseAt : Date.now();
    return Math.max(0, c.endsAt - at);
  }

  function gameCStartClock() {
    if (gameCTimer) return;
    gameCTimer = setInterval(gameCTick, 100);
  }

  function gameStartC() {
    const pool = gameCProblems();
    if (!pool.length) { toast("이 단원에는 출제할 수치·OX 문항이 없습니다."); return; }
    clearGameTimers();
    gamePauseAt = 0;
    gameA = null;
    gameB = null;
    gameD = null;
    gameMode = "C";
    const ordered = gameOrderPool(pool);
    gameC = {
      pool: ordered,
      queue: ordered.slice(),       // 선택한 단원의 문항을 순서대로(🔀 이면 섞어서) 전부
      qi: 0,
      cur: null,
      answered: 0, right: 0, wrong: 0,
      score: 0, combo: 0, maxCombo: 0,
      endsAt: Date.now() + TIME_SECONDS * 1000,
      leftAtEnd: 0,
      paused: false, pauseAt: 0,
      locked: true, pick: null, result: null, gotPoints: 0, gotBonus: false, bonusAt: 0,
      feedPending: false,
      wrongList: [],
      reveals: 0, passes: 0,
      ended: false, endReason: "",
      newBestScore: false, newBestRight: false, newBestCombo: false
    };
    gameCNext();
  }

  function gameCNext() {
    const c = gameC;
    if (!c || c.ended) return;
    if (c.qi >= c.queue.length) { gameCFinish("done"); return; }
    c.cur = c.queue[c.qi];
    c.qi += 1;
    c.pick = null;
    c.result = null;
    c.gotPoints = 0;
    c.gotBonus = false;
    c.locked = false;
    paintGameStage();
    gameCStartClock();
  }

  function gameCAnswer(idx) {
    const c = gameC;
    if (!c || c.ended || c.paused || c.locked || !c.cur) return;
    const item = c.cur;
    const correctIdx = item.type === "ox" ? (item.a ? 0 : 1) : Number(item.a);
    const ok = idx === correctIdx;
    c.pick = idx;
    c.result = ok ? "right" : "wrong";
    c.answered += 1;
    if (ok) {
      c.right += 1;
      c.combo += 1;
      if (c.combo > c.maxCombo) c.maxCombo = c.combo;
      c.gotPoints = 100 + Math.min(c.combo, 5) * 20;
      c.score += c.gotPoints;
      // 정답마다 +4초 — 상한 없이 쌓여 계속 풀 수 있다.
      c.endsAt += TIME_GAIN_SEC * 1000;
      c.gotBonus = true;
      c.bonusAt = Date.now();
      // +4초 배지는 다음 문제로 넘어간 뒤에도 잠깐 남겼다가 직접 지운다(판을 다시 그리는 순간까지 붙어 있지 않게).
      setTimeout(function () {
        const el = $(".gcbonus");
        if (el && el.parentNode) el.parentNode.removeChild(el);
      }, 1800);
    } else {
      c.wrong += 1;
      c.combo = 0;
      if (!c.wrongList.some(w => w.id === item.id)) {
        c.wrongList.push({ id: item.id, item: item, my: idx, correct: correctIdx });
      }
    }
    c.locked = true;
    paintGameStage();
    clearTimeout(gameCFeed);
    gameCFeed = setTimeout(function () {
      gameCFeed = null;
      if (!gameC || gameC !== c || c.ended) return;
      if (c.paused) { c.feedPending = true; return; }
      gameCNext();
    }, ok ? TIME_FEED_RIGHT : TIME_FEED_WRONG);
  }

  /* 💡 정답보기 · ⏭ 패스 (2026-12-18c) — 시간·점수·콤보 어느 것도 주지 않는다.
     정답보기는 근거까지 보여 주고 `다음 문제 →` 로 넘어간다(그동안 시계는 그대로 간다 — 시간제라 공평하다). */
  function gameCReveal() {
    const c = gameC;
    if (!c || c.ended || c.paused || c.locked || !c.cur) return;
    c.combo = 0;
    c.reveals = (Number(c.reveals) || 0) + 1;
    c.result = "reveal";
    c.pick = null;
    c.gotPoints = 0;
    c.gotBonus = false;
    c.locked = true;
    paintGameStage();
  }

  function gameCSkip() {
    const c = gameC;
    if (!c || c.ended || c.paused || c.locked || !c.cur) return;
    c.combo = 0;
    c.passes = (Number(c.passes) || 0) + 1;
    clearTimeout(gameCFeed); gameCFeed = null;
    gameCNext();
  }

  function gameCTick() {
    const c = gameC;
    if (!c || c.ended) { if (gameCTimer) { clearInterval(gameCTimer); gameCTimer = null; } return; }
    if (c.paused) return;
    const left = gameCLeft();
    const clock = $("#gcClock"), bar = $("#gcBar"), prog = $("#gcProg");
    if (clock) clock.textContent = (left / 1000).toFixed(1) + "초";
    if (bar) bar.style.width = Math.min(100, left / (TIME_SECONDS * 1000) * 100) + "%";
    if (prog) prog.innerHTML = "문제 <b>" + Math.min(c.qi, c.queue.length) + "</b> / " + c.queue.length;
    if (left <= 0) gameCFinish("time");
  }

  function gameCPause() {
    const c = gameC;
    if (!c || c.ended || c.paused) return;
    c.paused = true;
    c.pauseAt = Date.now();
    if (gameCTimer) { clearInterval(gameCTimer); gameCTimer = null; }
    if (gameCFeed) { clearTimeout(gameCFeed); gameCFeed = null; c.feedPending = true; }
    paintGameStage();
  }

  function gameCResume() {
    const c = gameC;
    if (!c || c.ended || !c.paused) return;
    const gap = Date.now() - c.pauseAt;
    c.pauseAt = 0;
    c.paused = false;
    c.endsAt += gap;
    gameCStartClock();
    if (c.feedPending) { c.feedPending = false; gameCNext(); return; }
    paintGameStage();
  }

  function gameCFinish(reason) {
    const c = gameC;
    if (!c || c.ended) return;
    clearGameTimers();
    c.ended = true;
    c.endReason = reason || "time";
    c.paused = false;
    c.pauseAt = 0;
    c.leftAtEnd = Math.round(gameCLeft() / 1000);
    // 한 문제도 풀지 않고 그만둔 판은 기록에 남기지 않는다(모드 D 와 같은 규칙).
    if (!c.answered) { renderGame(); return; }
    const rec = gameRecC();
    rec.plays += 1;
    c.newBestScore = c.score > rec.bestScore;
    c.newBestRight = c.right > rec.bestRight;
    c.newBestCombo = c.maxCombo > rec.bestCombo;
    if (c.newBestScore) rec.bestScore = c.score;
    if (c.newBestRight) rec.bestRight = c.right;
    if (c.newBestCombo) rec.bestCombo = c.maxCombo;
    gameStats.C.plays = (Number(gameStats.C.plays) || 0) + 1;
    if (c.score > (Number(gameStats.C.bestScore) || 0)) gameStats.C.bestScore = c.score;
    if (c.right > (Number(gameStats.C.bestRight) || 0)) gameStats.C.bestRight = c.right;
    if (c.maxCombo > (Number(gameStats.C.bestCombo) || 0)) gameStats.C.bestCombo = c.maxCombo;
    gameStats.updated = new Date().toISOString();
    save(GAME_KEY, gameStats);
    renderGame();
  }

  /* 브라우저 탭을 벗어나도 모드 C 시계는 멈춘다(보고 있지 않은 시간은 빼 준다). */
  document.addEventListener("visibilitychange", function () {
    if (view !== "game" || gameMode !== "C") return;
    if (document.hidden) gameCPause(); else gameCResume();
  });

  /* ---------- 모드 D · 🚨 현장 점검 시뮬레이션 ----------
     · 시나리오는 cards.js 의 FX_INSPECT(현행 정본 카드에서 옮긴 36건)에서 단원별로 뽑는다.
     · 1단계 적합/부적합 판정 → 부적합을 맞히면 2단계 위반 이유 3지선다.
       판정·이유 모두 맞히면 100점, 판정만 맞히고 이유를 틀리면 40점(부분 실수), 판정을 틀리면 0점.
     · 등급·점수는 fx27_game_stats 의 D 에만 쌓는다. 복습 일정은 건드리지 않는다. */
  const INSPECT_BANK = Array.isArray(window.FX_INSPECT) ? window.FX_INSPECT : [];
  const INSPECT_FULL = 100; // 판정·이유 모두 정답
  const INSPECT_PART = 40;  // 판정은 맞혔지만 이유를 틀림
  const INSPECT_GRADES = ["재점검 필요", "합격", "특급 점검관"];
  const INSPECT_PASS = 0.8;      // 합격 — 판정 적중률 80% 이상
  const INSPECT_ACE = 0.95;      // 특급 점검관 — 판정 적중률 95% 이상

  function gameDProblems() {
    const sm = gameSmartMatch();
    if (sm) return INSPECT_BANK.filter(q => sm[q.cardId]);
    return INSPECT_BANK.filter(q => gameUnit === "all" || q.unit === gameUnit);
  }
  function gameDUnitCount(code) {
    const sm = gameSmartSetFor(code);
    if (sm) return INSPECT_BANK.filter(q => sm[q.cardId]).length;
    return INSPECT_BANK.filter(q => code === "all" || q.unit === code).length;
  }
  // 등급은 적합/부적합 판정을 몇 % 맞혔는지로 낸다(이유까지 맞힌 건수는 점수에 반영).
  //   단원 전체(현장 수가 단원마다 다르다)를 도는 판이라 건수가 아니라 비율로 가른다.
  function gameDGrade(right, total) {
    if (!total) return INSPECT_GRADES[0];
    const rate = right / total;
    if (rate >= INSPECT_ACE) return INSPECT_GRADES[2];
    if (rate >= INSPECT_PASS) return INSPECT_GRADES[1];
    return INSPECT_GRADES[0];
  }
  function gameDRank(g) {
    const i = INSPECT_GRADES.indexOf(g);
    return i < 0 ? -1 : i;
  }

  // 판을 열 때 위반 이유 3지선다를 섞는다(데이터의 정답 위치가 늘 같지 않게).
  function gameDMake(it) {
    if (it.valid || !Array.isArray(it.reasonChoices)) return { item: it, choices: null, answer: -1 };
    const opts = it.reasonChoices.map((t, i) => ({ t: t, right: i === Number(it.reasonAnswer) }));
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = opts[i]; opts[i] = opts[j]; opts[j] = t;
    }
    return { item: it, choices: opts.map(o => o.t), answer: opts.findIndex(o => o.right) };
  }

  function gameStartD() {
    const pool = gameDProblems();
    if (!pool.length) {
      toast("이 단원에는 현장 시나리오가 없습니다.");
      return;
    }
    clearGameTimers();
    gamePauseAt = 0;
    gameA = null; gameB = null; gameC = null;
    gameMode = "D";
    const queue = gameOrderPool(pool).map(gameDMake);   // 단원의 현장을 순서대로(🔀 이면 섞어서) 끝까지
    gameD = {
      queue: queue,
      i: 0,
      cur: Object.assign({}, queue[0], { stage: "verdict", pick: null, reasonPick: null, gain: 0 }),
      score: 0, rightVerdict: 0, perfect: 0, partial: 0, wrong: 0,
      log: [],
      startedAt: Date.now(), elapsed: 0, ended: false,
      grade: "", newBest: false, newGrade: false
    };
    renderGame();
  }

  function gameDVerdict(guessValid) {
    const d = gameD;
    if (!d || d.ended || !d.cur || d.cur.stage !== "verdict") return;
    const it = d.cur.item;
    d.cur.pick = !!guessValid;
    if (d.cur.pick === !!it.valid) {
      d.rightVerdict += 1;
      if (it.valid) {
        // 적합을 적합으로 — 바로 통과
        d.cur.stage = "done";
        d.cur.gain = INSPECT_FULL;
        d.score += INSPECT_FULL;
        d.perfect += 1;
        d.log.push({ item: it, kind: "perfect" });
      } else {
        // 부적합을 부적합으로 — 2단계 위반 이유
        d.cur.stage = "reason";
      }
    } else {
      d.cur.stage = "done";
      d.cur.gain = 0;
      d.wrong += 1;
      d.log.push({ item: it, kind: "wrong", pick: d.cur.pick });
    }
    paintGameStage();
  }

  function gameDReason(idx) {
    const d = gameD;
    if (!d || d.ended || !d.cur || d.cur.stage !== "reason") return;
    const it = d.cur.item;
    if (!Number.isFinite(idx)) return;
    d.cur.reasonPick = idx;
    d.cur.stage = "done";
    if (idx === d.cur.answer) {
      d.cur.gain = INSPECT_FULL;
      d.score += INSPECT_FULL;
      d.perfect += 1;
      d.log.push({ item: it, kind: "perfect" });
    } else {
      d.cur.gain = INSPECT_PART;
      d.score += INSPECT_PART;
      d.partial += 1;
      d.log.push({ item: it, kind: "partial", reasonPick: idx });
    }
    paintGameStage();
  }

  function gameDNext() {
    const d = gameD;
    if (!d || d.ended || !d.cur || d.cur.stage !== "done") return;
    if (d.i + 1 >= d.queue.length) { gameDFinish(); return; }
    d.i += 1;
    d.cur = Object.assign({}, d.queue[d.i], { stage: "verdict", pick: null, reasonPick: null, gain: 0 });
    paintGameStage();
  }

  /* 💡 정답보기 · ⏭ 패스 (2026-12-18c) — 점수 없음. 정답보기는 판정·이유·해설을 보여 주고,
     패스는 바로 다음 현장으로 넘어간다(결과 목록에 '정답 봄 / 건너뜀'으로 남는다). */
  function gameDReveal() {
    const d = gameD;
    if (!d || d.ended || !d.cur || d.cur.stage === "done") return;
    d.cur.stage = "done";
    d.cur.gain = 0;
    d.cur.revealed = true;
    d.cur.reasonPick = null;
    d.reveals = (Number(d.reveals) || 0) + 1;
    d.log.push({ item: d.cur.item, kind: "reveal" });
    paintGameStage();
  }

  function gameDSkip() {
    const d = gameD;
    if (!d || d.ended || !d.cur || d.cur.stage === "done") return;
    d.passes = (Number(d.passes) || 0) + 1;
    d.log.push({ item: d.cur.item, kind: "pass" });
    if (d.i + 1 >= d.queue.length) { gameDFinish(); return; }
    d.i += 1;
    d.cur = Object.assign({}, d.queue[d.i], { stage: "verdict", pick: null, reasonPick: null, gain: 0 });
    paintGameStage();
  }

  function gameDFinish() {
    const d = gameD;
    if (!d || d.ended) return;
    clearGameTimers();
    d.ended = true;
    d.elapsed = Math.max(1, Math.round((Date.now() - d.startedAt) / 1000));
    d.grade = gameDGrade(d.rightVerdict, d.queue.length);
    // 한 현장도 판정하지 않고 그만둔 판은 기록에 남기지 않는다.
    if (!d.log.length) { renderGame(); return; }
    const rec = gameRecD();
    rec.plays += 1;
    d.newBest = d.score > rec.bestScore;
    if (d.newBest) rec.bestScore = d.score;
    d.newGrade = !rec.bestGrade || gameDRank(d.grade) > gameDRank(rec.bestGrade);
    if (d.newGrade) rec.bestGrade = d.grade;
    gameStats.D.plays = (Number(gameStats.D.plays) || 0) + 1;
    if (d.score > (Number(gameStats.D.bestScore) || 0)) gameStats.D.bestScore = d.score;
    if (!gameStats.D.bestGrade || gameDRank(d.grade) > gameDRank(gameStats.D.bestGrade)) gameStats.D.bestGrade = d.grade;
    gameStats.updated = new Date().toISOString();
    save(GAME_KEY, gameStats);
    renderGame();
  }

  /* ---------- 모드 D 화면 ---------- */
  function gameDProblemHtml() {
    const d = gameD;
    if (!d || !d.cur) return "";
    const it = d.cur.item;
    const stage = d.cur.stage;
    let h = '<div class="gpanel gdp">';
    h += '<div class="gbar"><span class="gp">현장 <b>' + (d.i + 1) + '</b> / ' + d.queue.length + '</span>' +
      '<span>판정 적중 <b>' + d.rightVerdict + '</b></span>' +
      '<span>완전 정답 <b>' + d.perfect + '</b></span>' +
      '<span>점수 <b>' + d.score + '</b></span>' +
      '<span class="ghelp"><button class="ghint" type="button" data-act="game-reveal"' + (stage === "done" ? ' disabled' : '') + ' title="실제 판정·위반 이유·해설을 보여 줍니다 — 점수 없음">💡 정답보기</button>' +
      '<button class="ghint pass" type="button" data-act="game-pass"' + (stage === "done" ? ' disabled' : '') + ' title="이 현장을 건너뜁니다 — 점수 없음">⏭ 패스</button></span>' +
      '<button class="linklike gquit" type="button" data-act="game-quit-d">그만두기</button></div>';
    h += '<div class="gdb">' +
      '<div class="gdb-k">' + gameCCodeBadge(it.unit) + '<span class="gctype">건물·조건</span></div>' +
      '<div class="gdb-b">' + esc(it.building) + '</div>' +
      '<div class="gdb-k" style="margin-top:11px"><span class="gctype">현장 상태</span></div>' +
      '<div class="gdb-f">' + esc(it.finding) + '</div></div>';
    if (stage === "verdict") {
      h += '<div class="gdopts">' +
        '<button class="gdopt ok" type="button" data-act="game-verdict" data-v="1"><b>적합</b><small>기준대로 설치되어 있다</small></button>' +
        '<button class="gdopt bad" type="button" data-act="game-verdict" data-v="0"><b>부적합</b><small>기준을 벗어난 부분이 있다</small></button></div>';
    } else if (stage === "reason") {
      const choices = d.cur.choices || it.reasonChoices || [];
      h += '<div class="gdreason"><div class="gdr-h">부적합 판정 — <b>위반 이유</b>까지 골라야 완전 정답입니다</div>';
      choices.forEach((t, i) => {
        h += '<button class="gdropt" type="button" data-act="game-reason" data-i="' + i + '">' +
          '<span class="gdr-n">' + (i + 1) + '</span>' + esc(t) + '</button>';
      });
      h += '</div>';
    } else {
      const gain = d.cur.gain;
      const choices = d.cur.choices || [];
      const rev = !!d.cur.revealed;
      const cls = rev ? "mid" : gain >= INSPECT_FULL ? "ok" : gain > 0 ? "mid" : "bad";
      const label = rev ? "💡 정답 확인" : gain >= INSPECT_FULL ? "✓ 완전 정답" : gain > 0 ? "△ 부분 실수" : "✗ 오답";
      h += '<div class="gdres ' + cls + '"><div class="gdr-t">' + label + '<span>+' + gain + '점</span></div>';
      h += '<div class="gdr-a">실제 판정 <b>' + (it.valid ? "적합" : "부적합") + '</b>';
      if (!it.valid) h += ' · 위반 이유 <b>' + esc(rev ? (it.reasonChoices || [])[Number(it.reasonAnswer)] : (choices[d.cur.answer] || (it.reasonChoices || [])[Number(it.reasonAnswer)])) + '</b>';
      if (d.cur.reasonPick !== null && d.cur.reasonPick !== d.cur.answer) {
        h += '<div class="gdr-my">내가 고른 이유 · ' + esc(choices[d.cur.reasonPick]) + '</div>';
      }
      h += '</div>';
      h += '<div class="gdr-e">' + esc(it.explain) + '</div></div>';
      h += '<div class="gd-foot"><button class="btn primary" type="button" data-act="game-next-d">' +
        (d.i + 1 >= d.queue.length ? "결과 보기 →" : "다음 현장 →") + '</button>' +
        '<span class="xs muted">' + (d.i + 1) + ' / ' + d.queue.length + ' 현장' + (rev ? ' · 정답보기는 점수를 주지 않습니다' : '') + '</span></div>';
    }
    h += '</div>';
    return h;
  }

  function gameDWeakRow(x) {
    const it = x.item;
    const card = CARDS.find(c => c.id === it.cardId);
    const marked = card ? gameIsWeak(card.id) : false;
    const tail = x.kind === "wrong" ? "판정 오답" : x.kind === "reveal" ? "정답 봄" : x.kind === "pass" ? "건너뜀" : "이유 오답";
    let h = '<div class="gwrow gdw"><div class="gdw-main">' +
      '<div class="gdw-b">' + esc(it.building) + '</div>' +
      '<div class="gdw-f">' + esc(it.finding) + '</div>' +
      '<div class="gdw-a"><span class="badge ' + (it.valid ? "ok" : "warn") + '">' + (it.valid ? "적합" : "부적합") + '</span>' +
      '<span>' + tail + '</span><span class="gdw-t">' + esc(card ? card.title : gameCodeLabel(it.unit)) + '</span></div></div>';
    h += '<div class="gdw-side">' + gameCCodeBadge(it.unit) +
      (card ? '<button class="btn gweak' + (marked ? " on" : "") + '" type="button" data-act="game-weak" data-id="' + esc(card.id) + '">' +
        (marked ? "✓ 약점 마킹됨" : "! 약점 마킹") + '</button>' : '') + '</div></div>';
    return h;
  }

  function gameDResultHtml() {
    const d = gameD;
    const total = d.queue.length;
    const maxScore = total * INSPECT_FULL;
    const badges = [];
    if (d.newBest) badges.push('<span class="badge ok">최고 점수 갱신</span>');
    if (d.newGrade) badges.push('<span class="badge ok">최고 등급 갱신</span>');
    const need = d.log.filter(x => x.kind !== "perfect");
    let h = '<div class="gpanel"><div class="gres-h">점검 완료 · ' + esc(d.grade) + ' ' + badges.join(" ") + '</div>';
    h += '<div class="stats gres">' +
      '<div class="stat blue"><div class="k">점검관 등급</div><div class="v">' + esc(d.grade) + '</div><div class="s">판정 적중 ' + d.rightVerdict + '/' + total + '</div></div>' +
      '<div class="stat amber"><div class="k">총점</div><div class="v">' + d.score + '<small>/' + maxScore + '</small></div><div class="s">완전 정답 100 · 부분 실수 40</div></div>' +
      '<div class="stat green"><div class="k">맞힌 건수</div><div class="v">' + d.rightVerdict + '<small>/' + total + '</small></div><div class="s">완전 정답 ' + d.perfect + ' · 부분 실수 ' + d.partial + '</div></div>' +
      '<div class="stat hot"><div class="k">오답</div><div class="v">' + d.wrong + '<small>건</small></div><div class="s">아래에서 약점으로 남길 수 있습니다</div></div>' +
      '</div>';
    h += '<div class="note">등급 기준 — 판정 적중률 ' + Math.round(INSPECT_ACE * 100) + '% 이상이면 <b>특급 점검관</b>, ' + Math.round(INSPECT_PASS * 100) + '% 이상이면 <b>합격</b>, 그 아래는 <b>재점검 필요</b>입니다. 위반 이유까지 맞힌 건수는 총점에 들어갑니다.</div>';
    if (need.length) {
      h += '<div class="gwrong"><b>틀리거나 헷갈린 현장 ' + need.length + '건</b> <span class="xs muted">필요한 조문만 골라 약점으로 남기세요</span>' +
        need.map(gameDWeakRow).join("") + '</div>';
    } else if (d.log.length >= total) {
      h += '<div class="gwrong allok">' + total + '건 모두 판정과 이유를 맞혔습니다. 현장 감각이 붙었습니다.</div>';
    } else {
      h += '<div class="gwrong">' + (total - d.log.length) + '건은 점검하지 못했습니다. 그만두지 않고 끝까지 돌면 등급이 나옵니다.</div>';
    }
    h += '<div class="btns"><button class="btn primary" type="button" data-act="game-again">한 판 더</button>' +
      '<button class="btn" type="button" data-act="game-exit">모드 선택</button></div></div>';
    return h;
  }

  /* ---------- 약점 마킹 (사용자가 누를 때만) ---------- */
  function gameIsWeak(id) {
    const st = S.cards[id];
    return !!(st && Array.isArray(st.weakItems) && st.weakItems.length);
  }
  function gameToggleWeak(id) {
    const c = CARDS.find(x => x.id === id);
    if (!c) return;
    const st = S.cards[id] || { nextReview: null, interval: 0, reps: 0, last: null, grade: null, ease: 2.5, lapses: 0, relearn: false };
    const arr = Array.isArray(st.weakItems) ? st.weakItems.slice() : [];
    if (arr.length) {
      arr.length = 0;
      st.weakItems = arr;
      S.cards[id] = st;
      save("fx27_cards", S.cards);
      toast("약점 마킹을 해제했습니다 · " + c.title);
    } else {
      const n = Math.max(1, countTargetItems(c));
      for (let i = 0; i < n; i++) if (arr.indexOf(i) < 0) arr.push(i);
      arr.sort((a, b) => a - b);
      st.weakItems = arr;
      S.cards[id] = st;
      save("fx27_cards", S.cards);
      toast("약점 " + n + "항목을 마킹했습니다 · 암기카드에 ! 표시");
    }
    paintGameStage();
  }

  /* ---------- 화면 ---------- */
  function renderGame() {
    const box = $("#view-game");
    if (!box) return;
    let h = "";
    h += '<div class="gintro"><b>두문자 퍼즐 · 수치·OX 타임어택 · 🚨 현장 점검</b><span>선택한 단원의 문제를 ' +
      (gameOrder === "random" ? '<b>무작위 순서로</b>' : '<b>처음부터 끝까지 순서대로</b>') +
      ' 빠짐없이 한 번씩 풉니다 · 문제는 카드 데이터에서 자동으로 뽑습니다</span></div>';
    h += '<div class="gorder" role="group" aria-label="출제 순서">' +
      '<span class="go-k">출제 순서</span>' +
      '<button class="go-opt' + (gameOrder === "seq" ? " on" : "") + '" type="button" data-act="game-order" data-order="seq" aria-pressed="' + (gameOrder === "seq") + '">📋 순서대로</button>' +
      '<button class="go-opt random' + (gameOrder === "random" ? " on" : "") + '" type="button" data-act="game-order" data-order="random" aria-pressed="' + (gameOrder === "random") + '">🔀 랜덤 출제</button>' +
      '<span class="go-h">' +
        (gameOrder === "random"
          ? "문제 수는 그대로 두고 순서만 매번 새로 섞습니다"
          : "카드 데이터 순서대로 내려갑니다 — 예전과 같은 방식") +
      '</span></div>';
    h += '<div class="toolbar"><div class="tabs gfilter">';
    GAME_UNITS.forEach(u => {
      h += '<button class="tab' + (gameUnit === u.code ? " on" : "") + '" type="button" data-act="game-unit" data-unit="' + u.code + '" title="모드 A·B 두문자 카드 ' + gameUnitCount(u.code) + '장 · 모드 C 출제 문항 ' + gameCUnitCount(u.code) + '개 · 모드 D 현장 ' + gameDUnitCount(u.code) + '건">' +
        esc(u.label) + ' <b>' + gameUnitCount(u.code) + '</b></button>';
    });
    GAME_SMART_UNITS.forEach(u => {
      const n = gameSmartCount(u.code);
      h += '<button class="tab smart' + (gameUnit === u.code ? " on" : "") + '" type="button" data-act="game-unit" data-unit="' + u.code + '" title="' + esc(u.label) + ' — 이 조건에 맞는 조문만 모아 게임 출제 · ' + n + '개">' +
        esc(u.label) + ' <b>' + n + '</b></button>';
    });
    h += '</div><span class="xs muted">게임 기록은 암기카드 복습 일정(fx27_cards)과 분리된 <code>fx27_game_stats</code>에만 저장됩니다</span></div>';
    h += '<div id="gameStage"></div>';
    h += gameRecordsHtml();
    box.innerHTML = h;
    paintGameStage();
    if (gameMode === "B" && gameB && !gameB.done && !gameTick) gameTick = setInterval(gameBTick, 100);
    if (gameMode === "C" && gameC && !gameC.ended && !gameC.paused) gameCStartClock();
    if (gameMode === "A" && gameA && gameA.cur && gameA.cur.done && !gameA.cur.revealed && !gameA.ended && !gameAuto) {
      gameAuto = setTimeout(function () { gameAdvance(); }, GAME_AUTO_NEXT);
    }
    renderChrome();   // 판 수 배지 등 사이드바 숫자도 함께 맞춘다
  }

  function gameRecordsHtml() {
    const a = gameRecA(), b = gameRecB(), c = gameRecC(), d = gameRecD();
    const bt = b.bestTime === null || b.bestTime === undefined ? "–" : b.bestTime.toFixed(1);
    const unitLabel = gameUnitName(gameUnit);
    let h = '<div class="sec"><div class="sec-head"><h2>게임 기록</h2><span class="sub">' + esc(unitLabel) + ' · 이 브라우저에만</span></div><div class="stats grec">';
    h += '<div class="stat blue"><div class="k">모드 A 최고 점수</div><div class="v">' + a.bestScore + '<small>점</small></div><div class="s">최대 콤보 ' + a.bestCombo + ' · ' + a.plays + '판</div></div>';
    h += '<div class="stat green"><div class="k">모드 B 최단 시간</div><div class="v">' + esc(bt) + '<small>초</small></div><div class="s">' + b.plays + '판 · 실수 1회당 +2초</div></div>';
    h += '<div class="stat amber"><div class="k">모드 C 최고 점수</div><div class="v">' + c.bestScore + '<small>점</small></div><div class="s">최다 정답 ' + c.bestRight + ' · 콤보 ' + c.bestCombo + ' · ' + c.plays + '판 · 이 단원 ' + gameCUnitCount(gameUnit) + '문항</div></div>';
    h += '<div class="stat hot"><div class="k">모드 D 최고 점수</div><div class="v">' + d.bestScore + '<small>점</small></div><div class="s">' + esc(d.bestGrade || "기록 없음") + ' · ' + d.plays + '판 · 이 단원 현장 ' + gameDUnitCount(gameUnit) + '건</div></div>';
    h += '</div>';
    h += '<div class="note">네 모드 모두 <b>선택한 단원의 문제를 빠짐없이 한 번씩</b> 냅니다(랜덤 5문제로 끊지 않습니다). 출제 순서는 위의 <b>📋 순서대로</b> · <b>🔀 랜덤 출제</b> 로 고릅니다 — 랜덤이어도 단원 전체를 한 번씩 다 냅니다. 모드 A는 조문 제목만 보고 셔플된 글자＋함정 2개 중에서 순서대로 골라 조립합니다(정답 칸을 누르면 되돌리기). 모드 B는 제목과 두문자를 짝지어 없애는 4쌍×2줄 판을, 단원 전체를 4쌍씩 라운드로 이어서 끝까지 갑니다. 모드 C는 60초로 시작해 수치 OX·3지선다를 차례로 풀고, <b>정답마다 +' + TIME_GAIN_SEC + '초</b>가 붙어(상한 없음) 단원 끝까지 갈 수 있습니다 — 남은 시간이 0이 되거나 다 풀면 끝납니다. 모드 D는 현장 전체의 <b>적합/부적합</b>을 하나씩 판정하고, 부적합이면 위반 이유 3지선다까지 골라 <b>점검관 등급</b>을 받습니다. 막히는 문제는 어느 모드나 <b>💡 정답보기</b>(정답·해설만 보여 주고 점수·보너스 시간 없음)와 <b>⏭ 패스</b>(건너뛰기)로 넘길 수 있고, 모드 B는 라운드 단위로 동작하며 둘 다 최단 시간 기록에서 제외됩니다. 점수·콤보·등급은 <code>fx27_game_stats</code>에만 쌓이고, 1·3·7·14일 복습 일정은 바뀌지 않습니다.</div>';
    h += '</div>';
    return h;
  }

  function paintGameStage() {
    const box = $("#gameStage");
    if (!box) return;
    if (gameMode === "A" && gameA) box.innerHTML = gameA.ended ? gameAResultHtml() : gameAProblemHtml();
    else if (gameMode === "B" && gameB) box.innerHTML = gameB.done ? gameBResultHtml() : gameBBoardHtml();
    else if (gameMode === "C" && gameC) box.innerHTML = gameC.ended ? gameCResultHtml() : gameCProblemHtml();
    else if (gameMode === "D" && gameD) box.innerHTML = gameD.ended ? gameDResultHtml() : gameDProblemHtml();
    else {
      // 스마트 필터(🔥 흔들린 조문·🔢 숫자·수치 약점)에 맞는 문제가 0개면 빈 화면 대신 안내와 전체 전환 버튼
      const sm = gameSmartMatch();
      const zero = sm && !gameProblems().length && !gameCProblems().length && !gameDProblems().length;
      box.innerHTML = zero ? gameSmartEmptyHtml() : gameMenuHtml();
    }
  }

  function gameSmartEmptyHtml() {
    const sd = gameSmartDef(gameUnit) || { label: gameUnitName(gameUnit), empty: "조건에 맞는 문제가 없습니다 — 전체 문제로 플레이할 수 있어요" };
    return '<div class="gpanel gempty" id="gameSmartEmpty">' +
      '<div class="ge-h">' + esc(sd.label) + ' <b>0</b></div>' +
      '<p>' + esc(sd.empty) + '</p>' +
      '<div class="btns"><button class="btn primary" type="button" data-act="game-unit" data-unit="all">전체로 전환</button></div></div>';
  }

  function gameMenuHtml() {
    const a = gameRecA(), b = gameRecB(), c = gameRecC(), d = gameRecD();
    const bt = b.bestTime === null || b.bestTime === undefined ? "–" : b.bestTime.toFixed(1);
    const unitName = gameUnitName(gameUnit);
    const aN = gameUnitCount(gameUnit), cN = gameCUnitCount(gameUnit), dN = gameDUnitCount(gameUnit);
    const bRounds = gameBRoundCount(aN);
    const sd = gameSmartDef(gameUnit);
    let h = '';
    if (sd) {
      h += '<div class="note gsmart-note"><b>' + esc(sd.label) + '</b> — ' +
        (gameUnit === "wobble" ? "암기카드에서 '다시·애매'로 채점했거나 오답 누적(lapses)이 있는 조문만 모았습니다."
                               : "암기카드 ③단계 '걸린 포인트'에 🔢 숫자·수치를 태그한 조문만 모았습니다.") +
        '</div>';
    }
    h += '<div class="gmenu">';
    h += '<div class="gmode"><div class="gm-h"><span class="badge info">모드 A</span><h3>두문자 순서 조립</h3></div>' +
      '<p>조문 제목과 필요한 토큰 수만 보고, 셔플된 글자와 함정 2개 중에서 순서대로 골라 조립합니다. ' +
      '틀리면 흔들리고 콤보가 끊깁니다. ' + esc(unitName) + ' 카드 <b>' + aN + '장</b>을 <b>' + gameOrderWord("처음부터 끝까지 순서대로", "무작위 순서로") + '</b> 풀고, ' +
      '다 풀면 점수·콤보·실수한 조문을 보여 줍니다.</p>' +
      '<div class="gm-best">최고 ' + a.bestScore + '점 · 최대 콤보 ' + a.bestCombo + ' · ' + a.plays + '판</div>' +
      '<button class="btn primary" type="button" data-act="game-start" data-mode="A">모드 A 시작 · ' + aN + '문제</button></div>';
    h += '<div class="gmode"><div class="gm-h"><span class="badge top7">모드 B</span><h3>제목 ↔ 두문자 짝맞추기</h3></div>' +
      '<p>왼쪽 조문 제목과 오른쪽 두문자를 번갈아 눌러 짝을 맞춥니다. 맞히면 사라지고, 틀리면 흔들리며 실수 1회당 +2초가 붙습니다. ' +
      '이 단원 카드 <b>' + aN + '장</b>을 ' + gameOrderWord("카드 순서대로", "무작위 순서로") + ' 4쌍씩 <b>' + bRounds + '라운드</b>로 나눠 끝까지 가고, ' +
      '마지막 라운드가 4쌍보다 적어도 남은 쌍까지 다 맞힙니다.</p>' +
      '<div class="gm-best">전체 최단 ' + esc(bt) + '초 · ' + b.plays + '판</div>' +
      '<button class="btn blue" type="button" data-act="game-start" data-mode="B">모드 B 시작 · ' + aN + '장</button></div>';
    h += '<div class="gmode gmode-c"><div class="gm-h"><span class="badge warn">모드 C</span><h3>⚡ 60초 수치·OX 타임어택</h3></div>' +
      '<p>60초로 시작해 수치 OX·3지선다를 ' + cN + '문항 <b>' + gameOrderWord("순서대로", "무작위 순서로") + '</b> 풉니다. 맞히면 초록으로 넘어가고, 틀리면 콤보가 끊기면서 ' +
      '정답 근거를 1초 보여 줍니다. <b>정답마다 남은 시간이 +' + TIME_GAIN_SEC + '초</b> 늘어나(상한 없음) 계속 풀 수 있고, ' +
      '남은 시간이 0이 되거나 ' + cN + '문항을 다 풀면 끝납니다.</p>' +
      '<div class="gm-best">최고 ' + c.bestScore + '점 · 최다 ' + c.bestRight + '문제 · 콤보 ' + c.bestCombo + ' · ' + c.plays + '판 · 이 단원 ' + cN + '문항</div>' +
      '<button class="btn gcta" type="button" data-act="game-start" data-mode="C">모드 C 시작 · ' + cN + '문항</button></div>';
    h += '<div class="gmode gmode-d"><div class="gm-h"><span class="badge ok">모드 D</span><h3>🚨 현장 점검 시뮬레이션</h3></div>' +
      '<p>건물·조건과 현장 상태를 읽고 <b>적합 / 부적합</b>을 판정합니다. 부적합으로 맞히면 위반 이유 3지선다가 펼쳐지고, ' +
      '이유까지 맞히면 완전 정답(100점), 이유를 틀리면 부분 실수(40점), 판정을 틀리면 오답(0점)입니다. ' +
      '이 단원 현장 <b>' + dN + '건</b>을 ' + gameOrderWord("순서대로", "무작위 순서로") + ' 전부 돌면 <b>점검관 등급</b>이 나오고, 헷갈린 현장은 조문 카드로 약점 마킹할 수 있습니다.</p>' +
      '<div class="gm-best">최고 ' + d.bestScore + '점 · ' + esc(d.bestGrade || "기록 없음") + ' · ' + d.plays + '판 · 이 단원 ' + dN + '현장</div>' +
      '<button class="btn gdt" type="button" data-act="game-start" data-mode="D">모드 D 시작 · ' + dN + '현장</button></div>';
    h += '</div>';
    return h;
  }

  /* ---------- 모드 C 화면 ---------- */
  function gameCCodeBadge(code) {
    const cls = code === "102" ? "top7" : code === "103" ? "info" : code === "203" ? "warn" : "ok";
    return '<span class="badge ' + cls + '">' + esc(gameCodeLabel(code)) + '</span>';
  }
  function gameCOpts(item) {
    if (item.type === "ox") return ["O", "X"];
    return item.opts || [];
  }
  function gameCAnswerText(item, idx) {
    const opts = gameCOpts(item);
    return idx >= 0 && idx < opts.length ? opts[idx] : "–";
  }

  function gameCProblemHtml() {
    const c = gameC;
    if (!c || !c.cur) return "";
    const item = c.cur;
    const isOx = item.type === "ox";
    const opts = gameCOpts(item);
    const correctIdx = isOx ? (item.a ? 0 : 1) : Number(item.a);
    let h = '<div class="gpanel gcp">';
    h += '<div class="gbar"><span class="gcclock" id="gcClock">' + (gameCLeft() / 1000).toFixed(1) + '초</span>' +
      '<span class="gp" id="gcProg">문제 <b>' + Math.min(c.qi, c.queue.length) + '</b> / ' + c.queue.length + '</span>' +
      '<span>점수 <b>' + c.score + '</b></span>' +
      '<span>콤보 <b class="' + (c.combo >= 2 ? "gccombo on" : "gccombo") + '">' + c.combo + '</b></span>' +
      '<span>정답 <b>' + c.right + '</b> / ' + c.answered + '</span>' +
      '<span class="ghelp"><button class="ghint" type="button" data-act="game-reveal"' + (c.result || c.locked ? ' disabled' : '') + ' title="정답과 근거를 보여 줍니다 — 점수·+초 없음">💡 정답보기</button>' +
      '<button class="ghint pass" type="button" data-act="game-pass"' + (c.result || c.locked ? ' disabled' : '') + ' title="이 문제를 건너뜁니다 — 점수·+초 없음">⏭ 패스</button></span>' +
      '<button class="linklike gquit" type="button" data-act="game-quit">그만하기</button></div>';
    h += '<div class="gcbar"><i id="gcBar" style="width:' + Math.min(100, gameCLeft() / (TIME_SECONDS * 1000) * 100) + '%"></i></div>';
    h += '<div class="gcq"><div class="gq-k">' + gameCCodeBadge(item.code) + '<span class="gctype">' + (isOx ? "OX" : "3지선다") + '</span>' +
      (c.bonusAt && Date.now() - c.bonusAt < 1800 ? '<span class="gcbonus">+' + TIME_GAIN_SEC + '초</span>' : '') + '</div>' +
      '<div class="gcq-q">' + esc(item.q) + '</div></div>';
    if (c.paused) {
      h += '<div class="gcpause">⏸ 일시정지 — 남은 ' + (gameCLeft() / 1000).toFixed(1) + '초. 이 화면으로 돌아오면 이어서 셉니다.</div>';
    } else {
      h += '<div class="gcopts' + (isOx ? " ox" : "") + '">';
      opts.forEach((t, i) => {
        let cls = "gcopt";
        if (c.result) {
          if (i === correctIdx) cls += " right";
          else if (i === c.pick) cls += " wrong";
          else cls += " dim";
        }
        h += '<button class="' + cls + '" type="button" data-act="game-answer" data-i="' + i + '"' +
          (c.result ? " disabled" : "") + '>' + esc(t) + '</button>';
      });
      h += '</div>';
    }
    if (c.result === "wrong") {
      h += '<div class="gcfeed bad"><b>✗ 오답</b> <span>내 답 <b>' + esc(gameCAnswerText(item, c.pick)) + '</b> · 기준 <b>' + esc(gameCAnswerText(item, correctIdx)) + '</b></span>' +
        '<div class="gcwhy">' + esc(item.why) + '</div></div>';
    } else if (c.result === "reveal") {
      h += '<div class="gcfeed mid"><b>💡 정답</b> <span><b>' + esc(gameCAnswerText(item, correctIdx)) + '</b> · 점수·+' + TIME_GAIN_SEC + '초 없음</span>' +
        '<div class="gcwhy">' + esc(item.why) + '</div>' +
        '<div class="gcnext"><button class="btn primary" type="button" data-act="game-cnext">' +
        (c.qi >= c.queue.length ? "결과 보기 →" : "다음 문제 →") + '</button>' +
        '<span class="xs muted">확인하는 동안에도 시계는 갑니다</span></div></div>';
    } else if (c.result === "right") {
      h += '<div class="gcfeed ok"><b>✓ 정답 +' + c.gotPoints + '</b>' +
        (c.gotBonus ? '<span class="gcbonust">+' + TIME_GAIN_SEC + '초 늘어남</span>' : '') + '</div>';
    }
    h += '</div>';
    return h;
  }

  function gameCWrongRow(w) {
    const item = w.item;
    const card = CARDS.find(x => x.id === item.cardId);
    const title = card ? card.title : gameCodeLabel(item.code);
    const marked = card ? gameIsWeak(card.id) : false;
    let h = '<div class="gwrow gcw"><div class="gcw-main">' +
      '<div class="gcw-q">' + esc(item.q) + '</div>' +
      '<div class="gcw-a">내 답 <b>' + esc(gameCAnswerText(item, w.my)) + '</b> · 실제 기준 <b>' + esc(gameCAnswerText(item, w.correct)) + '</b></div>' +
      '<div class="gcw-why">' + esc(item.why) + '</div></div>';
    h += '<div class="gcw-side">' + gameCCodeBadge(item.code) + '<span class="gcw-t">' + esc(title) + '</span>' +
      (card ? '<button class="btn gweak' + (marked ? " on" : "") + '" type="button" data-act="game-weak" data-id="' + esc(card.id) + '">' +
        (marked ? "✓ 약점 마킹됨" : "! 약점 마킹") + '</button>' : '') + '</div></div>';
    return h;
  }

  function gameCResultHtml() {
    const c = gameC;
    const total = c.queue.length;
    const done = c.endReason === "done";
    const rate = c.answered ? Math.round(c.right / c.answered * 100) : 0;
    const reason = c.endReason === "quit" ? "그만하기로 끝냈습니다"
      : done ? (total + "문항을 처음부터 끝까지 다 풀었습니다 🎉")
      : "남은 시간이 0이 되었습니다";
    const badges = [];
    if (c.newBestScore) badges.push('<span class="badge ok">최고 점수 갱신</span>');
    if (c.newBestRight) badges.push('<span class="badge ok">최다 정답 갱신</span>');
    if (c.newBestCombo) badges.push('<span class="badge ok">최고 콤보 갱신</span>');
    let h = '<div class="gpanel"><div class="gres-h">' + esc(reason) + ' ' + badges.join(" ") + '</div>';
    h += '<div class="stats gres">' +
      '<div class="stat amber"><div class="k">총점</div><div class="v">' + c.score + '<small>점</small></div><div class="s">정답 1개 100점 + 콤보 보너스</div></div>' +
      '<div class="stat green"><div class="k">맞힌 문제</div><div class="v">' + c.right + '<small>/' + (done ? total : c.answered) + '</small></div><div class="s">' + (done ? "정답률 " + rate + '% · 단원 전체 완주' : "정답률 " + rate + '%') + '</div></div>' +
      '<div class="stat hot"><div class="k">최대 콤보</div><div class="v">' + c.maxCombo + '<small>연속</small></div><div class="s">정답마다 +' + TIME_GAIN_SEC + '초</div></div>' +
      '<div class="stat blue"><div class="k">' + (done ? "남은 시간" : "틀린 문제") + '</div><div class="v">' + (done ? c.leftAtEnd : c.wrong) + '<small>' + (done ? "초" : "개") + '</small></div><div class="s">' + (done ? "다 풀고 남은 시간" : "아래에서 약점으로 남길 수 있습니다") + '</div></div>' +
      '</div>';
    if (!done && total > 0 && c.qi < total) {
      h += '<div class="note">이번에는 ' + c.answered + ' / ' + total + '문항을 풀었습니다. 정답마다 +' + TIME_GAIN_SEC + '초가 붙으니, 맞히는 속도를 올리면 단원 끝까지 갈 수 있습니다.</div>';
    }
    if (c.reveals || c.passes) {
      h += '<div class="note">💡 정답보기 ' + (c.reveals || 0) + '문제 · ⏭ 패스 ' + (c.passes || 0) + '문제 — 점수와 +' + TIME_GAIN_SEC + '초는 받지 않았습니다.</div>';
    }
    if (c.wrongList.length) {
      h += '<div class="gwrong"><b>틀린 문제 ' + c.wrongList.length + '개</b> <span class="xs muted">내 답과 실제 기준을 나란히 놓았습니다 · 필요한 카드만 약점으로 남기세요</span>' +
        c.wrongList.map(gameCWrongRow).join("") + '</div>';
    } else if (c.answered) {
      h += '<div class="gwrong allok">틀린 문제 없이 끝냈습니다. 수치가 손에 붙었습니다.</div>';
    } else {
      h += '<div class="gwrong">아직 푼 문제가 없습니다.</div>';
    }
    h += '<div class="btns"><button class="btn primary" type="button" data-act="game-again">한 판 더</button>' +
      '<button class="btn" type="button" data-act="game-exit">모드 선택</button></div></div>';
    return h;
  }

  function gameAProblemHtml() {
    const a = gameA;
    if (!a || !a.cur) return "";
    const cur = a.cur, c = cur.card;
    const total = cur.answer.length;
    let h = '<div class="gpanel">';
    h += '<div class="gbar"><span class="gp">문제 <b>' + (a.i + 1) + '</b> / ' + a.queue.length + '</span>' +
      '<span>점수 <b id="gScore">' + a.score + '</b></span>' +
      '<span>콤보 <b id="gCombo">' + a.combo + '</b></span>' +
      '<span>실수 <b id="gMistakes">' + a.mistakes + '</b></span>' +
      '<span class="ghelp"><button class="ghint" type="button" data-act="game-reveal"' + (cur.done ? ' disabled' : '') + ' title="정답 두문자를 슬롯에 보여 줍니다 — 점수·콤보 없음">💡 정답보기</button>' +
      '<button class="ghint pass" type="button" data-act="game-pass"' + (cur.done ? ' disabled' : '') + ' title="이 문제를 건너뛰고 다음 문제로 — 점수 없음">⏭ 패스</button></span>' +
      '<button class="linklike gquit" type="button" data-act="game-exit">그만두기</button></div>';
    h += '<div class="gq"><div class="gq-k"><span class="badge ' + (c.code === "102" || c.code === "103" ? "top7" : "info") + '">' + esc(gameCodeLabel(c.code)) + '</span><span>' + esc(c.unit || "") + '</span></div>' +
      '<div class="gq-title">' + esc(c.title) + '</div>' +
      '<div class="gq-sub">토큰 <b>' + total + '개</b>를 순서대로 · 함정 2개 섞임 · 채운 칸을 누르면 되돌립니다</div></div>';
    h += '<div class="gslots" id="gSlots">';
    for (let k = 0; k < total; k++) {
      const pl = cur.placed[k];
      h += '<button class="gslot' + (pl ? " on" : "") + (pl && k === cur.placed.length - 1 ? " pop" : "") + '" type="button" data-act="game-slot" data-idx="' + k + '"' + (pl ? "" : " disabled") + ' aria-label="' + (k + 1) + '번째 칸">' + (pl ? esc(pl.t) : "") + '</button>';
    }
    h += '</div>';
    if (!cur.done) {
      h += '<div class="gtokens" id="gTokens">';
      cur.pool.forEach((p, i) => {
        h += '<button class="gtok' + (p.used ? " used" : "") + '" type="button" data-act="game-token" data-i="' + i + '"' + (p.used ? " disabled" : "") + '>' + esc(p.t) + '</button>';
      });
      h += '</div>';
    } else {
      h += '<div class="gdone"><div class="gd-h">' + (cur.revealed ? '💡 정답을 봤습니다' : '✓ 정답' + (cur.wrong === 0 ? ' <span class="gd-perfect">PERFECT +20</span>' : '')) + '</div>' +
        '<div class="gd-hint">두문자 <b>' + esc(cur.answer.join(" · ")) + '</b>' + (hintParts(c.hint).note ? ' <span class="muted">(' + esc(hintParts(c.hint).note) + ')</span>' : '') + '</div>' +
        '<div class="gd-body">' + gameSummary(c) + '</div>' +
        '<div class="gd-foot"><button class="btn primary" type="button" data-act="game-next">' +
        (a.i + 1 >= a.queue.length ? "결과 보기 →" : "다음 문제 →") + '</button>' +
        '<span class="xs muted">' + (cur.revealed ? '정답보기는 점수·콤보를 주지 않습니다' : Math.round(GAME_AUTO_NEXT / 1000) + '초 뒤 자동으로 넘어갑니다') + '</span></div></div>';
    }
    h += '</div>';
    return h;
  }

  function gameSummary(c) {
    if (!c) return "";
    const parsed = splitClauseBlocks(c.body || "");
    const all = parsed.blocks.filter(b => b.plain && b.plain.trim());
    const numbered = all.filter(b => b.itemIdx >= 0);
    const texts = (numbered.length ? numbered : all).slice(0, 2).map(b => b.plain.trim());
    if (texts.length) return texts.map(t => esc(t.length > 150 ? t.slice(0, 150) + "…" : t)).join("<br>");
    const plain = String(c.body || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!plain) return esc(c.q || "");
    return esc(plain.length > 160 ? plain.slice(0, 160) + "…" : plain);
  }

  function gameWeakRow(c) {
    const marked = gameIsWeak(c.id);
    return '<div class="gwrow"><span class="gw-t">' + esc(c.title) + '</span>' +
      '<span class="badge no1">' + esc(gameCodeLabel(c.code)) + '</span>' +
      '<button class="btn gweak' + (marked ? " on" : "") + '" type="button" data-act="game-weak" data-id="' + esc(c.id) + '">' +
      (marked ? "✓ 약점 마킹됨" : "! 약점 마킹") + '</button></div>';
  }

  function gameAResultHtml() {
    const a = gameA;
    const wrongIds = Object.keys(a.wrong);
    const cards = wrongIds.map(id => CARDS.find(c => c.id === id)).filter(Boolean);
    let h = '<div class="gpanel"><div class="gres-h">' + a.queue.length + '문제 끝까지 봤습니다' + (a.newBest ? ' <span class="badge ok">최고 점수 갱신</span>' : '') + '</div>';
    h += '<div class="stats gres">' +
      '<div class="stat blue"><div class="k">점수</div><div class="v">' + a.score + '<small>점</small></div><div class="s">' + a.queue.length + '문제</div></div>' +
      '<div class="stat green"><div class="k">최대 콤보</div><div class="v">' + a.maxCombo + '<small>연속</small></div><div class="s">틀리면 0으로</div></div>' +
      '<div class="stat hot"><div class="k">실수</div><div class="v">' + a.mistakes + '<small>회</small></div><div class="s">' + Object.keys(a.wrong).length + '개 조문</div></div>' +
      '<div class="stat amber"><div class="k">걸린 시간</div><div class="v">' + a.elapsed + '<small>초</small></div><div class="s">' + Math.round(a.elapsed / a.queue.length) + '초/문제</div></div>' +
      '</div>';
    if (cards.length) {
      h += '<div class="gwrong"><b>실수한 조문 ' + cards.length + '개</b> <span class="xs muted">필요한 조문만 골라 약점으로 남길 수 있습니다</span>' +
        cards.map(gameWeakRow).join("") + '</div>';
    } else {
      h += '<div class="gwrong allok">실수 없이 끝냈습니다. 두문자가 손에 붙었습니다.</div>';
    }
    const helped = Object.keys(Object.assign({}, a.shown || {}, a.passed || {})).map(id => CARDS.find(c => c.id === id)).filter(Boolean);
    if (helped.length) {
      h += '<div class="gwrong"><b>💡 정답보기 ' + (a.reveals || 0) + '회 · ⏭ 패스 ' + (a.passes || 0) + '회 — ' + helped.length + '개 조문</b>' +
        ' <span class="xs muted">점수·콤보에 들어가지 않았습니다 · 필요한 조문은 약점으로 남기세요</span>' +
        helped.map(gameWeakRow).join("") + '</div>';
    }
    h += '<div class="btns"><button class="btn primary" type="button" data-act="game-again">한 판 더</button>' +
      '<button class="btn" type="button" data-act="game-exit">모드 선택</button></div></div>';
    return h;
  }

  function gameBBoardHtml() {
    const b = gameB;
    const roundPairs = Object.keys(b.matched).length;
    const matchedAll = b.roundDone ? b.doneCards : b.doneCards + roundPairs;
    let h = '<div class="gpanel">';
    h += '<div class="gbar"><span class="gp">라운드 <b>' + (b.round + 1) + '</b> / ' + b.rounds + '</span>' +
      '<span>전체 <b>' + matchedAll + '</b> / ' + b.pool.length + '쌍</span>' +
      '<span class="gclock" id="gbClock">' + gameBElapsed().toFixed(1) + '초</span>' +
      '<span>실수 <b id="gbMistakes">' + b.mistakes + '</b> (+' + GAME_PENALTY + '초)</span>' +
      '<span class="ghelp"><button class="ghint" type="button" data-act="game-reveal"' + (b.roundDone ? ' disabled' : '') + ' title="이 라운드의 남은 짝을 정답으로 채우고 넘어갑니다 — 최단 시간 기록 제외">💡 정답보기</button>' +
      '<button class="ghint pass" type="button" data-act="game-pass"' + (b.roundDone ? ' disabled' : '') + ' title="이 라운드를 건너뛰고 다음 라운드로 — 최단 시간 기록 제외">⏭ 패스</button></span>' +
      '<button class="linklike gquit" type="button" data-act="game-exit">그만두기</button></div>';
    if (b.roundDone) {
      h += '<div class="gdone"><div class="gd-h">' + (b.revealRound ? '💡 라운드 ' + (b.round + 1) + ' 정답 확인' : '✓ 라운드 ' + (b.round + 1) + ' / ' + b.rounds + ' 클리어') + '</div>' +
        '<div class="gd-hint">' + b.doneCards + ' / ' + b.pool.length + '쌍 완료 · 실수 ' + b.mistakes + '회 (+' + (b.mistakes * GAME_PENALTY) + '초)' + (b.revealRound ? ' · 정답보기를 써서 최단 시간 기록에서 제외됩니다' : '') + '</div>' +
        '<div class="gd-foot"><button class="btn primary" type="button" data-act="game-next-round">' +
        '다음 라운드 → (' + (b.rounds - b.round - 1) + '라운드 남음)</button>' +
        '<span class="xs muted">시계는 멈추지 않습니다</span></div></div>';
      h += '</div>';
      return h;
    }
    h += '<div class="gboard"><div class="gcol">';
    b.left.forEach(c => {
      const done = !!b.matched[c.id];
      const cls = 'gpair' + (done ? " done" : "") + (b.selL === c.id ? " sel" : "") + (b.badL === c.id ? " bad" : "");
      h += '<button class="' + cls + '" type="button" data-act="game-left" data-id="' + esc(c.id) + '"' + (done ? " disabled" : "") + ' aria-pressed="' + (b.selL === c.id ? "true" : "false") + '">' +
        '<span class="gpair-code">' + esc(c.code) + '</span><span>' + esc(c.title) + '</span></button>';
    });
    h += '</div><div class="gcol">';
    b.right.forEach(c => {
      const done = !!b.matched[c.id];
      const cls = 'gpair hint' + (done ? " done" : "") + (b.selR === c.id ? " sel" : "") + (b.badR === c.id ? " bad" : "");
      const hp = hintParts(c.hint);
      h += '<button class="' + cls + '" type="button" data-act="game-right" data-id="' + esc(c.id) + '"' + (done ? " disabled" : "") + ' aria-pressed="' + (b.selR === c.id ? "true" : "false") + '">' +
        esc(gameTokensOf(c).join(" · ") + (hp.note ? " (" + hp.note + ")" : "")) + '</button>';
    });
    h += '</div></div>';
    h += '<div class="gd-foot xs muted" style="margin-top:12px">왼쪽 제목 → 오른쪽 두문자 순서로 누르세요. 틀리면 ' + GAME_PENALTY + '초가 붙습니다. 이 라운드 카드 ' + b.cards.length + '장.</div>';
    h += '</div>';
    return h;
  }

  function gameBResultHtml() {
    const b = gameB;
    const wrongCards = Object.keys(b.wrongIds).map(id => CARDS.find(c => c.id === id)).filter(Boolean);
    let h = '<div class="gpanel"><div class="gres-h">' + b.pool.length + '쌍 ' + (b.assisted ? '완주' : '클리어!') +
      (b.assisted ? ' <span class="badge info">도움 사용 · 최단 시간 기록 제외</span>' : '') +
      (b.newBest ? ' <span class="badge ok">최단 시간 갱신</span>' : '') + '</div>';
    h += '<div class="stats gres">' +
      '<div class="stat amber"><div class="k">기록 시간</div><div class="v">' + b.final.toFixed(1) + '<small>초</small></div><div class="s">' + b.rounds + '라운드 전체 · 실수 패널티 포함' + (b.assisted ? ' · 도움 사용' : '') + '</div></div>' +
      '<div class="stat hot"><div class="k">실수</div><div class="v">' + b.mistakes + '<small>회</small></div><div class="s">+' + (b.mistakes * GAME_PENALTY) + '초</div></div>' +
      '<div class="stat blue"><div class="k">짝</div><div class="v">' + b.pool.length + '<small>쌍</small></div><div class="s">라운드 ' + b.rounds + '개 · 카드 ' + b.pool.length + '장</div></div>' +
      '<div class="stat"><div class="k">헷갈린 카드</div><div class="v">' + wrongCards.length + '<small>장</small></div><div class="s">아래에서 약점으로 남길 수 있습니다</div></div>' +
      '</div>';
    if (wrongCards.length) {
      h += '<div class="gwrong"><b>짝을 헷갈린 카드 ' + wrongCards.length + '개</b> <span class="xs muted">확실한 조문만 골라 약점으로 남기세요</span>' +
        wrongCards.map(gameWeakRow).join("") + '</div>';
    }
    const helped = Object.keys(Object.assign({}, b.shown || {}, b.skipped || {})).map(id => CARDS.find(c => c.id === id)).filter(Boolean);
    if (helped.length) {
      h += '<div class="gwrong"><b>💡 정답보기 ' + (b.reveals || 0) + '회 · ⏭ 패스 ' + (b.passes || 0) + '회 — ' + helped.length + '장</b>' +
        ' <span class="xs muted">최단 시간 기록에서 제외됩니다 · 필요한 카드는 약점으로 남기세요</span>' +
        helped.map(gameWeakRow).join("") + '</div>';
    }
    h += '<div class="btns"><button class="btn primary" type="button" data-act="game-again">한 판 더</button>' +
      '<button class="btn" type="button" data-act="game-exit">모드 선택</button></div></div>';
    return h;
  }

  /* ================= 5.56 🦉 소방링고 (듀오링고식 3단계 조문 훈련) =================
     · 레슨 1개 = 조문 1개. ① 워밍업 → ② 핵심어 빈칸 → ③ 어구 블록 조립(조문 본문 전체를 문장별로 끝까지).
     · 백지 인출은 암기카드에서 하므로 3단계에 넣지 않는다. 어구 블록에는 함정 블록을 두지 않는다.
     · 어느 단계든 틀리면 레슨 끝에서 '틀린 문제 다시 풀기'로 한 번 더 낸다.
       다시 푼 것도 틀리면 정답을 보여 주고 그 단계만 '확인 필요'로 남긴다 — 무한 강등 루프는 만들지 않는다.
     · 완료·오답 기록은 fx27_drill_done 한 키에만 쌓고, 암기카드 복습 일정(fx27_cards)은 건드리지 않는다.
     · '내 약점 조문'은 암기카드에서 '다시/애매'를 누른 카드(grade 0·1)·거머리(lapses 2 이상)를 그대로 읽어 모은다. */

  const DRILLS = Array.isArray(window.FX_DRILLS) ? window.FX_DRILLS : [];
  const DRILL_KEY = "fx27_drill_done";
  const DRILL_WEAK_KEY = "fx27_drill_weak_sentences";
  const DRILL_DAILY_KEY = "fx27_drill_daily";
  const DRILL_STEPS = ["워밍업", "핵심어 빈칸", "어구 블록"];
  const DRILL_MAX_TRIES = 2;   // 다시 풀기에서 같은 단계를 낼 수 있는 최대 횟수
  const DRILL_WEAK_ID = "__weak__";
  const DRILL_WEAK = {
    id: DRILL_WEAK_ID, code: DRILL_WEAK_ID,
    t: "🔥 약점 문장 복습",
    ref: "순서를 틀린 문장만 다시",
    why: "3단계 어구 블록에서 순서를 한 번이라도 틀린 문장만 모았습니다. 실수 없이 한 번에 조립한 문장은 약점에서 빠집니다(졸업)."
  };
  /* ⚖️ 단서·예외 집중 — 2차 서술형에서 가장 감점이 잦은 '다만, ~ 제외한다' 문장만 모아 3단계 어구 블록으로 조립한다. */
  const DRILL_CLUE_ID = "__clue__";
  const DRILL_CLUE = {
    id: DRILL_CLUE_ID, code: DRILL_CLUE_ID,
    t: "⚖️ 단서·예외 집중",
    ref: "다만 · 제외 · 그러하지 아니하다 · 예외 · ~에 한정 · ~할 수 있다",
    why: "단서·예외 문장은 본문을 그대로 외워도 '다만' 이하를 빠뜨리면 감점됩니다. 문장을 어구로 직접 조립해 조건의 순서까지 손에 붙이세요."
  };
  const DRILL_CLUE_BATCH = 5;          // 전체 단원에서는 한 번에 5문장씩
  const DRILL_GOAL = 3;                // 일일 목표 레슨 수

  let drillUnit = "all";
  let drillRun = null;
  let drillFromCard = null;   // { id, step } — 암기카드에서 '🦉 링고로 먼저 익히기'로 들어온 경우 복귀 지점(세션 메모리)
  let drillDone = loadDrillDone();
  let drillWeak = loadDrillWeak();
  let drillDaily = loadDrillDaily();

  function loadDrillDone() {
    const out = {};
    const o = readJSON(DRILL_KEY);
    if (!o || typeof o !== "object") return out;
    Object.keys(o).forEach(k => {
      const v = o[k];
      if (!v || typeof v !== "object") return;
      out[k] = {
        plays: Number(v.plays) || 0,
        wrong: Number(v.wrong) || 0,
        gold: v.gold ? 1 : 0,
        need: v.need ? 1 : 0,
        last: typeof v.last === "string" ? v.last : null
      };
    });
    return out;
  }

  function drillFind(id) {
    if (id === DRILL_CLUE_ID) return DRILL_CLUE;
    if (id === DRILL_WEAK_ID) return DRILL_WEAK;
    const m = DRILLS.filter(d => d.id === id)[0];
    if (m) return m;
    if (String(id).indexOf("auto-") === 0) {
      const card = CARDS.filter(c => c.id === String(id).slice(5))[0];
      if (card) return drillAutoLesson(card);
    }
    return null;
  }
  function drillList() { return DRILLS.filter(d => drillUnit === "all" || d.code === drillUnit); }
  function drillNeedCount() { return DRILLS.filter(d => drillDone[d.id] && drillDone[d.id].need).length; }

  /* ---------- 훈련 가능한 모든 조문 (수작업 24 + 자동 생성 = 전체 레슨) ---------- */
  function drillCardPool() {
    return CARDS.filter(c => c && c.body && c.title && c.q && !/^(num-|ta-|ins-)/.test(c.id));
  }
  function drillCardOf(id) { return CARDS.filter(c => c.id === id)[0] || null; }
  function drillLessonForCard(card) {
    if (!card) return null;
    const m = DRILLS.filter(d => d.card === card.id)[0];
    return m || drillAutoLesson(card);
  }
  /* 진행률은 수작업 레슨이 아니라 '훈련 가능한 모든 조문'(76개) 기준으로 센다. */
  function drillUnitPool() {
    return drillCardPool().filter(c => drillUnit === "all" || c.code === drillUnit);
  }
  function drillLessonDone(card) {
    const l = drillLessonForCard(card);
    return !!(l && drillDone[l.id]);
  }
  function drillPoolDone(pool) {
    return (pool || drillCardPool()).filter(drillLessonDone).length;
  }
  function drillUnits() {
    if (window.FX_DRILL_META && Array.isArray(window.FX_DRILL_META.units)) return window.FX_DRILL_META.units;
    const out = [{ code: "all", label: "전체" }];
    drillCardPool().forEach(c => {
      if (!out.some(u => u.code === c.code)) out.push({ code: c.code, label: c.code });
    });
    return out;
  }

  /* ---------- 🔥 약점 문장 (3단계에서 순서를 틀린 문장) ----------
     키는 문장 본문 해시 — 카드 본문이 바뀌어 문장을 찾지 못하면 그 기록은 정리한다. */
  function loadDrillWeak() {
    const out = {};
    const o = readJSON(DRILL_WEAK_KEY);
    if (!o || typeof o !== "object") return out;
    Object.keys(o).forEach(k => {
      const v = o[k];
      if (!v || typeof v !== "object") return;
      if (typeof v.lid !== "string" || !v.lid) return;
      out[k] = {
        lid: v.lid,
        code: typeof v.code === "string" ? v.code : "",
        t: typeof v.t === "string" ? v.t : "",
        label: typeof v.label === "string" ? v.label : "",
        text: typeof v.text === "string" ? v.text : "",
        miss: Number(v.miss) || 1,
        at: typeof v.at === "string" ? v.at : null
      };
    });
    return out;
  }
  function saveDrillWeak() { save(DRILL_WEAK_KEY, drillWeak); }
  function drillWeakAdd(item, run) {
    if (!item || !item.key) return;
    const rec = drillWeak[item.key];
    if (rec) { rec.miss = (Number(rec.miss) || 1) + 1; rec.at = today(); }
    else {
      drillWeak[item.key] = {
        lid: item.lid || (run && run.lid) || "",
        code: item.code || "",
        t: item.t || "",
        label: item.label || "",
        text: item.text || "",
        miss: 1,
        at: today()
      };
    }
    saveDrillWeak();
  }
  function drillWeakGraduate(item, run) {
    if (!item || !item.key || !drillWeak[item.key]) return false;
    delete drillWeak[item.key];
    saveDrillWeak();
    if (run && run.weakMode) run.weakGrad = (Number(run.weakGrad) || 0) + 1;
    return true;
  }
  /* 약점 기록을 지금 조문 목록의 문장과 다시 이어 붙인다. 없는 문장(카드 본문 변경)은 정리. */
  function drillWeakResolve(prune) {
    const items = [];
    let dropped = 0;
    Object.keys(drillWeak).forEach(k => {
      const r = drillWeak[k];
      const lesson = drillFind(r.lid);
      const list = lesson ? drillS3Sentences(lesson) : [];
      const hit = list.filter(it => it.key === k)[0] || null;
      if (!hit) { dropped++; if (prune) delete drillWeak[k]; return; }
      items.push({
        key: k,
        lid: r.lid, code: r.code || lesson.code, t: r.t || lesson.t,
        label: hit.label || r.label || "", text: hit.text || r.text || "",
        blocks: hit.blocks.slice(), si: list.indexOf(hit),
        miss: Number(r.miss) || 1, at: r.at || ""
      });
    });
    if (prune && dropped) saveDrillWeak();
    return { items: items, dropped: dropped };
  }
  function drillWeakCount() { return drillWeakResolve(false).items.length; }

  /* ---------- 🔥 일일 목표(하루 3레슨) & 연속 학습일(스트릭) ----------
     날짜 기준은 공부 기록과 같은 studyToday()(새벽 03:00 기준).
     기록은 fx27_drill_daily 한 키에만 쌓고 Gist SYNC_EXACT 로 PC↔폰이 함께 쓴다. */
  function loadDrillDaily() {
    const out = { days: {}, clueAt: 0, clueDay: null };
    const o = readJSON(DRILL_DAILY_KEY);
    if (!o || typeof o !== "object") return out;
    if (o.days && typeof o.days === "object") {
      Object.keys(o.days).forEach(k => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return;
        const n = Number(o.days[k]);
        if (n > 0) out.days[k] = Math.min(99, Math.floor(n));
      });
    }
    out.clueAt = Math.max(0, Math.floor(Number(o.clueAt) || 0));
    out.clueDay = typeof o.clueDay === "string" ? o.clueDay : null;
    return out;
  }
  function saveDrillDaily() {
    const keys = Object.keys(drillDaily.days).sort();
    while (keys.length > 180) {
      const k = keys.shift();
      if (k) delete drillDaily.days[k];
    }
    save(DRILL_DAILY_KEY, { days: drillDaily.days, clueAt: drillDaily.clueAt, clueDay: drillDaily.clueDay });
  }
  function drillTodayCount() { return Number(drillDaily.days[studyToday()]) || 0; }
  function drillDailyAdd(n) {
    const t = studyToday();
    drillDaily.days[t] = (Number(drillDaily.days[t]) || 0) + (n || 1);
    saveDrillDaily();
  }
  /* 연속 학습일 — 오늘 아직 안 했어도 어제까지 이어진 연속은 보여 준다(오늘 하면 하나 더 늘어난다). */
  function drillStreak() {
    let d = studyToday();
    if (!drillDaily.days[d]) d = addDays(d, -1);
    let n = 0;
    while (n < 400 && Number(drillDaily.days[d]) > 0) { n++; d = addDays(d, -1); }
    return n;
  }
  function drillDailyHtml() {
    const n = drillTodayCount();
    const done = n >= DRILL_GOAL;
    const stk = drillStreak();
    const pct = Math.min(100, Math.round(n / DRILL_GOAL * 100));
    let h = '<div class="ddaily">';
    h += '<span class="ddaily-t' + (done ? " done" : "") + '">' + (done ? '<b>🎉 오늘 목표 달성</b>' : '오늘 <b>' + n + '</b>/' + DRILL_GOAL + ' 레슨') + '</span>';
    h += '<span class="ddaily-dots" aria-hidden="true">' + [1, 2, 3].map(i => '<i class="' + (i <= n ? "on" : "") + '"></i>').join("") + '</span>';
    h += '<span class="ddaily-bar"><i style="width:' + pct + '%"></i></span>';
    h += '<span class="dstk' + (stk ? "" : " zero") + '" title="연속 학습일 — 하루에 레슨 1개 이상이면 이어집니다(새벽 03:00 기준)">' +
      (stk ? "🔥 " + stk + "일 연속" : "🔥 연속 0일") + '</span>';
    h += '<span class="xs muted ddaily-note">일일 목표 ' + DRILL_GOAL + '레슨 · 오늘 ' + n + '개 완료' + (done ? " · 내친김에 한 개 더" : "") + '</span>';
    h += '</div>';
    return h;
  }
  function drillTodayChip() {
    const n = drillTodayCount();
    const stk = drillStreak();
    return '<span class="drun-daily" title="오늘 푼 레슨 / 일일 목표">' + (n >= DRILL_GOAL ? "🎉 " : "") + n + '/' + DRILL_GOAL +
      (stk ? ' · 🔥' + stk : '') + '</span>';
  }

  /* ---------- 재학습 점수 — 암기카드에서 다시/애매를 누른 기록 ----------
     grade 0(다시)·1(애매), lapses(오답 누적), relearn, ease 하락, weakItems 를 그대로 읽어 점수로 만든다.
     복습 일정 값은 읽기만 하고 바꾸지 않는다. */
  function drillRetrainScore(cardId) {
    const st = S.cards[cardId];
    if (!st) return 0;
    let s = 0;
    s += (Number(st.lapses) || 0) * 4;
    if (st.grade === 0) s += 4;
    else if (st.grade === 1) s += 2;
    if (st.relearn) s += 2;
    const ease = Number(st.ease) || 2.5;
    if (ease <= 1.9) s += 2;
    else if (ease <= 2.1) s += 1;
    if (Array.isArray(st.weakItems)) s += Math.min(4, st.weakItems.length);
    return s;
  }
  function drillRetrainList(n) {
    const arr = drillCardPool().map(c => ({ card: c, score: drillRetrainScore(c.id) })).filter(x => x.score >= 2);
    arr.sort((a, b) => b.score - a.score || String(a.card.id).localeCompare(String(b.card.id)));
    return arr.slice(0, n || 8);
  }

  /* ---------- 자동 생성 fallback — 수작업 블록이 없는 카드도 훈련할 수 있게 ----------
     카드 본문(정본 조문)을 문장·숫자 단위로 나눠 ① 워밍업·② 핵심어 빈칸을 만든다(③ 어구 블록은 drillS3Sentences 가 본문 문장으로 만든다).
     수작업 레슨이 있는 조문은 이 경로를 쓰지 않는다. */
  const DRILL_AUTO_CACHE = {};
  const DRILL_NUM_RE = /\d[\d,]*(?:\.\d+)?\s*(?:제곱미터|세제곱미터|센티미터|밀리미터|메가파스칼|미터 매초|시간|개월|퍼센트|분|초|년|일|층|개|리터|도|배|미터|m)?/g;

  function drillCardBlocks(card) {
    const raw = String(card.body || "");
    return raw.split(/<\/(?:p|div|li)>/i)
      .map(x => x.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim())
      .filter(Boolean);
  }
  function drillCardSentences(card) {
    const out = [];
    drillCardBlocks(card).forEach(b => {
      /* 마침표 뒤에 공백이 올 때만 문장을 끊는다 — 0.5미터·2,000 처럼 숫자 안의 점은 건드리지 않는다. */
      const parts = String(b).split(/(?<!\d)(?<=[.?!])\s+/);
      parts.forEach(p => { const t = p.trim(); if (t.length > 6) out.push(t); });
    });
    return out;
  }

  function drillAutoLesson(card) {
    if (DRILL_AUTO_CACHE[card.id]) return DRILL_AUTO_CACHE[card.id];
    const sents = drillCardSentences(card);
    const blocks = drillCardBlocks(card);
    const texts = [];
    sents.forEach(s => texts.push(s));
    if (!texts.length) blocks.forEach(b => texts.push(b));
    const joined = texts.join(" ");

    /* ② 핵심어 빈칸 — 숫자(단위 포함) 위주로 2~3개 */
    const nums = [];
    (joined.match(DRILL_NUM_RE) || []).forEach(raw => {
      const t = String(raw).trim();
      if (!t || t.length < 1) return;
      if (nums.some(x => x.tok === t)) return;
      if (!/[가-힣a-z]/.test(t) && t.length < 2) return;
      nums.push({ tok: t, si: texts.findIndex(s => s.indexOf(t) >= 0) });
    });
    let picks = nums.filter(x => /[가-힣]/.test(x.tok)).slice(0, 3);
    if (!picks.length) picks = nums.slice(0, 2);
    let s2text = "";
    let decoyGuess = [];
    if (picks.length) {
      const sis = [];
      picks.forEach(p => { if (p.si >= 0 && sis.indexOf(p.si) < 0 && sis.length < 2) sis.push(p.si); });
      s2text = (sis.length ? sis : [0]).map(i => texts[i]).join(" ");
      picks.forEach(p => {
        if (s2text.indexOf(p.tok) >= 0) s2text = s2text.replace(p.tok, "{{" + p.tok + "}}");
      });
      picks = picks.filter(p => s2text.indexOf("{{" + p.tok + "}}") >= 0);
    }
    if (!picks.length) {
      /* 숫자가 거의 없는 조문 — 문장 앞머리를 피해 한 번만 나오는 핵심 단어를 빈칸으로 */
      const cnt = {};
      (joined.match(/[가-힣]{3,10}/g) || []).forEach(w => { cnt[w] = (cnt[w] || 0) + 1; });
      const base = texts.slice(0, 2).join(" ");
      const head = (texts[0] || "").split(" ").slice(0, 2).join(" ");
      const cand = (base.match(/[가-힣]{3,10}/g) || []).filter(w => cnt[w] === 1 && head.indexOf(w) < 0);
      const chosen = [];
      cand.forEach(w => { if (chosen.length < 2 && chosen.indexOf(w) < 0) chosen.push(w); });
      s2text = base;
      chosen.forEach(w => { s2text = s2text.replace(w, "{{" + w + "}}"); });
      picks = chosen.filter(w => s2text.indexOf("{{" + w + "}}") >= 0).map(w => ({ tok: w }));
      decoyGuess = Object.keys(cnt).filter(w => chosen.indexOf(w) < 0 && base.indexOf(w) >= 0 && head.indexOf(w) < 0).slice(0, 2);
    }
    const decoys = decoyGuess.length ? decoyGuess : drillShuffle(
      CARDS.filter(c => c.id !== card.id && c.hint).map(c => (String(c.hint).match(DRILL_NUM_RE) || [""])[0]).filter(t => t && joined.indexOf(t) < 0),
      card.id + "-auto-d"
    ).slice(0, 2);
    if (s2text.indexOf("{{") < 0) {
      // 마지막 안전장치 — 빈칸을 하나도 못 만들면 첫 문장의 마지막 단어를 뚫는다.
      const first = texts[0] || String(card.title || "조문");
      const words = first.split(" ").filter(w => w.length >= 2);
      const lastW = words.length ? words[words.length - 1] : first;
      s2text = first.replace(lastW, "{{" + lastW + "}}") || ("{{" + first + "}}");
      picks = [{ tok: lastW }];
    }

    /* ① 워밍업 — 두문자(없으면 항목 수) */
    let s1;
    if (card.hint) {
      const pool = CARDS.filter(c => c.id !== card.id && c.hint && c.hint !== card.hint);
      const short = pool.filter(c => String(c.hint).length <= 26);
      const others = drillShuffle((short.length >= 2 ? short : pool).map(c => c.hint), card.id + "-h").slice(0, 2);
      const opts = drillShuffle([card.hint].concat(others), card.id + "-s1");
      const ai = opts.indexOf(card.hint);
      s1 = {
        q: "이 조문의 두문자로 맞는 것은?",
        opts: opts,
        a: ai >= 0 ? ai : 0,
        why: "정답 두문자는 「" + card.hint + "」입니다."
      };
    } else {
      const n = Math.max(2, blocks.length);
      s1 = {
        q: "이 조문의 핵심 항목은 몇 가지로 나뉘는가?",
        opts: [n + "가지", (n + 1) + "가지", Math.max(2, n - 1) + "가지"],
        a: 0,
        why: "카드 본문이 " + n + "개 항목으로 나뉘어 있습니다."
      };
    }

    const lesson = {
      id: "auto-" + card.id,
      card: card.id,
      code: card.code,
      t: card.title,
      ref: card.ref || ("NFTC " + card.code + " · 카드 " + card.id),
      why: "카드 본문에서 자동으로 만든 훈련입니다. 조문 본문을 문장별로 나눠 같은 3단계(워밍업·핵심어 빈칸·어구 블록)로 훈련합니다 — 암기카드에서 원문을 함께 확인하세요.",
      auto: true,
      s1: s1,
      s2: { lead: "정본 조문의 숫자·핵심어를 뚫었습니다.", text: s2text, decoys: decoys }
    };
    DRILL_AUTO_CACHE[card.id] = lesson;
    return lesson;
  }

  /* ---------- ③ 어구 블록 — 조문 본문 전체를 짧은 의미 어구로 ----------
     · 블록 하나는 22자 이내. 괄호 밖 쉼표에서 먼저 끊고, 그래도 길면 공백에서 끊는다.
     · 레슨은 해당 조문 본문의 문장을 처음부터 끝까지 하나씩(문장 1/4 → 2/4 …) 조립한다.
     · 함정 블록은 두지 않는다 — 그 문장의 정답 어구만 섞어서 낸다. */
  const DRILL_BLOCK_MAX = 22;    // 기본 상한
  const DRILL_BLOCK_HARD = 25;   // 짧은 꼬리를 붙일 때만 넘는 상한
  const DRILL_BLOCK_MIN = 7;
  function drillJunkSentence(t) {
    if (/^표\s?[\d.]/.test(t)) return true;              // 표 캐션 줄
    if (/(\d{2,}){4,}/.test(t.replace(/\s/g, ""))) return true;  // 표를 글자로 풀어 놓은 숫자 더미
    if (t.length > 600) return true;
    return false;
  }
  /* 괄호 안은 자르지 않는다 — 괄호 깊이가 0인 자리에서만 나눈다(2,000 처럼 숫자 안의 쉼표도 지킨다). */
  function drillSplitDepth(s, cut) {
    const out = [];
    let buf = "", depth = 0;
    const src = String(s);
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (ch === "(" || ch === "（") depth++;
      else if (ch === ")" || ch === "）") depth = Math.max(0, depth - 1);
      buf += ch;
      if (depth === 0 && ch === cut) {
        const prev = src[i - 1] || "", next = src[i + 1] || "";
        const insideNum = cut === "," && /[0-9]/.test(prev) && /[0-9]/.test(next);
        if (!insideNum) {
          if (buf.trim()) out.push(buf.trim());
          buf = "";
        }
      }
    }
    if (buf.trim()) out.push(buf.trim());
    return out;
  }
  /* 22자를 넘는 덩어리는 쉼표·중점·닫는 괄호 뒤, 그다음 공백 자리에서 끊는다(단어 중간 절단을 줄인다). */
  function drillBreakAt(rest) {
    const win = rest.slice(0, DRILL_BLOCK_MAX + 4);
    let at = Math.max(win.lastIndexOf(", "), win.lastIndexOf("· "), win.lastIndexOf(") "));
    if (at >= DRILL_BLOCK_MIN) return at + 1;
    at = win.lastIndexOf(" ");
    if (at >= DRILL_BLOCK_MIN) return at;
    return DRILL_BLOCK_MAX;
  }
  function drillPhraseBlocks(sentence) {
    const src = String(sentence == null ? "" : sentence).replace(/\s+/g, " ").trim();
    if (!src) return [];
    const raw = [];
    drillSplitDepth(src, ",").forEach(chunk => {
      const words = chunk.split(" ").filter(Boolean);
      let cur = "";
      words.forEach(w => {
        if (!cur) cur = w;
        else if (cur.length + 1 + w.length <= DRILL_BLOCK_MAX) cur += " " + w;
        else { raw.push(cur); cur = w; }
      });
      if (cur) raw.push(cur);
    });
    const cut = [];
    raw.forEach(b => {
      let rest = b;
      while (rest.length > DRILL_BLOCK_MAX) {
        const at = drillBreakAt(rest);
        cut.push(rest.slice(0, at).trim());
        rest = rest.slice(at).trim();
      }
      if (rest) cut.push(rest);
    });
    /* 7자 미만 꼬리("첫째," "것." "및")는 앞 어구에, 안 되면 뒤 어구에 붙여 한 블록으로 만든다 */
    const out = [];
    cut.forEach(b => {
      if (out.length) {
        const prev = out[out.length - 1];
        if (b.length < DRILL_BLOCK_MIN && prev.length + 1 + b.length <= DRILL_BLOCK_HARD) {
          out[out.length - 1] = prev + " " + b;
          return;
        }
      }
      out.push(b);
    });
    for (let i = 0; i < out.length - 1; i++) {
      if (out[i].length < DRILL_BLOCK_MIN && out[i].length + 1 + out[i + 1].length <= DRILL_BLOCK_HARD) {
        out.splice(i, 2, out[i] + " " + out[i + 1]);
        i--;
      }
    }
    return out.filter(b => b.trim().length);
  }
  function drillBodySentences(card) {
    const out = [];
    drillCardBlocks(card).forEach(b => {
      const t = String(b).replace(/\s+/g, " ").trim();
      if (!t || drillJunkSentence(t)) return;
      t.split(/(?<!\d)(?<=[.?!])\s+/).forEach(s => {
        const x = s.trim();
        if (x.length >= 8) out.push(x);
      });
    });
    return out;
  }
  const DRILL_S3_CACHE = {};
  /* 문장 앞의 서수 접두어(첫째,~열셋째, / ①~⑮ / 1. 2) )는 블록에 넣지 않고 고정 라벨로 뽑아 둔다.
     — "둘째," 가 블록 조각으로 남으면 글자만 보고 순서를 맞힐 수 있어 조립 훈련이 무너진다. */
  const DRILL_ORD_RE = /^(?:첫째|둘째|셋째|넷째|다섯째|여섯째|일곱째|여덟째|아홉째|열째|열한째|열두째|열셋째)\s*[,，]?\s*/;
  const DRILL_CIRC_RE = /^[\u2460-\u2473]\s*/;
  const DRILL_NUMDOT_RE = /^(\d{1,2})([.)])\s+/;
  function drillLabelOf(s) {
    const t = String(s == null ? "" : s).replace(/\s+/g, " ").trim();
    let m = t.match(DRILL_ORD_RE);
    if (m) return { label: m[0].replace(/[\s,，]+$/, ""), rest: t.slice(m[0].length).trim() };
    m = t.match(DRILL_CIRC_RE);
    if (m) return { label: m[0].trim(), rest: t.slice(m[0].length).trim() };
    m = t.match(DRILL_NUMDOT_RE);
    if (m) return { label: m[1] + m[2], rest: t.slice(m[0].length).trim() };
    return { label: "", rest: t };
  }
  /* 문장 1개 → { label, blocks, text, key } */
  function drillS3Item(sentence) {
    const full = String(sentence == null ? "" : sentence).replace(/\s+/g, " ").trim();
    if (!full) return null;
    const lp = drillLabelOf(full);
    const hasLabel = !!lp.label && lp.rest.length >= 6;
    const body = hasLabel ? lp.rest : full;
    const blocks = drillPhraseBlocks(body);
    if (!blocks.length) return null;
    return { label: hasLabel ? lp.label : "", blocks: blocks, text: full, key: "s" + drillHash(full).toString(36) };
  }
  /* 블록이 1개뿐인 짧은 항목("불꽃감지기." 같은 열거)은 앞뒤 항목과 묶어 한 번에 조립한다.
     서수 라벨이 붙은 항목은 묶지 않는다 — 라벨과 내용이 다른 항목에 섞이면 안 된다. */
  function drillGroupBlocks(items) {
    const out = [];
    items.forEach(it => {
      const prev = out[out.length - 1];
      if (prev && !it.label && !prev.label && (it.blocks.length < 2 || prev.blocks.length < 2) && prev.blocks.length + it.blocks.length <= 5) {
        prev.blocks = prev.blocks.concat(it.blocks);
        prev.text = prev.text + " " + it.text;
        prev.key = "s" + drillHash(prev.text).toString(36);
        return;
      }
      out.push({ label: it.label || "", blocks: it.blocks.slice(), text: it.text, key: it.key });
    });
    return out;
  }
  function drillS3Sentences(d) {
    if (DRILL_S3_CACHE[d.id]) return DRILL_S3_CACHE[d.id];
    let list = null;
    if (d.s3 && Array.isArray(d.s3.sentences) && d.s3.sentences.length) {
      list = d.s3.sentences.map(x => {
        const arr = (Array.isArray(x) ? x : ((x && x.blocks) || [])).map(b => String(b).replace(/\s+/g, " ").trim()).filter(Boolean);
        if (arr.length < 2) return null;
        const text = arr.join(" ");
        return { label: "", blocks: arr, text: text, key: "s" + drillHash(text).toString(36) };
      }).filter(Boolean);
    }
    if (!list || !list.length) {
      const card = drillCardOf(d.card);
      const sents = card ? drillBodySentences(card) : [];
      list = drillGroupBlocks(sents.map(drillS3Item).filter(Boolean));
    }
    list.forEach(it => { it.lid = d.id; it.code = d.code; it.t = d.t; });
    DRILL_S3_CACHE[d.id] = list;
    return list;
  }

  /* ---------- ⚖️ 단서·예외 문장 풀 ----------
     cards.js 정본 본문에서 '다만 · 제외 · 그러하지 아니하다 · 예외 · ~에 한정 · ~할 수 있다' 가 들어간
     문장만 추린다. 문장 객체는 drillS3Sentences 가 만든 것을 그대로 쓰므로 서수 고정 라벨·어구 블록·
     약점 키(문장 해시)가 본 훈련과 완전히 같다 — 단서 모드에서 틀린 문장도 그대로 '약점 문장'에 쌓인다. */
  const DRILL_CLUE_RES = [
    /다만\s*[,，]?/,
    /제외/,
    /그러하지\s*아니하(?:다|는|며|고|여)/,
    /예외/,
    /에\s*한정/,
    /(?:하지|되지)\s*않을\s*수\s*있다/,
    /수\s*있다/
  ];
  const DRILL_CLUE_CACHE = {};
  function drillClueTest(text) {
    const t = String(text == null ? "" : text);
    if (!t) return false;
    return DRILL_CLUE_RES.some(re => re.test(t));
  }
  function drillCluePoolFor(unit) {
    const u = unit || "all";
    if (DRILL_CLUE_CACHE[u]) return DRILL_CLUE_CACHE[u];
    const out = [];
    const seen = {};
    drillCardPool().forEach(c => {
      if (u !== "all" && c.code !== u) return;
      const lesson = drillLessonForCard(c);
      if (!lesson) return;
      drillS3Sentences(lesson).forEach(it => {
        if (!it || !it.blocks || it.blocks.length < 2) return;
        if (seen[it.key]) return;
        if (!drillClueTest(it.text)) return;
        seen[it.key] = 1;
        out.push(it);
      });
    });
    DRILL_CLUE_CACHE[u] = out;
    return out;
  }
  function drillCluePool() { return drillCluePoolFor(drillUnit); }
  /* 날마다 같은 순서로 시작하도록 오늘 날짜를 씨앗으로 섞는다(하루가 바뀌면 다른 5문장). */
  function drillClueOrdered() {
    const pool = drillCluePool();
    return drillUnit === "all" ? drillShuffle(pool, "clue-" + studyToday()) : pool;
  }
  function drillClueAtGet() {
    return drillDaily.clueDay === studyToday() ? (Number(drillDaily.clueAt) || 0) : 0;
  }
  function drillClueAtSet(n) {
    drillDaily.clueDay = studyToday();
    drillDaily.clueAt = Math.max(0, Math.floor(Number(n) || 0));
  }
  /* 한 번에 5문장 — 단원을 골라 두었으면 그 단원의 단서 문장 전체. */
  function drillClueBatch() {
    const pool = drillClueOrdered();
    if (!pool.length) return [];
    if (drillUnit !== "all") return pool.slice();
    const size = Math.min(DRILL_CLUE_BATCH, pool.length);
    const at = ((drillClueAtGet() % pool.length) + pool.length) % pool.length;
    const arr = pool.slice(at, at + size);
    return arr.length === size ? arr : arr.concat(pool.slice(0, size - arr.length));
  }

  function drillHash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  // 같은 레슨은 다시 열어도 같은 순서로 섞이도록 레슨 id 를 씨앗으로 쓴다.
  function drillShuffle(arr, seed) {
    const a = arr.slice();
    let s = drillHash(String(seed));
    for (let i = a.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function drillNorm(s) {
    return String(s == null ? "" : s).replace(/[\s,]/g, "").replace(/[.]/g, "").toLowerCase();
  }

  /* ---------- ② 빈칸 파싱 ---------- */
  function drillParseS2(text) {
    const parts = [];
    const ans = [];
    const re = /\{\{([^}]+)\}\}/g;
    let m, last = 0;
    while ((m = re.exec(text))) {
      if (m.index > last) parts.push({ t: text.slice(last, m.index) });
      parts.push({ b: ans.length });
      ans.push(String(m[1]).trim());
      last = m.index + m[0].length;
    }
    if (last < text.length) parts.push({ t: text.slice(last) });
    return { parts: parts, ans: ans };
  }

  /* ---------- 레슨 상태 ---------- */
  function drillRunStepState(step) {
    const d = drillRun.weakMode ? DRILL_WEAK : drillFind(drillRun.lid);
    if (!d) return;
    if (step === 1) {
      drillRun.s = { pick: -1, locked: false, ok: false };
    } else if (step === 2) {
      const p = drillParseS2(d.s2.text);
      const chips = drillShuffle(p.ans.concat(d.s2.decoys || []), d.id + "-s2");
      drillRun.s = {
        parts: p.parts, ans: p.ans,
        chips: chips.map(w => ({ w: w, used: false })),
        filled: new Array(p.ans.length).fill(-1),
        res: null
      };
    } else if (step === 3) {
      /* 조문 본문의 문장을 처음부터 끝까지 하나씩 조립한다. 다시 풀기에서는 틀린 문장만,
         약점 복습(drillRun.weakMode)·단서 집중(drillRun.clueMode)에서는 그 문장만 낸다. */
      const all = drillRun.weakMode ? (drillRun.weakItems || []).slice()
        : drillRun.clueMode ? (drillRun.clueItems || []).slice()
        : drillS3Sentences(d);
      let list = all.map((_, i) => i);
      if (!drillRun.weakMode && drillRun.requeue && drillRun.s3missed && drillRun.s3missed.length) {
        list = drillRun.s3missed.slice().filter(i => i >= 0 && i < all.length);
      }
      drillRun.s = { all: all, list: list, pos: 0, si: list[0] || 0, done: false, res: null, bad: -1, mistakes: 0, miss: 0, placed: [], pool: [], blocks: [], label: "", item: null, sentWrong: 0 };
      if (!list.length) { drillRun.s.res = "ok"; return; }
      drillS3Load();
    }
  }

  function drillS3Load() {
    const s = drillRun.s;
    if (!s) return;
    const item = s.all[s.si] || null;
    s.item = item;
    s.blocks = (item && item.blocks) ? item.blocks : [];
    s.label = (item && item.label) ? item.label : "";
    s.pool = drillShuffle(s.blocks.map((_, i) => i), drillRun.lid + "-s3-" + (drillRun.clueMode ? (item && item.key ? item.key : s.pos) + "-" : "") + s.si);
    s.placed = [];
    s.bad = -1;
    s.done = false;
    s.grad = false;
    s.miss = 0;   // 이번에 시도한 이 문장의 실수 횟수 — 0이면 졸업
  }

  function drillStart(id) {
    const d = drillFind(id);
    if (!d || d.id === DRILL_CLUE_ID) return;
    drillRun = {
      lid: id, step: 1, phase: "play",
      wrong: {}, tries: {}, need: false,
      requeue: null, s3missed: [], s: null
    };
    drillRunStepState(1);
    paintDrillStage();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* 2026-12-17 암기카드 ↔ 소방링고 원클릭 연결 —
     카드 ①·②·③단계의 '🦉 이 조문 링고로 먼저 익히기'가 그 카드의 레슨을 곧장 ①단계부터 열고,
     레슨 상단·완료 화면의 '📝 카드로 돌아가기'로 들어왔던 카드(단계까지)로 한 번에 돌아간다.
     복귀 지점은 세션 메모리(drillFromCard)에만 두고 저장하지 않는다. */
  function cardJumpToDrill(cardId) {
    const card = drillCardOf(cardId);
    if (!card) return;
    const lesson = cardDrillLesson(card);
    if (!lesson) { toast("이 카드에는 대응하는 소방링고 레슨이 없습니다."); return; }
    if (recallMic.active) recallMicStop(true, "");
    if (kwRecheck.active) kwRecheckStop("");
    drillFromCard = { id: cardId, step: cardStep };
    cardSkelOpen = false;
    cardQHintOpen = false;
    if (drillUnit !== "all" && drillUnit !== card.code) drillUnit = card.code;
    drillStart(lesson.id);
    show("drill");
  }

  function drillReturnToCard() {
    if (!drillFromCard) return;
    const frm = drillFromCard;
    const c = drillCardOf(frm.id) || CARDS.filter(function (x) { return x.id === frm.id; })[0];
    drillFromCard = null;
    if (!c) { show("cards"); return; }
    drillRun = null;
    if (drillUnit !== "all" && drillUnit !== c.code) drillUnit = "all";
    cardFilter = c.code;
    missTagFilter = null;
    showFutureCards = false;
    cardStep = Math.max(0, Math.min(2, Number(frm.step) || 0));
    show("cards");
    let i = cardDeck().findIndex(function (x) { return x.id === c.id; });
    if (i < 0) {
      showFutureCards = true;
      renderCards();
      i = cardDeck().findIndex(function (x) { return x.id === c.id; });
    }
    if (i >= 0) {
      cardPos = i;
      paintStage();
      const row = document.querySelector('#deckList .crow[data-pos="' + i + '"]');
      if (row && row.scrollIntoView) row.scrollIntoView({ block: "center" });
    }
  }

  function drillReturnBtnHtml() {
    if (!drillFromCard) return "";
    const c = drillCardOf(drillFromCard.id);
    return '<button class="btn cd-return" type="button" data-act="drill-to-card" title="' + (c ? esc(c.title) + " 카드로 돌아갑니다" : "방금 보던 암기카드로 돌아갑니다") + '">📝 카드로 돌아가기</button>';
  }

  /* 🔥 약점 문장만 모아 3단계 조립으로 다시 풀기 */
  function drillStartWeak() {
    const res = drillWeakResolve(true);
    if (!res.items.length) {
      toast("약점 문장이 없습니다 — 3단계에서 순서를 틀리면 자동으로 쌓입니다.");
      renderDrill();
      return;
    }
    drillRun = {
      lid: DRILL_WEAK_ID, weakMode: true, weakItems: res.items,
      weakTotal: res.items.length, weakGrad: 0,
      step: 3, phase: "play", wrong: {}, tries: {}, need: false,
      requeue: null, s3missed: [], s: null
    };
    drillRunStepState(3);
    paintDrillStage();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* ⚖️ 단서·예외 집중 — 단서 문장 5개(또는 고른 단원 전체)를 3단계 어구 블록으로 바로 조립 */
  function drillStartClue() {
    const items = drillClueBatch();
    if (!items.length) {
      toast(drillUnit === "all" ? "단서·예외 문장을 찾지 못했습니다." : "이 단원에는 단서·예외 문장이 없습니다.");
      renderDrill();
      return;
    }
    drillRun = {
      lid: DRILL_CLUE_ID, clueMode: true, clueItems: items,
      clueTotal: items.length, clueBatch: items.length, clueGrad: 0,
      step: 3, phase: "play", wrong: {}, tries: {}, need: false,
      requeue: null, s3missed: [], s: null
    };
    drillRunStepState(3);
    paintDrillStage();
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  function drillClueDone() {
    if (!drillRun) return;
    drillRun.finished = true;
    drillRun.need = false;
    drillDailyAdd(1);
    /* 다음에 누르면 다음 5문장이 나오도록 커서를 앞으로 */
    const pool = drillCluePool();
    if (drillUnit === "all" && pool.length) drillClueAtSet(drillClueAtGet() + (drillRun.clueBatch || DRILL_CLUE_BATCH));
    saveDrillDaily();
    renderDrill();
  }
  function drillStepOk(step) { return !drillRun.wrong[step]; }
  function drillStepsCorrect() {
    let n = 0;
    [1, 2, 3].forEach(i => { if (!drillRun.wrong[i]) n++; });
    return n;
  }
  function drillWrongSteps() {
    return [1, 2, 3].filter(i => drillRun.wrong[i]);
  }

  /* ---------- ① 워밍업 ---------- */
  function drillPick(i) {
    const d = drillFind(drillRun.lid);
    const s = drillRun.s;
    if (!d || !s || s.locked) return;
    s.pick = i;
    s.locked = true;
    if (i === d.s1.a) s.ok = true;
    else { s.ok = false; drillRun.wrong[1] = true; }
    paintDrillStage();
  }

  /* ---------- ② 빈칸 ---------- */
  function drillChip(i) {
    const s = drillRun.s;
    if (!s || s.res) return;
    if (s.chips[i].used) return;
    const slot = s.filled.indexOf(-1);
    if (slot < 0) return;
    s.chips[i].used = true;
    s.filled[slot] = i;
    paintDrillStage();
  }
  function drillSlot(j) {
    const s = drillRun.s;
    if (!s || s.res) return;
    const ci = s.filled[j];
    if (ci < 0) return;
    s.chips[ci].used = false;
    s.filled[j] = -1;
    paintDrillStage();
  }
  function drillCheckS2() {
    const s = drillRun.s;
    if (!s || s.res) return;
    if (s.filled.indexOf(-1) >= 0) { toast("빈칸을 모두 채우세요."); return; }
    let ok = true;
    s.ans.forEach((a, j) => {
      const w = s.chips[s.filled[j]].w;
      if (drillNorm(w) !== drillNorm(a)) ok = false;
    });
    s.res = ok ? "ok" : "bad";
    if (!ok) drillRun.wrong[2] = true;
    paintDrillStage();
  }

  /* ---------- ③ 어구 블록 ----------
     현재 문장의 정답 어구를 섞어서 보여 주고(s.pool = 섞은 순서), 순서대로 눌러 조립한다.
     한 문장을 다 맞히면 다음 문장으로 — 마지막 문장까지 끝내면 단계 완료. 함정 블록은 없다. */
  function drillBlock(i) {
    const s = drillRun.s;
    if (!s || s.res || s.done) return;
    const v = s.pool[i];
    if (v === undefined || s.placed.indexOf(v) >= 0) return;
    if (v === s.placed.length) {
      s.placed.push(v);
      s.bad = -1;
      if (s.placed.length === s.blocks.length) {
        s.done = true;
        /* 이 문장을 실수 없이 한 번에 조립했으면 약점에서 졸업 */
        if (s.miss === 0) s.grad = drillWeakGraduate(s.item, drillRun);
        if (s.pos >= s.list.length - 1) s.res = "ok";
      }
    } else {
      s.bad = i;
      s.mistakes++;
      if (s.miss === 0) drillWeakAdd(s.item, drillRun);
      s.miss++;
      drillRun.wrong[3] = true;
      if (drillRun.clueMode && s.item && s.item.key) {
        drillRun.clueMiss = drillRun.clueMiss || {};
        drillRun.clueMiss[s.item.key] = 1;
      }
      if (drillRun.s3missed.indexOf(s.si) < 0) drillRun.s3missed.push(s.si);
    }
    paintDrillStage();
  }
  function drillBlockUndo(j) {
    const s = drillRun.s;
    if (!s || s.done) return;
    s.placed = s.placed.slice(0, j);
    paintDrillStage();
  }
  function drillS3Next() {
    const s = drillRun.s;
    if (!s || !s.done || s.res) return;
    s.pos++;
    if (s.pos >= s.list.length) { s.res = "ok"; paintDrillStage(); return; }
    s.si = s.list[s.pos];
    drillS3Load();
    paintDrillStage();
  }

  /* ---------- 단계 이동 · 다시 풀기 ---------- */
  function drillNext() {
    if (!drillRun) return;
    if (drillRun.requeue) { drillRequeueNext(); return; }
    if (drillRun.step >= DRILL_STEPS.length) {
      drillRun.phase = "summary";
      drillRun.requeue = null;
      /* 한 번에 다 통과한 레슨도 기록(drillDone)해야 진행률이 오른다.
         (원래는 다시 풀기 경로에서만 drillFinish가 불려 클린 완주가 기록되지 않았다) */
      if (drillRun.clueMode) { drillClueDone(); return; }
      if (drillRun.weakMode) {
        drillRun.finished = true;
        drillRun.need = false;
        renderDrill();
        return;
      }
      drillFinish(false);
      return;
    }
    drillRun.step++;
    drillRunStepState(drillRun.step);
    paintDrillStage();
  }

  function drillStartRequeue() {
    if (!drillRun) return;
    const items = drillWrongSteps();
    if (!items.length) { drillFinish(false); return; }
    drillRun.requeue = { items: items, pos: 0, res: {}, attempt: 1 };
    drillRun.phase = "play";
    drillRun.step = items[0];
    drillRunStepState(items[0]);
    paintDrillStage();
  }

  function drillRequeueNext() {
    const q = drillRun.requeue;
    const step = q.items[q.pos];
    const solved = !!(drillRun.s && drillRun.s.res === "ok");
    if (solved) {
      q.res[step] = "ok";
    } else if (q.attempt < DRILL_MAX_TRIES) {
      // 같은 단계를 한 번 더 — 정답을 본 뒤 다시 풀게 한다.
      q.attempt++;
      drillRunStepState(step);
      paintDrillStage();
      return;
    } else {
      q.res[step] = "need";
    }
    q.pos++;
    q.attempt = 1;
    if (q.pos >= q.items.length) {
      drillRun.phase = "summary";
      drillFinish(Object.keys(q.res).some(k => q.res[k] === "need"));
      return;
    }
    drillRun.phase = "play";
    drillRun.step = q.items[q.pos];
    drillRunStepState(drillRun.step);
    paintDrillStage();
  }

  function drillFinish(need) {
    if (!drillRun) return;
    if (drillRun.weakMode) {
      /* 약점 문장 복습은 레슨 기록(fx27_drill_done)을 건드리지 않는다 — 약점 목록만 바뀐다. */
      drillRun.finished = true;
      drillRun.need = !!need;
      renderDrill();
      return;
    }
    const rec = drillDone[drillRun.lid] || { plays: 0, wrong: 0, gold: 0, need: 0, last: null };
    rec.plays++;
    rec.last = today();
    rec.wrong = drillWrongSteps().length;
    if (need) { rec.need = 1; rec.gold = 0; }
    else { rec.need = 0; rec.gold = 1; }
    drillDone[drillRun.lid] = rec;
    save(DRILL_KEY, drillDone);
    drillDailyAdd(1);
    drillRun.finished = true;
    drillRun.need = !!need;
    if (!need) fhCelebrate(false);          // 3단계 클린 통과(레슨 완주) — 팡파르
    renderDrill();
  }

  function drillExit() {
    drillRun = null;
    drillFromCard = null;
    renderDrill();
  }

  function drillPoolNeed(pool) {
    return (pool || drillCardPool()).filter(c => {
      const l = drillLessonForCard(c);
      return !!(l && drillDone[l.id] && drillDone[l.id].need);
    }).length;
  }

  /* ---------- 화면 ---------- */
  function renderDrill() {
    const box = $("#view-drill");
    if (!box) return;
    const allPool = drillCardPool();
    const unitPool = drillUnitPool();
    const done = drillPoolDone(unitPool);
    const need = drillPoolNeed(unitPool);
    const total = unitPool.length;
    const weakN = drillWeakCount();
    const clueN = drillCluePool().length;
    let h = "";
    h += drillDailyHtml();
    h += '<div class="gintro"><b>🦉 소방링고 — 조문 1개를 3단계로</b><span>① 워밍업 → ② 핵심어 빈칸 → ③ 어구 블록 조립(조문 전체를 문장별로). 틀린 단계는 레슨 끝에서 한 번 더 풉니다 · 조문은 암기카드 정본 그대로</span></div>';
    h += '<div class="toolbar"><div class="tabs gfilter">';
    drillUnits().forEach(u => {
      const n = u.code === "all" ? allPool.length : allPool.filter(c => c.code === u.code).length;
      h += '<button class="tab' + (drillUnit === u.code ? " on" : "") + '" type="button" data-act="drill-unit" data-unit="' + esc(u.code) + '">' +
        esc(u.label) + ' <b>' + n + '</b></button>';
    });
    h += '</div><span class="xs muted">레슨 기록은 <code>fx27_drill_done</code>에 저장되고 암기카드 복습 일정은 바뀌지 않습니다 · 이 단원 조문 <b>' + unitPool.length + '개</b> 모두 훈련 가능</span></div>';

    if (weakN) {
      h += '<div class="dweakbar"><button class="btn primary" type="button" data-act="drill-weak-start">🔥 약점 문장 복습 (' + weakN + '문장)</button>' +
        '<span class="xs muted">3단계에서 순서를 틀린 문장만 모았습니다 — 실수 없이 한 번에 조립하면 약점에서 졸업합니다.</span></div>';
    }

    h += '<div class="dcluebar">' +
      '<button class="btn clue' + (clueN ? ' primary' : '') + '" type="button" data-act="drill-clue-start"' + (clueN ? '' : ' disabled') + '>⚖️ 단서·예외 집중 (' + clueN + '문장)</button>' +
      '<span class="xs muted">' + (drillUnit === "all" ? '누릅으면 <b>5문장씩</b>' : '<b>' + esc(drillCodeLabel(drillUnit)) + ' 단서 문장 전체</b>') +
      ' — 「다만 · 제외 · 그러하지 아니하다 · 예외 · ~에 한정 · ~할 수 있다」가 들어간 문장만 3단계 어구 블록으로 바로 조립합니다. 서수 라벨 고정·약점 문장 자동 저장도 그대로.</span></div>';

    h += '<div id="drillStage"></div>';

    h += '<div class="sec"><div class="sec-head"><h2>소방링고 진도</h2><span class="sub">' + done + ' / ' + total + ' 레슨 완료' + (need ? ' · 확인 필요 ' + need : '') + (drillUnit !== "all" ? ' · 전체 ' + drillPoolDone(allPool) + ' / ' + allPool.length : '') + '</span></div>' +
      '<div class="dsum"><div class="dsum-bar"><i style="width:' + (total ? Math.round(done / total * 100) : 0) + '%"></i></div>' +
      '<span class="xs muted">3단계를 모두 통과해야 금색 완료로 남습니다. 다시 풀기에서 또 틀린 단계가 있으면 주황 표시로 남기고 다음에 다시 시작하세요. 진행률은 수작업 레슨이 아니라 이 단원의 훈련 가능한 조문 ' + total + '개 전체를 기준으로 셉니다.</span></div></div>';

    /* 🔥 재학습 많은 조문 — 암기카드에서 '다시/애매'를 눌러 재학습한 조문 (수작업·자동 모두) */
    const retrain = drillRetrainList(12).filter(x => drillUnit === "all" || x.card.code === drillUnit);
    h += '<div class="sec"><div class="sec-head"><h2>🔥 재학습 많은 조문</h2><span class="sub">암기카드에서 <b>다시·애매</b>를 많이 누른 조문부터</span></div>';
    if (retrain.length) {
      h += '<div class="dweak">';
      retrain.forEach(x => {
        const st = S.cards[x.card.id] || {};
        const lesson = drillLessonForCard(x.card);
        if (!lesson) return;
        const rec = drillDone[lesson.id];
        const bits = [];
        if (Number(st.lapses)) bits.push("오답 누적 " + Number(st.lapses) + "회");
        if (st.grade === 0) bits.push("최근 '다시'");
        else if (st.grade === 1) bits.push("최근 '애매'");
        if (st.relearn) bits.push("재학습 대기");
        if (Array.isArray(st.weakItems) && st.weakItems.length) bits.push("약점 표시 " + st.weakItems.length + "항");
        if (bits.length < 1) bits.push("복습 간격이 자주 줄어든 카드");
        h += '<button class="dweak-i hot" type="button" data-act="drill-start" data-id="' + esc(lesson.id) + '">' +
          '<span class="dcode ' + drillCodeCls(x.card.code) + '">' + esc(drillCodeLabel(x.card.code)) + '</span>' +
          '<b>' + esc(x.card.title) + '</b>' +
          '<span class="dweak-s">' + esc(bits.join(" · ") || "재학습 기록") + '</span>' +
          '<span class="dweak-s">' + (rec ? (rec.need ? "확인 필요" : "완료") : "훈련 전") + (lesson.auto ? ' · 자동' : '') + '</span></button>';
      });
      h += '</div>';
    } else {
      h += '<div class="note">아직 재학습으로 남은 조문이 없습니다. 암기카드에서 <b>다시</b>나 <b>애매</b>를 누르면 그 카드의 조문이 이 자리에 자동으로 올라옵니다.</div>';
    }
    h += '</div>';

    /* 레슨 목록 */
    const list = drillList();
    const listDone = list.filter(d => drillDone[d.id]).length;
    h += '<div class="sec"><div class="sec-head"><h2>훈련 레슨</h2><span class="sub">' + esc(drillUnit === "all" ? "전체 단원" : drillCodeLabel(drillUnit)) + ' · 수작업 레슨 ' + list.length + '개 · 완료 ' + listDone + '</span></div>';
    if (!list.length) {
      h += '<div class="note">이 단원의 수작업 레슨이 없습니다. 아래 <b>전체 조문 훈련</b>에서 카드 본문으로 자동 생성된 레슨을 쓰세요.</div>';
    } else {
      h += '<div class="dpath">';
      list.forEach((d, i) => {
        const st = drillDone[d.id];
        const cls = st ? (st.need ? " need" : " gold") : "";
        h += '<button class="dnode' + cls + '" type="button" data-act="drill-start" data-id="' + esc(d.id) + '">' +
          '<span class="dnode-n">' + (st && !st.need ? "✓" : (i + 1)) + '</span>' +
          '<span class="dnode-b">' +
            '<span class="dnode-h"><span class="dcode ' + drillCodeCls(d.code) + '">' + esc(drillCodeLabel(d.code)) + '</span>' +
            '<b>' + esc(d.t) + '</b></span>' +
            '<span class="dnode-s">' + esc(d.ref) + '</span>' +
            '<span class="dnode-t">3단계 · ' + DRILL_STEPS.join(" · ") + (st ? ' · ' + (st.need ? '확인 필요' : '완료 ' + md(st.last)) + (st.plays > 1 ? ' · ' + st.plays + '회' : '') : '') + '</span>' +
          '</span>' +
        '</button>';
      });
      h += '</div>';
    }
    h += '</div>';

    /* 전체 조문 훈련 — 수작업 레슨이 없는 카드는 본문으로 자동 생성 */
    const autoPool = unitPool.filter(c => !DRILLS.some(d => d.card === c.id));
    h += '<div class="sec"><details class="dall-fold"><summary class="sec-head"><h2>전체 조문 훈련</h2><span class="sub">자동 생성 레슨 ' + autoPool.length + '개 · 펼치기 ▾</span></summary>';
    h += '<div class="note">모든 레슨은 카드 본문을 짧은 어구 블록으로 나눠 <b>문장마다 순서대로</b> 조립합니다. 재학습이 많은 조문은 위 <b>🔥 재학습 많은 조문</b>에 먼저 올라오고, 여기 목록에서도 바로 시작할 수 있습니다.</div>';
    h += '<div class="dall">';
    autoPool.forEach(c => {
      const lesson = drillLessonForCard(c);
      if (!lesson) return;
      const rec = drillDone[lesson.id];
      h += '<button class="dall-i' + (rec ? (rec.need ? " need" : " gold") : "") + '" type="button" data-act="drill-start" data-id="' + esc(lesson.id) + '">' +
        '<span class="dcode ' + drillCodeCls(c.code) + '">' + esc(drillCodeLabel(c.code)) + '</span>' +
        '<span class="dall-t">' + esc(c.title) + '</span>' +
        '<span class="dall-s">' + (rec ? (rec.need ? "확인 필요" : "완료") : "미시작") + '</span></button>';
    });
    h += '</div></details></div>';

    box.innerHTML = h;
    paintDrillStage();
    renderChrome();
  }

  function drillCodeLabel(code) { return code === DRILL_WEAK_ID ? "약점" : code === DRILL_CLUE_ID ? "단서" : "NFTC " + code; }
  function drillCodeCls(code) {
    return code === DRILL_WEAK_ID ? "cweak" : code === DRILL_CLUE_ID ? "cclue" : code === "102" ? "c102" : code === "203" ? "c203" : code === "501" ? "c501" : code === "501A" ? "c501a" : code === "106" ? "c106" : code === "107" ? "c107" : code === "107A" ? "c107a" : code === "103A" ? "c103a" : code === "103B" ? "c103b" : code === "101" ? "c101" : code === "104" ? "c104" : code === "104A" ? "c104a" : code === "105" ? "c105" : code === "108" ? "c108" : code === "109" ? "c109" : code === "110" ? "c110" : code === "201" ? "c201" : code === "202" ? "c202" : code === "204" ? "c204" : code === "205" ? "c205" : code === "206" ? "c206" : code === "301" ? "c301" : code === "303" ? "c303" : code === "401" ? "c401" : code === "502" ? "c502" : code === "503" ? "c503" : code === "504" ? "c504" : code === "505" ? "c505" : code === "602" ? "c602" : code === "603" ? "c603" : code === "604" ? "c604" : code === "605" ? "c605" : code === "607" ? "c607" : "c103";
  }

  function paintDrillStage() {
    const box = $("#drillStage");
    if (!box) return;
    if (!drillRun) { box.innerHTML = drillIntroHtml(); return; }
    const d = drillRun.weakMode ? DRILL_WEAK : drillFind(drillRun.lid);
    if (!d) { box.innerHTML = ""; return; }
    if (drillRun.phase === "summary") { box.innerHTML = drillSummaryHtml(d); return; }
    box.innerHTML = drillStepHtml(d);
  }

  function drillIntroHtml() {
    const pool = drillUnitPool();
    const nextCard = pool.filter(c => !drillLessonDone(c))[0] || pool[0];
    const next = nextCard ? drillLessonForCard(nextCard) : null;
    if (!next) return '<div class="dnote">이 단원에 훈련할 카드가 없습니다.</div>';
    const rt = drillRetrainList(1)[0];
    const pick = rt ? drillLessonForCard(rt.card) : next;
    const weakN = drillWeakCount();
    const clueN = drillCluePool().length;
    return '<div class="dintro">' +
      '<div class="dintro-t">🦉 소방링고</div>' +
      '<p>훈련 가능한 조문 <b>' + drillCardPool().length + '개</b>(수작업 레슨 ' + DRILLS.filter(d => drillCardPool().some(c => c.id === d.card)).length + ' + 자동 생성)를 3단계로 훈련합니다. ① 워밍업 → ② 핵심어 빈칸 → ③ <b>어구 블록 조립</b> — 마지막 단계는 조문 본문을 <b>짧은 어구 블록으로 문장마다 끝까지</b> 조립합니다(백지 인출은 암기카드에서). <b>「첫째,」·「①」 같은 서수는 블록이 아니라 고정 라벨</b>로 칸 앞에 붙여 둡니다 — 조립할 것은 내용 어구뿐입니다.</p>' +
      '<div class="dsteps">' + DRILL_STEPS.map((t, i) => '<span><i>' + (i + 1) + '</i>' + esc(t) + '</span>').join("") + '</div>' +
      '<div class="btns">' +
        (clueN ? '<button class="btn" type="button" data-act="drill-clue-start">⚖️ 단서·예외 집중 (' + clueN + '문장)</button>' : '') +
        (weakN ? '<button class="btn primary" type="button" data-act="drill-weak-start">🔥 약점 문장 복습 (' + weakN + '문장)</button>' : '') +
        (rt ? '<button class="btn' + ((weakN || clueN) ? '' : ' primary') + '" type="button" data-act="drill-start" data-id="' + esc(pick.id) + '">🔥 재학습 많은 조문부터 · ' + esc(rt.card.title) + '</button>' : '') +
        '<button class="btn' + ((rt || weakN || clueN) ? '' : ' primary') + '" type="button" data-act="drill-start" data-id="' + esc(next.id) + '">' + (Object.keys(drillDone).length ? '이어서 훈련' : '첫 레슨 시작') + ' · ' + esc(next.t) + '</button>' +
      '</div></div>';
  }

  function drillStepHtml(d) {
    const step = drillRun.step;
    const rq = drillRun.requeue;
    const totalSteps = DRILL_STEPS.length;
    const solved = drillRun.finished ? totalSteps : (step - 1);
    let frac = 0;
    if (step === 3 && drillRun.s && drillRun.s.list && drillRun.s.list.length) {
      frac = (drillRun.s.pos + (drillRun.s.done ? 1 : 0)) / drillRun.s.list.length;
    }
    const pct = drillRun.clueMode
      ? Math.round(frac * 100)
      : Math.round((rq ? (rq.pos / Math.max(1, rq.items.length)) : ((solved + frac) / totalSteps)) * 100);
    let h = '<div class="drun">';
    h += '<div class="drun-top">' +
      '<button class="linklike" type="button" data-act="drill-exit">← 레슨 목록</button>' +
      drillReturnBtnHtml() +
      '<span class="dcode ' + drillCodeCls(d.code) + '">' + esc(drillCodeLabel(d.code)) + '</span>' +
      '<b class="drun-t">' + esc(d.t) + '</b>' +
      '<span class="drun-ref">' + esc(d.ref) + '</span>' +
      '<span class="spacer"></span>' +
      drillTodayChip() +
      (drillRun.clueMode ? '' : '<span class="dsteps-mini">' + DRILL_STEPS.map((t, i) => '<i class="' + (i + 1 <= solved ? "on" : "") + (drillRun.wrong[i + 1] ? " bad" : "") + '" title="' + esc(t) + '"></i>').join("") + '</span>') + '</div>';
    h += '<div class="dbar"><i style="width:' + pct + '%"></i></div>';

    h += '<div class="dstepk">' + (rq ? '다시 풀기 ' + (rq.pos + 1) + ' / ' + rq.items.length + ' · ' : drillRun.clueMode ? '⚖️ 단서·예외 · ' : 'STEP ' + step + ' · ') + esc(DRILL_STEPS[step - 1]) + '</div>';

    if (step === 1) h += drillS1Html(d);
    else if (step === 2) h += drillS2Html(d);
    else h += drillS3Html(d);

    h += '</div>';
    return h;
  }

  function drillS1Html(d) {
    const s = drillRun.s;
    let h = '<div class="dq">' + esc(d.s1.q) + '</div>';
    h += '<div class="dopts">';
    d.s1.opts.forEach((o, i) => {
      let cls = "dopt";
      if (s.locked) {
        if (i === d.s1.a) cls += " right";
        else if (i === s.pick) cls += " wrong";
        else cls += " dim";
      }
      h += '<button class="' + cls + '" type="button" data-act="drill-pick" data-i="' + i + '"' + (s.locked ? " disabled" : "") + '>' + esc(o) + '</button>';
    });
    h += '</div>';
    if (s.locked) {
      h += '<div class="dfeed ' + (s.ok ? "ok" : "bad") + '"><b>' + (s.ok ? "✓ 정답" : "✗ 오답") + '</b><span>' + esc(d.s1.why) + '</span></div>';
      h += '<div class="dacts"><button class="btn primary" type="button" data-act="drill-next">' + (drillRun.requeue ? "다음" : "② 핵심어 빈칸으로") + '</button></div>';
    }
    return h;
  }

  function drillS2Html(d) {
    const s = drillRun.s;
    let h = '<div class="dlead">' + esc(d.s2.lead) + '</div>';
    h += '<div class="dtext">';
    s.parts.forEach(p => {
      if (p.t !== undefined) h += esc(p.t);
      else {
        const ci = s.filled[p.b];
        let cls = "dslot";
        if (ci >= 0) cls += " filled";
        if (s.res === "bad") {
          const w = ci >= 0 ? s.chips[ci].w : "";
          cls += drillNorm(w) === drillNorm(s.ans[p.b]) ? " right" : " wrong";
        }
        h += '<button class="' + cls + '" type="button" data-act="drill-slot" data-j="' + p.b + '">' +
          (ci >= 0 ? esc(s.chips[ci].w) : '<span class="dslot-n">' + (p.b + 1) + '</span>') + '</button>';
      }
    });
    h += '</div>';
    if (s.res === "bad") {
      h += '<div class="dfeed bad"><b>✗ 오답</b><span>정답: ' + s.ans.map(a => '<b>' + esc(a) + '</b>').join(" · ") + '</span></div>';
    }
    if (!s.res) {
      h += '<div class="dchips">';
      s.chips.forEach((c, i) => {
        h += '<button class="dchip' + (c.used ? " used" : "") + '" type="button" data-act="drill-chip" data-i="' + i + '"' + (c.used ? " disabled" : "") + '>' + esc(c.w) + '</button>';
      });
      h += '</div>';
      h += '<div class="dacts"><button class="btn primary" type="button" data-act="drill-check-s2">확인</button>' +
        '<span class="xs muted">칩을 누르면 빈칸이 채워집니다 · 채운 칸을 누르면 되돌리기</span></div>';
    } else if (s.res === "ok") {
      h += '<div class="dfeed ok"><b>✓ 정답</b><span>빈칸을 모두 정확히 채웠습니다.</span></div>';
      h += '<div class="dacts"><button class="btn primary" type="button" data-act="drill-next">' + (drillRun.requeue ? "다음" : "③ 어구 블록으로") + '</button></div>';
    } else {
      h += '<div class="dacts"><button class="btn primary" type="button" data-act="drill-next">' + (drillRun.requeue ? "다음" : "③ 어구 블록으로") + '</button></div>';
    }
    return h;
  }

  function drillS3Html(d) {
    const s = drillRun.s;
    if (!s) return "";
    const totalSent = s.list.length;
    const curSent = s.pos + 1;
    const total = s.blocks.length;
    const item = s.item || null;
    let h = '<div class="dlead">';
    if ((drillRun.weakMode || drillRun.clueMode) && item) h += '<b>' + esc(drillCodeLabel(item.code)) + ' · ' + esc(item.t) + '</b> — ';
    h += (drillRun.weakMode ? '약점으로 남은 문장을 다시 조립합니다.' : drillRun.clueMode ? '단서·예외 문장을 조립합니다 — 「다만」 이하를 빠뜨리지 마세요.' : '조문 본문을 문장 하나씩 순서대로 조립합니다.');
    h += ' <span class="xs muted">문장 ' + curSent + ' / ' + totalSent + ' · 블록 ' + total + '개' + (s.label ? ' · 라벨 ' + esc(s.label) : '') + '</span></div>';
    if (!total) {
      h += '<div class="dnote">이 조문은 본문 문장을 나눌 수 없어 어구 블록을 건너뜁니다.</div>' +
        '<div class="dacts"><button class="btn primary" type="button" data-act="drill-next">결과 보기</button></div>';
      return h;
    }
    h += '<div class="dsent" aria-hidden="true">' +
      s.list.map((si, k) => '<i class="' + (k < s.pos ? "done" : k === s.pos ? "now" : "") + '"></i>').join("") +
      '</div>';
    h += '<div class="dslots-row" id="dPlaced">';
    if (s.label) h += '<span class="dord" title="서수는 문제에서 고정으로 줍니다 — 조립 블록에는 내용 어구만 남습니다">' + esc(s.label) + '</span>';
    if (!s.placed.length) h += '<span class="dph">' + (s.label ? '이어서 첫 블록을 고르세요' : '첫 블록을 골라 시작하세요') + '</span>';
    s.placed.forEach((bi, j) => {
      h += '<button class="dblock placed" type="button" data-act="drill-undo" data-j="' + j + '">' + esc(s.blocks[bi]) + '</button>';
    });
    h += '</div>';
    h += '<div class="dcount xs muted">' + s.placed.length + ' / ' + total + ' 블록</div>';
    if (s.bad >= 0 && !s.done) {
      h += '<div class="dfeed bad"><b>✗ 순서가 다릅니다</b><span>지금 다음에 올 블록이 아닙니다 — 앞뒤 어구를 다시 읽어 보세요.</span></div>';
    }
    if (s.done) {
      h += '<div class="dfeed ok"><b>✓ 문장 완성</b><span>' + curSent + '번째 문장을 정확히 조립했습니다.' + (s.grad ? ' 🔥 약점 문장에서 졸업했습니다.' : '') + '</span></div>';
      if (s.pos >= s.list.length - 1) {
        if (s.mistakes) h += '<div class="dnote">이번에 ' + s.mistakes + '번 순서를 틀렸습니다 — 레슨 끝에서 틀린 문장만 다시 풉니다.</div>';
        h += '<div class="dacts"><button class="btn primary" type="button" data-act="drill-next">' + (drillRun.requeue ? "다음" : "3단계 완료 — 결과 보기") + '</button></div>';
      } else {
        h += '<div class="dacts"><button class="btn primary" type="button" data-act="drill-s3-next">다음 문장 (' + (curSent + 1) + ' / ' + totalSent + ')</button></div>';
      }
    } else {
      h += '<div class="dchips dchips-b">';
      s.pool.forEach((bi, i) => {
        const used = s.placed.indexOf(bi) >= 0;
        h += '<button class="dblock' + (used ? " used" : "") + (s.bad === i ? " bad" : "") + '" type="button" data-act="drill-block" data-i="' + i + '"' + (used ? " disabled" : "") + '>' + esc(s.blocks[bi]) + '</button>';
      });
      h += '</div>';
      h += '<div class="dacts"><span class="xs muted">정답 어구만 섞여 있습니다 · 순서대로 누르고, 채운 블록을 누르면 그 뒤가 되돌아갑니다</span></div>';
    }
    return h;
  }

  function drillWeakSummaryHtml() {
    const total = drillRun.weakTotal || (drillRun.weakItems || []).length;
    const grad = Number(drillRun.weakGrad) || 0;
    const left = drillWeakCount();
    let h = '<div class="drun dres">';
    h += '<div class="drun-top"><span class="dcode cweak">약점</span><b class="drun-t">🔥 약점 문장 복습</b><span class="spacer"></span>' +
      '<button class="linklike" type="button" data-act="drill-exit">레슨 목록 →</button></div>';
    h += '<div class="dbig">' + grad + ' / ' + total + ' 문장 졸업</div>';
    h += '<div class="dnote ' + (left ? "warn" : "ok") + '">' +
      (left ? '아직 <b>' + left + '문장</b>이 약점에 남아 있습니다. 순서를 한 번이라도 틀린 문장은 그대로 쌓이니 다시 조립해 보세요.'
            : '약점 문장을 모두 졸업했습니다 — 이제 3단계에서 새로 틀리는 문장만 쌓입니다.') + '</div>';
    h += '<div class="dacts">' +
      (left ? '<button class="btn primary" type="button" data-act="drill-weak-start">🔥 약점 문장 다시 (' + left + ')</button>' : '') +
      '<button class="btn" type="button" data-act="drill-exit">레슨 목록</button></div>';
    h += '</div>';
    return h;
  }

  function drillClueSummaryHtml() {
    const items = (drillRun && drillRun.clueItems) || [];
    const miss = (drillRun && drillRun.clueMiss) || {};
    const pool = drillCluePool();
    const left = drillWeakCount();
    const missN = items.filter(it => miss[it.key]).length;
    const nextN = drillUnit === "all" ? Math.min(DRILL_CLUE_BATCH, pool.length) : pool.length;
    let h = '<div class="drun dres">';
    h += '<div class="drun-top"><span class="dcode cclue">단서</span><b class="drun-t">⚖️ 단서·예외 집중</b><span class="spacer"></span>' +
      drillTodayChip() +
      '<button class="linklike" type="button" data-act="drill-exit">레슨 목록 →</button></div>';
    h += '<div class="dbig">' + items.length + ' / ' + items.length + ' 문장 조립</div>';
    h += '<div class="dnote ' + (missN ? "warn" : "ok") + '">' +
      (missN ? '이번에 <b>' + missN + '문장</b>은 순서를 틀렸습니다 — 그 문장은 🔥 약점 문장에 자동으로 쌓였습니다.'
             : items.length + '문장을 모두 한 번에 조립했습니다 — 다음 묶음으로 넘어가세요.') + '</div>';
    h += '<div class="dclist">';
    items.forEach((it, i) => {
      const bad = !!miss[it.key];
      h += '<div class="dcli ' + (bad ? "bad" : "ok") + '"><b>' + (bad ? "✗" : "✓") + ' ' + (i + 1) + '</b>' +
        (it.label ? '<span class="dord">' + esc(it.label) + '</span>' : '') +
        '<span class="dcli-t">' + esc(it.text) + '</span>' +
        '<span class="dcode ' + drillCodeCls(it.code) + '">' + esc(drillCodeLabel(it.code)) + '</span></div>';
    });
    h += '</div>';
    h += '<div class="dnote">' + esc(DRILL_CLUE.why) + ' 단서 문장 풀 <b>' + pool.length + '문장</b>' +
      (drillUnit === "all" ? ' · 다음에 누르면 다음 ' + nextN + '문장이 나옵니다.' : ' · 지금 고른 단원의 단서 문장을 모두 냈습니다.') + '</div>';
    if (left) h += '<div class="dnote warn">🔥 약점 문장 <b>' + left + '문장</b>이 남아 있습니다.</div>';
    h += '<div class="dacts">';
    if (drillUnit === "all" && pool.length > items.length) h += '<button class="btn primary" type="button" data-act="drill-clue-start">⚖️ 다음 ' + nextN + '문장</button>';
    if (left) h += '<button class="btn' + (drillUnit === "all" && pool.length > items.length ? "" : " primary") + '" type="button" data-act="drill-weak-start">🔥 약점 문장 복습 (' + left + ')</button>';
    if (drillUnit !== "all") h += '<button class="btn primary" type="button" data-act="drill-clue-start">⚖️ 이 단원 단서 문장 다시 (' + pool.length + ')</button>';
    h += '<button class="btn" type="button" data-act="drill-exit">레슨 목록</button></div>';
    h += '</div>';
    return h;
  }

  /* ---------- 완료 화면의 '다음 레슨' — 목록으로 나가지 않고 이어서 푼다 ----------
     순서는 화면에 보이는 그대로: 지금 단원 필터의 수작업 레슨(훈련 레슨 목록) → 같은 필터의 자동 생성 레슨(전체 조문 훈련).
     이 순서의 길이는 진행률의 분모(이 단원 훈련 가능한 조문 수)와 같아서 (n / 전체)가 진도와 맞는다. */
  function drillSeqLessons() {
    const auto = drillUnitPool()
      .filter(c => !DRILLS.some(d => d.card === c.id))
      .map(c => drillLessonForCard(c))
      .filter(l => !!l);
    return drillList().concat(auto);
  }
  function drillAllLessons() {
    const auto = drillCardPool()
      .filter(c => !DRILLS.some(d => d.card === c.id))
      .map(c => drillLessonForCard(c))
      .filter(l => !!l);
    return DRILLS.slice().concat(auto);
  }
  /* 지금 레슨의 바로 다음 레슨(같은 필터 안) — 없으면 null */
  function drillNextLessonOf(id) {
    const seq = drillSeqLessons();
    const i = seq.findIndex(l => l && l.id === id);
    if (i < 0) return null;
    const nx = seq[i + 1];
    if (!nx || nx.id === id) return null;
    return { lesson: nx, pos: i + 2, total: seq.length };
  }
  /* 필터의 마지막 레슨을 끝냈을 때 — 다른 단원까지 포함해 아직 안 푼 첫 레슨 */
  function drillNextUndoneLesson(excludeIds) {
    const all = drillAllLessons();
    const skip = excludeIds || [];
    return all.filter(l => skip.indexOf(l.id) < 0 && !drillDone[l.id])[0] || null;
  }

  function drillNextHtml(gold) {
    const nxt = drillNextLessonOf(drillRun.lid);
    let nextBtn = "";
    if (nxt) {
      const l = nxt.lesson;
      nextBtn = '<button class="btn' + (gold ? " primary" : "") + ' dnext" type="button" data-act="drill-start" data-id="' + esc(l.id) + '">' +
        '<span class="dnext-main">다음 레슨 →</span>' +
        '<span class="dnext-sub">' + esc(drillCodeLabel(l.code)) + ' · ' + esc(l.t) + ' (' + nxt.pos + ' / ' + nxt.total + ')</span></button>';
    } else {
      const first = drillNextUndoneLesson([drillRun.lid]);
      if (first) {
        const sameUnit = drillUnit === "all" || first.code === drillUnit;
        nextBtn = '<button class="btn' + (gold ? " primary" : "") + ' dnext" type="button" data-act="drill-start" data-id="' + esc(first.id) + '">' +
          '<span class="dnext-main">' + (sameUnit ? "안 푼 레슨 이어 풀기 →" : "다른 단원 레슨 이어 풀기 →") + '</span>' +
          '<span class="dnext-sub">' + esc(drillCodeLabel(first.code)) + ' · ' + esc(first.t) + (sameUnit ? '' : ' — 이 단원은 마지막 레슨까지 마쳤습니다') + '</span></button>';
      } else {
        nextBtn = '<span class="dnote ok" style="width:100%">🎉 ' + (drillUnit === "all" ? "모든 조문 레슨" : esc(drillCodeLabel(drillUnit)) + ' 단원 레슨') + '을 모두 마쳤습니다 — 다음은 🔥 약점 문장 복습이나 암기카드로 복습하세요.</span>';
      }
    }
    return nextBtn;
  }

  function drillSummaryHtml(d) {
    if (drillRun && drillRun.clueMode) return drillClueSummaryHtml();
    if (drillRun && drillRun.weakMode) return drillWeakSummaryHtml();
    const wrongs = drillWrongSteps();
    const correct = drillStepsCorrect();
    const rq = drillRun.requeue;
    const gold = drillRun.finished && !drillRun.need;
    let h = '<div class="drun dres">';
    h += '<div class="drun-top"><span class="dcode ' + drillCodeCls(d.code) + '">' + esc(drillCodeLabel(d.code)) + '</span>' +
      '<b class="drun-t">' + esc(d.t) + '</b><span class="spacer"></span>' +
      drillReturnBtnHtml() +
      '<button class="linklike" type="button" data-act="drill-exit">레슨 목록 →</button></div>';

    if (!rq && wrongs.length) {
      h += '<div class="dbig">' + correct + ' / ' + DRILL_STEPS.length + ' 단계 통과</div>';
      h += '<div class="dnote warn">틀린 단계 <b>' + wrongs.map(s => DRILL_STEPS[s - 1]).join(" · ") + '</b> — 레슨을 마치려면 한 번 더 풀어야 합니다.</div>';
      h += '<div class="dacts"><button class="btn primary" type="button" data-act="drill-requeue">틀린 문제 다시 풀기 (' + wrongs.length + ')</button>' +
        '<button class="btn" type="button" data-act="drill-exit">나중에 하기</button></div>';
      return h + '</div>';
    }

    if (rq) {
      const need = Object.keys(rq.res).filter(k => rq.res[k] === "need");
      h += '<div class="dbig">' + (gold ? '🏅 레슨 완료' : '확인 필요') + '</div>';
      h += '<div class="dnote ' + (gold ? "ok" : "warn") + '">' +
        (gold ? '틀린 단계를 다시 풀어 모두 맞혔습니다. 이 조문은 금색 완료로 기록됐습니다.'
              : '다시 풀기에서 <b>' + (need.length ? need.map(s => DRILL_STEPS[s - 1]).join(" · ") : "일부 단계") + '</b> 단계를 또 틀렸습니다. 정답을 확인했으니 다음에 이 레슨을 다시 시작해 보세요.') +
        '</div>';
    } else if (drillRun.finished) {
      h += '<div class="dbig">🏅 레슨 완료</div>';
      h += '<div class="dnote ok">3단계를 한 번에 모두 통과했습니다 — 어구 블록은 조문 본문을 끝까지 조립했습니다.</div>';
    }

    h += '<div class="dnote">' + esc(d.why) + '</div>';
    const nextHtml = drillNextHtml(gold);
    const againBtn = '<button class="btn' + (gold ? "" : " primary") + '" type="button" data-act="drill-again">이 레슨 다시</button>';
    h += '<div class="dacts">' + (gold ? nextHtml + againBtn : againBtn + nextHtml) +
      '<button class="btn" type="button" data-act="drill-exit">레슨 목록</button>' +
      '<button class="btn blue" type="button" data-act="go-cards-code" data-code="' + esc(d.code) + '">암기카드로 보기</button></div>';
    h += '</div>';
    return h;
  }

  /* ================= 5.6 GitHub Gist 동기화 (PC ↔ 폰) =================
     토큰은 이 브라우저의 localStorage 에만 저장하고, Gist·코드·로그에는 절대 남기지 않는다. */

  const SYNC_KEY = "fx27_sync";
  const GIST_FILE = "fire-exam-2027-progress.json";
  const GH_API = "https://api.github.com";
  const SYNC_PREFIX = ["nftc_", "fx27_tape_", "fx27_exam_"];
  const SYNC_EXACT = ["fx27_cards", "fx27_cloze_cards", "fx27_sub", "fx27_study", "fx27_band", "fx27_game_stats", "fx27_drill_done", "fx27_drill_weak_sentences", "fx27_drill_daily", "fx27_outline", "fx27_sched", MILESTONE_KEY];

  let sync = loadSync();
  let syncState = "local";   // local | syncing | ok | error
  let syncMsg = "";
  let syncTimer = null;

  function loadSync() {
    const o = readJSON(SYNC_KEY);
    const s = { token: "", gistId: "", lastPushAt: 0, dirty: false };
    if (o && typeof o === "object") {
      if (typeof o.token === "string") s.token = o.token;
      if (typeof o.gistId === "string") s.gistId = o.gistId;
      s.lastPushAt = Number(o.lastPushAt) || 0;
      s.dirty = !!o.dirty;
    }
    return s;
  }
  function saveSync() {
    try { localStorage.setItem(SYNC_KEY, JSON.stringify(sync)); } catch (e) { }
    paintSyncBadge();
  }
  function syncIsKey(k) {
    if (!k || k === SYNC_KEY) return false;
    return SYNC_EXACT.indexOf(k) >= 0 || SYNC_PREFIX.some(p => k.indexOf(p) === 0);
  }
  function syncKeys() {
    const out = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (syncIsKey(k)) out.push(k);
      }
    } catch (e) { }
    return out;
  }
  function buildPayload() {
    const data = {};
    syncKeys().forEach(k => {
      const v = readJSON(k);
      data[k] = v === null ? lsGet(k) : v;
    });
    return { app: "fire-exam-2027", version: 2, savedAt: Date.now(), data: data };
  }
  function applyRemote(remote) {
    const data = remote && remote.data;
    if (!data || typeof data !== "object") return 0;
    let n = 0;
    Object.keys(data).forEach(k => {
      if (!syncIsKey(k)) return;
      const v = data[k];
      try {
        if (typeof v === "string") { if (lsSet(k, v)) n++; }
        else if (v && typeof v === "object") { if (lsSet(k, JSON.stringify(v))) n++; }
      } catch (e) { }
    });
    return n;
  }

  function timeText(ms) {
    const d = new Date(ms);
    if (isNaN(d.getTime())) return "–";
    const now = new Date();
    const hm = pad(d.getHours()) + ":" + pad(d.getMinutes());
    return (d.toDateString() === now.toDateString()) ? hm : (d.getMonth() + 1) + "/" + d.getDate() + " " + hm;
  }

  function paintSyncBadge() {
    const el = $("#syncBadge");
    if (!el) return;
    const connected = !!sync.token;
    let cls = "sync-local", label = "로컬 전용", title = "이 브라우저에만 저장 중 — 눌러서 PC↔폰 동기화";
    if (syncState === "syncing") { cls = "sync-busy"; label = "동기화 중"; title = "GitHub Gist에 저장하는 중"; }
    else if (syncState === "error") { cls = "sync-err"; label = "동기화 오류"; title = syncMsg || "동기화에 실패했습니다"; }
    else if (connected && syncState === "ok") {
      cls = "sync-ok"; label = "동기화됨";
      title = "마지막 동기화 " + (sync.lastPushAt ? timeText(sync.lastPushAt) : "–") + " · 비공개 Gist";
    }
    el.className = "syncbadge " + cls;
    el.textContent = "☁ " + label;
    el.title = title;
  }

  function scheduleSync() {
    if (!sync.token) return;
    sync.dirty = true;
    try { localStorage.setItem(SYNC_KEY, JSON.stringify(sync)); } catch (e) { }
    paintSyncBadge();
    clearTimeout(syncTimer);
    syncTimer = setTimeout(function () { pushGist(); }, 1500);
  }

  async function ghJson(url, opts) {
    const o = opts || {};
    const res = await fetch(url, {
      method: o.method || "GET",
      headers: {
        "Authorization": "Bearer " + sync.token,
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json"
      },
      body: o.body || undefined,
      cache: "no-store"
    });
    if (!res.ok) {
      let msg = "HTTP " + res.status;
      try { const j = await res.json(); if (j && j.message) msg += " · " + j.message; } catch (e) { }
      throw new Error(msg);
    }
    return res.json();
  }

  async function pushGist() {
    if (!sync.token || !sync.gistId) return;
    syncState = "syncing"; paintSyncBadge(); renderSyncModalIfOpen();
    try {
      const payload = buildPayload();
      const body = { files: {} };
      body.files[GIST_FILE] = { content: JSON.stringify(payload) };
      await ghJson(GH_API + "/gists/" + encodeURIComponent(sync.gistId), { method: "PATCH", body: JSON.stringify(body) });
      sync.lastPushAt = payload.savedAt;
      sync.dirty = false;
      syncState = "ok"; syncMsg = "";
    } catch (e) {
      syncState = "error"; syncMsg = e.message;
    }
    saveSync(); renderSyncModalIfOpen();
  }

  async function createGist() {
    if (!sync.token) return;
    syncState = "syncing"; paintSyncBadge(); renderSyncModalIfOpen();
    try {
      const payload = buildPayload();
      const files = {};
      files[GIST_FILE] = { content: JSON.stringify(payload) };
      const r = await ghJson(GH_API + "/gists", {
        method: "POST",
        body: JSON.stringify({
          description: "소방시설관리사 2027 진도 동기화 (fire-exam-2027)",
          "public": false,
          files: files
        })
      });
      sync.gistId = r.id;
      sync.lastPushAt = payload.savedAt;
      sync.dirty = false;
      syncState = "ok"; syncMsg = "";
      toast("비공개 Gist를 만들었습니다 · " + String(r.id).slice(0, 8) + "…");
    } catch (e) {
      syncState = "error"; syncMsg = e.message;
      toast("동기화 실패: " + e.message);
    }
    saveSync(); renderSyncModalIfOpen();
  }

  async function syncNow() {
    if (!sync.token) { openSyncModal(); return; }
    if (!sync.gistId) { await createGist(); return; }
    syncState = "syncing"; syncMsg = ""; paintSyncBadge(); renderSyncModalIfOpen();
    try {
      const r = await ghJson(GH_API + "/gists/" + encodeURIComponent(sync.gistId));
      const file = r && r.files ? r.files[GIST_FILE] : null;
      let remote = null;
      if (file && file.content) { try { remote = JSON.parse(file.content); } catch (e) { remote = null; } }
      const remoteAt = remote && remote.savedAt ? Number(remote.savedAt) : 0;
      const localAt = Number(sync.lastPushAt) || 0;
      // 2026-12-30a 라운드 로빈(옛 flag)이 남아 있고 새 flag(b)가 없는 기기는 로컬 일정이 시간 순서와 어긋났을 수 있다.
      // Gist 원본을 한 번 더 받아와(시각이 같아도) 시간 순서 보존 분산으로 고친 뒤 올린다.
      const staleRoundRobin = !!(lsGet(REBALANCE_2W_KEY_OLD) && !lsGet(REBALANCE_2W_KEY));

      if (!remote || sync.dirty || localAt > remoteAt) {
        await pushGist();
      } else if (remoteAt > localAt || staleRoundRobin) {
        const n = applyRemote(remote);
        sync.lastPushAt = remoteAt;
        sync.dirty = false;
        syncState = "ok";
        saveSync();
        loadAll();
        drillDone = loadDrillDone();
        drillWeak = loadDrillWeak();
        drillDaily = loadDrillDaily();
        const reb = rebalancePiles1212();   // 다른 기기 진도를 그대로 받아 와도 12-12 몰림은 다시 나눈다(일반 카드 + 빈칸 퀴즈)
        // 12-30~1-12 2주치 몰림도 다시 나눈다 — 받아 온 데이터가 아직 쏠려 있을 때만(최대-최소 4장 이상·최대 13장 이상)
        // 이 기기의 flag와 상관없이 쏠림 조건으로만 판단한다(이미 다른 기기에서 나눈 데이터는 조건에 걸리지 않는다).
        const reb2w = rebalanceTwoWeeks1230({ ignoreFlag: true });
        // 이미 나뉜(평탄한) 원본을 받아왔으면 옛 라운드 로빈 기록만 정리해 다음에 또 받아오지 않게 한다.
        if (staleRoundRobin && !reb2w) {
          lsSet(REBALANCE_2W_KEY, JSON.stringify({ at: Date.now(), total: 0, days: {}, migrated: true }));
          try { localStorage.removeItem(REBALANCE_2W_KEY_OLD); } catch (e) { }
        }
        renderView();
        toast(n + "개 항목을 다른 기기 진도로 불러왔습니다");
        if (reb) { toast(rebalanceText(reb, "나눠 다시 저장했습니다")); await pushGist(); }
        if (reb2w) { toast(rebalance2wText(reb2w)); await pushGist(); }
      } else {
        sync.dirty = false;
        syncState = "ok"; syncMsg = "";
      }
    } catch (e) {
      syncState = "error"; syncMsg = e.message;
    }
    paintSyncBadge(); renderSyncModalIfOpen();
  }

  /* ---------- 동기화 모달 ---------- */
  function renderSyncModalIfOpen() {
    const box = $("#syncModal");
    if (box && !box.hidden) renderSyncModal();
  }
  function renderSyncModal() {
    const box = $("#syncModal");
    if (!box) return;
    const connected = !!sync.token;
    const st = syncState === "error"
      ? '<b class="m-err">' + esc(syncMsg || "오류") + '</b>'
      : syncState === "syncing" ? '<b>동기화 중…</b>'
        : connected ? '<b class="m-ok">연결됨</b>' : '<b>연결 안 됨</b>';

    let h = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="syncTitle">';
    h += '<div class="m-head"><h3 id="syncTitle">PC ↔ 폰 진도 동기화</h3>' +
      '<button class="m-x" type="button" data-act="sync-close" aria-label="닫기">✕</button></div>';
    h += '<p class="m-lead">진도 체크와 암기카드 복습 기록을 GitHub <b>비공개 Gist</b>에 자동 저장해, PC와 폰에서 같은 진도로 이어 갑니다. 따로 서버를 두지 않습니다.</p>';
    h += '<div class="m-rows"><div class="m-row"><span>상태</span>' + st + '</div>' +
      '<div class="m-row"><span>Gist</span><b>' + (sync.gistId ? esc(String(sync.gistId).slice(0, 10)) + "…" : "첫 저장 때 자동 생성") + '</b></div>';
    if (sync.lastPushAt) h += '<div class="m-row"><span>마지막 동기화</span><b>' + esc(timeText(sync.lastPushAt)) + '</b></div>';
    h += '</div>';
    h += '<label class="m-field"><span>Personal access token <em>gist 권한만</em></span>' +
      '<input id="syncToken" type="password" autocomplete="off" spellcheck="false" placeholder="' +
      (connected ? "바꿀 때만 입력 (저장됨)" : "ghp_…") + '"></label>';
    h += '<a class="m-link" href="https://github.com/settings/tokens/new?scopes=gist&description=fire-exam-2027-sync" target="_blank" rel="noopener noreferrer">① 토큰 만들기 — gist만 체크 →</a>';
    h += '<label class="m-field"><span>Gist ID <em>비우면 자동 생성 · 기존 ID를 넣으면 그 진도를 불러옵니다</em></span>' +
      '<input id="syncGist" type="text" autocomplete="off" spellcheck="false" placeholder="예: 3f9a1c2d…" value="' + esc(sync.gistId || "") + '"></label>';
    h += '<div class="m-btns">' +
      '<button class="btn primary" type="button" data-act="sync-connect">' + (connected ? "저장하고 동기화" : "② 연결하고 동기화") + '</button>' +
      (connected ? '<button class="btn" type="button" data-act="sync-now">지금 동기화</button>' +
        '<button class="btn danger" type="button" data-act="sync-off">연결 해제</button>' : '') +
      '</div>';
    h += '<div class="m-note">토큰은 <b>이 브라우저의 localStorage에만</b> 저장되고 사이트·리포지토리·Gist에는 올라가지 않습니다. 공용 PC에서는 쓰지 말고, 다 쓰면 <b>연결 해제</b>로 지우세요. 동기화 파일은 <b>비공개(public: false)</b> Gist 하나(<code>' + GIST_FILE + '</code>)입니다.</div>';
    h += '</div>';
    box.innerHTML = h;
  }

  function openSyncModal() {
    const box = $("#syncModal");
    if (!box) return;
    box.hidden = false;
    renderSyncModal();
    const f = $("#syncToken");
    if (f) setTimeout(function () { try { f.focus(); } catch (e) { } }, 30);
  }
  function closeSyncModal() {
    const box = $("#syncModal");
    if (box) { box.hidden = true; box.innerHTML = ""; }
  }

  async function syncConnect() {
    const tokEl = $("#syncToken"), gidEl = $("#syncGist");
    const tok = tokEl ? tokEl.value.trim() : "";
    const gid = gidEl ? gidEl.value.trim() : "";
    if (tok) {
      if (/\s/.test(tok)) { toast("토큰에 공백이 있습니다. 다시 붙여넣어 주세요."); return; }
      if (!/^(gh[pousr]_|github_pat_)/.test(tok)) { toast("GitHub 토큰 형식이 아닙니다 (ghp_…)"); return; }
      sync.token = tok;
    }
    if (!sync.token) { toast("먼저 토큰을 입력하세요."); return; }
    if (gid && gid !== sync.gistId) { sync.gistId = gid; sync.lastPushAt = 0; }
    sync.dirty = false;
    saveSync();
    renderSyncModal();
    if (!sync.gistId) await createGist();
    else await syncNow();
  }

  function syncOff() {
    sync = { token: "", gistId: "", lastPushAt: 0, dirty: false };
    try { localStorage.removeItem(SYNC_KEY); } catch (e) { }
    syncState = "local"; syncMsg = "";
    paintSyncBadge(); renderSyncModal();
    toast("동기화를 해제하고 토큰을 지웠습니다. Gist는 GitHub에서 직접 지울 수 있습니다.");
  }

  /* ================= 6. 동작 ================= */

  function saveNftc(code) { save("nftc_" + code, S.nftc[code]); }
  function saveTape(id) { save("fx27_tape_" + id, S.tape[id]); }
  function saveExam(subId) { save("fx27_exam_" + subId, S.exam[subId]); }

  function toggleFirst(code) {
    const s = S.nftc[code];
    if (s.first) { s.first = null; STAGES.forEach(st => { s[st.k] = null; }); }
    else { s.first = today(); }
    saveNftc(code);
  }
  function toggleStage(code, k) {
    const s = S.nftc[code];
    if (!s.first) return;
    s[k] = s[k] ? null : today();
    saveNftc(code);
  }

  function toggleSubFirst(id) {
    const c = CARDS.find(x => x.id === id);
    if (!c) return;
    const s = S.sub[id] || { first: null, r3: null, r7: null, r14: null };
    if (s.first) {
      s.first = null;
      STAGES.forEach(st => { s[st.k] = null; });
    } else {
      s.first = today();
    }
    S.sub[id] = s;
    save("fx27_sub", S.sub);
    const list = subCardsOf(c.code);
    if (list.every(x => S.sub[x.id] && S.sub[x.id].first) && !S.nftc[c.code].first) {
      S.nftc[c.code].first = today();
      saveNftc(c.code);
      toast("세부 문제 " + list.length + "개를 모두 마쳐 NFTC " + c.code + " 단원 1회독도 기록했습니다");
    }
    renderNftc();
    renderChrome();
  }

  function toggleSubStage(id, k) {
    const s = S.sub[id];
    if (!s || !s.first) return;
    s[k] = s[k] ? null : today();
    save("fx27_sub", S.sub);
    renderNftcList();
    renderChrome();
  }
  function toggleTape(id) {
    const s = S.tape[id];
    s.done = s.done ? null : today();
    saveTape(id);
  }
  function saveBand() { save(BAND_KEY, S.band); }

  function toggleBandWeek(n, k) {
    const w = S.band.weeks[n];
    if (!w) return;
    w[k] = w[k] ? null : today();
    saveBand();
  }
  function toggleBandSec(id, k) {
    const s = S.band.secs[id];
    if (!s) return;
    s[k] = s[k] ? null : today();
    saveBand();
  }

  function toggleExam(subId, unitIdx, k) {
    const st = S.exam[subId][unitIdx];
    st[k] = st[k] ? null : today();
    saveExam(subId);
  }

  function exportAll() {
    const data = {};
    allKeys().forEach(k => {
      if (k === TIMER_KEY) return;   // 실행 중 초시계는 기기 로컬 값이라 백업에서 뺍니다
      const v = readJSON(k);
      data[k] = v === null ? lsGet(k) : v;
    });
    const payload = {
      app: "fire-exam-2027",
      version: 1,
      exportedAt: new Date().toISOString(),
      note: "소방시설관리사 2027 수험 관리 진도 백업",
      data: data
    };
    const name = "소방시설관리사-2027-진도-" + today() + ".json";
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast("JSON 파일을 내려받았습니다 · " + name);
    } catch (e) {
      toast("내보내기에 실패했습니다: " + e.message);
    }
  }

  function summarizeImport(obj) {
    const data = (obj && obj.data && typeof obj.data === "object") ? obj.data : obj;
    let nftc = 0, tape = 0, exam = 0, study = 0, band = 0, other = 0;
    Object.keys(data || {}).forEach(k => {
      if (k.indexOf("nftc_") === 0) nftc++;
      else if (k.indexOf("fx27_tape_") === 0) tape++;
      else if (k.indexOf("fx27_exam_") === 0) exam++;
      else if (k === STUDY_KEY) study++;
      else if (k === BAND_KEY) band++;
      else other++;
    });
    return { data: data, nftc: nftc, tape: tape, exam: exam, study: study, band: band, other: other, meta: obj && obj.exportedAt ? obj.exportedAt : null };
  }

  function showPreview(info) {
    const box = $("#importPreview");
    if (!box) return;
    if (!info) { box.innerHTML = ""; return; }
    box.innerHTML = '<div class="preview">' +
      '<b>불러올 내용</b> · NFTC ' + info.nftc + '개 키 · 테이프 ' + info.tape + '개 키 · 과목 ' + info.exam + '개 키' +
      (info.study ? ' · 공부시간 기록' : '') +
      (info.band ? ' · 9주 밴드스터디' : '') +
      (info.other ? ' · 기타 ' + info.other + '개' : '') +
      (info.meta ? '<br>내보낸 시각: ' + esc(info.meta.replace("T", " ").slice(0, 19)) : '') +
      '<div class="btns"><button class="btn primary" type="button" data-act="import-apply">적용</button>' +
      '<button class="btn" type="button" data-act="import-cancel">취소</button></div></div>';
  }

  function applyImport() {
    if (!importPayload) return;
    const data = importPayload.data;
    let n = 0;
    Object.keys(data).forEach(k => {
      if (k === "fx27_sync" || k === TIMER_KEY) return;
      if (!/^(nftc_[\w]+|fx27[\w:._-]*)$/.test(k)) return;
      const v = data[k];
      if (typeof v === "string") { if (lsSet(k, v)) n++; }
      else { if (lsSet(k, JSON.stringify(v))) n++; }
    });
    importPayload = null;
    loadAll();
    applyAddedTapes();
    renderView();
    showPreview(null);
    toast(n + "개 항목을 불러왔습니다.");
  }

  function resetAll() {
    const keys = allKeys();
    keys.forEach(k => { try { localStorage.removeItem(k); } catch (e) { } });
    resetArmed = false;
    loadAll();
    seed();
    renderView();
    toast("모든 기록을 지우고 처음 상태로 돌렸습니다.");
  }

  function copyText(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast("복사됨: " + txt), () => toast(txt));
    } else {
      toast(txt);
    }
  }

  /* ================= 5.7 🦴 설비 뼈대 인출 (#outline) =================
     설비명(NFTC 코드 · 이름)만 보고 설치기준 목차 전체를 백지로 떠올린 뒤(큰 메모칸),
     cards.js 정본 카드의 제목·두문자에서 뽑은 핵심 토큰으로 느슨하게 자동 대조한다.
     · 기록은 새 독립 키 fx27_outline 하나에만 저장한다 — fx27_cards·fx27_sub·fx27_drill_done 등
       기존 암기카드 일정·진도 키는 읽지도, 쓰지도 않는다.
     · 대상 단원·항목은 cards.js(FX_CARDS)에서 매번 동적으로 만든다 — 새 카드·새 NFTC 코드가
       추가되면 코드 수정 없이 자동 편입된다(1~2장 단원은 토글로 포함).
     · Gist 동기화는 SYNC_EXACT 에 "fx27_outline" 을 추가해 PC↔폰이 함께 쓴다. */
  const OUTLINE_KEY = "fx27_outline";
  const OUTLINE_GROUP_LABEL = { "1": "소화", "2": "경보", "3": "피난", "4": "소화용수", "5": "제연·소화활동", "6": "기타" };
  // 카드 제목에서 빼는 불용어 — 이 말만으로는 항목을 떠올렸다고 보지 않는다.
  const OUTLINE_STOP = {
    "설치기준": 1, "설치기준의": 1, "기준": 1, "기준의": 1, "가지": 1, "및": 1, "의": 1, "에": 1, "에서": 1,
    "은": 1, "는": 1, "이": 1, "가": 1, "을": 1, "를": 1, "와": 1, "과": 1, "로": 1, "으로": 1,
    "그": 1, "등": 1, "또는": 1, "관한": 1, "대한": 1, "위한": 1, "따른": 1, "사용할": 1, "사용하는": 1,
    "수": 1, "있는": 1, "하는": 1, "경우": 1, "경우의": 1, "때": 1, "설치": 1, "기타": 1, "그밖의": 1, "그 밖의": 1,
    "설치되는": 1, "설치하는": 1, "설치된": 1, "되는": 1, "이용하는": 1, "따라": 1, "않는": 1
  };
  let outline = { byCode: {}, updatedAt: 0 };
  let outlineState = "home";      // home | write | result (세션 상태 — 저장 안 함)
  let outlineCode = null;
  let outlineDraft = "";          // 지금 설비 인출 입력칸 내용
  const outlineDraftByCode = {};   // 설비별 세션 초안 (제출 전 임시)
  let outlineResult = null;        // { code, items:[{id,title,hint,lessonId,hit,autoHit}], saved, savedMissed }
  let outlineNoteDraft = "";
  let outlineHintOpen = false;     // '총 N개 항목' 힌트 토글
  let outlineLow = false;          // 1~2장 단원 포함 토글
  let outlineGroup = "all";        // ITEMS.g 그룹 필터
  const outlineMic = { rec: null, active: false, want: false, base: "", interim: "", restarts: 0, msg: "" };

  function loadOutline() {
    const d = { byCode: {}, updatedAt: 0 };
    const o = readJSON(OUTLINE_KEY);
    if (!o || typeof o !== "object") return d;
    if (o.byCode && typeof o.byCode === "object") {
      Object.keys(o.byCode).forEach(function (code) {
        const v = o.byCode[code];
        if (!v || typeof v !== "object") return;
        const rec = {
          lastDate: /^\d{4}-\d{2}-\d{2}$/.test(String(v.lastDate || "")) ? String(v.lastDate) : null,
          lastRate: Math.max(0, Math.min(100, Number(v.lastRate) || 0)),
          bestRate: Math.max(0, Math.min(100, Number(v.bestRate) || 0)),
          lastHit: Math.max(0, Number(v.lastHit) || 0),
          total: Math.max(0, Number(v.total) || 0),
          attempts: Math.max(0, Number(v.attempts) || 0),
          note: typeof v.note === "string" ? v.note : "",
          missedCounts: {},
          lastMissed: Array.isArray(v.lastMissed) ? v.lastMissed.map(String) : []
        };
        if (v.missedCounts && typeof v.missedCounts === "object") {
          Object.keys(v.missedCounts).forEach(function (id) {
            const n = Number(v.missedCounts[id]);
            if (isFinite(n) && n > 0) rec.missedCounts[id] = Math.round(n);
          });
        }
        d.byCode[code] = rec;
      });
    }
    d.updatedAt = Number(o.updatedAt) || 0;
    return d;
  }
  function saveOutline() {
    outline.updatedAt = Date.now();
    save(OUTLINE_KEY, outline);
  }

  /* ---------- 대상 단원 — cards.js 에서 동적으로 ---------- */
  function outlineUnits() {
    const map = {}, out = [];
    CARDS.forEach(function (c) {
      if (!c || !c.id || !c.code) return;
      if (c.kind === "num" || c.kind === "ta" || c.kind === "ins") return;
      if (/^(num-|ta-|ins-)/.test(c.id)) return;
      if (c.code === "num" || c.code === "ta" || c.code === "ins") return;
      if (!c.title || !c.body) return;
      let u = map[c.code];
      if (!u) {
        const it = ITEM_BY_CODE[c.code];
        u = map[c.code] = {
          code: c.code,
          name: (it && it.name) || c.unit || c.code,
          g: (it && it.g) || "6",
          cards: []
        };
        out.push(u);
      }
      u.cards.push(c);
    });
    out.sort(function (a, b) {
      const ia = ITEM_INDEX.hasOwnProperty(a.code) ? ITEM_INDEX[a.code] : 9999;
      const ib = ITEM_INDEX.hasOwnProperty(b.code) ? ITEM_INDEX[b.code] : 9999;
      return ia - ib || String(a.code).localeCompare(String(b.code));
    });
    return out;
  }
  function outlineUnitByCode(code) {
    return outlineUnits().filter(function (u) { return u.code === code; })[0] || null;
  }
  // 기본 화면의 메인 목록 — 카드 3장 이상 설비
  function outlineMainUnits() {
    return outlineUnits().filter(function (u) { return u.cards.length >= 3; });
  }
  function outlineDoneCount() {
    return outlineMainUnits().filter(function (u) {
      const r = outline.byCode[u.code];
      return !!(r && r.attempts > 0);
    }).length;
  }
  function outlineLessonId(c) {
    if (!c || !c.id) return "";
    const lid = "d" + c.id;
    return DRILLS.some(function (d) { return d && d.id === lid; }) ? lid : "";
  }
  function outlineRec(code) { return outline.byCode[code] || null; }

  /* ---------- 핵심 토큰 추출 · 느슨한 자동 매칭 ----------
     제목의 명사 토큰(2글자 이상, 불용어 제외) + 두문자 조각(2글자 이상)을 정규화(kwNorm)해
     입력칸 어디에든 있으면 '인출 성공'. 너무 엄격하게 보지 않고, 틀린 부분은 사용자가 눌러 보정한다. */
  function outlineTitleTokens(c) {
    const raw = String(c.title || c.q || "");
    const parts = raw.replace(/[()\[\]{}·,;:!?\/"“”']/g, " ").split(/\s+/);
    const out = [], seen = {};
    parts.forEach(function (p) {
      if (!p) return;
      let t = p.replace(/(?:의|에|에서|은|는|이|가|을|를|와|과|으로|로)$/, "");
      if (t.length < 2) t = p;
      if (t.length < 2) return;
      if (/^\d+가지$/.test(t) || /^\d+$/.test(t)) return;
      if (OUTLINE_STOP[t]) return;
      const nt = kwNorm(t);
      if (!nt || nt.length < 2) return;
      if (seen[nt]) return;
      seen[nt] = 1;
      out.push({ raw: t, norm: nt, kind: nt.length >= 3 ? "strong" : "short" });
    });
    return out;
  }
  function outlineHintTokens(c) {
    const s = String(c.hint || "");
    if (!s) return [];
    const out = [], seen = {};
    const add = function (rawT, nt) {
      if (!nt || nt.length < 2 || nt.length > 14 || seen[nt]) return;
      seen[nt] = 1;
      out.push({ raw: rawT, norm: nt, kind: nt.length >= 3 ? "hint" : "short" });
    };
    const whole = kwNorm(s.replace(/[\s\/]+/g, ""));
    add(s, whole);
    s.split(/[\s·,.\/()\[\]\-~]+/).forEach(function (p) {
      const t = String(p || "").trim();
      if (t.length < 2) return;
      add(t, kwNorm(t));
    });
    return out;
  }
  function outlineItemTokens(c) {
    return outlineTitleTokens(c).concat(outlineHintTokens(c));
  }
  /* 느슨한 매칭의 규칙:
     · 3글자 이상 제목 토큰(강한 단서) 또는 두문자 조각이 입력에 있으면 인출 성공.
     · 2글자 토큰('배선'·'종류'·'제외' 같은 흔한 꼬리말)은 하나만으로는 부족하고,
       제목에 3글자 이상 토큰이 없을 때(예: "배관의 설치기준") 또는 2개 이상 맞았을 때만 성공으로 본다. */
  function outlineItemHit(tokens, normText) {
    if (!normText) return false;
    let strongHit = false, shortHits = 0, hasStrongTitle = false;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (t.kind === "strong") hasStrongTitle = true;
      if (!kwHit(normText, t.norm)) continue;
      if (t.kind === "strong" || t.kind === "hint") strongHit = true;
      else shortHits++;
    }
    if (strongHit) return true;
    if (!hasStrongTitle && shortHits >= 1) return true;
    return shortHits >= 2;
  }

  /* ---------- 요약 · 추천 · 약점 ---------- */
  function outlineTrainUnits() {
    return outlineUnits().filter(function (u) { return outlineLow || u.cards.length >= 3; });
  }
  function outlineRecommend() {
    const train = outlineTrainUnits();
    const withRec = train.filter(function (u) { const r = outline.byCode[u.code]; return !!(r && r.attempts > 0); });
    const recs = [];
    const weak = withRec.filter(function (u) { return outline.byCode[u.code].lastRate < 70; })
      .sort(function (a, b) {
        const ra = outline.byCode[a.code], rb = outline.byCode[b.code];
        return ra.lastRate - rb.lastRate || String(ra.lastDate || "").localeCompare(String(rb.lastDate || ""));
      });
    if (weak.length) {
      recs.push({ code: weak[0].code, name: weak[0].name, reason: "인출률 70% 미만 · 최근 " + outline.byCode[weak[0].code].lastRate + "%" });
    }
    const oldest = withRec.slice().sort(function (a, b) {
      return String(outline.byCode[a.code].lastDate || "").localeCompare(String(outline.byCode[b.code].lastDate || ""));
    })[0];
    if (oldest && !recs.some(function (r) { return r.code === oldest.code; })) {
      recs.push({ code: oldest.code, name: oldest.name, reason: "가장 오래된 설비 · 마지막 " + md(outline.byCode[oldest.code].lastDate || today()) });
    }
    if (recs.length < 2) {
      const byMiss = withRec.filter(function (u) { return !recs.some(function (r) { return r.code === u.code; }); })
        .map(function (u) {
          const mc = outline.byCode[u.code].missedCounts || {};
          return { u: u, m: Object.keys(mc).reduce(function (s, k) { return s + (Number(mc[k]) || 0); }, 0) };
        })
        .filter(function (x) { return x.m > 0; })
        .sort(function (a, b) { return b.m - a.m; })[0];
      if (byMiss) recs.push({ code: byMiss.u.code, name: byMiss.u.name, reason: "누락 누적 " + byMiss.m + "회" });
    }
    if (!recs.length) {
      const never = train.filter(function (u) { const r = outline.byCode[u.code]; return !(r && r.attempts > 0); })[0];
      if (never) recs.push({ code: never.code, name: never.name, reason: "아직 인출 전 — 첫 뼈대 인출" });
    }
    return recs.slice(0, 2);
  }
  function outlineWeakItems() {
    const out = [];
    outlineUnits().forEach(function (u) {
      const rec = outline.byCode[u.code];
      if (!rec) return;
      (rec.lastMissed || []).forEach(function (id) {
        const n = Number(rec.missedCounts[id]) || 0;
        if (n < 2) return;
        const c = u.cards.filter(function (x) { return x.id === id; })[0];
        if (!c) return;
        out.push({ code: u.code, id: id, title: c.title || c.q, count: n, date: rec.lastDate });
      });
    });
    out.sort(function (a, b) { return b.count - a.count; });
    return out;
  }
  function outlineResultHitN(r) { return r.items.filter(function (it) { return it.hit; }).length; }
  function outlineResultRate(r) {
    const total = r.items.length;
    return total ? Math.round(outlineResultHitN(r) / total * 100) : 0;
  }

  /* ---------- 기록 저장 (fx27_outline) ----------
     attempts·missedCounts 는 제출(새 회차)에서 한 번만 올리고,
     보정 토글은 이전 저장 상태(savedMissed)와의 차이(delta)만 반영해 중복 카운트를 막는다. */
  function outlineSaveNewAttempt(r) {
    const code = r.code;
    const total = r.items.length;
    const hitN = outlineResultHitN(r);
    const rate = total ? Math.round(hitN / total * 100) : 0;
    const prev = outline.byCode[code];
    const rec = prev || { lastDate: null, lastRate: 0, bestRate: 0, lastHit: 0, total: 0, attempts: 0, note: "", missedCounts: {}, lastMissed: [] };
    rec.missedCounts = rec.missedCounts || {};
    rec.lastDate = today();
    rec.lastRate = rate;
    rec.bestRate = prev && prev.attempts > 0 ? Math.max(prev.bestRate || 0, rate) : rate;
    rec.lastHit = hitN;
    rec.total = total;
    rec.attempts = (prev ? prev.attempts || 0 : 0) + 1;
    rec.lastMissed = [];
    r.items.forEach(function (it) {
      if (!it.hit) {
        rec.missedCounts[it.id] = (Number(rec.missedCounts[it.id]) || 0) + 1;
        rec.lastMissed.push(it.id);
      }
    });
    outline.byCode[code] = rec;
    r.saved = true;
    r.savedMissed = rec.lastMissed.slice();
    saveOutline();
    return rec;
  }
  function outlineApplyToggle(r) {
    const rec = outline.byCode[r.code];
    if (!rec) return;
    const total = r.items.length;
    const hitN = outlineResultHitN(r);
    const rate = total ? Math.round(hitN / total * 100) : 0;
    const prevMissed = r.savedMissed || [];
    const nowMissed = r.items.filter(function (it) { return !it.hit; }).map(function (it) { return it.id; });
    rec.missedCounts = rec.missedCounts || {};
    nowMissed.forEach(function (id) {
      if (prevMissed.indexOf(id) < 0) rec.missedCounts[id] = (Number(rec.missedCounts[id]) || 0) + 1;
    });
    prevMissed.forEach(function (id) {
      if (nowMissed.indexOf(id) < 0) rec.missedCounts[id] = Math.max(0, (Number(rec.missedCounts[id]) || 0) - 1);
    });
    rec.lastDate = today();
    rec.lastHit = hitN;
    rec.total = total;
    rec.lastRate = rate;
    rec.bestRate = Math.max(rec.bestRate || 0, rate);
    rec.lastMissed = nowMissed;
    r.savedMissed = nowMissed;
    r.saved = true;
    saveOutline();
  }

  /* ---------- ① 홈 (#outline) ---------- */
  function outlineHomeHtml() {
    const all = outlineUnits();
    const train = outlineTrainUnits();
    const done = train.filter(function (u) { const r = outline.byCode[u.code]; return !!(r && r.attempts > 0); }).length;
    const rates = train.map(function (u) { return outline.byCode[u.code]; })
      .filter(function (r) { return !!(r && r.attempts > 0); }).map(function (r) { return r.lastRate; });
    const avg = rates.length ? Math.round(rates.reduce(function (a, b) { return a + b; }, 0) / rates.length) : null;
    const lowN = all.filter(function (u) { return u.cards.length < 3; }).length;
    const recs = outlineRecommend();
    const weak = outlineWeakItems();

    let h = "";
    h += '<div class="ol-hero"><div class="ol-hero-l"><b>🦴 설비 뼈대 인출</b>' +
      '<span>설비명만 보고 설치기준 목차 전체를 백지로 떠올린 뒤, 정본 목차(카드 제목 + 두문자)와 자동 대조합니다.</span></div>' +
      '<button class="btn primary ol-random" type="button" data-act="ol-random">🎲 랜덤 1설비 챌린지</button></div>';

    h += '<div class="ol-stats">' +
      '<div class="stat blue"><div class="k">훈련 가능 설비</div><div class="v">' + train.length + '<small>개</small></div><div class="s">' + (outlineLow ? '1~2장 단원 포함' : '카드 3장 이상 · 1~2장 ' + lowN + '개 더 있음') + '</div></div>' +
      '<div class="stat green"><div class="k">완료 (인출 기록 있음)</div><div class="v">' + done + '<small>개</small></div><div class="s">' + train.length + '개 중</div></div>' +
      '<div class="stat ' + (avg !== null && avg < 70 ? 'hot' : 'amber') + '"><div class="k">평균 최근 인출률</div><div class="v">' + (avg === null ? '–' : avg + '<small>%</small>') + '</div><div class="s">' + (rates.length ? '인출 기록 있는 ' + rates.length + '개 설비 평균' : '아직 인출 기록 없음') + '</div></div>' +
      '</div>';

    if (recs.length) {
      h += '<div class="ol-rec"><span class="ol-rec-k">오늘 추천</span><div class="ol-rec-list">';
      recs.forEach(function (r) {
        h += '<button class="ol-rec-i" type="button" data-act="ol-start" data-code="' + esc(r.code) + '">' +
          '<b>NFTC ' + esc(r.code) + ' ' + esc(r.name) + '</b><span>' + esc(r.reason) + '</span><em>바로 시작 →</em></button>';
      });
      h += '</div></div>';
    }

    if (weak.length) {
      h += '<div class="ol-weak"><div class="ol-weak-h"><b>🔻 누락 2회+ 오늘 약점</b><span class="xs muted">인출에서 두 번 이상 빠진 조문 — 눌러서 카드로</span></div><div class="ol-weak-list">';
      weak.slice(0, 12).forEach(function (w) {
        h += '<button class="ol-weak-i" type="button" data-act="go-card" data-id="' + esc(w.id) + '">' +
          '<span class="dcode ' + drillCodeCls(w.code) + '">' + esc(w.code) + '</span>' +
          '<b>' + esc(w.title) + '</b><em>누락 ' + w.count + '회' + (w.date === today() ? ' · 오늘' : '') + '</em></button>';
      });
      h += '</div></div>';
    }

    /* 그룹 필터 + 1~2장 단원 포함 토글 */
    const gOrder = ["1", "2", "3", "4", "5", "6"];
    h += '<div class="toolbar ol-toolbar"><div class="tabs ol-gtabs">';
    h += '<button class="tab' + (outlineGroup === "all" ? " on" : "") + '" type="button" data-act="ol-group" data-group="all">전체 <b>' + train.length + '</b></button>';
    gOrder.forEach(function (g) {
      const n = train.filter(function (u) { return u.g === g; }).length;
      if (!n) return;
      h += '<button class="tab' + (outlineGroup === g ? " on" : "") + '" type="button" data-act="ol-group" data-group="' + g + '">' + esc(OUTLINE_GROUP_LABEL[g] || g) + ' <b>' + n + '</b></button>';
    });
    h += '</div><span class="spacer" style="flex:1"></span>' +
      '<button class="tab ol-lowtab' + (outlineLow ? ' on' : '') + '" type="button" id="olLowBtn" data-act="ol-low" aria-pressed="' + (outlineLow ? 'true' : 'false') + '">1~2장 단원 포함 <b>' + lowN + '</b></button></div>';

    const list = train.filter(function (u) { return outlineGroup === "all" || u.g === outlineGroup; });
    h += '<div class="ol-list">';
    list.forEach(function (u) {
      const r = outline.byCode[u.code];
      const weakN = r ? u.cards.filter(function (c) { return (Number(r.missedCounts[c.id]) || 0) >= 2 && (r.lastMissed || []).indexOf(c.id) >= 0; }).length : 0;
      h += '<div class="ol-card" data-code="' + esc(u.code) + '">' +
        '<div class="ol-card-main">' +
          '<div class="ol-card-top"><span class="dcode ' + drillCodeCls(u.code) + '">NFTC ' + esc(u.code) + '</span>' +
            '<b class="ol-card-name">' + esc(u.name) + '</b>' +
            '<span class="ol-card-n">항목 <b>' + u.cards.length + '</b>개</span>' +
            '<span class="badge no1">' + esc(OUTLINE_GROUP_LABEL[u.g] || '기타') + '</span>' +
            (weakN ? '<span class="badge red">약점 ' + weakN + '</span>' : '') +
          '</div>' +
          '<div class="ol-card-meta">' +
            '<span>최근 인출률 <b>' + (r && r.attempts > 0 ? r.lastRate + '%' : '–') + '</b></span>' +
            '<span>최고 <b>' + (r && r.attempts > 0 ? r.bestRate + '%' : '–') + '</b></span>' +
            '<span>마지막 인출일 <b>' + (r && r.lastDate ? esc(r.lastDate) : '–') + '</b>' + (r && r.attempts > 0 ? ' <em>' + r.lastHit + '/' + r.total + ' · ' + r.attempts + '회</em>' : '') + '</span>' +
          '</div>' +
          (r && r.note ? '<div class="ol-card-note">💬 ' + esc(r.note) + '</div>' : '') +
        '</div>' +
        '<button class="btn ' + (r && r.attempts > 0 ? '' : 'primary ') + 'ol-go" type="button" data-act="ol-start" data-code="' + esc(u.code) + '">' + (r && r.attempts > 0 ? '다시 인출' : '시작') + '</button>' +
        '</div>';
    });
    if (!list.length) {
      h += '<div class="note">이 그룹에 표시할 설비가 없습니다. <b>1~2장 단원 포함</b>을 켜거나 다른 그룹을 고르세요.</div>';
    }
    h += '</div>';
    h += '<div class="note">모든 뼈대 인출 기록은 <code>' + OUTLINE_KEY + '</code> 한 키에만 저장됩니다 — 암기카드 복습 일정(<code>fx27_cards</code>)과 소방링고(<code>fx27_drill_done</code>)는 건드리지 않습니다. 정본 목차는 <code>cards.js</code> 카드에서 자동으로 만들며, 새 카드·새 NFTC 코드가 추가되면 그대로 편입됩니다(현재 카드 있는 단원 ' + all.length + '개 · ' + all.reduce(function (s, u) { return s + u.cards.length; }, 0) + '장).</div>';
    return h;
  }

  /* ---------- ② 백지 목차 인출 화면 ---------- */
  function outlineDraftLengthText() { return String(outlineDraft || "").trim().length + "자"; }
  function outlineWriteHtml(code) {
    const u = outlineUnitByCode(code);
    if (!u) return '<div class="note">설비를 찾을 수 없습니다.</div><div class="ol-actions"><button class="btn" type="button" data-act="ol-home">← 목록</button></div>';
    const on = !!outlineMic.active;
    const hasDraft = !!String(outlineDraft || "").trim();
    return '<div class="ol-write">' +
      '<div class="ol-write-top">' +
        '<button class="btn" type="button" data-act="ol-home">← 목록</button>' +
        '<span class="spacer" style="flex:1"></span>' +
        '<button class="tab ol-hinttab' + (outlineHintOpen ? ' on' : '') + '" type="button" id="olHintBtn" data-act="ol-hint" aria-pressed="' + (outlineHintOpen ? 'true' : 'false') + '" aria-controls="olHintPanel">' + (outlineHintOpen ? '💡 힌트 숨기기' : '💡 항목 수 힌트 보기') + '</button>' +
      '</div>' +
      '<div class="ol-hint" id="olHintPanel"' + (outlineHintOpen ? '' : ' hidden') + '>이 설비의 정본 목차는 <b>총 ' + u.cards.length + '개 항목</b>입니다. 항목 제목을 하나씩 떠올려 보세요.</div>' +
      '<div class="ol-prompt"><span class="dcode ' + drillCodeCls(u.code) + '">NFTC ' + esc(u.code) + '</span><h2 class="ol-prompt-name">' + esc(u.name) + '</h2></div>' +
      '<div class="ol-sub">설비명만 보고 설치기준 목차를 기억나는 대로 전부 적어 보세요. 채점하면 정본 목차와 항목별로 대조합니다.</div>' +
      '<div class="recall-wrap ol-wrap">' +
        '<div class="recall-tools">' +
          '<button class="mic-btn' + (on ? ' on' : '') + '" id="olMicBtn" type="button" data-act="ol-mic" aria-pressed="' + (on ? 'true' : 'false') + '" title="마이크에 대고 말하면 아래 칸에 받아 적습니다"><span class="mic-ico" aria-hidden="true">' + (on ? '■' : '🎤') + '</span><span class="mic-label">' + (on ? '녹음 중지' : '말로 입력') + '</span></button>' +
          '<button class="mic-btn clear' + (hasDraft ? '' : ' off') + '" id="olClearBtn" type="button" data-act="ol-clear"' + (hasDraft ? '' : ' disabled') + ' title="입력 칸을 비웁니다"><span class="mic-ico" aria-hidden="true">🧹</span><span class="mic-label">지우기</span></button>' +
          '<span class="mic-state' + (on ? ' on' : '') + '" id="olMicState" role="status" aria-live="polite">' + esc(on ? (outlineMic.msg || '듣는 중…') : (outlineMic.msg || '')) + '</span>' +
          '<span class="mic-hint" id="olMicHint"' + (on ? '' : ' hidden') + '>음성 명령: “줄바꿈” · “첫째~여덟째” 자동 줄바꿈 · “다 지워” · “방금 지워” · “녹음 끝”</span>' +
        '</div>' +
        '<textarea class="recall-box ol-box" id="outlineMemo" rows="10" autocomplete="off" spellcheck="false" aria-label="설치기준 목차 백지 인출" placeholder="예) 비상전원의 종류, 비상전원 설치기준, 물올림장치 … 항목 제목을 기억나는 대로 적어 보세요">' + esc(outlineDraft || '') + '</textarea>' +
      '</div>' +
      '<div class="ol-actions">' +
        '<span class="ol-count" id="olCount">' + outlineDraftLengthText() + '</span>' +
        '<span class="spacer" style="flex:1"></span>' +
        '<button class="btn primary ol-submit" type="button" data-act="ol-submit">채점 · 정본 목차 대조하기</button>' +
      '</div>' +
      '</div>';
  }

  /* ---------- ③ 채점 & 정본 목차 대조 결과 ---------- */
  function outlineResultHtml() {
    const r = outlineResult;
    const u = outlineUnitByCode(r.code);
    const total = r.items.length;
    const hitN = outlineResultHitN(r);
    const rate = total ? Math.round(hitN / total * 100) : 0;
    let h = "";
    h += '<div class="ol-res-top">' +
      '<button class="btn" type="button" data-act="ol-home">← 목록</button>' +
      '<span class="spacer" style="flex:1"></span>' +
      '<span class="ol-res-saved" id="olSavedTag">' + (r.saved ? '✓ 저장됨 · ' + OUTLINE_KEY : '') + '</span>' +
      '</div>';
    h += '<div class="ol-res-head"><div class="ol-res-title"><span class="dcode ' + drillCodeCls(r.code) + '">NFTC ' + esc(r.code) + '</span><h2>' + esc(u ? u.name : r.code) + ' 목차 대조</h2></div>' +
      '<div class="ol-rate" id="olRate" data-hit="' + hitN + '" data-total="' + total + '" data-rate="' + rate + '"><b>' + hitN + ' / ' + total + '개</b><span>·</span><em>' + rate + '%</em></div></div>';
    h += '<div class="ol-bar"><i style="width:' + rate + '%"></i></div>';
    h += '<div class="ol-res-sub"><span class="ol-dot ok"></span>초록 = 인출 성공 &nbsp;<span class="ol-dot miss"></span>빨강 = 누락 — 줄의 체크 버튼을 누르면 성공↔누락으로 보정합니다(보정 즉시 재계산·저장).</div>';
    h += '<div class="ol-res-list" id="olResultList">';
    r.items.forEach(function (it) {
      h += '<div class="ol-item ' + (it.hit ? 'hit' : 'miss') + '" data-oid="' + esc(it.id) + '">' +
        '<button class="ol-chk" type="button" data-act="ol-toggle" data-id="' + esc(it.id) + '" role="checkbox" aria-checked="' + (it.hit ? 'true' : 'false') + '" aria-label="' + esc(it.title) + (it.hit ? ' 인출 성공' : ' 누락') + ' — 누르면 보정"><span aria-hidden="true">' + (it.hit ? '✓' : '✕') + '</span></button>' +
        '<div class="ol-it-main">' +
          '<div class="ol-it-line"><span class="ol-it-id">' + esc(it.id) + '</span><b class="ol-it-title">' + esc(it.title) + '</b>' +
            '<span class="ol-it-tag">' + (it.hit ? '인출 성공' : '누락') + '</span></div>' +
          '<div class="ol-it-hint">두문자 · ' + esc(it.hint || '–') + '</div>' +
          (!it.hit ? '<div class="ol-it-act">' +
            '<button class="btn ol-mini" type="button" data-act="go-card" data-id="' + esc(it.id) + '">카드 열기</button>' +
            (it.lessonId ? '<button class="btn ol-mini" type="button" data-act="ol-drill" data-id="' + esc(it.id) + '" data-lesson="' + esc(it.lessonId) + '">링고</button>' : '') +
          '</div>' : '') +
        '</div>' +
        '</div>';
    });
    h += '</div>';
    h += '<div class="ol-note-wrap"><label class="ol-note-k" for="outlineNote">📝 오답 원인 메모 (1줄)</label>' +
      '<input id="outlineNote" class="ol-note" type="text" autocomplete="off" maxlength="120" placeholder="예) 비상전원 쪽 매번 빼먹음" value="' + esc(outlineNoteDraft || '') + '"></div>';
    h += '<div class="ol-actions">' +
      '<button class="btn primary" type="button" data-act="ol-save">결과 저장</button>' +
      '<button class="btn" type="button" data-act="ol-retry" data-code="' + esc(r.code) + '">다시 인출하기</button>' +
      '<button class="btn" type="button" data-act="ol-home">목록으로</button>' +
      '</div>';
    return h;
  }

  function renderOutline() {
    const box = $("#view-outline");
    if (!box) return;
    if (outlineState === "write" && outlineCode) box.innerHTML = outlineWriteHtml(outlineCode);
    else if (outlineState === "result" && outlineResult) box.innerHTML = outlineResultHtml();
    else { outlineState = "home"; box.innerHTML = outlineHomeHtml(); }
    renderChrome();
  }

  /* ---------- 🎤 뼈대 인출 음성 입력 (기존 Web Speech API 경로 재사용) ---------- */
  function paintOutlineClearBtn() {
    const btn = $("#olClearBtn");
    if (!btn) return;
    const el = $("#outlineMemo");
    const has = !!String((el ? el.value : outlineDraft) || "").trim();
    btn.disabled = !has;
    btn.classList.toggle("off", !has);
  }
  function outlineMicPaint() {
    const btn = $("#olMicBtn"), st = $("#olMicState"), hint = $("#olMicHint");
    const on = !!outlineMic.active;
    if (btn) {
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      const ico = btn.querySelector(".mic-ico");
      if (ico) ico.textContent = on ? "■" : "🎤";
      const lab = btn.querySelector(".mic-label");
      if (lab) lab.textContent = on ? "녹음 중지" : "말로 입력";
    }
    if (st) {
      st.textContent = on ? (outlineMic.msg || "듣는 중…") : (outlineMic.msg || "");
      st.classList.toggle("on", on);
    }
    if (hint) hint.hidden = !on;
  }
  function outlineMicBoxPaint() {
    const el = $("#outlineMemo");
    if (el) {
      const txt = micPreview(outlineMic.base, outlineMic.interim);
      if (el.value !== txt) el.value = txt;
    }
    const cnt = $("#olCount");
    if (cnt) cnt.textContent = outlineDraftLengthText();
    paintOutlineClearBtn();
  }
  function outlineMicStart() {
    const Ctor = recallMicCtor();
    if (!Ctor) { outlineMic.msg = RECALL_MIC_NOSUP; outlineMicPaint(); return; }
    if (outlineMic.active) return;
    if (outlineState !== "write" || !outlineCode) return;
    outlineMic.active = true;
    outlineMic.want = true;
    outlineMic.base = micTrimEnd(outlineDraft || "");
    outlineMic.interim = "";
    outlineMic.restarts = 0;
    outlineMic.msg = "";
    let rec;
    try { rec = new Ctor(); } catch (e) { outlineMic.active = false; outlineMic.want = false; outlineMic.msg = RECALL_MIC_NOSUP; outlineMicPaint(); return; }
    try {
      rec.lang = "ko-KR";
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
    } catch (e) { }
    rec.onresult = function (ev) {
      if (outlineMic.rec !== rec) return;
      let interim = "";
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i];
        if (!r) continue;
        const txt = String((r[0] && r[0].transcript) || "");
        if (r.isFinal) {
          let say = micNorm(txt);
          let stopNow = false;
          if (RECALL_STOP_CMD.test(say)) { say = say.replace(RECALL_STOP_CMD, " "); stopNow = true; }
          if (RECALL_CLEAR_CMD.test(say)) { say = say.replace(RECALL_CLEAR_CMD, " "); outlineMic.base = ""; }
          else if (RECALL_UNDO_CMD.test(say)) { say = say.replace(RECALL_UNDO_CMD, " "); outlineMic.base = outlineDropLastChunk(micTrimEnd(outlineMic.base)); }
          if (say.trim()) outlineMic.base = micAppendText(micTrimEnd(outlineMic.base), say);
          outlineMic.restarts = 0;
          outlineDraft = micTrimEnd(outlineMic.base);
          if (outlineCode) outlineDraftByCode[outlineCode] = outlineDraft;
          if (stopNow) { outlineMicStop(true, RECALL_MIC_DONE); return; }
        } else interim += txt;
      }
      outlineMic.interim = interim;
      outlineDraft = micTrimEnd(outlineMic.base);
      if (outlineCode) outlineDraftByCode[outlineCode] = outlineDraft;
      outlineMicBoxPaint();
      outlineMicPaint();
    };
    rec.onerror = function (ev) {
      if (outlineMic.rec !== rec) return;
      const err = ev && ev.error ? String(ev.error) : "";
      if (err === "not-allowed" || err === "service-not-allowed") outlineMicStop(true, RECALL_MIC_DENY);
      else if (err === "audio-capture") outlineMicStop(true, RECALL_MIC_NOCAP);
    };
    rec.onend = function () {
      if (outlineMic.rec !== rec || !outlineMic.want) return;
      outlineMic.restarts += 1;
      if (outlineMic.restarts > 40) { outlineMicStop(true, RECALL_MIC_STOPPED); return; }
      setTimeout(function () {
        if (outlineMic.rec !== rec || !outlineMic.want) return;
        try { rec.start(); } catch (e) { outlineMicStop(true, RECALL_MIC_STOPPED); }
      }, 150);
    };
    outlineMic.rec = rec;
    try { rec.start(); }
    catch (e) { outlineMic.rec = null; outlineMic.active = false; outlineMic.want = false; outlineMic.msg = RECALL_MIC_STOPPED; outlineMicPaint(); return; }
    outlineMicPaint();
  }
  function outlineMicStop(commit, msg) {
    const was = outlineMic.active;
    outlineMic.want = false;
    outlineMic.active = false;
    const rec = outlineMic.rec;
    outlineMic.rec = null;
    if (rec) {
      try { rec.onresult = null; rec.onerror = null; rec.onend = null; rec.stop(); } catch (e) { }
    }
    outlineMic.interim = "";
    if (was && commit !== false) {
      outlineDraft = micTrimEnd(outlineMic.base || outlineDraft || "");
      if (outlineCode) outlineDraftByCode[outlineCode] = outlineDraft;
      const el = $("#outlineMemo");
      if (el) el.value = outlineDraft;
    }
    outlineMic.msg = msg || "";
    outlineMicBoxPaint();
    outlineMicPaint();
  }
  function outlineMemoChanged(t) {
    outlineDraft = t.value;
    if (outlineCode && outlineState === "write") outlineDraftByCode[outlineCode] = t.value;
    if (outlineMic.active) { outlineMic.base = t.value; outlineMic.interim = ""; }
    paintOutlineClearBtn();
    const cnt = $("#olCount");
    if (cnt) cnt.textContent = outlineDraftLengthText();
  }

  /* ---------- 동작 ---------- */
  function outlineGoHome() {
    if (outlineMic.active) outlineMicStop(true, "");
    outlineState = "home";
    outlineResult = null;
    outlineHintOpen = false;
    renderOutline();
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  function outlineBegin(code, keepDraft) {
    const u = outlineUnitByCode(code);
    if (!u) return;
    if (outlineMic.active) outlineMicStop(true, "");
    outlineCode = code;
    outlineState = "write";
    outlineResult = null;
    outlineHintOpen = false;
    outlineNoteDraft = "";
    if (!keepDraft) outlineDraft = outlineDraftByCode[code] || "";
    if (view !== "outline") show("outline");
    else { renderOutline(); window.scrollTo({ top: 0, behavior: "auto" }); }
  }
  function outlineRandom() {
    const train = outlineTrainUnits();
    const filtered = train.filter(function (u) { return outlineGroup === "all" || u.g === outlineGroup; });
    const pool = filtered.length ? filtered : train;
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    outlineBegin(pick.code);
    toast("🎲 랜덤 챌린지 — NFTC " + pick.code + " " + pick.name);
  }
  function outlineToggleHint() {
    outlineHintOpen = !outlineHintOpen;
    const p = $("#olHintPanel"), b = $("#olHintBtn");
    if (p) p.hidden = !outlineHintOpen;
    if (b) {
      b.classList.toggle("on", outlineHintOpen);
      b.setAttribute("aria-pressed", outlineHintOpen ? "true" : "false");
      b.textContent = outlineHintOpen ? "💡 힌트 숨기기" : "💡 항목 수 힌트 보기";
    }
  }
  function outlineSubmit() {
    if (outlineState !== "write" || !outlineCode) return;
    if (outlineMic.active) outlineMicStop(true, "");
    const el = $("#outlineMemo");
    if (el) outlineDraft = el.value;
    if (outlineCode) outlineDraftByCode[outlineCode] = outlineDraft;
    const u = outlineUnitByCode(outlineCode);
    if (!u) return;
    if (!String(outlineDraft || "").trim()) {
      toast("✏️ 떠올린 목차를 먼저 적어 주세요");
      if (el) { try { el.focus(); } catch (e) { } }
      return;
    }
    const normText = kwNorm(outlineDraft);
    const items = u.cards.map(function (c) {
      const hit = outlineItemHit(outlineItemTokens(c), normText);
      return { id: c.id, title: c.title || c.q, hint: c.hint || "", lessonId: outlineLessonId(c), hit: hit, autoHit: hit };
    });
    const prev = outline.byCode[outlineCode];
    outlineNoteDraft = prev && prev.note ? prev.note : "";
    const res = { code: outlineCode, items: items, saved: false, savedMissed: [] };
    outlineResult = res;
    outlineState = "result";
    outlineSaveNewAttempt(res);
    renderOutline();
    window.scrollTo({ top: 0, behavior: "auto" });
    toast("채점 완료 · " + outlineResultRate(res) + "% — 빨간 누락 항목은 눌러서 보정하세요");
  }
  function outlineToggleItem(id) {
    const r = outlineResult;
    if (!r) return;
    const it = r.items.filter(function (x) { return x.id === id; })[0];
    if (!it) return;
    it.hit = !it.hit;
    outlineApplyToggle(r);
    // 결과 화면만 다시 그린다 — 메모 입력 중이던 값(outlineNoteDraft)은 그대로 살아난다.
    const box = $("#view-outline");
    if (box) box.innerHTML = outlineResultHtml();
    const rate = outlineResultRate(r);
    toast((it.hit ? "인출 성공으로 보정" : "누락으로 보정") + " · " + outlineResultHitN(r) + " / " + r.items.length + "개 · " + rate + "%");
  }
  function outlineSaveNote() {
    const r = outlineResult;
    if (!r) return;
    const inp = $("#outlineNote");
    if (inp) outlineNoteDraft = inp.value;
    const rec = outline.byCode[r.code];
    if (!rec) return;
    rec.note = String(outlineNoteDraft || "").trim().slice(0, 120);
    saveOutline();
    r.saved = true;
    const tag = $("#olSavedTag");
    if (tag) tag.textContent = "✓ 저장됨 · " + OUTLINE_KEY;
    toast("저장했습니다 · NFTC " + r.code + " · " + outlineResultRate(r) + "% — fx27_outline");
  }
  function outlineRetry(code) {
    const c = code || outlineCode;
    if (!c) return;
    outlineDraftByCode[c] = "";
    outlineDraft = "";
    outlineResult = null;
    outlineCode = c;
    outlineState = "write";
    outlineHintOpen = false;
    renderOutline();
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  function outlineClearBox() {
    outlineDraft = "";
    if (outlineCode) outlineDraftByCode[outlineCode] = "";
    if (outlineMic.active) { outlineMic.base = ""; outlineMic.interim = ""; outlineMicStop(true, ""); }
    const el = $("#outlineMemo");
    if (el) el.value = "";
    paintOutlineClearBtn();
    const cnt = $("#olCount");
    if (cnt) cnt.textContent = outlineDraftLengthText();
    toast("입력 칸을 비웠습니다");
  }
  function outlineJumpDrill(id, lessonId) {
    const c = CARDS.filter(function (x) { return x.id === id; })[0];
    if (!c || !lessonId) return;
    if (outlineMic.active) outlineMicStop(true, "");
    drillFromCard = null;
    if (drillUnit !== "all" && drillUnit !== c.code) drillUnit = c.code;
    drillStart(lessonId);
    show("drill");
  }

  /* ================= 7. 이벤트 ================= */

  /* <details> 펼침 상태는 toggle 이벤트(버블하지 않음 → 캐처)로 기억해 둔다 —
     마일스톤 완료 체크로 화면을 다시 그려도 펼쳐 둔 상태가 유지된다. */
  document.addEventListener("toggle", function (e) {
    const d = e.target;
    if (!d || d.tagName !== "DETAILS") return;
    if (d.classList.contains("ms-fold")) msOpen = d.open;
    else if (d.classList.contains("ms-done-fold")) msDoneOpen = d.open;
    else if (d.classList.contains("rmap-fold")) rmapOpen = d.open;
  }, true);

  document.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const act = btn.getAttribute("data-act");

    if (act === "view") { show(btn.getAttribute("data-view")); return; }
    if (act === "ms-toggle") { toggleMilestone(btn.getAttribute("data-ms")); return; }
    if (act === "go-study") { show("study"); return; }
    if (act === "timer-toggle") { toggleTimer(); return; }
    if (act === "timer-save") { saveTimerToDay(); return; }
    if (act === "timer-reset") { resetTimer(); return; }
    if (act === "study-add") { applyStudyForm("add"); return; }
    if (act === "study-set") { applyStudyForm("set"); return; }
    if (act === "study-clear") { applyStudyForm("clear"); return; }
    if (act === "study-goal") { saveStudyGoal(); return; }
    if (act === "fh-prev") { fhShowPreview(+btn.getAttribute("data-lv")); return; }
    if (act === "fh-prev-back") { fhShowPreview(null); return; }
    if (act === "duck-tap") { duckTap(); return; }
    if (act === "study-edit") { focusStudyEdit(btn.getAttribute("data-date")); return; }
    if (act === "day-view") {
      const v = btn.getAttribute("data-view");
      dayView = v === "month" || v === "all" ? v : "14";
      if (dayView === "month" && studyMonths().indexOf(dayMonth) < 0) dayMonth = studyMonths()[0] || "";
      paintDaySection(false);
      return;
    }
    if (act === "day-month") {
      const m = btn.getAttribute("data-month") || "";
      if (/^\d{4}-\d{2}$/.test(m) && m !== dayMonth) { dayMonth = m; paintDaySection(false); }
      return;
    }
    if (act === "study-tl") { openTimeline(btn.getAttribute("data-date")); return; }
    if (act === "tl-prev") { tlSet(addDays(tlIsoSafe(), -1)); return; }
    if (act === "tl-next") { tlSet(addDays(tlIsoSafe(), 1)); return; }
    if (act === "tl-today") { tlSet(studyToday()); return; }
    if (act === "tl-edit") { focusStudyEdit(tlIsoSafe()); return; }
    if (act === "tl-add-toggle") { tlAddToggle(); return; }
    if (act === "tl-add-save") { addTlSessionFromForm(); return; }
    if (act === "tl-del") { deleteTlSession(+btn.getAttribute("data-s")); return; }
    if (act === "tl-undo") { tlUndo(); return; }
    if (act === "tl-seg") {
      if (Date.now() - tlSkipClickAt < 450) return;      // 방금 끝을 끌었으면 클릭으로 보지 않음
      // 키보드(Enter·Space)로 누른 클릭은 좌표가 없으니 세션 가운데를 기준으로 연다.
      tlOpenSegPop(+btn.getAttribute("data-k"), e.clientX, e.clientY, e.detail ? e.clientX : null);
      return;
    }
    if (act === "tl-gap") { tlOpenGapPop(+btn.getAttribute("data-k1"), +btn.getAttribute("data-k2"), e.clientX, e.clientY, false); return; }
    if (act === "tl-split") { tlSplit(tlPop ? tlPop.k : -1, tlPop ? tlPop.at : 0); return; }
    if (act === "tl-merge") { tlMerge(+btn.getAttribute("data-k1"), +btn.getAttribute("data-k2")); return; }
    if (act === "tl-nudge") { tlNudge(btn.getAttribute("data-edge"), +btn.getAttribute("data-n")); return; }
    if (act === "tl-pop-close") { tlClosePop(); return; }
    if (act === "go-review") { nftcFilter = "today"; show("nftc"); return; }
    if (act === "go-tape") { kitTab = "tape"; show("kit"); return; }
    if (act === "go-nftc") { nftcFilter = "all"; show("nftc"); return; }
    if (act === "go-exam") { show("exam"); return; }
    if (act === "cloze-check") { checkCloze(); return; }
    if (act === "cloze-reset") {
      $$("#cardStage .cloze-in").forEach(inp => {
        inp.value = "";
        inp.classList.remove("cloze-ok", "cloze-err");
        const ansEl = inp.parentNode && inp.parentNode.querySelector(".cloze-ans");
        if (ansEl) ansEl.hidden = true;
      });
      $$("#cardStage .gbtn").forEach(b => b.classList.remove("cloze-rec"));
      const r = $("#clozeRes"); if (r) r.textContent = "";
      const first = $("#cardStage .cloze-in"); if (first) first.focus();
      return;
    }
    if (act === "go-cards-today") {
      cardFilter = "today"; cardPos = 0; cardStep = 0;
      if (view !== "cards") show("cards"); else { paintStage(); }
      return;
    }
    if (act === "go-cards-code") {
      cardFilter = btn.getAttribute("data-code") || "all";
      cardPos = 0; cardStep = 0;
      show("cards");
      return;
    }
    // 세부 주제의 '복습 N회' 칩 — 그 카드를 카드 탭에서 바로 연다(대기 중이면 대기 카드까지 보여 준다).
    if (act === "go-card") {
      const id = btn.getAttribute("data-id");
      const c = CARDS.find(x => x.id === id);
      if (!c) return;
      cardFilter = c.code;
      cardStep = 0;
      show("cards");
      let i = cardDeck().findIndex(x => x.id === id);
      if (i < 0) { showFutureCards = true; renderCards(); i = cardDeck().findIndex(x => x.id === id); }
      if (i >= 0) {
        cardPos = i;
        paintStage();
        const row = document.querySelector('#deckList .crow[data-pos="' + i + '"]');
        if (row && row.scrollIntoView) row.scrollIntoView({ block: "center" });
      }
      return;
    }

    /* ---------- 🦴 설비 뼈대 인출 (#outline) ---------- */
    if (act === "ol-home") { outlineGoHome(); return; }
    if (act === "ol-start") { outlineBegin(btn.getAttribute("data-code") || ""); return; }
    if (act === "ol-random") { outlineRandom(); return; }
    if (act === "ol-group") {
      outlineGroup = btn.getAttribute("data-group") || "all";
      if (outlineState !== "home") { outlineState = "home"; outlineResult = null; }
      renderOutline();
      return;
    }
    if (act === "ol-low") { outlineLow = !outlineLow; renderOutline(); return; }
    if (act === "ol-hint") { outlineToggleHint(); return; }
    if (act === "ol-submit") { outlineSubmit(); return; }
    if (act === "ol-toggle") { outlineToggleItem(btn.getAttribute("data-id") || ""); return; }
    if (act === "ol-save") { outlineSaveNote(); return; }
    if (act === "ol-retry") { outlineRetry(btn.getAttribute("data-code") || ""); return; }
    if (act === "ol-mic") { if (outlineMic.active) outlineMicStop(true, ""); else outlineMicStart(); return; }
    if (act === "ol-clear") { outlineClearBox(); return; }
    if (act === "ol-drill") { outlineJumpDrill(btn.getAttribute("data-id") || "", btn.getAttribute("data-lesson") || ""); return; }

    /* ---------- 두문자 퍼즐 게임 ---------- */
    if (act === "go-game") { show("game"); return; }
    if (act === "game-unit") {
      const u = btn.getAttribute("data-unit") || "all";
      if (u !== gameUnit) {
        clearGameTimers();
        gamePauseAt = 0;
        gameMode = null; gameA = null; gameB = null; gameC = null; gameD = null;
        gameUnit = u;
        renderGame();
      }
      return;
    }
    if (act === "game-start") {
      const m = btn.getAttribute("data-mode");
      if (m === "B") gameStartB(); else if (m === "C") gameStartC(); else if (m === "D") gameStartD(); else gameStartA();
      return;
    }
    if (act === "game-order") { gameSetOrder(btn.getAttribute("data-order")); return; }
    if (act === "game-reveal") {
      if (gameMode === "B") gameBReveal(); else if (gameMode === "C") gameCReveal(); else if (gameMode === "D") gameDReveal(); else gameAReveal();
      return;
    }
    if (act === "game-pass") {
      if (gameMode === "B") gameBSkip(); else if (gameMode === "C") gameCSkip(); else if (gameMode === "D") gameDSkip(); else gameASkip();
      return;
    }
    if (act === "game-cnext") { if (gameC && !gameC.ended && !gameC.paused) gameCNext(); return; }
    if (act === "game-again") {
      if (gameMode === "B") gameStartB(); else if (gameMode === "C") gameStartC(); else if (gameMode === "D") gameStartD(); else gameStartA();
      return;
    }
    if (act === "game-exit") { gameExit(); return; }
    if (act === "game-verdict") { gameDVerdict(btn.getAttribute("data-v") === "1"); return; }
    if (act === "game-next-round") { gameBNextRound(); return; }
    if (act === "game-reason") { gameDReason(parseInt(btn.getAttribute("data-i"), 10)); return; }
    if (act === "game-next-d") { gameDNext(); return; }
    if (act === "game-quit-d") { if (gameD && !gameD.ended) gameDFinish(); return; }
    if (act === "game-answer") { gameCAnswer(parseInt(btn.getAttribute("data-i"), 10)); return; }
    if (act === "game-quit") { gameCFinish("quit"); return; }
    if (act === "game-token") { gameTapToken(parseInt(btn.getAttribute("data-i"), 10)); return; }
    if (act === "game-slot") { gameUndoSlot(parseInt(btn.getAttribute("data-idx"), 10)); return; }
    if (act === "game-next") { gameAdvance(); return; }
    if (act === "game-left") { gameTapLeft(btn.getAttribute("data-id")); return; }
    if (act === "game-right") { gameTapRight(btn.getAttribute("data-id")); return; }
    if (act === "game-weak") { gameToggleWeak(btn.getAttribute("data-id")); return; }

    /* ---------- 🦉 소방링고 (조문 훈련) ---------- */
    if (act === "go-drill") { show("drill"); return; }
    if (act === "drill-unit") {
      const u = btn.getAttribute("data-unit") || "all";
      if (u !== drillUnit) { drillUnit = u; drillRun = null; renderDrill(); }
      return;
    }
    if (act === "drill-start") { drillFromCard = null; drillStart(btn.getAttribute("data-id")); return; }
    if (act === "drill-weak-start") { drillFromCard = null; drillStartWeak(); return; }
    if (act === "drill-clue-start") { drillFromCard = null; drillStartClue(); return; }
    if (act === "drill-to-card") { drillReturnToCard(); return; }
    if (act === "card-to-drill") { cardJumpToDrill(btn.getAttribute("data-id")); return; }
    if (act === "card-skel-toggle") { cardSkelOpen = !cardSkelOpen; paintStage(); return; }
    if (act === "card-qhint-toggle") { toggleCardQHint(); return; }
    if (act === "drill-again") { if (drillRun && drillRun.clueMode) { drillFromCard = null; drillStartClue(); } else if (drillRun && drillRun.weakMode) { drillFromCard = null; drillStartWeak(); } else drillStart(drillRun ? drillRun.lid : (DRILLS[0] ? DRILLS[0].id : "")); return; }
    if (act === "drill-exit") { drillExit(); return; }
    if (act === "drill-pick") { drillPick(+btn.getAttribute("data-i")); return; }
    if (act === "drill-chip") { drillChip(+btn.getAttribute("data-i")); return; }
    if (act === "drill-slot") { drillSlot(+btn.getAttribute("data-j")); return; }
    if (act === "drill-check-s2") { drillCheckS2(); return; }
    if (act === "drill-block") { drillBlock(+btn.getAttribute("data-i")); return; }
    if (act === "drill-undo") { drillBlockUndo(+btn.getAttribute("data-j")); return; }
    if (act === "drill-s3-next") { drillS3Next(); return; }
    if (act === "drill-next") { drillNext(); return; }
    if (act === "drill-requeue") { drillStartRequeue(); return; }

    if (act === "card-filter") {
      cardFilter = btn.getAttribute("data-filter");
      cardPos = 0; cardStep = 0;
      if (view !== "cards") { show("cards"); return; }
      refreshSchedBar();
      syncCardTabs();
      paintStage();
      return;
    }
    if (act === "toggle-cloze-mode") {
      clozeMode = !clozeMode;
      cardPos = 0; cardStep = 0;
      syncCardTabs();
      paintStage();
      toast(clozeMode ? "빈칸 퀴즈 ON — 통암기 카드와 별도로 복습 일정이 저장됩니다" : "일반 통암기 카드로 전환했습니다");
      return;
    }
    if (act === "toggle-future-cards") {
      showFutureCards = !showFutureCards;
      cardPos = 0; cardStep = 0;
      syncCardTabs();
      paintStage();
      return;
    }
    if (act === "sched-set") {
      const s = btn.getAttribute("data-sched") === "sm2" ? "sm2" : "fsrs6";
      if (schedulerMode() !== s) {
        saveSchedPref({ scheduler: s });
        refreshSchedBar();
        syncCardTabs();
        paintStage();
        toast(s === "fsrs6" ? "스케줄러: FSRS-6 — 예상 일수를 다시 계산했습니다" : "스케줄러: SM-2 — 기존 간격으로 되돌렸습니다");
      }
      return;
    }
    if (act === "sched-ret") {
      if (schedulerMode() !== "fsrs6") { toast("목표 기억률은 FSRS-6 스케줄러에서 씁니다"); return; }
      const r = parseFloat(btn.getAttribute("data-ret"));
      if ((r === 0.85 || r === 0.9 || r === 0.92) && r !== desiredRetention()) {
        saveSchedPref({ retention: r });
        refreshSchedBar();
        paintStage();
        toast("목표 기억률 " + Math.round(r * 100) + "% — 예상 일수를 다시 계산했습니다");
      }
      return;
    }
    if (act === "toggle-interleave") {
      saveSchedPref({ interleave: !schedPref.interleave });
      refreshSchedBar();
      cardPos = 0; cardStep = 0;
      syncCardTabs();
      paintStage();
      toast(schedPref.interleave ? "섞어 풀기 ON — 같은 설비가 연달아 나오지 않게 섞습니다" : "섞어 풀기 OFF — 기존 순서대로 풉니다");
      return;
    }
    if (act === "reset-card-due") {
      const id = btn.getAttribute("data-id");
      const m = activeCardMap();
      if (id && m[id]) {
        m[id].nextReview = today();
        m[id].relearn = false;
        save(activeCardKey(), m);
        toast("이 카드를 오늘 복습으로 되돌렸습니다");
        syncCardTabs();
        paintStage();
        renderChrome();
      }
      return;
    }
    if (act === "reset-deck-due") {
      const base = cardDeckBase(cardFilter);
      const m = activeCardMap();
      let cnt = 0;
      base.forEach(c => {
        if (m[c.id] && !cardDue(c, m)) {
          m[c.id].nextReview = today();
          m[c.id].relearn = false;
          cnt++;
        }
      });
      if (cnt) {
        save(activeCardKey(), m);
        toast(cnt + "장을 오늘 복습으로 초기화했습니다");
      }
      cardPos = 0; cardStep = 0;
      syncCardTabs();
      paintStage();
      renderChrome();
      return;
    }
    if (act === "toggle-weak-item") {
      toggleWeakItem(btn.getAttribute("data-id"), +btn.getAttribute("data-idx"));
      return;
    }
    if (act === "miss-tag") {
      // 다시 그리면서 정본 조문 스크롤이 맨 위로 튀지 않게 위치를 살린다.
      const body = $("#cardStage .cbody");
      const sc = body ? body.scrollTop : 0;
      toggleMissTag(btn.getAttribute("data-id"), btn.getAttribute("data-tag"));
      paintStage();
      const nb = $("#cardStage .cbody");
      if (nb && sc) nb.scrollTop = sc;
      return;
    }
    if (act === "miss-tag-filter") {
      const t = btn.getAttribute("data-tag") || "";
      missTagFilter = t && missTagDef(t) ? t : null;
      cardPos = 0; cardStep = 0;
      syncCardTabs();
      paintStage();
      return;
    }
    if (act === "mic-toggle") { recallMicToggle(); return; }
    if (act === "recall-clear") { recallClearMemo(); return; }
    if (act === "voice-grade-toggle") { voiceGradeToggle(); return; }
    if (act === "kw-recheck-toggle") { kwRecheckToggle(); return; }
    if (act === "kw-recheck-chip") { kwRecheckChip(btn.getAttribute("data-kw") || ""); return; }
    if (act === "card-flip") {
      if (e.target.closest(".dq, textarea, input, button:not([data-act='card-flip']), a, details, summary, .cweak-btn")) return;
      advanceCard();
      return;
    }
    if (act === "card-prev") { stepBack(); return; }
    if (act === "card-next") { moveCard(1); return; }
    if (act === "card-jump") {
      cardPos = +btn.getAttribute("data-pos"); cardStep = 0;
      paintStage();
      return;
    }
    if (act === "card-grade") {
      const deck = cardDeck();
      gradeCard(deck[cardPos], +btn.getAttribute("data-g"));
      return;
    }
    if (act === "notify-request") { requestNotify(); return; }
    if (act === "notify-test") { testNotify(); return; }
    if (act === "notify-save") {
      const el = $("#notifyTime");
      if (el && el.value) { lsSet("fx27_notify_time", el.value); toast("알림 시각을 " + el.value + "로 저장했습니다"); }
      return;
    }
    if (act === "ics") { exportIcs(); return; }
    if (act === "sync-open") { openSyncModal(); return; }
    if (act === "sync-close") { closeSyncModal(); return; }
    if (act === "sync-connect") { syncConnect(); return; }
    if (act === "sync-now") { syncNow(); return; }
    if (act === "sync-off") { syncOff(); return; }

    if (act === "theme") {
      const cur = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      lsSet("fx27_ui_theme", next);
      renderChrome();
      return;
    }

    if (act === "nftc-first" || act === "nftc-stage") {
      const card = btn.closest(".nitem");
      if (!card) return;
      const code = card.getAttribute("data-code");
      if (act === "nftc-first") toggleFirst(code);
      else toggleStage(code, btn.getAttribute("data-stage"));
      renderNftc();
      renderChrome();
      return;
    }

    if (act === "nftc-filter") {
      nftcFilter = btn.getAttribute("data-filter");
      syncNftcTabs();
      renderNftcList();
      return;
    }

    if (act === "sub-toggle") {
      const code = btn.getAttribute("data-code");
      subOpen[code] = !subOpen[code];
      renderNftcList();
      return;
    }
    if (act === "sub-first") { toggleSubFirst(btn.getAttribute("data-id")); return; }
    if (act === "sub-stage") { toggleSubStage(btn.getAttribute("data-id"), btn.getAttribute("data-stage")); return; }
    if (act === "sub-clause") { toggleClause(btn.getAttribute("data-id")); return; }

    if (act === "bt-list-toggle") { toggleBtList(); return; }
    if (act === "bt-toggle") { toggleBtOpen(btn.getAttribute("data-key")); return; }
    if (act === "pe-toggle") {
      const code = btn.getAttribute("data-code");
      peOpen[code] = !peOpen[code];
      renderNftcList();
      return;
    }
    if (act === "pe-write") { togglePeWrite(btn.getAttribute("data-id")); return; }
    if (act === "pe-ans") { togglePeAns(btn.getAttribute("data-id")); return; }

    if (act === "copy-ep") {
      const ep = btn.getAttribute("data-ep");
      const nm = btn.getAttribute("data-name");
      copyText(ep + " " + nm + " 암기테이프 이어서 들려줘");
      return;
    }

    if (act === "band-week") {
      toggleBandWeek(+btn.getAttribute("data-w"), btn.getAttribute("data-stage"));
      renderExam();
      return;
    }
    if (act === "band-sec") {
      toggleBandSec(btn.getAttribute("data-id"), btn.getAttribute("data-stage"));
      renderExam();
      return;
    }

    if (act === "exam-toggle") {
      toggleExam(btn.getAttribute("data-sub"), +btn.getAttribute("data-unit"), btn.getAttribute("data-stage"));
      renderExam();
      return;
    }

    if (act === "kit-tab") {
      kitTab = btn.getAttribute("data-tab");
      renderKit();
      return;
    }
    if (act === "note-filter") {
      noteFilter = btn.getAttribute("data-tag");
      $("#kitBody").innerHTML = kitNotes();
      return;
    }

    if (act === "tape-toggle") {
      toggleTape(btn.getAttribute("data-tape"));
      renderKit();
      return;
    }

    if (act === "export") { exportAll(); return; }
    if (act === "import") { const f = $("#fileInput"); if (f) f.click(); return; }
    if (act === "import-apply") { applyImport(); return; }
    if (act === "import-cancel") {
      importPayload = null; showPreview(null);
      const f = $("#fileInput"); if (f) f.value = "";
      return;
    }
    if (act === "reset") {
      if (!resetArmed) {
        resetArmed = true;
        btn.textContent = "정말 지우려면 한 번 더 누르세요";
        setTimeout(() => {
          resetArmed = false;
          const b = document.querySelector('[data-act="reset"]');
          if (b) b.textContent = "모든 기록 지우기";
        }, 5000);
      } else {
        resetAll();
      }
      return;
    }
  });

  document.addEventListener("input", function (e) {
    const t = e.target;
    if (t.hasAttribute && t.hasAttribute("data-peid")) {
      peDrafts[t.getAttribute("data-peid")] = t.value;
      return;
    }
    if (t.hasAttribute && t.hasAttribute("data-memo")) {
      const code = t.getAttribute("data-memo");
      if (S.nftc[code]) { S.nftc[code].memo = t.value; saveNftc(code); }
      return;
    }
    if (t.hasAttribute && t.hasAttribute("data-tmemo")) {
      const id = t.getAttribute("data-tmemo");
      if (S.tape[id]) { S.tape[id].memo = t.value; saveTape(id); }
      return;
    }
    if (t.hasAttribute && t.hasAttribute("data-umemo")) {
      const sub = t.getAttribute("data-umemo"), i = +t.getAttribute("data-unit");
      if (S.exam[sub] && S.exam[sub][i]) { S.exam[sub][i].memo = t.value; saveExam(sub); }
      return;
    }
    if (t.hasAttribute && t.hasAttribute("data-bmemo")) {
      const id = t.getAttribute("data-bmemo");
      if (S.band.secs[id]) { S.band.secs[id].memo = t.value; saveBand(); }
      return;
    }
    if (t.id === "nftcQ") { nftcQuery = t.value; renderNftcList(); return; }
    if (t.id === "tlAddS") { tlAddS = t.value; return; }
    if (t.id === "tlAddE") { tlAddE = t.value; return; }
    if (t.id === "recallMemo" || t.id === "outlineMemo") {
      // 한글 IME 조합 중에는 값을 건드리지 않는다 — 조합이 끝나면 compositionend 가 변환·저장을 한다.
      // 조합이 스페이스·다음 글자와 함께 input 한 번(isComposing:false)으로 확정되는 흐름도 여기서 받는다.
      if (!e.isComposing) {
        const afterIme = recallImeEl === t || recallImeSettling === t;
        if (recallImeEl === t) recallImeEl = null;
        // IME 커밋 사이클 안(또는 막 끝난 직후)에 값을 바꾸면 macOS 한글 IME 가 방금 커밋한 마지막 글자를
        // 한 번 더 커밋한다('79도씨' → '79℃씨'). 그래서 이때는 바로 바꾸지 않고 다음 틱으로 미룬다.
        if (afterIme) recallImeSchedule(t);
        else recallMidDotApply(t, false);
      }
      if (t.id === "outlineMemo") outlineMemoChanged(t);
      else recallMemoChanged(t);
      return;
    }
    if (t.id === "outlineNote") { outlineNoteDraft = t.value; return; }
  });

  // 백지 인출 메모 자동 변환('..' · [[/]] → 「/」 · m2/m3 · ㅡ2/ㅡ3 · 도씨 · ㅡㅔㅁ/mpa→MPa · ㅕㅡ/um→㎛ · ㅡㅐㅗㅡ/mohm→㏁ · ㅐㅗㅡ/ohm→Ω · ㅇㅠ/db→dB · ㅏㅎ/kg→kg · ㅣ/ㅡㅑㅜ/l/min→L/min · ㅣㅌ/lx→lx · ㅊㅡ/cm→cm · mm2/ㅡㅡ2/mㅡ2→㎟ · 숫자+ㅡ→m · 숫자+ㅡㅡ/mㅡ→mm) — 한글 IME(macOS) 조합이 끝나는 순간에도 확실히 적용한다.
  document.addEventListener("compositionstart", function (e) {
    const t = e.target;
    if (t && (t.id === "recallMemo" || t.id === "outlineMemo")) recallImeEl = t;
  });
  document.addEventListener("compositionend", function (e) {
    const t = e.target;
    if (!t || (t.id !== "recallMemo" && t.id !== "outlineMemo")) return;
    if (recallImeEl === t) recallImeEl = null;
    recallImeSettling = t;
    // macOS 한글 IME(Chrome·Safari)는 compositionend 핸들러 안에서 값(setRangeText)을 바꾸면 방금 커밋한
    // 마지막 글자를 한 번 더 커밋한다('79도씨' → '79℃씨'). 그래서 여기서는 바로 바꾸지 않고, IME 커밋
    // 사이클과 뒤따르는 input·스페이스 입력이 모두 끝난 다음 틱(30ms)에 한 번만 바꾼다.
    // (사파리처럼 값·커서가 한 박자 늦게 확정되는 경우도 그 다음 틱 확인에서 잡힌다.)
    recallImeSchedule(t);
  });
  // 메모칸에서 포커스가 빠지면(blur 포함) IME 조합 상태 기억을 비운다 — 조합 중에 다른 곳을 눌러도
  // 다음 입력이 '조합 중'으로 오인되지 않게. (recallTextReplace 의 blur→focus 도 여기를 거친다.)
  document.addEventListener("focusout", function (e) {
    const t = e.target;
    if (!t || (t.id !== "recallMemo" && t.id !== "outlineMemo")) return;
    if (recallImeEl === t) recallImeEl = null;
    if (recallImeSettling === t) recallImeSettling = null;
  });

  document.addEventListener("change", function (e) {
    const t = e.target;
    if (t.id === "nftcSort") { nftcSort = t.value; renderNftcList(); return; }
    if (t.id === "stDate") { updateStudyCur(); return; }
    if (t.id === "tlDate") { tlSet(t.value); return; }
    if (t.id === "tlAddS") { tlAddS = t.value; return; }
    if (t.id === "tlAddE") { tlAddE = t.value; return; }
    if (t.id === "fileInput" && t.files && t.files[0]) {
      const file = t.files[0];
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const obj = JSON.parse(String(reader.result));
          importPayload = summarizeImport(obj);
          if (!importPayload.nftc && !importPayload.tape && !importPayload.exam && !importPayload.study && !importPayload.band) {
            importPayload = null;
            showPreview(null);
            toast("이 파일에는 진도 데이터가 없습니다.");
            return;
          }
          showPreview(importPayload);
        } catch (err) {
          importPayload = null;
          showPreview(null);
          toast("JSON을 읽지 못했습니다: " + err.message);
        }
      };
      reader.onerror = function () { toast("파일을 읽지 못했습니다."); };
      reader.readAsText(file);
      return;
    }
  });

  const CLOZE_KW = /(공동예상제연구역|예상제연구역|소방전원 보존형|합계 입력용량|자가발전설비|축전지설비|전기저장장치|가압수조방식|물올림장치|개폐표시형|일제개방밸브|유수검지장치|조기반응형|시각경보장치|우선경보방식|자동배수밸브|수평주행배관|성능시험배관|기동스위치|감시제어반|교차회로방식|가연성 물질|중간 윗부분|방화구획|비상조명등|전용배선|인입개폐기|주차단기|고가수조|충압펌프|내연기관|축적기능|가지배관|교차배관|연기감지기|불꽃감지기|종합방재반|체크밸브|내화배선|내열배선|내화전선|드렌처설비|감압밸브|릴리프밸브|순환배관|배수밸브|방수구역|비상전원|상용전원|경계구역|음향장치|축적방식|비축적형|난연성능|내화성능|제연경계|연기배출|공기유입구|공기유입|경유거실|내화구조|불연재료|난연재료|최단거리|직선거리|배출풍도|배출능력|배출구역|배출량|배출구|전동기|배풍기|내열처리|내열성|석면재료|캔버스|공연장|집회장|위락시설|유·무선식|유선식|무선식|공동주택|노유자시설|오피스텔|숙박시설|제어장치|펌프실|물탱크실|권상기실|목욕실|화장실|부식성|수증기|송수구|방수구|측벽형|하향식|수위계|청소구|행거|수신기|발신기|중계기|축적형|배관|펌프|배선|전파|겸용|장변|병원|거실|통로|천장|반자)/g;
  const CLOZE_NUM = /(\d[\d,]*(?:\.\d+)?)(?=\s*(?:퍼센트|%|미터|밀리미터|센티미터|제곱미터|세제곱미터|리터|데시벨|메가파스칼|분|시간|층|도|℃|개|회|종|배|m|mm|cm|㎡|㎥|MPa|dB|L\/min))/g;

  function autoClozeTemplate(html) {
    let count = 0;
    const seen = {};
    let inTd = false;
    const parts = String(html || "").split(/(<[^>]+>)/g);
    return parts.map(p => {
      if (!p) return p;
      if (p[0] === "<") {
        if (/^<td[\s>]/i.test(p)) inTd = true;
        else if (/^<\/td>/i.test(p)) inTd = false;
        return p;
      }
      if (inTd) {
        return p.replace(/(\d[\d,]*(?:\.\d+)?)/g, "{{$1}}");
      }
      let out = p.replace(CLOZE_NUM, function (m) {
        if (count >= 6) return m;
        count++;
        return "{{" + m + "}}";
      });
      out = out.replace(CLOZE_KW, function (m) {
        if (count >= 6 || seen[m] || out.indexOf("{{" + m) >= 0) return m;
        seen[m] = true;
        count++;
        return "{{" + m + "}}";
      });
      return out;
    }).join("");
  }

  function normCloze(v) {
    return String(v || "").trim().replace(/,/g, "").replace(/\s+/g, "").toLowerCase();
  }
  function checkCloze() {
    const inputs = $$("#cardStage .cloze-in");
    if (!inputs.length) return;
    let ok = 0;
    inputs.forEach(inp => {
      const got = normCloze(inp.value);
      const ans = normCloze(inp.getAttribute("data-ans"));
      const match = got !== "" && (got === ans || (Number.isFinite(Number(got)) && Number.isFinite(Number(ans)) && Number(got) === Number(ans)));
      inp.classList.remove("cloze-ok", "cloze-err");
      inp.classList.add(match ? "cloze-ok" : "cloze-err");
      const ansEl = inp.parentNode && inp.parentNode.querySelector(".cloze-ans");
      if (ansEl) ansEl.hidden = match;
      if (match) ok++;
    });
    const res = $("#clozeRes");
    if (res) {
      res.textContent = ok === inputs.length
        ? "전부 정답! (" + ok + "/" + inputs.length + ")"
        : ok + " / " + inputs.length + " 정답 (빨간 칸 확인)";
      res.className = "cloze-res " + (ok === inputs.length ? "ok" : "err");
    }
    $$("#cardStage .gbtn").forEach(b => b.classList.remove("cloze-rec"));
    const recG = ok === inputs.length ? "2" : "0";
    const recBtn = $('#cardStage .gbtn[data-g="' + recG + '"]');
    if (recBtn) recBtn.classList.add("cloze-rec");
  }

  // Enter 로 메모 확정(모바일 키보드 닫기) 및 빈칸 다음 이동·채점
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target && e.target.classList && e.target.classList.contains("cloze-in")) {
      e.preventDefault();
      const all = $$("#cardStage .cloze-in");
      const idx = all.indexOf(e.target);
      if (idx >= 0 && idx < all.length - 1) all[idx + 1].focus();
      else checkCloze();
      return;
    }
    if (e.key === "Enter" && e.target && (e.target.hasAttribute("data-memo") || e.target.hasAttribute("data-tmemo") || e.target.hasAttribute("data-umemo") || e.target.hasAttribute("data-bmemo"))) {
      e.target.blur();
    }
  });

  // 메모칸(textarea)에서 Home·End — macOS 기본 동작(화면 스크롤) 대신 윈도우처럼
  // 현재 줄의 처음·끝으로 커서 이동. Ctrl 조합은 전체 텍스트 맨 앞·맨 뒤, Shift 조합은 선택 확장.
  document.addEventListener("keydown", function (e) {
    const t = e.target;
    if (!t || t.tagName !== "TEXTAREA") return;
    if (e.key !== "Home" && e.key !== "End") return;
    if (e.metaKey || e.altKey) return; // ⌘·⌥ 조합은 브라우저 기본(줄 이동·스크롤)에 맡긴다
    if (e.isComposing || e.keyCode === 229) return; // 한글 IME 조합 중에는 조합을 깨지 않도록 건드리지 않는다
    e.preventDefault();
    const val = t.value || "";
    const isHome = e.key === "Home";
    const dir = t.selectionDirection;
    const anchor = dir === "backward" ? t.selectionEnd : t.selectionStart;
    const caret = dir === "backward" ? t.selectionStart : t.selectionEnd;
    let pos;
    if (e.ctrlKey) {
      pos = isHome ? 0 : val.length; // Ctrl+Home / Ctrl+End — 문서 처음·끝
    } else if (isHome) {
      const nl = val.lastIndexOf("\n", caret - 1);
      pos = nl < 0 ? 0 : nl + 1; // 줄 시작 = 앞 \n 다음
    } else {
      const nl = val.indexOf("\n", caret);
      pos = nl < 0 ? val.length : nl; // 줄 끝 = 다음 \n 앞
    }
    if (e.shiftKey) {
      const a = Math.min(anchor, pos);
      const b = Math.max(anchor, pos);
      t.setSelectionRange(a, b, pos < anchor ? "backward" : "forward");
    } else {
      t.setSelectionRange(pos, pos);
    }
    // 커서가 칸 밖으로 나갔으면 그 줄이 보이도록 메모칸 속만 스크롤한다(페이지 스크롤은 건드리지 않는다)
    const cs = window.getComputedStyle(t);
    let lh = parseFloat(cs.lineHeight);
    if (!isFinite(lh) || lh <= 0) lh = parseFloat(cs.fontSize) * 1.4 || 20;
    const lineIdx = val.slice(0, pos).split("\n").length - 1;
    const caretTop = lineIdx * lh;
    if (caretTop < t.scrollTop) t.scrollTop = Math.max(0, caretTop - lh * 0.5);
    else if (caretTop + lh > t.scrollTop + t.clientHeight) t.scrollTop = caretTop + lh - t.clientHeight + lh * 0.5;
  });

  // 타임라인 편집 팝오버 — Esc 로 닫기
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" && e.key !== "Esc") return;
    if (!tlPopEl || tlPopEl.hidden) return;
    tlClosePop();
  });
  // 막대는 tab 으로 짚을 수 있게 두고, Enter·Space 로 편집 팝오버를 연다(마우스 없이도 자르기·±분).
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
    const t = e.target;
    const el = t && t.closest ? t.closest("[data-act='tl-seg']") : null;
    if (!el || !el.contains(t)) return;
    e.preventDefault();
    const r = el.getBoundingClientRect();
    tlOpenSegPop(+el.getAttribute("data-k"), r.left + r.width / 2, r.top + r.height + 6, null);
  });
  // 팝오버는 화면 고정 좌표라, 스크롤하면 막대와 어긋난다 — 그때는 닫는다.
  window.addEventListener("scroll", function () {
    if (tlPopEl && !tlPopEl.hidden) tlClosePop();
  }, { passive: true });

  // 오리 터치 반응 — .fh-art 는 role="button" 이라 Enter·Space 로도 같은 반응이 나가게 한다.
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
    const t = e.target;
    const el = t && t.closest ? t.closest("[data-act='duck-tap']") : null;
    if (!el || !el.contains(t)) return;
    e.preventDefault();
    duckTap();
  });

  // 오리 미리보기 — Esc 로 현재 모습으로 돌아온다(입력칸·모달 안에서는 건드리지 않는다).
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || fhPrev === null || view !== "study") return;
    const t = e.target, tag = t && t.tagName ? t.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    fhShowPreview(null);
  });

  // 암기카드 단축키 — Space·Enter 뒤집기 / 1~4 난이도 / ←→ 카드 이동
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeSyncModal();
    if (view !== "cards") return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    const tag = t && t.tagName ? t.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    // 버튼에 초점이 있을 때 Space·Enter는 그 버튼만 누른다(칩 토글과 카드 넘김 동시 발동 방지).
    if (tag === "button" && (e.key === " " || e.key === "Enter")) return;
    if (e.key === " " || e.key === "Enter") {
      // 2026-12-28f 결선도 빈칸 퀴즈 앞면에서는 Space·Enter로 실수로 정답이 넘어가지 않게 막는다(정본은 버튼으로).
      const deckNow = cardDeck();
      const ccNow = deckNow.length ? deckNow[Math.max(0, Math.min(cardPos, deckNow.length - 1))] : null;
      if (ccNow && ccNow.diagram === "nftc602" && cardStep < 2) return;
      e.preventDefault(); advanceCard(); return;
    }
    if (e.key === "ArrowRight") { e.preventDefault(); moveCard(1); return; }
    if (e.key === "ArrowLeft") { e.preventDefault(); stepBack(); return; }
    if (e.key === "h" || e.key === "H") { if ($("#cardQHintBtn")) { e.preventDefault(); toggleCardQHint(); } return; }
    if (/^[1-4]$/.test(e.key)) { e.preventDefault(); gradeByKey(+e.key); }
  });

  /* ================= 8. 시작 ================= */

  function initTheme() {
    let saved = lsGet("fx27_ui_theme");
    if (saved !== "dark" && saved !== "light") {
      saved = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    }
    document.documentElement.dataset.theme = saved;
  }

  // 검색·공유 미리보기 설명의 카드 장수를 실제 덱(CARDS.length)으로 맞춰 둔다.
  function syncMetaDescription() {
    const m = document.querySelector('meta[name="description"]');
    if (!m) return;
    const c = m.getAttribute("content") || "";
    if (c.indexOf("암기카드(문제") < 0) return;
    m.setAttribute("content", c.replace("암기카드(문제", "암기카드 " + CARDS.length + "장(문제"));
  }

  function route() {
    const h = (location.hash || "").replace("#", "");
    show(TITLES[h] ? h : "overview");
  }

  initTheme();
  syncMetaDescription();
  loadAll();
  seed();
  loadAll();
  applyAddedTapes();
  const rebInit = rebalancePiles1212();   // 12-12 몰림이 있으면 앱을 열 때 한 번 나눈다(일반 카드 + 빈칸 퀴즈)
  const reb2wInit = rebalanceTwoWeeks1230();   // 12-30~1-12 2주치 몰림이 있으면 앱을 열 때 한 번 고르게 나눈다
  renderChrome();
  route();
  if (rebInit) toast(rebalanceText(rebInit));
  if (reb2wInit) toast(rebalance2wText(reb2wInit));
  notifyTick();
  setInterval(notifyTick, 60000);
  paintSyncBadge();
  if (sync.token) syncNow();
  paintTimer();
  setInterval(paintTimer, 1000);
  duckBlinkLoop();
  if (DUCK_RM && DUCK_RM.addEventListener) DUCK_RM.addEventListener("change", duckBlinkLoop);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) duckBlinkLoop(); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) paintTimer(); });
  // 앱을 뒤로 보내거나 닫으면 마이크를 끈다(말한 확정분은 그대로 남는다).
  document.addEventListener("visibilitychange", function () { if (document.hidden && recallMic.active) recallMicStop(true, ""); });
  document.addEventListener("visibilitychange", function () { if (document.hidden && outlineMic.active) outlineMicStop(true, ""); });
  document.addEventListener("visibilitychange", function () { if (document.hidden && voiceGrade.active) voiceGradeStop(""); });
  document.addEventListener("visibilitychange", function () { if (document.hidden && kwRecheck.active) kwRecheckStop(""); });
  window.addEventListener("pagehide", function () { if (recallMic.active) recallMicStop(true, ""); if (outlineMic.active) outlineMicStop(true, ""); if (kwRecheck.active) kwRecheckStop(""); });
  window.addEventListener("storage", function (e) {
    if (e.key === TIMER_KEY) { timer = loadTimer(); paintTimer(); }
    else if (e.key === STUDY_KEY) { study = loadStudy(); refreshStudyUI(); }
  });
  // 2026-12-28f 결선도 빈칸 퀴즈 — 화면 폭이 바뀌면(폰 회전·창 크기) 슬롯 글자가 박스 밖으로 나가지 않게 글자 크기를 다시 맞춘다.
  window.addEventListener("resize", function () { if ($("#dqQuiz")) dqFitSlots(); });
  const mback = $("#syncModal");
  if (mback) mback.addEventListener("click", function (e) { if (e.target === mback) closeSyncModal(); });
  // 타임라인 편집 — 막대 끝 핸들 드래그 / 팝오버 바깥 누르면 닫기
  document.addEventListener("pointerdown", function (e) {
    if (tlPopEl && !tlPopEl.hidden && !(e.target.closest && e.target.closest("#tlPop"))) tlClosePop();
    if (e.target && e.target.closest) tlBeginDrag(e);
  });
  window.addEventListener("hashchange", function () {
    const h = (location.hash || "").replace("#", "");
    if (TITLES[h] && h !== view) show(h);
  });
})();
