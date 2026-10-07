---
version: alpha
name: hanbit-plus-b2b-design
description: >
  한빛+ 기업교육(b2b.hanbit.co.kr)의 디자인 시스템. 30년 된 IT 출판사의 B2B 교육 사이트로,
  흰 캔버스 위에 편집물(신문·연차보고서) 문법을 쓴다 — 비대칭 2열, 좌우 분리 섹션 헤더,
  잉크색 헤어라인 위 4칸 지표, 가운데 정렬 대신 좌측 정렬. 채움 버튼은 잉크 블랙이고
  브랜드 틸은 테두리·칩·강조·아이콘에만 써서 희소하게 유지한다. 긴 페이지는 다크 밴드
  (숫자·클로징)로 리듬을 끊고 닫는다. 서체는 Pretendard 한 종류, 굵기 네 단계.
  모든 한글 제목에 word-break: keep-all. 페이지 6장(메인·온라인·오프라인·과정안내·진단·사례)이
  같은 번들을 공유하며 섹션만 게이팅된다.

colors:
  # 브랜드 — 틸은 강조 전용. 채움 버튼에 쓰지 않는다
  brand: "#0d9488"              # 테두리·칩·아이콘·강조선 (흰 배경 3.74:1, 큰 글씨용)
  brand-text: "#0d8579"         # 흰 배경 위 작은 강조 텍스트 (4.52:1, 본문 통과)
  brand-deep: "#115e59"         # 틴트 위 텍스트 (7.58:1)
  brand-tint: "rgba(13,148,136,0.09)"
  brand-line: "rgba(13,148,136,0.20)"

  # 채움 버튼 — 잉크 블랙. 틸 위 흰 글자는 3.7:1로 AA 미달이라 버튼을 검정으로 넘겼다
  cta: "#06131a"                # 흰 글자와 18.8:1
  cta-hover: "#16262f"
  on-cta: "#ffffff"

  # 글자 — 단일 잉크색의 투명도 단계
  label-strong: "#000000"
  label-normal: "#030712"
  label-neutral: "rgba(30,41,57,0.88)"
  label-alternative: "rgba(62,74,92,0.61)"
  label-assistive: "rgba(62,74,92,0.28)"

  # 다크 영역(숫자 밴드·클로징·모달 헤더)
  ink-canvas: "#080c14"
  ink-label: "#e2e8f0"
  ink-dim: "rgba(226,232,240,0.68)"
  ink-faint: "rgba(226,232,240,0.42)"
  ink-emerald: "#2dd4bf"

  # 바탕 3단계
  canvas: "#ffffff"
  canvas-alt: "#f3f9f8"         # 중성 회색을 브랜드 틸 쪽으로 기울임
  canvas-tertiary: "#ecf5f3"
  hairline: "rgba(92,102,118,0.16)"
  hairline-soft: "rgba(92,102,118,0.08)"

  # 슬라이드별 톤 (히어로 롤링 4장)
  tone-brand: "#0d9488"
  tone-resource: "#0ea5e9"
  tone-diagnosis: "#6366f1"
  tone-consult: "#f59e0b"

typography:
  # 서체 한 종류 · 굵기 400/600/800/900 네 단계
  # 자간은 크기를 따라 단계화한다: 40px↑ -2 / 24~39 -1 / 14~23 -0.3 / 13↓ 0
  hero-display:
    fontFamily: Pretendard Variable
    fontSize: clamp(27px, 4.2vw, 58px)
    fontWeight: 900
    lineHeight: 1.14
    letterSpacing: -2px
  page-head:
    fontFamily: Pretendard Variable
    fontSize: clamp(26px, 3.2vw, 40px)
    fontWeight: 800
    lineHeight: 1.20
    letterSpacing: -1.5px
  heading-2:
    fontFamily: Pretendard Variable
    fontSize: clamp(26px, 2.6vw, 36px)
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: -1px
  heading-3:
    fontFamily: Pretendard Variable
    fontSize: 19px
    fontWeight: 800
    lineHeight: 1.45
    letterSpacing: -0.3px
  stat-hero:
    fontFamily: Pretendard Variable
    fontSize: clamp(26px, 2.4vw, 32px)
    fontWeight: 900
    lineHeight: 1.0
    letterSpacing: -1.4px
  body-lg:
    fontFamily: Pretendard Variable
    fontSize: 16.5px
    fontWeight: 400
    lineHeight: 1.70
    letterSpacing: -0.3px
  body-md:
    fontFamily: Pretendard Variable
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: -0.3px
  label:
    fontFamily: Pretendard Variable
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.50
    letterSpacing: -0.3px
  caption:
    fontFamily: Pretendard Variable
    fontSize: 11.5px
    fontWeight: 600
    lineHeight: 1.50
    letterSpacing: 0
  eyebrow:
    fontFamily: Pretendard Variable
    fontSize: 12.5px
    fontWeight: 800
    lineHeight: 1.40
    letterSpacing: 1.2px
    textTransform: uppercase
  button-lg:
    fontFamily: Pretendard Variable
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.30
  button-sm:
    fontFamily: Pretendard Variable
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.30

rounded:
  xs: 6px        # 태그·작은 배지
  sm: 10px       # 버튼·입력창
  md: 14px       # 카드
  lg: 20px       # 큰 패널·모달
  pill: 100px    # 알약
  circle: 50%

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  xxl: 24px
  xxxl: 32px
  section-sm: 40px
  section: 48px
  section-lg: 64px
  hero: 80px
  page: clamp(72px, 8vw, 132px)   # 섹션 상하

shadows:
  sm: "0 2px 10px rgba(3,7,18,0.05)"
  md: "0 6px 22px rgba(3,7,18,0.07)"
  lg: "0 16px 44px rgba(3,7,18,0.10)"
  teal: "0 8px 26px rgba(13,148,136,0.22)"

layout:
  container: 1200px
  gutter: clamp(20px, 2.4vw, 32px)
  measure: 760px          # 본문 글줄 최대 폭
  header-height: 60px
  scroll-margin-top: 76px
  breakpoints: [680, 900, 992, 1200]
  hero-split: "1.15fr .85fr"   # 992px 이상에서 비대칭 2열, align-items: end

components:
  button-primary:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.on-cta}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.sm}"
    padding: "16px 30px"
    height: 54px
    hover: "background {colors.cta-hover}, translateY(-2px), shadow {shadows.lg}"
  button-primary-sm:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.on-cta}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
    height: 40px
  button-secondary:
    backgroundColor: "#ffffff"
    textColor: "{colors.brand-deep}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.sm}"
    padding: "16px 22px"
    border: "1.5px solid rgba(13,148,136,0.34)"
    hover: "background {colors.brand-tint}, border {colors.brand}"
  card:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.md}"
    padding: "24px 26px"
    border: "1px solid {colors.hairline}"
    shadow: "{shadows.md}"
    hover: "translateY(-4px), shadow {shadows.lg}, border rgba(13,148,136,0.34)"
  card-panel:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.lg}"
    padding: "22px 26px"
    shadow: "{shadows.lg}"
    note: "히어로 우측 비주얼. 회전하는 그라데이션 테두리(.ai-panel)"
  badge-pill:
    backgroundColor: "{colors.brand-tint}"
    textColor: "{colors.brand-deep}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.pill}"
    padding: "6px 13px"
  tag:
    backgroundColor: "{colors.brand-tint}"
    textColor: "{colors.brand-deep}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: "4px 10px"
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.label-normal}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "14px 18px"
    height: 50px
    border: "1.5px solid rgba(92,102,118,0.22)"
    focusBorder: "{colors.brand}"
  section-head:
    layout: "grid 1fr auto, align-items end, 900px 미만에서 세로로 접힘"
    borderBottom: "1px solid {colors.hairline}"
    paddingBottom: "20px"
    marginBottom: "clamp(32px, 4vw, 52px)"
    note: "에어브로우 + 제목은 왼쪽, 보조 문장은 오른쪽 하단 정렬. 가운데 정렬 금지"
  stat-bar:
    borderTop: "1px solid {colors.ink-label}"
    layout: "4열 균등, 680px 미만 2×2"
    cellPadding: "18px 20px 20px"
    divider: "1px solid {colors.brand-line}"
    note: "어두운 띠가 아니라 헤어라인 위 4칸"
  carousel-indicator:
    height: 3px
    layout: "4칸 균등 그리드, gap 6px"
    activeColor: "{colors.brand}"
    inactiveColor: "{colors.brand-line}"
    note: "원형 도트가 아니라 진행 바"
  modal:
    maxWidth: 480px
    rounded: "{rounded.lg}"
    headerPadding: "36px 36px 28px"
    bodyPadding: "32px 36px 36px"
    maxHeight: "calc(100dvh - 40px)"
    overflowY: auto
    shadow: "0 32px 80px rgba(0,0,0,0.2)"
    backdrop: "rgba(8,12,20,0.6)"

rules:
  - "채움 버튼에 틸을 쓰지 않는다. 흰 글자 대비가 3.7:1로 AA 미달이다."
  - "word-break: keep-all을 body에 전역으로 둔다 (overflow-wrap: break-word로 긴 영문·URL 보완).\n     제목에만 걸면 본문이 '설계 / 할'처럼 어절 중간에서 잘린다."
  - "섹션 헤더를 가운데 정렬하지 않는다. 좌우 분리가 이 사이트의 리듬이다."
  - "척도에 없는 값을 쓰지 않는다. 13px·22px·34px 같은 어중간한 간격 금지."
  - "그림자는 네 토큰만. 0 30px 70px 같은 깊은 그림자는 흰 배경에서 과하다."
  - "흰 배경 위 작은 텍스트에 #0d9488을 쓰지 않는다 (3.74:1). #0d8579를 쓴다."
  - "검증되지 않은 수치를 만들지 않는다. 쓸 수 있는 값: 30년+ · 4,000종+ · 200개+ · 120명+ · 94% · 4.7/5.0"
  - "장식용 숫자가 들어간 화면에는 '예시 화면' 배지를 붙인다."
  - "현장 사진은 초상권 때문에 흐림 처리된 것이다. 선명본으로 교체하지 않는다."
  - "히어로 롤링: 1번 슬라이드 7초, 나머지 4초. 정지는 CTA·인디케이터 위에서만."

build:
  source: index.src.html
  command: node build.mjs
  outputs: [app.js, data.js, "index.html", "online.html", "offline.html", "curriculum.html", "diagnosis.html", "cases.html", sitemap.xml]
  warning: "index.html 등 산출물을 직접 고치면 다음 빌드에 사라진다. index.src.html만 고친다."
