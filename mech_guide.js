/* 💧 소방기계 Ch01 유체이론 웹 강의 (mech_guide.js) — 읽기 전용 화면 · 2027-01-02b
   교재: 2027 소방시설관리사 BURNING UP 1차 2과목 소방기계 점검실무 — Chapter 01 유체이론
   이론 8~18쪽 + 예상문제 및 기출문제 풀이 19~27쪽(01~30번)을 1타 강사 시점의 4단원 + 부록 A·B로 재구성.
   · 인라인 SVG 4종(3초 분해법 · 모세관 물/수은 · 뉴턴 점성 이동평판 · 절대/게이지/진공 압력 막대)
   · 부록 B 01~30번 정답·풀이는 <details> 접힘 — 기본 화면에는 문제 번호·묻는 핵심·연결 단원만 보인다.
   저장 키 없음(localStorage·Gist 무간섭) · 외부 라이브러리 없음 · 읽기 전용. */
(function () {
  "use strict";

  var VERSION = "20270102b";

  /* ================= 인라인 SVG ① — 단위 → MLT/FLT 3초 분해 흐름도 ================= */
  function svgDecompose() {
    var rows = [
      ["동력 W", "J/s = N·m/s", "(kg·m/s²)·m/s", "ML²T⁻³", "FLT⁻¹"],
      ["압력 P", "Pa = N/m²", "(kg·m/s²)/m²", "ML⁻¹T⁻²", "FL⁻²"],
      ["표면장력 σ", "N/m", "(kg·m/s²)/m", "MT⁻²", "FL⁻¹"],
      ["점성계수 μ", "N·s/m²", "(kg·m/s²)·s/m²", "ML⁻¹T⁻¹", "FL⁻²T"],
      ["비중량 γ", "N/m³", "(kg·m/s²)/m³", "ML⁻²T⁻²", "FL⁻³"]
    ];
    var s = '<svg class="mg-svg mg-svg-decomp" viewBox="0 0 460 446" role="img" aria-label="3초 분해법 흐름도 — 물리량의 단위를 N = kg·m/s² 로 풀어 MLT·FLT 차원을 뽑는 다섯 예: 동력 ML²T⁻³ FLT⁻¹, 압력 ML⁻¹T⁻² FL⁻², 표면장력 MT⁻² FL⁻¹, 점성계수 ML⁻¹T⁻¹ FL⁻²T, 비중량 ML⁻²T⁻² FL⁻³">';
    s += '<text x="12" y="20" font-size="12" font-weight="800" fill="var(--ink)">3초 분해법 — 단위를 N = kg·m/s² 로 풀고 M·L·T 지수만 센다</text>';
    s += '<text x="50" y="46" text-anchor="middle" font-size="10" font-weight="800" fill="var(--muted)">물리량</text>';
    s += '<text x="147" y="46" text-anchor="middle" font-size="10" font-weight="800" fill="var(--muted)">아는 단위로</text>';
    s += '<text x="273" y="46" text-anchor="middle" font-size="10" font-weight="800" fill="var(--muted)">N = kg·m/s² 로 분해</text>';
    s += '<text x="404" y="46" text-anchor="middle" font-size="10" font-weight="800" fill="var(--muted)">차원 MLT / FLT</text>';
    rows.forEach(function (r, i) {
      var y = 58 + i * 64;
      s += '<rect x="8" y="' + y + '" width="84" height="50" rx="9" fill="var(--card)" stroke="var(--line)"/>';
      s += '<text x="50" y="' + (y + 30) + '" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">' + r[0] + '</text>';
      s += '<text x="98" y="' + (y + 30) + '" text-anchor="middle" font-size="11" fill="var(--muted)">→</text>';
      s += '<rect x="104" y="' + y + '" width="86" height="50" rx="9" fill="var(--card)" stroke="var(--line)"/>';
      s += '<text x="147" y="' + (y + 30) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink2)">' + r[1] + '</text>';
      s += '<text x="197" y="' + (y + 30) + '" text-anchor="middle" font-size="11" fill="var(--muted)">→</text>';
      s += '<rect x="204" y="' + y + '" width="138" height="50" rx="9" fill="var(--card)" stroke="var(--line)"/>';
      s += '<text x="273" y="' + (y + 30) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink2)">' + r[2] + '</text>';
      s += '<text x="349" y="' + (y + 30) + '" text-anchor="middle" font-size="11" fill="var(--muted)">→</text>';
      s += '<rect x="356" y="' + y + '" width="96" height="50" rx="9" fill="var(--brand-soft)" stroke="color-mix(in srgb,var(--brand) 30%,var(--line))"/>';
      s += '<text x="404" y="' + (y + 21) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--brand)">' + r[3] + '</text>';
      s += '<text x="404" y="' + (y + 38) + '" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">' + r[4] + '</text>';
    });
    s += '<text x="12" y="396" font-size="10" font-weight="700" fill="var(--ink2)">① 아는 단위로 바꾼다 (J = N·m, Pa = N/m²) → ② N = kg·m/s² 로 푼다</text>';
    s += '<text x="12" y="414" font-size="10" font-weight="700" fill="var(--ink2)">③ kg→M, m→L, s→T 로 바꿔 지수만 센다 · F↔M : 1F = MLT⁻², 1M = FL⁻¹T²</text>';
    s += '<text x="12" y="432" font-size="10" font-weight="700" fill="var(--muted)">FLT계는 F를 그대로: 압력 FL⁻² · 동력 FLT⁻¹ · 표면장력 FL⁻¹ · 점성계수 FL⁻²T · 비중량 FL⁻³</text>';
    s += '</svg>';
    return s;
  }

  /* ================= 인라인 SVG ② — 모세관 (물↑ vs 수은↓) ================= */
  function svgCapillary() {
    var s = '<svg class="mg-svg mg-svg-cap" viewBox="0 0 460 300" role="img" aria-label="모세관 비교 — 왼쪽 물은 부착력이 응집력보다 커서 관 속 액면이 오목해지고 수면보다 위로 올라가고(h>0), 오른쪽 수은은 응집력이 부착력보다 커서 액면이 볼록해지고 수면보다 아래로 내려간다(h<0). 공식 h = 4σcosβ/(γd), 높이는 지름 d에 반비례">';
    /* 왼쪽 — 물 */
    s += '<rect x="6" y="6" width="220" height="288" rx="12" fill="var(--card)" stroke="var(--line)"/>';
    s += '<text x="116" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--blue)">물 — 부착력 &gt; 응집력</text>';
    s += '<text x="116" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink2)">액면 오목(∪) · 수면보다 위로 ↑</text>';
    s += '<text x="116" y="59" text-anchor="middle" font-size="9.5" fill="var(--muted)">유리관</text>';
    s += '<path d="M44 178 L44 262 L188 262 L188 178" fill="none" stroke="var(--ink2)" stroke-width="1.6" stroke-linejoin="round"/>';
    s += '<rect x="45" y="200" width="142" height="61" fill="var(--blue-soft)"/>';
    s += '<line x1="45" y1="200" x2="187" y2="200" stroke="var(--blue)" stroke-width="1.2"/>';
    s += '<rect x="110" y="66" width="12" height="186" rx="1.5" fill="var(--card)" stroke="var(--ink2)" stroke-width="1.5"/>';
    s += '<rect x="112" y="98" width="8" height="104" fill="var(--blue)" opacity="0.38"/>';
    s += '<path d="M112 92 Q116 102 120 92" fill="none" stroke="var(--blue)" stroke-width="1.8"/>';
    s += '<line x1="150" y1="98" x2="150" y2="198" stroke="var(--brand)" stroke-width="1.4"/>';
    s += '<polygon points="150,98 146.5,106 153.5,106" fill="var(--brand)"/>';
    s += '<polygon points="150,198 146.5,190 153.5,190" fill="var(--brand)"/>';
    s += '<text x="156" y="152" font-size="10.5" font-weight="800" fill="var(--brand)">h &gt; 0</text>';
    s += '<text x="116" y="282" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">h = 4σcosβ / (γd)</text>';
    /* 오른쪽 — 수은 */
    s += '<rect x="234" y="6" width="220" height="288" rx="12" fill="var(--card)" stroke="var(--line)"/>';
    s += '<text x="344" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--amber)">수은 — 응집력 &gt; 부착력</text>';
    s += '<text x="344" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink2)">액면 볼록(∩) · 수면보다 아래로 ↓</text>';
    s += '<text x="344" y="59" text-anchor="middle" font-size="9.5" fill="var(--muted)">유리관</text>';
    s += '<path d="M272 178 L272 262 L416 262 L416 178" fill="none" stroke="var(--ink2)" stroke-width="1.6" stroke-linejoin="round"/>';
    s += '<rect x="273" y="200" width="142" height="61" fill="var(--line2)" opacity="0.55"/>';
    s += '<line x1="273" y1="200" x2="415" y2="200" stroke="var(--ink2)" stroke-width="1.2"/>';
    s += '<rect x="338" y="66" width="12" height="186" rx="1.5" fill="var(--card)" stroke="var(--ink2)" stroke-width="1.5"/>';
    s += '<rect x="340" y="224" width="8" height="27" fill="var(--line2)"/>';
    s += '<path d="M340 228 Q344 218 348 228" fill="none" stroke="var(--ink2)" stroke-width="1.8"/>';
    s += '<line x1="378" y1="200" x2="378" y2="224" stroke="var(--brand)" stroke-width="1.4"/>';
    s += '<polygon points="378,224 374.5,216 381.5,216" fill="var(--brand)"/>';
    s += '<text x="384" y="216" font-size="10.5" font-weight="800" fill="var(--brand)">h &lt; 0</text>';
    s += '<text x="344" y="282" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">h = 4σcosβ / (γd)</text>';
    s += '</svg>';
    return s;
  }

  /* ================= 인라인 SVG ③ — 뉴턴 점성 이동평판 속도구배 ================= */
  function svgViscosity() {
    var s = '<svg class="mg-svg mg-svg-visc" viewBox="0 0 460 304" role="img" aria-label="뉴턴 점성 이동평판 — 아래 고정판(속도 0)과 위 이동판(속도 v) 사이 유체의 속도분포는 직선이고, 속도구배 du/dy = v/y, 전단응력 τ = μ × du/dy">';
    /* 유체 */
    s += '<rect x="60" y="70" width="350" height="160" fill="var(--blue-soft)"/>';
    /* 판 */
    s += '<rect x="60" y="54" width="350" height="16" rx="4" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.6"/>';
    s += '<rect x="60" y="230" width="350" height="16" rx="4" fill="var(--card2)" stroke="var(--ink2)" stroke-width="1.6"/>';
    /* 윗판 이동 방향 */
    s += '<text x="60" y="24" font-size="11" font-weight="800" fill="var(--brand)">윗판: 오른쪽으로 속도 v</text>';
    s += '<line x1="300" y1="34" x2="380" y2="34" stroke="var(--brand)" stroke-width="2"/>';
    s += '<polygon points="392,34 378,27 378,41" fill="var(--brand)"/>';
    /* 속도분포 화살표 (직선: 윗판에서 v, 아랫판에서 0) */
    var cols = [90, 240, 330];
    var ys = [80, 122, 164, 206];
    cols.forEach(function (cx) {
      ys.forEach(function (yy) {
        var len = 66 * (230 - yy) / 150;
        s += '<line x1="' + cx + '" y1="' + yy + '" x2="' + (cx + len - 7).toFixed(1) + '" y2="' + yy + '" stroke="var(--blue)" stroke-width="1.6"/>';
        s += '<polygon points="' + (cx + len).toFixed(1) + ',' + yy + ' ' + (cx + len - 8).toFixed(1) + ',' + (yy - 4) + ' ' + (cx + len - 8).toFixed(1) + ',' + (yy + 4) + '" fill="var(--blue)"/>';
      });
    });
    /* 직선 분포 외곽선 */
    s += '<line x1="90" y1="230" x2="156" y2="80" stroke="var(--blue)" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.8"/>';
    /* 유체·속도분포 라벨 */
    s += '<text x="68" y="104" font-size="10.5" font-weight="800" fill="var(--ink2)">유체 (점성 μ)</text>';
    s += '<text x="166" y="84" font-size="10" font-weight="800" fill="var(--blue)">u = v</text>';
    s += '<text x="404" y="223" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--blue)">속도분포 u(y)</text>';
    /* 틈새 y 표시 */
    s += '<line x1="40" y1="70" x2="40" y2="230" stroke="var(--muted)" stroke-width="1.3"/>';
    s += '<polygon points="40,70 36.5,78 43.5,78" fill="var(--muted)"/>';
    s += '<polygon points="40,230 36.5,222 43.5,222" fill="var(--muted)"/>';
    s += '<text x="24" y="146" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink2)">y</text>';
    s += '<text x="24" y="161" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--muted)">틈새</text>';
    /* 아래 설명 */
    s += '<text x="60" y="268" font-size="11" font-weight="800" fill="var(--ink2)">고정판: u = 0</text>';
    s += '<text x="238" y="292" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">τ = μ · du/dy   (직선 분포면 du/dy = v / y)</text>';
    s += '</svg>';
    return s;
  }

  /* ================= 인라인 SVG ④ — 절대압력 vs 게이지압력 vs 진공 막대 ================= */
  function svgPressure() {
    function yp(p) { return 280 - 0.8 * p; }        /* 0 kPa → 280, 300 kPa → 40 */
    var yAtm = yp(101.3).toFixed(1);                  /* 199.0 */
    var s = '<svg class="mg-svg mg-svg-press" viewBox="0 0 460 330" role="img" aria-label="절대압력·게이지압력·진공 막대 그림 — 0은 완전 진공, 101.3 kPa는 대기압. 절대압력은 0부터, 게이지압력은 대기압 위부터 세고, 진공은 대기압 아래에서 0 쪽으로 잰다. 예: 게이지 183 kPa = 절대 284.3 kPa. 절대압력 = 게이지압력 + 대기압">';
    /* 축 */
    s += '<line x1="64" y1="36" x2="64" y2="280" stroke="var(--ink2)" stroke-width="1.4"/>';
    s += '<text x="58" y="26" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--muted)">압력 [kPa]</text>';
    [[0, "0"], [101.3, "101.3"], [200, "200"], [300, "300"]].forEach(function (t) {
      var yy = yp(t[0]);
      s += '<line x1="58" y1="' + yy.toFixed(1) + '" x2="64" y2="' + yy.toFixed(1) + '" stroke="var(--ink2)" stroke-width="1.2"/>';
      s += '<text x="54" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end" font-size="9.5" fill="var(--muted)">' + t[1] + '</text>';
    });
    /* 대기압 기준선 */
    s += '<line x1="64" y1="' + yAtm + '" x2="452" y2="' + yAtm + '" stroke="var(--brand)" stroke-width="1.3" stroke-dasharray="5 4"/>';
    s += '<text x="452" y="193" text-anchor="end" font-size="10" font-weight="800" fill="var(--brand)">대기압 101.3 kPa</text>';
    /* ① 절대압력 284.3 kPa (0 → 284.3) */
    s += '<rect x="96" y="' + yAtm + '" width="56" height="81" fill="var(--line2)"/>';
    s += '<rect x="96" y="53" width="56" height="146" fill="var(--blue)"/>';
    s += '<text x="124" y="116" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--card)">절대압력</text>';
    s += '<text x="124" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="var(--card)">284.3 kPa</text>';
    /* ② 게이지압력 183 kPa (101.3 → 284.3) */
    s += '<rect x="210" y="' + yAtm + '" width="56" height="81" fill="none" stroke="var(--line2)" stroke-width="1.2" stroke-dasharray="3 3"/>';
    s += '<rect x="210" y="53" width="56" height="146" fill="var(--brand)"/>';
    s += '<text x="238" y="116" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--card)">게이지</text>';
    s += '<text x="238" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="var(--card)">183 kPa</text>';
    /* ③ 진공 (절대 40 kPa → 진공도 61.3 kPa) */
    s += '<rect x="320" y="248" width="56" height="32" fill="var(--line2)"/>';
    s += '<rect x="320" y="' + yAtm + '" width="56" height="49" fill="var(--amber)"/>';
    s += '<text x="348" y="218" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--card)">진공도</text>';
    s += '<text x="348" y="232" text-anchor="middle" font-size="10" font-weight="800" fill="var(--card)">61.3 kPa</text>';
    s += '<text x="348" y="267" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ink2)">40 kPa</text>';
    /* 캡션 */
    s += '<text x="124" y="298" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">① 절대압력</text>';
    s += '<text x="238" y="298" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">② 게이지압력</text>';
    s += '<text x="348" y="298" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">③ 진공 (절대 40)</text>';
    /* 공식 */
    s += '<text x="230" y="318" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">절대압력 = 게이지압력 + 대기압(101.3 kPa) · 진공도 = 대기압 − 절대압력</text>';
    s += '</svg>';
    return s;
  }

  /* ================= 부록 B — 01~30번 문제 데이터 ================= */
  var Q = [
    { n: "01", u: "u1", unit: "단원 1", topic: "유체에 해당하는 것을 모두 고른 것 (ㄱ 고체 · ㄴ 액체 · ㄷ 기체)", key: "유체 = 액체 + 기체 · 전단응력이 작용하면 계속 변형되는 물질", ans: "③ ㄴ, ㄷ",
      sol: ["전단응력이 작용하면 계속 변형(흐름)되는 물질이 유체입니다.",
            "액체(ㄴ)와 기체(ㄷ)는 유체, 고체(ㄱ)는 전단응력이 작용해도 변형 후 평형에 이르므로 제외합니다."],
      trap: "보기 ④ 'ㄱ, ㄴ, ㄷ' — '유체'라는 이름 때문에 고체까지 넣기 쉽습니다." },

    { n: "02", u: "u1", unit: "단원 1", topic: "일률(시간당 에너지)의 차원 (M·L·T)", key: "W = J/s = N·m/s → ML²T⁻³", ans: "④ ML²T⁻³",
      sol: ["동력(일률) W = J/s = N·m/s", "= (kg·m/s²)·m/s = kg·m²/s³", "→ ML²T⁻³"],
      trap: "③ ML²T⁻²는 '일(에너지)'의 차원입니다. 여기에 시간 T⁻¹을 한 번 더 붙인 ML²T⁻³가 일률." },

    { n: "03", u: "u1", unit: "단원 1", topic: "주요 물리량과 차원의 짝 (표면장력 · 점성계수 · 단위중량 · 에너지)", key: "표면장력 FL⁻¹ · 점성계수 ML⁻¹T⁻¹ · 단위중량 FL⁻³ · 에너지 FL", ans: "④ 에너지 : [FL]",
      sol: ["① 표면장력 σ = N/m = FL⁻¹ — 보기의 FL⁻²는 압력 차원.",
            "② 점성계수 N·s/m² = kg/(m·s) = ML⁻¹T⁻¹ — 보기의 L²T⁻¹는 동점성계수.",
            "③ 단위중량(비중량) γ = N/m³ = FL⁻³ = ML⁻²T⁻² — 보기의 FL⁻⁴T²는 밀도.",
            "④ 에너지 = 힘 × 거리 = FL — 옳습니다."],
      trap: "FL⁻⁴T²(밀도)와 FL⁻³(비중량), ML⁻¹T⁻¹(점성계수)와 L²T⁻¹(동점성계수) — 이 두 쌍을 바꿔치기합니다." },

    { n: "04", u: "u1", unit: "단원 1·3", topic: "물의 특성 식과 차원 (μ · ν · ρ · γ · g)", key: "μ = ρν · γ = ρg", ans: "① μ = ρ×ν [ML⁻¹T⁻¹]",
      sol: ["① μ = ρν: kg/m³ × m²/s = kg/(m·s) = ML⁻¹T⁻¹ → 식·차원 모두 맞음.",
            "② γ = ρg: kg/m³ × m/s² = kg/(m²s²) = ML⁻²T⁻² — 보기의 ML⁻²T⁻¹은 틀림.",
            "③ ρ = ν×μ: 맞는 식은 ρ = μ/ν = ν⁻¹μ입니다. 차원만 보면 ML⁻³처럼 보이지만 식 자체가 틀렸습니다(교재 해설도 ν⁻¹×μ로 표기).",
            "④ γ = ρg의 차원은 ML⁻²T⁻² — 보기의 ML⁻³T⁻¹은 틀림."],
      trap: "보기 ③은 본문(19쪽) 'ν×μ', 해설(20쪽) 'ν⁻¹×μ'로 표기가 다릅니다. 맞는 식은 ρ = ν⁻¹μ. (부록 A ⑤)" },

    { n: "05", u: "u1", unit: "단원 1", topic: "관성력과 점성력의 비를 나타내는 무차원수", key: "무차원수 6개 — 분모가 점성력이면 레이놀즈수", ans: "④ 레이놀즈(Reynolds)수",
      sol: ["레이놀즈수 = 관성력/점성력.",
            "웨버수 = 관성력/표면장력, 프라우드수 = 관성력/중력, 오일러수 = 압력력(압력차)/관성력."],
      trap: "교재 해설 표의 오일러수 '압축력/관성력'은 오타 — 압력력(압력차)/관성력. (부록 A ①)" },

    { n: "06", u: "u1", unit: "단원 1", topic: "프라우드(Froude)수의 물리적 의미", key: "프라우드수 = 관성력/중력", ans: "② 관성력/중력",
      sol: ["관성력/중력 = 프라우드수.",
            "① 관성력/탄성력 = 마하수, ③ 압축력(→압력력)/관성력 = 오일러수, ④ 관성력/점성력 = 레이놀즈수."],
      trap: "③은 오일러수를 교재 표기('압축력/관성력') 그대로 만든 함정 — 압축력이 아니라 압력력(압력차)." },

    { n: "07", u: "u2", unit: "단원 2", topic: "단위질량당 체적을 나타내는 용어", key: "비체적 Vs = V/m = 1/ρ [m³/kg]", ans: "③ 비체적",
      sol: ["단위질량(1 kg)당 체적 = 비체적 [m³/kg].",
            "Vs = V/m = 1/ρ. 물이면 1/1000 = 0.001 m³/kg."],
      trap: "밀도와 비체적은 역수 관계(ρ = 1/Vs). 비중·비중량은 '무게' 쪽 용어." },

    { n: "08", u: "u2", unit: "단원 2", topic: "비중병 문제 — 액체의 비중량 [N/m³]", key: "γ = (W충만 − W빈병) / V · 0.5 L = 0.5×10⁻³ m³", ans: "③ 12,000 N/m³",
      sol: ["① 액체만의 무게: 8 − 2 = 6 N", "② 부피 환산: 0.5 L = 0.5×10⁻³ m³", "③ γ = W/V = 6 / (0.5×10⁻³) = 12,000 N/m³"],
      trap: "0.5 L를 0.5 m³로 넣으면 12 N/m³ — 반드시 ×10⁻³." },

    { n: "09", u: "u3", unit: "단원 3", topic: "유체의 점성에 관한 설명 — 옳지 않은 것", key: "점성계수 μ [N·s/m²] vs 동점성계수 ν [m²/s]", ans: "③ 점성계수와 동점성계수의 단위는 같다 (✗)",
      sol: ["① ν = μ/ρ [m²/s] → MLT 차원 L²T⁻¹ ✓", "② ν = μ/ρ ✓",
            "③ μ는 N·s/m²(Pa·s), ν는 m²/s — 단위가 다릅니다 ✗", "④ 점성 = 전단응력에 저항하는 정도 ✓"],
      trap: "'동점성계수'라는 이름 때문에 단위까지 같다고 생각하기 쉽습니다." },

    { n: "10", u: "u3", unit: "단원 3", topic: "뉴턴의 점성법칙과 관계가 없는 것", key: "τ = μ·du/dy — 점성계수 · 속도기울기 · 전단응력", ans: "④ 압력",
      sol: ["τ = μ·(du/dy)에 나오는 것: 전단응력 τ, 점성계수 μ, 속도기울기(속도구배) du/dy.",
            "압력은 뉴턴 점성법칙 식에 없습니다."] },

    { n: "11", u: "u3", unit: "단원 3", topic: "평행한 두 판 사이의 전단응력 [N/m²]", key: "τ = μ·du/dy · 간격 5 cm = 0.05 m", ans: "① 0.05",
      sol: ["du/dy = 2.5 / 0.05 = 50 s⁻¹", "τ = μ·du/dy = 0.001 × 50 = 0.05 N/m²"],
      trap: "5 cm를 그대로 5로 넣으면 0.0005 — SI는 m로 통일." },

    { n: "12", u: "u3", unit: "단원 3", topic: "동점성계수·비중으로 점성계수 μ [N·s/m²] 구하기", key: "μ = ρν = S·(γw/g)·ν", ans: "① 2.2",
      sol: ["ρ = S·ρw = S·(γw/g) = 1.1 × 9800/9.8 = 1100 kg/m³", "μ = ρν = 1100 × 0.002 = 2.2 N·s/m²"],
      trap: "γw = 9.8 kN/m³ = 9800 N/m³로 바꿔 넣어야 합니다." },

    { n: "13", u: "u3", unit: "단원 3", topic: "0.8 Poise · 비중 1.1 → 동점성계수 [Stokes]", key: "1 poise = 0.1 Pa·s · ν = μ/ρ · 1 stokes = 1 cm²/s", ans: "② 0.727",
      sol: ["0.8 poise = 0.08 kg/(m·s)", "ρ = 1.1 × 1000 = 1100 kg/m³", "ν = μ/ρ = 0.08/1100 = 0.727×10⁻⁴ m²/s",
            "= 0.727 cm²/s = 0.727 stokes (1 stokes = 1 cm²/s)"],
      trap: "poise→Pa·s에서 ×0.1을 빠뜨리면 7.27(보기 ④)이 나옵니다." },

    { n: "14", u: "u3", unit: "단원 3", topic: "점성계수 및 동점성계수 설명 — 옳지 않은 것", key: "액체 온도↑ μ↓ · 기체 온도↑ μ↑ · ν = μ/ρ", ans: "③ 동점성계수는 점성계수를 유속으로 나눈 값이다 (✗)",
      sol: ["① 액체: 온도 상승 → 점성계수 감소 ✓", "② 기체: 온도 상승 → 점성계수 증가 ✓",
            "③ 동점성계수 = 점성계수 ÷ 밀도 (유속 ✗)", "④ μ = τ/(du/dy) — 전단응력과 속도경사 사이의 비례상수 ✓"] },

    { n: "15", u: "u3", unit: "단원 3", topic: "평행한 유리판 사이 모세관 상승 높이 [cm]", key: "h = 2σcosβ/(γt) — 평판은 2, 원형관은 4", ans: "① 0.3",
      sol: ["h = 2 × (7.5×10⁻²) × cos0° / (9800 × 0.005)", "= 0.15 / 49 = 3.06×10⁻³ m = 0.31 cm"],
      trap: "원형관 공식 4σ를 쓰면 두 배가 됩니다 — 평판은 2σ. 5 mm = 0.005 m, 답은 cm." },

    { n: "16", u: "u3", unit: "단원 3", topic: "원형 유리관 모세관 상승 높이 설명 — 옳은 것", key: "h = 4σcosβ/(γd) — 지름·비중량에 반비례, 표면장력에 비례", ans: "① 유리관의 지름에 반비례한다",
      sol: ["h = 4σcosβ/(γd)에서 h ∝ 1/d ✓",
            "② 물의 밀도(γ=ρg)는 분모 → 반비례 (✗ 비례)", "③ 중력가속도 g도 분모 → 반비례 (✗)",
            "④ 표면장력 σ는 분자 → 비례 (✗ 반비례)"] },

    { n: "17", u: "u3", unit: "단원 3", topic: "대기압 Pa를 고려한 모세관 상승 높이 공식", key: "대기압 수두 = Pa/γ [m] → h = 4σcosθ/(γd) − Pa/γ", ans: "① 4σcosθ/(γd) − Pa/γ",
      sol: ["액면 상승 높이: 4σcosθ/(γd)", "대기압이 누르는 몫(대기압 수두): Pa/γ",
            "→ 액체의 상승 높이 = 4σcosθ/(γd) − Pa/γ",
            "단위 확인: Pa[N/m²] ÷ γ[N/m³] = m — Pa/γ만 높이 단위가 됩니다."],
      trap: "②는 Pa 단위 그대로 빼서 차원 불일치, ④의 4Pa/γ는 4가 붙어서 틀림." },

    { n: "18", u: "u3", unit: "단원 3", topic: "지름비 1 : 2인 두 모세관의 물 상승 높이 비", key: "h ∝ 1/d", ans: "③ 2 : 1",
      sol: ["h₁ : h₂ = 1/d₁ : 1/d₂ = 1/1 : 1/2 = 1 : 0.5 = 2 : 1", "지름이 가는 쪽이 2배 높이 올라갑니다."] },

    { n: "19", u: "u3", unit: "단원 3", topic: "체적탄성계수 K = 2×10⁹ Pa, 물 체적 3% 감소 → 가한 압력 [MPa]", key: "ΔP = −K·(ΔV/V)", ans: "④ 60 MPa",
      sol: ["ΔV/V = −3/100 = −0.03", "ΔP = −K·ΔV/V = −2×10⁹ × (−0.03) = 6×10⁷ Pa", "= 60 MPa"],
      trap: "3%를 0.03이 아닌 3으로 넣으면 6×10⁹, Pa→MPa(÷10⁶)를 잊지 않기." },

    { n: "20", u: "u3", unit: "단원 3", topic: "물의 압축률 β = 5×10⁻¹⁰ m²/N, 체적 5% 감소 → 가한 압력 [kPa]", key: "ΔP = −(ΔV/V)/β", ans: "④ 10⁵ kPa",
      sol: ["ΔV/V = −5/100 = −0.05", "ΔP = −(−0.05) / (5×10⁻¹⁰) = 1×10⁸ Pa", "= 1×10⁵ kPa"],
      trap: "10⁸ Pa = 10⁵ kPa = 100 MPa. kPa로 바꿀 때 ÷1,000." },

    { n: "21", u: "u3", unit: "단원 3·4", topic: "지상의 유체에 관한 설명 — 옳지 않은 것 (연속체 · 포화압력 · 위치에너지 · 기체상수)", key: "이상기체 음속 = 절대온도의 함수(압력 ✗) · R = 일반기체상수", ans: "④ 기체상수 R은 특정한 이상기체에 대하여 정해져 있으며 이상기체에서의 음속은 압력의 함수이다 (✗)",
      sol: ["① 연속체: 원자적 본질을 무시하고 구멍 없는 이어진 유체로 보는 가정 ✓",
            "② 포화압력: 주어진 온도에서 순수 물질이 상변화하는 압력 ✓",
            "③ 위치에너지: 중력장에서 높이(고도) 때문에 시스템이 갖는 에너지 ✓",
            "④ R은 일반기체상수 — 모든 이상기체에 공통. 기체 음속은 √(kRT)로 절대온도 T만의 함수(압력 무관) ✗"] },

    { n: "22", u: "u3", unit: "단원 3", topic: "c₂/c₁ = 1.05, T₂ = T₁ + 20 K일 때 T₁은?", key: "c₂/c₁ = √(T₂/T₁) → T₂/T₁ = (c₂/c₁)²", ans: "② 195 K",
      sol: ["1.05 = √((T₁+20)/T₁)", "양변 제곱: 1.1025 = (T₁+20)/T₁ = 1 + 20/T₁", "20/T₁ = 0.1025 → T₁ = 20/0.1025 ≈ 195 K"],
      trap: "20 K 차이는 ℃로도 20℃ 차이 — T₁+20만 쓰면 됩니다. 양변 제곱을 빼먹으면 211 부근의 오답." },

    { n: "23", u: "u4", unit: "단원 4", topic: "이상기체의 운동에 대한 설명 — 옳은 것", key: "이상기체 가설 5줄 (부피 무시 · 무질서 · 인력·반발력 무시 · 완전 탄성 · 평균 운동에너지 ∝ T)", ans: "④ 분자 자신의 체적은 거의 무시할 수 있다",
      sol: ["가설: 분자 부피 무시(④ ✓), 무질서한 운동, 상호 인력·반발력 무시, 완전 탄성 충돌, 평균 운동에너지 ∝ 절대온도.",
            "① 인력 항상 ✗ ② 척력 항상 ✗ ③ 충돌 때 에너지 손실 ✗(완전 탄성)."] },

    { n: "24", u: "u4", unit: "단원 4", topic: "이상기체의 부피 변화와 관련된 것", key: "아보가드로 = 0℃ · 1기압 · 1 mol = 22.4 L", ans: "② 아보가드로의 법칙",
      sol: ["아보가드로의 법칙: 같은 온도·압력에서 같은 부피의 모든 기체는 같은 수의 분자(1 mol = 22.4 L).",
            "① 아르키메데스 = 부력, ③ 베르누이 = 유속·압력·에너지, ④ 하젠-윌리엄스 = 배관 손실수두."] },

    { n: "25", u: "u4", unit: "단원 4", topic: "아보가드로의 법칙에 관한 설명 — 옳은 것", key: "아보가드로: 0℃, 1기압, 모든 기체 1 mol = 22.4 L (6.022×10²³개)", ans: "② 0℃, 1기압에서 모든 기체 1 mol의 부피는 22.4 L이다",
      sol: ["① 온도 일정 P·V 반비례 = 보일의 법칙", "② 아보가드로의 법칙 ✓", "③ 압력 일정 V ∝ T = 샤를의 법칙", "④ 밀폐 용기 압력 전달 = 파스칼의 원리"],
      trap: "①③④ 모두 맞는 물리 법칙이라 그럴듯합니다 — '아보가드로'라는 이름에 맞는 것은 ②뿐." },

    { n: "26", u: "u4", unit: "단원 4", topic: "타이어 20℃→80℃ (부피 일정), 게이지 0.183 MPa, 대기압 101.3 kPa → 압력 상승 [kPa]", key: "절대압력 = 게이지 + 대기압 · 등적 P/T=일정 · ΔP = P₂ − P₁", ans: "② 58 kPa",
      sol: ["① 절대압: P₁ = 183 + 101.3 = 284.3 kPa", "② 등적 → P₂ = P₁ × T₂/T₁ = 284.3 × (273+80)/(273+20) = 342.5 kPa",
            "③ ΔP = 342.5 − 284.3 = 58.2 kPa"],
      trap: "보기 ① 37은 101.3을 안 더하고 게이지압으로만 계산했거나 +273을 빠뜨린 값. ③ 286·④ 345는 최종 절대압 쪽 — 묻는 것은 '상승량'." },

    { n: "27", u: "u4", unit: "단원 4", topic: "이상기체 상태방정식에서 기체상수 R의 근삿값이 아닌 것", key: "8.314 J/mol·K = 8,314 J/kmol·K = 0.082 L·atm/mol·K = 82 cm³·atm/mol·K = 8.2×10⁻⁵ m³·atm/mol·K", ans: "④ 8.2×10⁻³ m³·atm/mol·K",
      sol: ["① 8,314 J/kmol·K ÷ 1,000 = 8.31 J/mol·K ✓", "② 0.082 atm·L/mol·K × 1,000 cm³/L = 82 cm³·atm/mol·K ✓",
            "③ 0.082 atm·L = 0.082 L·atm/mol·K ✓", "④ 0.082 ÷ 1,000 L/m³ = 8.2×10⁻⁵ m³·atm/mol·K — 보기는 100배 큰 8.2×10⁻³ ✗"],
      trap: "m³로 바꾸면 값이 작아져야(10⁻⁵) 하는데 지수 −3을 보고 지나치기 쉽습니다." },

    { n: "28", u: "u4", unit: "단원 4", topic: "8×8×3 m 실내(25℃, 절대압 100 kPa) 공기 질량 [kg] (R'=0.287 kPa·m³/kg·K)", key: "W = PV/(R'T) · T = 273 + 25 K", ans: "② 224.49 kg",
      sol: ["V = 8×8×3 = 192 m³, T = 25+273 = 298 K", "W = PV/(R'T) = (100 × 192) / (0.287 × 298)", "= 19,200 / 85.526 = 224.49 kg"],
      trap: "R'=0.287 kPa·m³/kg·K는 kPa 기준 — P를 Pa(100,000)로 쓰면 값이 100배." },

    { n: "29", u: "u4", unit: "단원 4", topic: "30℃, 절대압 6,000 kPa 공기의 비중량 [N/m³] (R=286.8 J/kg·K, g=9.8)", key: "ρ = P/(R'T) · γ = ρg · 286.8 J/kg·K = 0.2868 kPa·m³/kg·K", ans: "② 676 N/m³",
      sol: ["T = 30+273 = 303 K, R' = 286.8 J/kg·K = 0.2868 kPa·m³/kg·K", "ρ = P/(R'T) = 6000 / (0.2868 × 303) = 69.0445 kg/m³",
            "γ = ρg = 69.0445 × 9.8 = 676.6 N/m³"],
      trap: "R'를 286.8 그대로 두고 P를 kPa로 쓰면 1,000배 작은 ρ. 6,000 kPa는 이미 절대압 — 대기압을 더하지 않기." },

    { n: "30", u: "u4", unit: "단원 4", topic: "V=0.1 m³, R'=0.4615 kJ/kg·K, 1 kg, 2 MPa, 250℃ → 압축계수 Z", key: "Z = PV/(W·R'T) · T = 273 + 250 · kJ = kPa·m³", ans: "② 0.828",
      sol: ["P = 2 MPa = 2000 kPa, T = 273+250 = 523 K", "Z = PV/(W·R'T) = (2000 × 0.1) / (1 × 0.4615 × 523)", "= 200 / 241.36 = 0.8286"],
      trap: "R'가 kJ 단위라 P를 kPa로 맞춰야 합니다(2 MPa = 2000 kPa). 250℃를 K로 바꾸지 않으면 2.7." }
  ];

  /* ================= 렌더 ================= */
  function buildHtml() {
    var h = '';

    /* ---- 히어로 ---- */
    h += '<div class="mg-wrap">';
    h += '<section class="mg-hero" aria-label="소방기계 Ch01 유체이론 웹 강의">';
    h += '<div class="mg-hero-top"><div class="mg-hero-l">';
    h += '<div class="mg-kicker">💧 소방기계 점검실무 · CHAPTER 01 유체이론 · BURNING UP 1차 2과목</div>';
    h += '<h2 class="mg-hero-h">유체이론 — 처음 배우는 사람도 <b>01~30번</b>을 스스로 풀게 만드는 강의</h2>';
    h += '<p class="mg-hero-note">교재 이론 8~18쪽 + 예상·기출 30문제(19~27쪽)를 4단원으로 다시 썼습니다. 비유로 먼저 이해하고, <b>시험지에 어떻게 나오는지</b>까지 붙였습니다. 부록 B 정답은 접혀 있습니다 — 먼저 스스로 풀고 열어 보세요.</p>';
    h += '</div></div>';

    /* 단원 칩 + 부록 칩 (이동) */
    h += '<div class="mg-nav" aria-label="단원 바로가기">';
    h += '<button type="button" class="mg-chip" data-act="mg-jump" data-to="mg-u1"><b>단원 1</b>단위·중량·차원·무차원수 <i>01~06</i></button>';
    h += '<button type="button" class="mg-chip" data-act="mg-jump" data-to="mg-u2"><b>단원 2</b>밀도·비체적·비중량·비중 <i>07~08</i></button>';
    h += '<button type="button" class="mg-chip" data-act="mg-jump" data-to="mg-u3"><b>단원 3</b>체적탄성·음속·모세관·점성 <i>09~22</i></button>';
    h += '<button type="button" class="mg-chip" data-act="mg-jump" data-to="mg-u4"><b>단원 4</b>이상기체·기체상수·상태변화 <i>23~30</i></button>';
    h += '<button type="button" class="mg-chip alt" data-act="mg-jump" data-to="mg-apA"><b>부록 A</b>교재 오타·함정 5곳</button>';
    h += '<button type="button" class="mg-chip alt" data-act="mg-jump" data-to="mg-apB"><b>부록 B</b>01~30번 해법 연결표</button>';
    h += '</div>';

    /* 통계 타일 */
    h += '<div class="mg-stats">';
    h += '<div class="mg-stat"><span>단원</span><b>4</b><i>8~18쪽 이론 전부</i></div>';
    h += '<div class="mg-stat"><span>문제</span><b>30</b><i>19~27쪽 01~30번</i></div>';
    h += '<div class="mg-stat"><span>인라인 그림</span><b>4</b><i>분해·모세관·점성·압력</i></div>';
    h += '<div class="mg-stat warn"><span>교재 오타·함정</span><b>5</b><i>부록 A에 정리</i></div>';
    h += '</div>';

    /* 사용법 + 전체 접기 */
    h += '<div class="mg-ctrl">';
    h += '<button type="button" class="mg-btn" data-act="mg-all" data-open="1">▾ 모두 펼치기</button>';
    h += '<button type="button" class="mg-btn" data-act="mg-all" data-open="0">▴ 모두 접기</button>';
    h += '<span class="mg-hint">단원 제목줄을 눌러도 접기·펼치기 · 부록 B 정답은 <b>정답·풀이 보기</b>를 눌러야 열립니다</span>';
    h += '</div>';
    h += '</section>';

    /* ==================== 단원 1 ==================== */
    h += '<section class="mg-unit" id="mg-u1" data-uid="u1" data-tone="a">';
    h += '<button type="button" class="mg-uhead" data-act="mg-toggle" aria-expanded="true" aria-controls="mg-u1-body">';
    h += '<span class="mg-uno">단원 1</span><span class="mg-utit">단위 · 중량 · 차원 · 무차원수</span><span class="mg-usub">8~11쪽 → 문제 01~06번</span><span class="mg-chev" aria-hidden="true">▾</span>';
    h += '</button>';
    h += '<div class="mg-ubody" id="mg-u1-body">';
    h += '<p class="mg-lead">유체가 뭔지 → 질량과 무게가 어떻게 다른지 → 모르는 공식의 차원을 3초 만에 뽑는 법 → 무차원수 6개. 이 단원만 잡으면 01~06번은 그대로 풀립니다.</p>';

    /* 1-1 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>1</i>유체란 — 전단응력을 주면 계속 흐르는 것</h3>';
    h += '<p class="mg-p">교재 8쪽. <b>유체(fluid)</b>는 액체와 기체를 아우르는 말입니다. 고체와 갈리는 기준은 딱 하나 — <b>전단응력(면에 나란한 방향으로 비트는 힘)을 주었을 때 계속 변형되는가?</b>입니다.</p>';
    h += '<div class="mg-analogy"><b>🧱 비유</b> 책상 위 벽돌(고체)을 손바닥으로 옆으로 밀면 조금 밀리다 멈춥니다. 하지만 물(유체)을 옆으로 밀면 그 방향으로 끊임없이 흐릅니다. 그래서 <b>정지해 있는 유체에는 전단응력이 0</b>입니다.</div>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:22%">구분</th><th style="width:39%">액체</th><th style="width:39%">기체</th></tr>';
    h += '<tr><td><b>체적·모양</b></td><td>체적 일정, 자유표면 있음</td><td>용기의 모양·체적에 따라 변함</td></tr>';
    h += '<tr><td><b>압축성</b></td><td>비압축성(눌러도 거의 안 줄어듦)</td><td>압축성(쉽게 줄어듦)</td></tr>';
    h += '<tr><td><b>예</b></td><td>물, 기름, 수은</td><td>공기, 증기</td></tr>';
    h += '</table></div>';
    h += '<div class="mg-callout tip"><b>📝 시험지엔 이렇게 나옵니다</b><p>"다음 중 유체에 해당하는 것을 모두 고른 것은? (ㄱ. 고체 ㄴ. 액체 ㄷ. 기체)" → 답은 <b>ㄴ, ㄷ</b>(01번). 고체는 어떤 보기에도 끼워 넣지 마세요.</p></div>';
    h += '<p class="mg-p">전단응력 <b>τ</b>의 단위는 [N/m²](= Pa)입니다. 층마다 속도가 다른 정도를 <b>속도구배 du/dy</b>라 하고, 전단응력은 보통 이 속도구배에 비례합니다: <b>τ = μ·du/dy</b>. 이 비례상수 μ가 점성계수입니다. 이 비례가 깨지는 유체(혈액·페인트처럼 움직임에 따라 끈끈함이 확 달라지는 것)가 비뉴턴유체, 물·공기는 뉴턴유체입니다.</p>';
    h += '</div>';

    /* 1-2 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>2</i>질량(kg) vs 중량·힘(N · kgf) — 9.8을 곱하는 순간</h3>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:22%">구분</th><th style="width:39%">질량 (m)</th><th style="width:39%">중량 = 힘 (W)</th></tr>';
    h += '<tr><td><b>뜻</b></td><td>물질이 가진 양 — 어디서나 그대로</td><td>중력이 잡아당기는 힘 — 장소에 따라 변함</td></tr>';
    h += '<tr><td><b>단위</b></td><td>kg (g)</td><td>N, kgf (dyne, gf)</td></tr>';
    h += '<tr><td><b>관계</b></td><td>—</td><td><b>W = m × g</b> (g = 9.8 m/s²)</td></tr>';
    h += '</table></div>';
    h += '<div class="mg-fx"><div class="mg-fx-l">질량 → 중량 (핵심 3줄)</div><div class="mg-fx-e">W = m·g &nbsp;·&nbsp; 1 kgf = 1 kg × 9.8 m/s² = 9.8 N &nbsp;·&nbsp; 1 N = 10⁵ dyne</div></div>';
    h += '<div class="mg-analogy"><b>⚖️ 비유</b> 몸무게 70 kg인 사람이 달에 가면 <b>질량은 70 kg 그대로</b>지만 체중계가 재는 <b>무게(중량)는 1/6</b>입니다. 식에 N·kgf가 보이면 이미 힘(중량)이므로 9.8이 붙은 쪽입니다.</div>';
    h += '<div class="mg-callout trap"><b>⚠️ 여기서 많이 낚입니다</b><p><b>1 N = 10⁵ dyne</b>을 정확히 외워 두세요. dyne은 CGS <b>절대단위</b>의 힘 단위(g·cm/s²), gf는 CGS <b>중력단위</b>의 힘 단위입니다 — 이 둘을 섞어 놓은 보기가 단골입니다. (부록 A ④)</p></div>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:25%">단위계</th><th style="width:19%">길이</th><th style="width:18%">기준</th><th style="width:19%">힘</th><th style="width:19%">힘 단위</th></tr>';
    h += '<tr><td><b>절대단위 MKS</b></td><td>m</td><td>질량 kg</td><td>유도</td><td>N = kg·m/s²</td></tr>';
    h += '<tr><td><b>절대단위 CGS</b></td><td>cm</td><td>질량 g</td><td>유도</td><td>dyne = g·cm/s²</td></tr>';
    h += '<tr><td><b>중력단위 MKS</b></td><td>m</td><td>힘 kgf</td><td>기본</td><td>1 kgf = 9.8 N</td></tr>';
    h += '<tr><td><b>중력단위 CGS</b></td><td>cm</td><td>힘 gf</td><td>기본</td><td>1 gf = 980 dyne</td></tr>';
    h += '</table></div>';
    h += '<p class="mg-p">시간 단위 s는 네 계통 모두 같습니다. 기본단위 세 개(길이·시간 + <b>질량</b> 또는 <b>힘</b>)만 잡고 나머지는 유도단위로 만들어 씁니다.</p>';
    h += '</div>';

    /* 1-3 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>3</i>차원 — MLT계 vs FLT계, 3초 분해법</h3>';
    h += '<p class="mg-p"><b>차원</b>은 "이 물리량이 질량·길이·시간(또는 힘·길이·시간)으로 어떻게 조립됐나"를 기호로 적은 것입니다. <b>MLT계</b>는 질량 M · 길이 L · 시간 T, <b>FLT계</b>는 힘 F · 길이 L · 시간 T를 기본으로 합니다. 둘 사이의 환산은 뉴턴 제2법칙 하나면 끝:</p>';
    h += '<div class="mg-fx"><div class="mg-fx-l">MLT ↔ FLT 환산의 유일한 열쇠</div><div class="mg-fx-e">F = m·a = M·L·T⁻² &nbsp;↔&nbsp; M = F·L⁻¹·T²</div></div>';
    h += '<div class="mg-callout key"><b>🔑 3초 분해법</b><p>① 기호를 아는 단위로 바꾼다 (J = N·m, W = J/s, Pa = N/m²)<br>② N은 kg·m/s²로 푼다<br>③ kg→M, m→L, s→T로 글자만 바꾸고 지수를 센다.<br>FLT계를 물으면 F를 그대로 두고 에너지 FL · 압력 FL⁻² · 동력 FLT⁻¹ 모양으로 정리합니다.</p></div>';
    h += '<div class="mg-svgcard">' + svgDecompose() + '<p class="mg-svgcap">그림 ①. 어려운 공식도 단위만 알면 3초 만에 차원이 나옵니다. 오른쪽 아래 회색 글씨가 FLT계 차원.</p></div>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:27%">물리량</th><th style="width:21%">단위</th><th style="width:26%">MLT계</th><th style="width:26%">FLT계</th></tr>';
    h += '<tr><td>힘</td><td>N</td><td>MLT⁻²</td><td>F</td></tr>';
    h += '<tr><td>에너지·일</td><td>J = N·m</td><td>ML²T⁻²</td><td>FL</td></tr>';
    h += '<tr><td>동력(일률)</td><td>W = J/s</td><td>ML²T⁻³</td><td>FLT⁻¹</td></tr>';
    h += '<tr><td>압력</td><td>Pa = N/m²</td><td>ML⁻¹T⁻²</td><td>FL⁻²</td></tr>';
    h += '<tr><td>표면장력</td><td>N/m</td><td>MT⁻²</td><td>FL⁻¹</td></tr>';
    h += '<tr><td>점성계수</td><td>N·s/m²</td><td>ML⁻¹T⁻¹</td><td>FL⁻²T</td></tr>';
    h += '<tr><td>동점성계수</td><td>m²/s</td><td>L²T⁻¹</td><td>L²T⁻¹</td></tr>';
    h += '<tr><td>밀도</td><td>kg/m³</td><td>ML⁻³</td><td>FL⁻⁴T²</td></tr>';
    h += '<tr><td>비중량(단위중량)</td><td>N/m³</td><td>ML⁻²T⁻²</td><td>FL⁻³</td></tr>';
    h += '<tr><td>운동량</td><td>kg·m/s</td><td>MLT⁻¹</td><td>FT</td></tr>';
    h += '<tr><td>토크</td><td>N·m</td><td>ML²T⁻²</td><td>FL</td></tr>';
    h += '<tr><td>각속도</td><td>rad/s</td><td>T⁻¹</td><td>T⁻¹</td></tr>';
    h += '</table></div>';
    h += '<div class="mg-callout tip"><b>📝 시험지엔 이렇게 나옵니다</b><p>02번 "일률(시간당 에너지)의 차원" — 보기 ③ ML²T⁻²(에너지)와 ④ ML²T⁻³(일률)가 나란히 나옵니다. 03번 "물리량과 차원이 옳게 짝지어진 것" — 표면장력·점성계수·단위중량·에너지 네 짝. 04번 물의 특성 식과 차원.</p></div>';
    h += '<div class="mg-callout trap"><b>⚠️ 여기서 많이 낚입니다</b><p>① 표면장력 FL⁻¹ vs 압력 FL⁻² ② 점성계수 ML⁻¹T⁻¹ vs 동점성계수 L²T⁻¹ ③ 비중량 FL⁻³ vs 밀도 FL⁻⁴T² — 시험은 이 세 쌍을 서로 바꿔치기합니다. 또 <b>「단위중량」은 「비중량」과 같은 말</b>입니다(03번 보기 ③).</p></div>';
    h += '</div>';

    /* 1-4 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>4</i>무차원수 6개 — 분모만 외우면 끝</h3>';
    h += '<p class="mg-p">단위가 서로 같아서 약분되는 수, 즉 <b>"어떤 두 힘의 비"</b>입니다. 여섯 개 중 다섯 개는 분자가 <b>관성력</b>, 예외는 그라쇼프수(분자가 부력) 하나뿐입니다.</p>';
    h += '<div class="mg-numgrid">';
    h += '<div class="mg-numcard"><div class="mg-numtop"><b>레이놀즈수</b><span>Re</span></div><div class="mg-numfx">관성력 / 점성력</div><p>물호스를 세게 트느냐, 꿀처럼 천천히 흐르느냐 — 층류·난류 판별</p></div>';
    h += '<div class="mg-numcard"><div class="mg-numtop"><b>프라우드수</b><span>Fr</span></div><div class="mg-numfx">관성력 / 중력</div><p>배가 만든 파도가 배 속도보다 빠른가 — 자유수면 흐름</p></div>';
    h += '<div class="mg-numcard"><div class="mg-numtop"><b>웨버수</b><span>We</span></div><div class="mg-numfx">관성력 / 표면장력</div><p>물방울이 튀어 흩어지나, 둥글게 뭉치나</p></div>';
    h += '<div class="mg-numcard"><div class="mg-numtop"><b>그라쇼프수</b><span>Gr</span></div><div class="mg-numfx">부력 / 점성력</div><p>뜨거운 공기·연기가 얼마나 세게 떠오르나 — 분자가 부력인 유일한 수</p></div>';
    h += '<div class="mg-numcard hot"><div class="mg-numtop"><b>오일러수</b><span>Eu</span></div><div class="mg-numfx">압력력(압력차) / 관성력</div><p>배관의 압력차가 흐름을 얼마나 밀어붙이나. <b>압축력이 아닙니다!</b></p></div>';
    h += '<div class="mg-numcard"><div class="mg-numtop"><b>마하수</b><span>Ma</span></div><div class="mg-numfx">관성력 / 탄성력</div><p>= 유속 / 음속. 소닉붐 — 음속의 몇 배인가</p></div>';
    h += '</div>';
    h += '<div class="mg-callout fix"><b>🛠 교재 오타 정정 — 오일러수</b><p>교재 11쪽 무차원수 표와 20쪽 05·06번 해설 표에 오일러수가 <b>"압축력/관성력"</b>으로 인쇄되어 있습니다. 바른 표현은 <b>압력력(압력차)/관성력</b>입니다. 06번 보기 ③ "압축력/관성력"도 이 표기를 그대로 만든 함정. (부록 A ①)</p></div>';
    h += '<div class="mg-callout key"><b>🔑 분모로 골라내기</b><p>분모가 <b>점성력</b> → 레이놀즈수(분자가 부력이면 그라쇼프수) · <b>중력</b> → 프라우드수 · <b>표면장력</b> → 웨버수 · <b>압력력(압력차)</b> → 오일러수 · <b>탄성력</b> → 마하수.</p></div>';
    h += '</div>';
    h += '</div></section>';

    /* ==================== 단원 2 ==================== */
    h += '<section class="mg-unit" id="mg-u2" data-uid="u2" data-tone="b">';
    h += '<button type="button" class="mg-uhead" data-act="mg-toggle" aria-expanded="true" aria-controls="mg-u2-body">';
    h += '<span class="mg-uno">단원 2</span><span class="mg-utit">밀도 · 비체적 · 비중량 · 비중 &amp; 접두어</span><span class="mg-usub">12쪽 → 문제 07~08번</span><span class="mg-chev" aria-hidden="true">▾</span>';
    h += '</button>';
    h += '<div class="mg-ubody" id="mg-u2-body">';
    h += '<p class="mg-lead">한 글자씩 다른 4형제를 <b>물 1 m³ 욕조</b> 하나로 정리하고, "9.8을 곱할지 말지"를 100% 표로 끝냅니다. 접두어 표의 deca 오타도 여기서 잡습니다.</p>';

    /* 2-1 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>1</i>물 1 m³ 욕조 하나로 4형제 끝내기</h3>';
    h += '<div class="mg-analogy"><b>🛁 비유</b> 가로·세로·높이 1 m인 정사각 욕조에 물을 가득 채웠다고 합시다. 이 욕조 물의 부피 V = 1 m³, 질량 m = 1000 kg(1톤), 무게 W = 1000 kgf = 9800 N. 이 네 숫자만 기억하면 아래 네 정의가 저절로 나옵니다.</div>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:25%">용어</th><th style="width:31%">정의 · 단위</th><th style="width:44%">물 1 m³ 욕조로 보면</th></tr>';
    h += '<tr><td><b>밀도 ρ</b></td><td>ρ = m/V [kg/m³]</td><td>1 m³에 1000 kg → <b>1000 kg/m³</b> (이상기체면 ρ = PM/RT)</td></tr>';
    h += '<tr><td><b>비체적 Vs</b></td><td>Vs = V/m = 1/ρ [m³/kg]</td><td>질량 1 kg이 차지하는 부피 → <b>0.001 m³/kg</b> · "단위질량당 체적"</td></tr>';
    h += '<tr><td><b>비중량 γ</b></td><td>γ = W/V = mg/V = ρg [N/m³]</td><td>욕조 물의 무게 ÷ 부피 → <b>9800 N/m³</b> (= 1000 kgf/m³)</td></tr>';
    h += '<tr><td><b>비중 S</b></td><td>S = ρ/ρw = γ/γw (단위 없음)</td><td>4℃ 물과 비교한 배수 → 물은 1, 비중 1.1 액체는 1100 kg/m³</td></tr>';
    h += '</table></div>';
    h += '<div class="mg-fx"><div class="mg-fx-l">4형제 한 줄 요약</div><div class="mg-fx-e">ρ = m/V [kg/m³] · Vs = 1/ρ [m³/kg] · γ = ρg [N/m³] · S = ρ/ρw</div></div>';
    h += '<p class="mg-p">교재는 비중량 단위를 <b>kgf/m³</b>로 적기도 합니다 — 물은 1000 kgf/m³ = 9800 N/m³입니다. 문제에서 [N/m³]를 물으면 9800 쪽으로 답하세요.</p>';
    h += '<div class="mg-callout tip"><b>📝 시험지엔 이렇게 나옵니다</b><p>07번 "단위질량당 체적을 나타내는 용어는?" → <b>비체적</b>. 08번은 비중병 무게로 비중량을 계산하는 문제입니다. 둘 다 12쪽 표에서 바로 나옵니다.</p></div>';
    h += '</div>';

    /* 2-2 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>2</i>"9.8을 곱할지 말지" 100% 구분표</h3>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:31%">구하는 것</th><th style="width:25%">기호 · 단위</th><th style="width:20%">9.8 곱하나?</th><th style="width:24%">물 기준 값</th></tr>';
    h += '<tr><td>밀도</td><td>ρ [kg/m³]</td><td><b>✗</b> 질량은 그대로</td><td>1000 kg/m³</td></tr>';
    h += '<tr><td>비체적</td><td>Vs [m³/kg]</td><td><b>✗</b></td><td>0.001 m³/kg</td></tr>';
    h += '<tr><td>비중</td><td>S (무차원)</td><td><b>✗</b> 비율</td><td>1</td></tr>';
    h += '<tr><td>비중량</td><td>γ [N/m³]</td><td><b>✓</b> γ = ρg</td><td>9800 N/m³</td></tr>';
    h += '<tr><td>무게(중량)</td><td>W [N]</td><td><b>✓</b> W = mg</td><td>질량 kg × 9.8</td></tr>';
    h += '</table></div>';
    h += '<div class="mg-callout key"><b>🔑 규칙 한 줄</b><p><b>질량(kg)과 비율(비중)에는 9.8이 없다. 힘(N·kgf)이 보이면 9.8을 곱한다.</b> 12번에서 μ [N·s/m²]를 구할 때 ρ = S·ρw = S·(γw/g)로 9.8이 들어가는 것도 이 규칙 때문입니다.</p></div>';
    h += '</div>';

    /* 2-3 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>3</i>비중병 문제 — 08번이 이 세 줄로 풀립니다</h3>';
    h += '<p class="mg-p">비중병(작은 유리병)의 무게가 빈 병 <b>2 N</b>, 액체로 가득 찼을 때 <b>8 N</b>이고 액체의 체적이 <b>0.5 L</b>. 액체만의 무게는 8 − 2 = 6 N입니다.</p>';
    h += '<div class="mg-fx"><div class="mg-fx-l">비중병 공식</div><div class="mg-fx-e">γ = (W충만 − W빈병) / V</div></div>';
    h += '<ol class="mg-steps"><li>액체만의 무게: 8 − 2 = <b>6 N</b></li><li>부피를 m³로: 0.5 L = <b>0.5×10⁻³ m³</b></li><li>γ = W/V = 6 / (0.5×10⁻³) = <b>12,000 N/m³</b></li></ol>';
    h += '<div class="mg-callout trap"><b>⚠️ 여기서 많이 낚입니다</b><p><b>0.5 L는 0.5 m³가 아닙니다.</b> 1 L = 10⁻³ m³(= 1000 cm³) → 0.5 L = 0.0005 m³ = 5×10⁻⁴ m³. 이 환산을 빼먹으면 12가 나와 보기와 안 맞습니다.</p></div>';
    h += '</div>';

    /* 2-4 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>4</i>접두어 표 — deca는 da, d는 deci</h3>';
    h += '<div class="mg-pref">';
    h += '<span class="mg-prefi"><b>G</b><em>giga</em><i>10⁹</i></span>';
    h += '<span class="mg-prefi"><b>M</b><em>mega</em><i>10⁶</i></span>';
    h += '<span class="mg-prefi"><b>k</b><em>kilo</em><i>10³</i></span>';
    h += '<span class="mg-prefi"><b>h</b><em>hecto</em><i>10²</i></span>';
    h += '<span class="mg-prefi"><b>da</b><em>deca</em><i>10¹</i></span>';
    h += '<span class="mg-prefi"><b>d</b><em>deci</em><i>10⁻¹</i></span>';
    h += '<span class="mg-prefi"><b>c</b><em>centi</em><i>10⁻²</i></span>';
    h += '<span class="mg-prefi"><b>m</b><em>milli</em><i>10⁻³</i></span>';
    h += '<span class="mg-prefi"><b>μ</b><em>micro</em><i>10⁻⁶</i></span>';
    h += '<span class="mg-prefi"><b>n</b><em>nano</em><i>10⁻⁹</i></span>';
    h += '</div>';
    h += '<div class="mg-callout fix"><b>🛠 교재 오타 정정 — deca 기호</b><p>교재 12쪽 접두어 표에는 deca의 기호가 <b>d</b>로 인쇄되어 있습니다. d는 바로 아래 <b>deci(10⁻¹)</b>의 기호입니다. deca = 10¹ → <b>da</b>. (부록 A ②)</p></div>';
    h += '<div class="mg-fx"><div class="mg-fx-l">문제에 자주 섞여 나오는 환산</div><div class="mg-fx-e">1 L = 10⁻³ m³ = 1000 cm³ · 1 cm³ = 10⁻⁶ m³<br>1 kPa = 10³ Pa · 1 MPa = 10⁶ Pa = 10³ kPa · 1 GPa = 10⁹ Pa<br>1 atm = 101.325 kPa = 101,325 Pa · 1 bar = 100 kPa<br>9.8 kN/m³ = 9800 N/m³ · 0.183 MPa = 183 kPa · 6000 kPa = 6 MPa</div></div>';
    h += '<div class="mg-callout key"><b>🔑 계산 첫 줄 습관</b><p>문제에 0.183 MPa · 101.3 kPa · 9.8 kN/m³처럼 단위가 섞여 나오면 <b>전부 kPa · N · m로 통일</b>하고 시작합니다. (26번 · 28번 · 29번이 전부 이 함정을 씁니다)</p></div>';
    h += '</div>';
    h += '</div></section>';

    /* ==================== 단원 3 ==================== */
    h += '<section class="mg-unit" id="mg-u3" data-uid="u3" data-tone="c">';
    h += '<button type="button" class="mg-uhead" data-act="mg-toggle" aria-expanded="true" aria-controls="mg-u3-body">';
    h += '<span class="mg-uno">단원 3</span><span class="mg-utit">체적탄성 · 음속 · 모세관 · 점성</span><span class="mg-usub">13~16쪽 → 문제 09~22번</span><span class="mg-chev" aria-hidden="true">▾</span>';
    h += '</button>';
    h += '<div class="mg-ubody" id="mg-u3-body">';
    h += '<p class="mg-lead">물이 왜 안 눌리는지(K·β), 소리가 왜 온도만 타는지(음속), 물은 왜 올라가고 수은은 왜 내려가는지(모세관), 꿀이 왜 끈끈한지(점성) — 네 가지 이야기로 09~22번을 덮습니다.</p>';

    /* 3-1 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>1</i>체적탄성계수 K · 압축률 β — "물은 왜 안 찌그러지나"</h3>';
    h += '<div class="mg-analogy"><b>💉 비유</b> 주사기 끝을 막고 피스톤을 누르면 공기는 쏙 줄지만 물은 꿈쩍도 안 합니다. 물 분자들이 이미 촘촘히 붙어 있어 줄어들 자리가 없기 때문 — 그래서 물을 <b>비압축성 유체</b>라고 합니다. 그 "안 줄어드는 정도"를 숫자로 만든 것이 K, "얼마나 잘 줄어드는가"가 β입니다.</div>';
    h += '<div class="mg-fx"><div class="mg-fx-l">체적탄성계수 · 압축률 (서로 역수)</div><div class="mg-fx-e">K = −ΔP / (ΔV/V) [Pa = N/m²] &nbsp;·&nbsp; β = 1/K = −(ΔV/V) / ΔP [m²/N]<br>ΔP = −K·(ΔV/V) = −(ΔV/V) / β</div></div>';
    h += '<p class="mg-p">부호 이야기: 압력을 가하면 ΔP &gt; 0, 부피는 주니까 ΔV/V &lt; 0입니다. 앞에 마이너스를 붙여야 K·β가 양수로 나옵니다. 계산할 땐 부호만 맞추고 크기로 갑니다.</p>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl"><tr><th style="width:50%">물의 체적탄성계수</th><th style="width:50%">물의 압축률</th></tr><tr><td><b>K ≈ 2×10⁹ Pa</b> (= 2 GPa)</td><td><b>β ≈ 5×10⁻¹⁰ m²/N</b></td></tr></table></div>';
    h += '<div class="mg-callout tip"><b>📝 시험지엔 이렇게 나옵니다 — 19번</b><p>K = 2×10⁹ Pa인 물의 체적을 3% 감소시키려면? ΔV/V = −3/100 = −0.03 → ΔP = −2×10⁹×(−0.03) = 6×10⁷ Pa = <b>60 MPa</b>.</p></div>';
    h += '<div class="mg-callout tip"><b>📝 시험지엔 이렇게 나옵니다 — 20번</b><p>β = 5×10⁻¹⁰ m²/N인 물의 체적을 5% 감소시키려면? ΔP = −(−0.05)/(5×10⁻¹⁰) = 1×10⁸ Pa = <b>10⁵ kPa</b>.</p></div>';
    h += '<div class="mg-callout trap"><b>⚠️ 여기서 많이 낚입니다</b><p>① 3%를 0.03이 아니라 3으로 넣기 → 100배 오답. ② Pa로 나온 답을 MPa·kPa로 바꾸는 단계(÷10⁶ 또는 ÷10³)를 잊기 → 60 MPa인데 6×10⁷ MPa로 쓰기. K·β는 서로 역수라 <b>공식 하나만 알아도 둘 다</b> 풀립니다.</p></div>';
    h += '</div>';

    /* 3-2 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>2</i>음속 — 액체는 K와 ρ, 기체는 kRT</h3>';
    h += '<div class="mg-fx"><div class="mg-fx-l">음속 공식</div><div class="mg-fx-e">액체 c = √(K/ρ) [m/s] &nbsp;·&nbsp; 기체 c = √(kRT)<br>c₂ / c₁ = √(T₂ / T₁) &nbsp;→&nbsp; T₂ / T₁ = (c₂ / c₁)²</div></div>';
    h += '<div class="mg-callout key"><b>🔑 한 줄 핵심 — 기체 음속은 압력이 아니라 절대온도 T만의 함수!</b><p>이상기체 음속 c = √(kRT)에 압력 P가 없습니다. T가 커지면 음속은 √T에 비례해 커집니다. (k: 비열비, R: 기체상수, T: 절대온도 [K])</p></div>';
    h += '<div class="mg-analogy"><b>❄️ 비유</b> 영하 20℃ 한파에 소리가 더 또렷하게 멀리 들리는 이유 — 차가운 공기일수록 음속이 느려져 소리의 굴절이 달라집니다. 공기 중 음속은 0℃에서 약 331 m/s, 15℃에서 약 340 m/s입니다.</div>';
    h += '<div class="mg-callout tip"><b>📝 시험지엔 이렇게 나옵니다 — 22번</b><p>T₁에서 음속 c₁, 20 K 높은 T₂에서 c₂, c₂/c₁ = 1.05. 1.05 = √((T₁+20)/T₁) → 양변 제곱 1.1025 = 1 + 20/T₁ → T₁ = 20/0.1025 ≈ <b>195 K</b>.</p></div>';
    h += '<div class="mg-callout trap"><b>⚠️ 여기서 많이 낚입니다</b><p>20 K 오른 것은 <b>온도 차이</b> — ℃로도 20℃ 차이입니다(T₂ − T₁ = 20 K = 20℃). 273을 더할 필요 없이 T₁+20을 그대로 식에 넣습니다. 그리고 21번 보기 ④ "이상기체에서의 음속은 압력의 함수"는 틀린 문장 — 압력이 변해도 T가 그대로면 음속은 그대로입니다.</p></div>';
    h += '</div>';

    /* 3-3 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>3</i>표면장력 σ &amp; 모세관</h3>';
    h += '<p class="mg-p"><b>표면장력 σ [N/m]</b>는 액체 표면이 되도록 작게 줄어들려는 힘입니다. 물방울이 동글동글해지는 이유(표면적 최소). 온도가 올라가면 분자 응집력이 약해져 σ는 작아집니다.</p>';
    h += '<div class="mg-fx"><div class="mg-fx-l">물방울 · 모세관 공식</div><div class="mg-fx-e">σ = P·D / 4 [N/m] &nbsp;(P: 내부압력, D: 지름 → P = 4σ/D)<br>원형관 h = 4σ·cosβ / (γd) [m] &nbsp;·&nbsp; 평행 평판 h = 2σ·cosβ / (γt) [m]</div></div>';
    h += '<p class="mg-p">β는 <b>접촉각</b>(각도), d는 관의 지름, t는 평판 사이 간격, γ는 비중량 [N/m³]입니다. 참고로 체적탄성 때 쓴 β(압축률)와 기호가 같으니 문맥으로 구분하세요 — 모세관 식의 β는 cosβ로 들어가는 각도입니다(17번에선 θ로 씁니다).</p>';
    h += '<div class="mg-svgcard">' + svgCapillary() + '<p class="mg-svgcap">그림 ②. 액체가 유리관 벽을 끌어당기면(부착력 &gt; 응집력) 오목해지며 올라가고, 액체끼리 뭉치려는 힘이 더 세면(수은) 볼록해지며 내려갑니다.</p></div>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:20%">구분</th><th style="width:40%">물</th><th style="width:40%">수은</th></tr>';
    h += '<tr><td><b>힘의 관계</b></td><td>부착력 &gt; 응집력</td><td>응집력 &gt; 부착력</td></tr>';
    h += '<tr><td><b>관 속 액면</b></td><td>오목 (∪)</td><td>볼록 (∩)</td></tr>';
    h += '<tr><td><b>높이</b></td><td>수면보다 올라감 (h &gt; 0)</td><td>수면보다 내려감 (h &lt; 0)</td></tr>';
    h += '</table></div>';
    h += '<div class="mg-callout key"><b>🔑 비례·반비례 3줄</b><p>h ∝ 1/d (지름이 반이면 높이는 2배) · h ∝ σ, cosβ (비례) · h ∝ 1/γ, 1/g, 1/ρ (반비례). 16번 보기 ②③④와 18번이 전부 이 관계 하나로 풀립니다.</p></div>';
    h += '<div class="mg-callout tip"><b>📝 시험지엔 이렇게 나옵니다 — 15번</b><p>평행 유리판 간격 5 mm, 접촉각 0°, 물 γ = 9800 N/m³, σ = 7.5×10⁻² N/m. h = 2×7.5×10⁻²×cos0°/(9800×0.005) = 0.15/49 = 3.06×10⁻³ m = <b>0.31 cm</b> → 약 0.3 cm.</p></div>';
    h += '<div class="mg-callout trap"><b>⚠️ 여기서 많이 낚입니다</b><p>① 원형관 공식 4σ와 평판 공식 2σ를 바꿔 쓰기(15번) ② 5 mm = 0.005 m 환산과 답 단위 cm(×100) ③ 지름비 1:2를 높이비 1:2로 그대로 쓰기(18번은 <b>2:1</b>, h ∝ 1/d).</p></div>';
    h += '<div class="mg-callout tip"><b>📝 17번 보충 — 대기압 Pa를 고려하면</b><p>대기압이 액면을 누르는 몫을 <b>대기압 수두 = Pa/γ [m]</b>라 합니다. 그래서 대기압을 고려한 액체의 상승 높이는 <b>h = 4σcosθ/(γd) − Pa/γ</b>. 단위를 봐도 Pa[N/m²] ÷ γ[N/m³] = m라서 높이에서 뺄 수 있는 것은 Pa/γ뿐입니다.</p></div>';
    h += '</div>';

    /* 3-4 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>4</i>점성 — 뉴턴 점성법칙 τ = μ·du/dy</h3>';
    h += '<div class="mg-analogy"><b>🍯 비유</b> 물과 꿀에 같은 숟가락을 같은 속도로 휘저어도 꿀은 훨씬 무겁게 저어집니다. 옆 층을 끌고 가는 마찰 — 점성. 옆층이 서로 끌고 가는 힘이 <b>전단응력 τ</b>, 층마다 속도가 달라지는 기울기가 <b>속도구배 du/dy</b>입니다.</div>';
    h += '<div class="mg-fx"><div class="mg-fx-l">뉴턴 점성법칙 · 점성계수 · 동점성계수</div><div class="mg-fx-e">τ = μ·(du/dy) [N/m²]<br>μ = τ·dy/du [N·s/m² = Pa·s = kg/(m·s)]<br>ν = μ/ρ [m²/s] &nbsp;·&nbsp; μ = ρν</div></div>';
    h += '<div class="mg-svgcard">' + svgViscosity() + '<p class="mg-svgcap">그림 ③. 아랫판은 고정(u=0), 윗판은 속도 v로 이동 — 유체 속도 화살표가 <b>직선</b>으로 길어집니다. 이 직선의 기울기가 속도구배 du/dy = v/y.</p></div>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:22%">항목</th><th style="width:39%">점성계수 μ</th><th style="width:39%">동점성계수 ν</th></tr>';
    h += '<tr><td><b>뜻</b></td><td>유체의 끈끈한 정도 = τ = μ·du/dy의 비례상수</td><td>점성계수와 밀도의 비 (μ ÷ ρ)</td></tr>';
    h += '<tr><td><b>단위</b></td><td>N·s/m² = Pa·s = kg/(m·s) · g/(cm·s) [poise]</td><td>m²/s · cm²/s [stokes]</td></tr>';
    h += '<tr><td><b>차원</b></td><td>ML⁻¹T⁻¹ (= FL⁻²T)</td><td>L²T⁻¹</td></tr>';
    h += '<tr><td><b>온도</b></td><td>액체: 온도↑ → μ↓ (꿀을 따뜻하게 하면 잘 흐름)<br>기체: 온도↑ → μ↑ (분자 운동이 활발)</td><td>μ와 같은 방향 (ρ가 크게 안 변함)</td></tr>';
    h += '</table></div>';
    h += '<div class="mg-callout trap"><b>⚠️ 여기서 많이 낚입니다</b><p>① <b>점성계수와 동점성계수의 단위는 다릅니다</b>(09번 ③). ② 동점성계수는 "점성계수를 <b>유속</b>으로 나눈 값" ✗ — <b>밀도</b>로 나눈 값(14번 ③). ③ 액체는 온도↑ μ↓, 기체는 온도↑ μ↑ (14번 ①②). ④ 뉴턴 점성법칙 식에 <b>압력은 없습니다</b>(10번 ④).</p></div>';
    h += '<div class="mg-fx"><div class="mg-fx-l">13번 치트박스 — 단위 환산</div><div class="mg-fx-e">1 poise = 0.1 Pa·s (= 0.1 kg/(m·s)) · 1 cP = 1 mPa·s<br>1 stokes = 1 cm²/s = 10⁻⁴ m²/s</div></div>';
    h += '<div class="mg-callout tip"><b>📝 계산 4문제 이렇게 풀립니다</b><p><b>11번</b> τ = μ·(du/dy) = 0.001 × (2.5/0.05) = 0.05 N/m² (간격 5 cm = 0.05 m)<br><b>12번</b> μ = ρν = S·(γw/g)·ν = 1.1 × (9800/9.8) × 0.002 = 2.2 N·s/m²<br><b>13번</b> 0.8 poise = 0.08 Pa·s → ν = 0.08/(1.1×1000) = 0.727×10⁻⁴ m²/s = 0.727 cm²/s = 0.727 stokes<br><b>14번</b> 개념 — ③이 틀림(유속 ✗ 밀도)</p></div>';
    h += '<div class="mg-callout trap"><b>⚠️ 13번 함정</b><p>poise를 Pa·s로 바꿀 때 ×0.1을 빠뜨리면 7.27(보기 ④)이 나옵니다. 1 stokes = 1 cm²/s라는 것도 같이 기억하세요.</p></div>';
    h += '<div class="mg-blk-in"><h4 class="mg-h4">17쪽 (2) 전단응력 — 한 줄 시험 포인트</h4><ul class="mg-ul"><li>층류의 전단응력: 점성계수와 속도기울기(속도구배)에 <b>비례</b></li><li>층류의 전단응력 크기: <b>벽면 &gt; 중앙</b> (벽에서 속도가 0이라 기울기가 가장 큼)</li><li>벽면의 속도기울기: <b>난류 &gt; 층류</b></li></ul></div>';
    h += '<div class="mg-blk-in"><h4 class="mg-h4">16쪽 점도 측정 — 한 줄 표</h4><div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:30%">구분</th><th style="width:24%">측정 원리</th><th style="width:46%">점도계</th></tr>';
    h += '<tr><td>뉴턴의 점성법칙</td><td>회전원통법</td><td>맥미첼(MacMichael) · 스토머(Stomer) 점도계</td></tr>';
    h += '<tr><td>스토크스법칙</td><td>낙구법</td><td>낙구식 점도계</td></tr>';
    h += '<tr><td>하겐포아젤의 법칙</td><td>세관법</td><td>오스트발트 · 세이볼트 · 엥글러 · 바베이 · 레드우드 점도계</td></tr>';
    h += '</table></div></div>';
    h += '<div class="mg-callout tip"><b>📝 21번 보충 — 용어 3개 + 반쪽 함정</b><p><b>연속체</b>: 유체를 원자 하나하나가 아니라 구멍 없는 이어진 덩어리로 보는 가정. <b>포화압력</b>: 주어진 온도에서 순수 물질이 상(액체↔기체)을 바꾸는 압력. <b>위치에너지</b>: 중력장 안에서 높이(고도) 때문에 시스템이 갖는 에너지. 그리고 21번 보기 ④의 반쪽 — 기체상수 R은 특정 기체이 아니라 <b>일반기체상수</b>(모든 이상기체 공통)이고, 이상기체 음속은 압력이 아니라 <b>온도의 함수</b>입니다.</p></div>';
    h += '</div>';
    h += '</div></section>';

    /* ==================== 단원 4 ==================== */
    h += '<section class="mg-unit" id="mg-u4" data-uid="u4" data-tone="d">';
    h += '<button type="button" class="mg-uhead" data-act="mg-toggle" aria-expanded="true" aria-controls="mg-u4-body">';
    h += '<span class="mg-uno">단원 4</span><span class="mg-utit">이상기체 · 기체상수 R · 절대압력 · 상태변화</span><span class="mg-usub">17~18쪽 → 문제 23~30번</span><span class="mg-chev" aria-hidden="true">▾</span>';
    h += '</button>';
    h += '<div class="mg-ubody" id="mg-u4-body">';
    h += '<p class="mg-lead">가설 5줄 → 기체법칙 4개 → PV = nRT → R 단위 1,000배 함정 해체 → 절대압력 → 상태변화 4줄. 계산 문제 8개(23~30번)의 뼈대가 여기 다 있습니다.</p>';

    /* 4-1 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>1</i>이상기체 가설 5줄 (기체 분자운동론)</h3>';
    h += '<ol class="mg-steps"><li>기체분자가 차지하는 <b>부피는 무시</b>한다 (점 하나로 본다)</li><li>기체분자들은 <b>무질서한 운동</b>을 한다</li><li>분자 상호 간 <b>인력과 반발력은 무시</b>한다</li><li>분자들이 충돌할 때 <b>완전 탄성 충돌</b>한다 (에너지 손실 0)</li><li>분자의 <b>평균 운동에너지는 절대온도에 비례</b>한다</li></ol>';
    h += '<div class="mg-analogy"><b>🎈 비유</b> 강당 가득 찬 사람들을 점 하나로 보고, 서로 잡아당기지도 밀지도 않게 만든 상상 속 기체. 실제 기체는 압력이 높고 온도가 낮을수록 이 상상과 멀어집니다 — 그 차이를 메우는 숫자가 <b>압축인자 Z</b>입니다.</div>';
    h += '<div class="mg-callout tip"><b>📝 시험지엔 이렇게 나옵니다 — 23번</b><p>"분자 사이에 인력이 항상 작용한다 / 척력이 항상 작용한다 / 충돌할 때 에너지의 손실이 있다 / 분자 자신의 체적은 거의 무시할 수 있다" — 앞 세 개는 모두 가설과 반대, 마지막이 옳습니다.</p></div>';
    h += '<p class="mg-p"><b>이상기체의 정의(17쪽)</b>: ① 이상기체 상태방정식을 만족하는 기체, 또는 ② 기체의 분자운동론을 만족하는 기체로 온도와 압력이 변해도 기체로 존재하는 것.</p>';
    h += '</div>';

    /* 4-2 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>2</i>기체법칙 4개 — 누가 무엇을 일정하게 두나</h3>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:25%">법칙</th><th style="width:39%">조건 · 식</th><th style="width:36%">한 줄 비유</th></tr>';
    h += '<tr><td><b>아보가드로</b></td><td>온도·압력 일정: 0℃·1기압에서 모든 기체 1 mol = <b>22.4 L</b> (6.022×10²³개)</td><td>"1다스는 12개, 기체 1몰은 22.4 L"</td></tr>';
    h += '<tr><td><b>보일</b></td><td>온도 일정(등온): <b>PV = 일정</b> (P₁V₁ = P₂V₂) — V-P는 쌍곡선</td><td>주사기 끝을 막고 누르면 부피↓ 압력↑</td></tr>';
    h += '<tr><td><b>샤를</b></td><td>압력 일정(등압): <b>V/T = 일정</b> (V₁/T₁ = V₂/T₂) — 온도 1℃ 오르면 0℃ 부피의 1/273씩 증가</td><td>헬륨 풍선을 따뜻한 곳에 두면 커진다</td></tr>';
    h += '<tr><td><b>보일-샤를</b></td><td><b>PV/T = 일정</b> (P₁V₁/T₁ = P₂V₂/T₂)</td><td>세 법칙을 한 식으로 묶은 것</td></tr>';
    h += '</table></div>';
    h += '<p class="mg-p">기호 단위(17쪽): P 절대압력 [N/m² = Pa], V 부피 [m³], T 절대온도 [K].</p>';
    h += '<div class="mg-callout trap"><b>⚠️ 여기서 많이 낚입니다</b><p>25번은 "아보가드로 법칙에 관한 설명"인데 보기 ①(보일)·③(샤를)·④(파스칼)이 전부 맞는 물리 법칙이라 그럴듯합니다. <b>아보가드로 = 0℃·1기압·1몰·22.4 L</b> 하나만 붙잡으세요. 24번 "이상기체 부피 변화와 관련된 것"도 아보가드로 — 나머지(아르키메데스=부력, 베르누이=유속·압력, 하젠-윌리엄스=배관 손실수두)는 딴 세상 이야기입니다.</p></div>';
    h += '</div>';

    /* 4-3 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>3</i>상태방정식 PV = nRT = (W/M)RT = W·R' + "'" + '·T</h3>';
    h += '<div class="mg-fx"><div class="mg-fx-l">이상기체 상태방정식</div><div class="mg-fx-e">PV = nRT = (W/M)·R·T = W·R' + "'" + '·T<br>n = W/M (몰수 = 질량 ÷ 분자량) &nbsp;·&nbsp; R' + "'" + ' = R/M (특정기체상수)</div></div>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:22%">기호</th><th style="width:40%">뜻</th><th style="width:38%">단위</th></tr>';
    h += '<tr><td>P</td><td>압력 (<b>절대압력</b>)</td><td>Pa [N/m²]</td></tr>';
    h += '<tr><td>V</td><td>부피</td><td>m³</td></tr>';
    h += '<tr><td>W</td><td>질량</td><td>kg</td></tr>';
    h += '<tr><td>M</td><td>분자량</td><td>kg/kmol</td></tr>';
    h += '<tr><td>T</td><td>절대온도</td><td>K (= ℃ + 273)</td></tr>';
    h += '<tr><td>R</td><td>일반기체상수 (모든 이상기체 공통)</td><td>8.314 J/mol·K</td></tr>';
    h += '<tr><td>R' + "'" + '</td><td>특정기체상수 (그 기체만의 값, R/M)</td><td>J/kg·K</td></tr>';
    h += '</table></div>';
    h += '<div class="mg-callout fix"><b>🛠 교재 오타·함정 — R 범례의 1,000배</b><p>교재 18쪽 범례에는 <b>R : 일반기체상수 [J/kmol·K]</b>로 적혀 있는데, 바로 아래 참고 박스의 값은 <b>8.314 N·m/mol·K (= J/mol·K)</b>입니다. 1 kmol = 1,000 mol이라 두 표기는 1,000배 차이 — J/kmol·K로 쓰면 값은 8,314입니다. 단위를 안 보고 숫자만 외우면 1,000배 틀립니다. (부록 A ③)</p></div>';
    h += '<h4 class="mg-h4">27번 · 18쪽 — 기체상수 R 단위 환산 1,000배 함정 해체표</h4>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:29%">표기</th><th style="width:33%">값</th><th style="width:38%">서로 변환</th></tr>';
    h += '<tr><td>SI (J/mol·K)</td><td><b>8.314 J/mol·K</b></td><td>= 8.314 N·m/mol·K</td></tr>';
    h += '<tr><td>kPa·L/mol·K</td><td>8.314 kPa·L/mol·K</td><td>1 kPa·L = 1 J</td></tr>';
    h += '<tr><td>kmol</td><td>8,314 J/kmol·K</td><td>÷1,000 → 8.314 J/mol·K</td></tr>';
    h += '<tr><td>L·atm/mol·K</td><td><b>0.082 L·atm/mol·K</b></td><td>= 0.082 atm·L/mol·K (1 atm·L ≈ 101.325 J)</td></tr>';
    h += '<tr><td>cm³·atm/mol·K</td><td><b>82 cm³·atm/mol·K</b></td><td>×1,000 cm³/L → 0.082이 82로</td></tr>';
    h += '<tr><td>m³·atm/mol·K</td><td><b>8.2×10⁻⁵ m³·atm/mol·K</b></td><td>÷1,000 L/m³ → 0.082이 8.2×10⁻⁵으로</td></tr>';
    h += '</table></div>';
    h += '<div class="mg-callout trap"><b>⚠️ 27번 함정</b><p>보기 ④는 <b>8.2×10⁻³</b> m³·atm/mol·K — 100배 큽니다. 올바른 값은 <b>8.2×10⁻⁵</b>. m³로 바꾸면 L보다 단위가 커지니 숫자는 작아져야 합니다.</p></div>';
    h += '<p class="mg-p"><b>특정기체상수 R' + "'" + ' (공기)</b>: M ≈ 28.97 kg/kmol → R' + "'" + ' = 8,314/28.97 ≈ <b>287 J/kg·K = 0.287 kPa·m³/kg·K</b>. 28번(0.287)과 29번(286.8)은 둘 다 공기라 같은 값이고 단위 표기만 다릅니다. 1 J = 1 Pa·m³이므로 287 J/kg·K = 0.287 kPa·m³/kg·K.</p>';
    h += '<div class="mg-fx"><div class="mg-fx-l">압축(성)인자 Z — 이상기체와 실제기체의 차이</div><div class="mg-fx-e">Z = PV / (W·R' + "'" + '·T) &nbsp;— 이상기체면 Z = 1, 실제기체는 1이 아님<br>압축인자 없음: PV = nRT = W·R' + "'" + '·T / 압축인자 있음: PV = nRTZ = Z·W·R' + "'" + '·T</div></div>';
    h += '<div class="mg-callout tip"><b>📝 계산 3문제 이렇게 풀립니다</b><p><b>28번</b> W = PV/(R' + "'" + 'T) = 100 × (8×8×3) / (0.287 × (273+25)) = 19,200/85.526 = 224.49 kg<br><b>29번</b> ρ = P/(R' + "'" + 'T) = 6000 / (0.2868 × 303) = 69.0445 kg/m³ → γ = ρg = 69.0445 × 9.8 = 676.6 N/m³<br><b>30번</b> Z = PV/(W·R' + "'" + 'T) = (2000 × 0.1) / (1 × 0.4615 × (273+250)) = 200/241.36 = 0.8286</p></div>';
    h += '<div class="mg-callout trap"><b>⚠️ 단위 짝 맞추기</b><p>28번은 P=100 kPa에 R' + "'" + '=0.287 kPa·m³/kg·K, 29번은 P=6000 kPa에 R' + "'" + '=0.2868 kPa·m³/kg·K(286.8 J/kg·K를 kPa로 바꾼 것), 30번은 P=2000 kPa에 R' + "'" + '=0.4615 kJ/kg·K(kJ = kPa·m³라 그대로). <b>P를 kPa로 두면 R' + "'" + '도 kPa·m³ 꼴로</b> 맞춰야 합니다.</p></div>';
    h += '</div>';

    /* 4-4 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>4</i>절대압력 · 게이지압력 · 진공 — 26번의 함정</h3>';
    h += '<p class="mg-p"><b>게이지압력</b>은 대기압을 0으로 놓고 잰 압력(타이어·보일러 게이지), <b>절대압력</b>은 완전한 진공을 0으로 놓고 잰 압력입니다. 상태방정식 PV = nRT에 넣는 P는 <b>반드시 절대압력</b>입니다.</p>';
    h += '<div class="mg-fx"><div class="mg-fx-l">압력 3형제</div><div class="mg-fx-e">절대압력 = 게이지압력 + 대기압(101.3 kPa)<br>게이지압력 = 절대압력 − 대기압<br>진공도 = 대기압 − 절대압력</div></div>';
    h += '<div class="mg-svgcard">' + svgPressure() + '<p class="mg-svgcap">그림 ④. 0은 완전 진공, 점선이 대기압 101.3 kPa. 게이지압력은 대기압 위만 세고, 진공은 대기압 아래를 0 쪽으로 셉니다. 예: 게이지 183 kPa = 절대 284.3 kPa.</p></div>';
    h += '<div class="mg-callout tip"><b>📝 시험지엔 이렇게 나옵니다 — 26번</b><p>타이어 20℃, 게이지압 0.183 MPa, 부피 일정, 80℃.<br>① 절대압으로: P₁ = 183 + 101.3 = 284.3 kPa<br>② 등적 → P/T = 일정 → P₂ = P₁ × T₂/T₁ = 284.3 × (273+80)/(273+20) = 342.5 kPa<br>③ 상승분 ΔP = 342.5 − 284.3 = <b>58.2 kPa</b> → 약 58 kPa</p></div>';
    h += '<div class="mg-callout trap"><b>⚠️ 여기서 많이 낚입니다</b><p>① 101.3을 안 더하고 게이지압으로만 계산(P₂ = 183×353/293 = 220 → ΔP = 37, 보기 ①!) ② +273을 빠뜨림 ③ 상승분이 아니라 최종값(286·345, 보기 ③④)을 고름 — 질문은 "압력 <b>상승</b>은 약 몇 kPa인가" = 차이입니다. 참고로 상승분은 절대압으로 구하든 게이지로 구하든 같습니다(대기압이 양쪽에 똑같이 더해지므로).</p></div>';
    h += '</div>';

    /* 4-5 */
    h += '<div class="mg-blk">';
    h += '<h3 class="mg-h3"><i>5</i>이상기체 상태변화 4줄 — 계산은 K = ℃ + 273부터</h3>';
    h += '<div class="mg-tblwrap"><table class="mg-tbl">';
    h += '<tr><th style="width:25%">등압(정압)변화</th><th style="width:25%">등온변화</th><th style="width:25%">단열변화</th><th style="width:25%">등적(정적)변화</th></tr>';
    h += '<tr><td><b>V/T = 일정</b></td><td><b>PV = 일정</b></td><td><b>PVᵏ = 일정</b></td><td><b>P/T = 일정</b></td></tr>';
    h += '</table></div>';
    h += '<div class="mg-callout key"><b>🔑 이름과 식 짝짓기</b><p>등압 → V/T (압력 고정이니 V·T가 남음) · 등온 → PV · 등적 → P/T (부피 고정이니 V가 빠짐) · 단열 → PVᵏ (k는 비열비). 바꿔치기 보기가 나오니 소리 내어 두 번 읽으세요.</p></div>';
    h += '<div class="mg-callout trap"><b>⚠️ 절대온도 체크</b><p>22번·26번·28번·29번·30번 전부 <b>T = ℃ + 273</b>을 첫 줄에 씁니다. 273.15를 써도 보기 차이가 없게 나옵니다. ℃를 그대로 넣으면 답이 완전히 달라집니다.</p></div>';
    h += '</div>';
    h += '</div></section>';

    /* ==================== 부록 A ==================== */
    h += '<section class="mg-unit" id="mg-apA" data-uid="apA" data-tone="x">';
    h += '<button type="button" class="mg-uhead" data-act="mg-toggle" aria-expanded="true" aria-controls="mg-apA-body">';
    h += '<span class="mg-uno">부록 A</span><span class="mg-utit">교재 오타 · 함정 총정리 카드</span><span class="mg-usub">교재를 그대로 믿으면 틀리는 5곳</span><span class="mg-chev" aria-hidden="true">▾</span>';
    h += '</button>';
    h += '<div class="mg-ubody" id="mg-apA-body">';
    h += '<p class="mg-lead">교재 사진(8~27쪽)과 정본 공식을 대조해 찾은 오타·표기 차이 5곳과, 시험 직전에 한 번 더 볼 주의 줄입니다.</p>';
    h += '<div class="mg-trapcards">';
    h += '<article class="mg-trapcard"><div class="mg-tc-head"><span class="mg-tc-loc">11쪽 · 20쪽 05·06번 해설</span><h3>오일러수 = "압축력/관성력"? → 압력력(압력차)/관성력</h3></div>';
    h += '<div class="mg-wrong"><b>교재</b> 오일러수 = 압축력 / 관성력</div><div class="mg-right"><b>바름</b> 오일러수 = 압력력(압력차) / 관성력</div>';
    h += '<p class="mg-tc-why">11쪽 무차원수 표와 20쪽 05·06번 해설 표에 "압축력/관성력"으로 인쇄되어 있습니다. 06번 보기 ③도 같은 함정. 오일러수는 압력차가 흐름을 미는 힘의 비(Eu = ΔP/(ρv²/2) 꼴)입니다.</p></article>';
    h += '<article class="mg-trapcard"><div class="mg-tc-head"><span class="mg-tc-loc">12쪽 접두어 표</span><h3>deca 기호 "d" → "da" (d는 deci 10⁻¹)</h3></div>';
    h += '<div class="mg-wrong"><b>교재</b> deca — d — 10¹</div><div class="mg-right"><b>바름</b> deca — da — 10¹ · deci — d — 10⁻¹</div>';
    h += '<p class="mg-tc-why">교재 표에서 deca와 deci가 같은 d를 쓰고 있습니다. 10¹은 da, 10⁻¹은 d.</p></article>';
    h += '<article class="mg-trapcard"><div class="mg-tc-head"><span class="mg-tc-loc">18쪽 · 27번</span><h3>R 범례 [J/kmol·K] vs 참고 박스 8.314 J/mol·K — 1,000배</h3></div>';
    h += '<div class="mg-wrong"><b>교재 범례</b> R : 일반기체상수 [J/kmol·K]</div><div class="mg-right"><b>참고 박스 값</b> 8.314 N·m/mol·K = 8.314 J/mol·K — J/kmol·K로 쓰면 8,314</div>';
    h += '<p class="mg-tc-why">1 kmol = 1,000 mol. 27번 해설 1)도 8,313.85 J/kmol·K × (1 kmol/1,000 mol) ≒ 8.31 J/mol·K로 환산합니다. 계산 전에 R의 단위를 먼저 확인.</p></article>';
    h += '<article class="mg-trapcard"><div class="mg-tc-head"><span class="mg-tc-loc">9쪽 단위 분류</span><h3>dyne은 절대단위, gf는 중력단위</h3></div>';
    h += '<div class="mg-wrong"><b>헷갈림</b> CGS 힘 단위 = gf</div><div class="mg-right"><b>바름</b> dyne = g·cm/s² (절대단위 CGS) · gf = 980 dyne (중력단위 CGS)</div>';
    h += '<p class="mg-tc-why">1 N = 10⁵ dyne, 1 kgf = 9.8 N. 절대단위와 중력단위를 섞어 놓은 보기에 대비.</p></article>';
    h += '<article class="mg-trapcard"><div class="mg-tc-head"><span class="mg-tc-loc">19쪽 04번 · 20쪽 해설</span><h3>보기 ③ "ρ = ν×μ" vs 해설 "ρ = ν⁻¹×μ"</h3></div>';
    h += '<div class="mg-wrong"><b>본문 보기 ③</b> ρ = ν × μ [ML⁻³]</div><div class="mg-right"><b>맞는 식</b> ρ = μ/ν = ν⁻¹ × μ [ML⁻³] — 20쪽 해설이 ν⁻¹×μ로 표기</div>';
    h += '<p class="mg-tc-why">차원만 보면 ML⁻³처럼 보여 맞아 보이지만 식이 틀렸습니다. 정답은 ① μ = ρ×ν. 시험장에선 <b>식과 차원을 둘 다</b> 확인하세요.</p></article>';
    h += '</div>';
    h += '<div class="mg-callout key"><b>🔑 한 줄 더 주의</b><p>· 접촉각 β(모세관 식)와 압축률 β(체적탄성)는 같은 기호 — 문맥으로 구분<br>· 비중량 단위: 1000 kgf/m³ = 9800 N/m³. 문제가 [N/m³]인지 [kgf/m³]인지 확인<br>· "단위중량"(03번 보기 ③) = "비중량"<br>· 26번 해설의 183은 0.183 MPa × 1000<br>· 28번 0.287 kPa·m³/kg·K와 29번 286.8 J/kg·K는 같은 공기의 R' + "'" + ' (단위만 다름)</p></div>';
    h += '</div></section>';

    /* ==================== 부록 B ==================== */
    h += '<section class="mg-unit" id="mg-apB" data-uid="apB" data-tone="y">';
    h += '<button type="button" class="mg-uhead" data-act="mg-toggle" aria-expanded="true" aria-controls="mg-apB-body">';
    h += '<span class="mg-uno">부록 B</span><span class="mg-utit">01~30번 문제별 해법 연결표</span><span class="mg-usub">30문항 전부 · 정답은 접혀 있습니다</span><span class="mg-chev" aria-hidden="true">▾</span>';
    h += '</button>';
    h += '<div class="mg-ubody" id="mg-apB-body">';
    h += '<p class="mg-lead">기본 화면에는 <b>문제 번호 · 묻는 핵심 · 연결 단원</b>만 보입니다. <b>정답·풀이 보기</b>를 눌러야 정답과 풀이가 펼쳐집니다 — 먼저 스스로 풀고 확인하세요.</p>';
    h += '<div class="mg-ctrl"><button type="button" class="mg-btn" data-act="mg-det-all" data-open="1">▾ 정답·풀이 모두 펼치기</button><button type="button" class="mg-btn" data-act="mg-det-all" data-open="0">▴ 정답·풀이 모두 접기</button></div>';
    h += '<div class="mg-qlist">';
    Q.forEach(function (q) {
      h += '<article class="mg-q" data-q="' + q.n + '">';
      h += '<div class="mg-qhead"><span class="mg-qno">' + q.n + '</span>';
      h += '<div class="mg-qt"><b>' + q.topic + '</b><span class="mg-qkey">' + q.key + '</span></div>';
      h += '<button type="button" class="mg-qtag" data-act="mg-jump" data-to="mg-' + q.u + '">' + q.unit + '</button></div>';
      h += '<details class="mg-qd"><summary>정답·풀이 보기</summary>';
      h += '<div class="mg-qans">정답 <b>' + q.ans + '</b></div>';
      h += '<div class="mg-qsol">';
      if (q.sol.length > 1) {
        h += '<ol class="mg-steps">';
        q.sol.forEach(function (line) { h += '<li>' + line + '</li>'; });
        h += '</ol>';
      } else {
        h += '<p class="mg-p">' + q.sol[0] + '</p>';
      }
      if (q.trap) h += '<p class="mg-qtrap"><b>⚠️ 낚임</b> ' + q.trap + '</p>';
      h += '</div></details></article>';
    });
    h += '</div>';
    h += '</div></section>';

    /* ---- 바닥 ---- */
    h += '<p class="mg-foot">이 화면은 읽기 전용 강의 노트입니다 — 앱 기록(localStorage·Gist)을 읽지도 쓰지도 않으며, 접기·펼치기 상태도 저장하지 않습니다. 원본: 2027 소방시설관리사 BURNING UP 1차 2과목 소방기계 점검실무 Chapter 01 유체이론(8~27쪽) 육안 판독 + 정본 공식 대조. 교재 오타·표기 차이는 부록 A에 정리했습니다.</p>';
    h += '</div>';

    return h;
  }

  /* ================= 접기·펼치기 상태 (세션 메모리만) ================= */
  var state = { open: { u1: true, u2: true, u3: true, u4: true, apA: true, apB: true } };

  function applyUnit(sec) {
    if (!sec) return;
    var uid = sec.getAttribute("data-uid");
    var body = sec.querySelector(".mg-ubody");
    var btn = sec.querySelector(".mg-uhead");
    var open = state.open[uid] !== false;
    if (body) body.hidden = !open;
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
    sec.classList.toggle("closed", !open);
  }

  function applyAll(host) {
    if (!host) return;
    Array.prototype.forEach.call(host.querySelectorAll(".mg-unit"), applyUnit);
  }

  function setUnit(host, uid, open) {
    state.open[uid] = open;
    var sec = host.querySelector('.mg-unit[data-uid="' + uid + '"]');
    applyUnit(sec);
  }

  document.addEventListener("click", function (e) {
    var host = document.getElementById("view-mech");
    if (!host || host.hidden) return;
    var el = e.target && e.target.closest ? e.target.closest("[data-act]") : null;
    if (!el || !host.contains(el)) return;
    var act = el.getAttribute("data-act");

    if (act === "mg-toggle") {
      var sec = el.closest(".mg-unit");
      if (!sec) return;
      var uid = sec.getAttribute("data-uid");
      setUnit(host, uid, state.open[uid] === false);
      return;
    }
    if (act === "mg-jump") {
      var to = el.getAttribute("data-to");
      var target = to ? document.getElementById(to) : null;
      if (!target) return;
      var tuid = target.getAttribute("data-uid");
      if (tuid) setUnit(host, tuid, true);
      try { target.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (err) { target.scrollIntoView(); }
      return;
    }
    if (act === "mg-all") {
      var open = el.getAttribute("data-open") === "1";
      Object.keys(state.open).forEach(function (k) { state.open[k] = open; });
      applyAll(host);
      return;
    }
    if (act === "mg-det-all") {
      var openDet = el.getAttribute("data-open") === "1";
      Array.prototype.forEach.call(host.querySelectorAll("details.mg-qd"), function (d) { d.open = openDet; });
      return;
    }
  });

  function render() {
    var host = document.getElementById("view-mech");
    if (!host) return;
    host.innerHTML = buildHtml();
    applyAll(host);
  }

  window.FX_MECH_GUIDE = {
    version: VERSION,
    render: render,
    questions: Q.map(function (q) { return { n: q.n, unit: q.unit, ans: q.ans }; })
  };
})();
