function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState,
  useEffect,
  useRef
} = React;

/* === 페이지 분할 ===
   한 페이지 15,700px을 6장으로 나눈다. 빌드가 페이지마다 HTML을 따로 찍고
   window.__PAGE__ 를 심어주면, 아래 PageOnly가 그 페이지 섹션만 렌더한다.
   같은 번들을 공유하되 DOM에는 해당 페이지 섹션만 남는다 (중복 콘텐츠 방지). */
const PAGE = typeof window !== 'undefined' && window.__PAGE__ || 'home';
const PAGES = {
  home: {
    path: '/',
    label: '기업교육'
  },
  online: {
    path: '/online',
    label: '온라인 교육'
  },
  offline: {
    path: '/offline',
    label: '오프라인 교육'
  },
  curriculum: {
    path: '/curriculum',
    label: '과정 안내'
  },
  diagnosis: {
    path: '/diagnosis',
    label: 'AI 진단'
  },
  cases: {
    path: '/cases',
    label: '고객 사례'
  }
};
function PageOnly({
  on,
  children
}) {
  const list = Array.isArray(on) ? on : [on];
  return list.indexOf(PAGE) >= 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, children) : null;
}
/* 섹션이 어느 페이지에 있는지 — 다른 페이지 섹션이면 스크롤 대신 이동한다 */
const SECTION_PAGE = {
  '서비스': 'home',
  '과정소개서': 'home',
  '문의하기': PAGE,
  '오프라인 교육': 'offline',
  '진단': 'diagnosis',
  '과정안내': 'curriculum',
  '고객사례': 'cases'
};

/* 하위 페이지 상단 히어로.
   제목은 바로 아래 첫 섹션 h2와 겹치지 않게 다르게 쓴다 — 같은 문장이 두 번 나오면
   페이지가 시작하다 만 것처럼 보인다. */
const PAGE_HEADS = {
  online: {
    eyebrow: '온라인 교육',
    visual: 'brand',
    title: '4,000종 IT 콘텐츠를 |우리 팀 학습 경로|로',
    desc: '도서와 영상을 한 줄기로 엮어, 직무별·수준별 커리큘럼으로 설계합니다.',
    chips: ['도서 + 영상 통합', '저자 직강 120명+', '학습 현황 리포트'],
    second: {
      label: '과정 살펴보기 →',
      page: 'curriculum'
    }
  },
  offline: {
    eyebrow: '오프라인 교육',
    visual: 'offline',
    title: '교재 예제가 아니라 |우리 업무|로 실습합니다',
    desc: '산업·직무 과제를 그대로 실습 주제로 가져옵니다. 사내 강의장부터 외부 장소까지 운영합니다.',
    chips: ['과제 기반 설계', '사내·외부 장소', '전담 매니저 동행'],
    second: {
      label: '도입 사례 보기 →',
      page: 'cases'
    }
  },
  curriculum: {
    eyebrow: '과정 안내',
    visual: 'curriculum',
    title: '무엇을 |어떤 순서|로 배울지 정리했습니다',
    desc: '입문부터 전문가까지 네 단계로 나눠, 직무와 현재 수준에 맞는 경로를 제안합니다.',
    chips: ['입문 ~ 전문가 4단계', 'AI · 개발 · 데이터 · 인프라', '맞춤 조합 가능'],
    second: {
      label: '수준 진단하기 →',
      page: 'diagnosis'
    }
  },
  diagnosis: {
    eyebrow: 'AI 진단',
    visual: 'diagnosis',
    title: '우리 조직의 AI 활용 수준은 |몇 단계|일까요',
    desc: '20개 문항에 답하면 4단계로 진단하고, 수준에 맞는 커리큘럼을 바로 제안해드립니다.',
    chips: ['20문항 · 약 3분', '로그인 불필요', '단계별 커리큘럼 매칭'],
    second: {
      label: '과정 살펴보기 →',
      page: 'curriculum'
    }
  },
  cases: {
    eyebrow: '고객 사례',
    visual: 'cases',
    title: '먼저 도입한 기업들은 |어떻게 풀었을까요|',
    desc: '업종과 규모가 다른 조직들이 어떤 문제로 시작해 무엇을 바꿨는지 정리했습니다.',
    chips: ['업종별 도입 사례', '상담 → 설계 → 운영', '성과 리포트 제공'],
    second: {
      label: '오프라인 교육 보기 →',
      page: 'offline'
    }
  }
};
const NAV_ITEMS = [{
  label: "홈",
  page: "home"
}, {
  label: "온라인 교육",
  page: "online"
}, {
  label: "오프라인 교육",
  page: "offline"
}, {
  label: "AI 진단",
  page: "diagnosis"
}, {
  label: "과정 안내",
  page: "curriculum"
}, {
  label: "고객 사례",
  page: "cases"
}];

/* === AI 성숙도 4단계 — 진단 결과별 표준 커리큘럼 === */
const MATURITY_LEVELS = [{
  lv: 1,
  score: "0 ~ 20점",
  hours: "24H",
  name: "AI 입문 단계",
  target: "AI 도구 사용 경험이 거의 없는 조직",
  comp: "기초 6H + CDL 18H",
  tools: "ChatGPT · Claude · Gemini 비교",
  url: "https://ai-maturity-level1-24h-proposal-kyeonghwan-techs-projects.vercel.app/"
}, {
  lv: 2,
  score: "21 ~ 40점",
  hours: "18H",
  name: "AI 실무 활용 단계",
  target: "기본 사용 경험은 있으나 자동화 경험이 없는 조직",
  comp: "기초 4H + CDL 14H",
  tools: "Claude 중심 + 노코드 자동화",
  url: "https://ai-maturity-level2-18h-proposal-kyeonghwan-techs-projects.vercel.app/"
}, {
  lv: 3,
  score: "41 ~ 60점",
  hours: "12H",
  name: "AI 능숙 활용 단계",
  target: "프롬프트에 익숙하고 자동화를 일부 시도해본 조직",
  comp: "오리엔테이션 2H + CDL 10H",
  tools: "Claude · Agent SDK",
  url: "https://ai-maturity-level3-12h-proposal-kyeonghwan-techs-projects.vercel.app/"
}, {
  lv: 4,
  score: "61 ~ 80점",
  hours: "6H",
  name: "AI 전문가 단계",
  target: "이미 실무에서 AI 자동화를 하고 있는 조직",
  comp: "CDL 스프린트 · 실습 100%",
  tools: "Claude Code · MCP · Agent SDK",
  url: "https://ai-maturity-level4-6h-proposal-kyeonghwan-techs-projects.vercel.app/"
}];
const DIAGNOSIS_URL = "https://ai-level-check-seven.vercel.app/";

/* === 히어로 롤링 슬라이드 ===
   리드 계단의 입구: 브랜드 → 자료(가벼움) → 진단(중간). 상담은 브랜드 슬라이드의 주 CTA.
   h1 배열의 |...| 구간은 그라데이션 강조로 렌더링된다. */
const HERO_SLIDES = [{
  key: 'brand',
  visual: 'brand',
  tone: '#0d9488',
  badge: 'AI 시대의 IT 전문 기업교육 파트너',
  h1: ['AI 시대,', '우리 조직의 |IT 역량 격차|를', '어떻게 줄일 것인가'],
  desc: ['도서와 영상을 결합한 통합 학습 환경,', '4,000종 콘텐츠로 직무별·수준별 맞춤 교육을 설계합니다.'],
  primary: {
    label: '무료 상담 신청하기',
    track: 'hero_consult_click',
    act: {
      type: 'consult'
    }
  },
  secondary: {
    label: '과정 미리보기 →',
    track: 'hero_preview_click',
    act: {
      type: 'scroll',
      id: '과정안내'
    }
  }
}, {
  key: 'resource',
  visual: 'resource',
  tone: '#0ea5e9',
  badge: '무료 자료 · IT 프로젝트관리',
  h1: ['실무에 바로 쓰는', 'AI |프롬프트 25선|을', '무료로 받아보세요'],
  desc: ['프로젝트 기획·일정 관리·보고서 작성까지', '현업에서 검증된 프롬프트를 PDF 한 권으로 정리했습니다.'],
  primary: {
    label: '무료 다운로드',
    track: 'hero_resource_click',
    act: {
      type: 'popup',
      resourceName: 'IT프로젝트관리 프롬프트 모음집',
      resourceDesc: '프로젝트 기획·일정 관리·보고서 작성에 바로 쓰는 AI 프롬프트 PDF (25페이지)'
    }
  },
  secondary: {
    label: '다른 자료 보기 →',
    track: 'hero_more_resource_click',
    act: {
      type: 'scroll',
      id: '과정소개서'
    }
  }
}, {
  key: 'diagnosis',
  visual: 'diagnosis',
  tone: '#6366f1',
  badge: '3분 무료 진단',
  h1: ['우리 조직의', 'AI 활용 수준은', '|몇 단계|일까요'],
  desc: ['20개 문항에 답하면 4단계로 진단하고,', '수준에 맞는 교육 커리큘럼을 바로 제안해드립니다.'],
  primary: {
    label: '무료 진단 시작',
    track: 'hero_diagnosis_click',
    act: {
      type: 'link',
      url: DIAGNOSIS_URL
    }
  },
  secondary: {
    label: '4단계 살펴보기 →',
    track: 'hero_levels_click',
    act: {
      type: 'scroll',
      id: '진단'
    }
  }
}, {
  key: 'consult',
  visual: 'consult',
  tone: '#f59e0b',
  badge: '맞춤 커리큘럼 설계',
  h1: ['우리 회사에 맞는 교육,', '|전담 매니저|가', '함께 설계해드립니다'],
  desc: ['직무 분석부터 커리큘럼 구성·운영·성과 리포트까지.', '상담과 제안서는 무료이고, 3영업일 이내 연락드립니다.'],
  primary: {
    label: '무료 상담 신청',
    track: 'hero_consult2_click',
    act: {
      type: 'consult'
    }
  },
  secondary: {
    label: '도입 사례 보기 →',
    track: 'hero_case_click',
    act: {
      type: 'scroll',
      id: '고객사례'
    }
  }
}];

/* h1 한 줄을 렌더링 — |강조| 구간만 그라데이션 */
function heroLine(txt, li) {
  return /*#__PURE__*/React.createElement(React.Fragment, {
    key: li
  }, li > 0 && /*#__PURE__*/React.createElement("br", null), txt.split('|').map((p, i) => i % 2 ? /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "grad-text"
  }, p) : p));
}

/* === 오프라인 맞춤형 교육 레퍼런스 ===
   출처: AI 성숙도 표준 커리큘럼 제안서의 REFERENCES 블록 (기업 실명 · 현장 사진 · 로고) */
const OFFLINE_REFS = [
// TODO: 아이티센 정식 로고 확보 필요 — 제안서는 아이티센글로벌 로고를 대신 사용 중이라 비워 둠
{
  org: "아이티센",
  tag: "CDL · 챌린지 기반 실습",
  photo: "refs/itcen-photo.jpg",
  logo: null,
  stats: [["참여 인원", "26명 × 2기 (총 52명)"], ["만족도", "4.8 / 5.0"], ["결과물", "자동화 프로그램 60개+"]]
}, {
  org: "(재)강원테크노파크",
  tag: "AI 심화 실습 교육",
  photo: "refs/gwtp-photo.jpg",
  logo: "refs/gwtp-logo.png",
  stats: [["참여 인원", "임직원 99명"], ["만족도", "4.6 / 5.0"]]
}, {
  org: "(주)고려아카데미 컨설팅",
  tag: "Claude 업무자동화 교육",
  photo: "refs/koryo-photo.jpg",
  logo: "refs/koryo-logo.png",
  stats: [["참여 인원", "임직원 20명"], ["산출물", "개인별 업무자동화 프로그램"]]
}, {
  org: "켑코솔라(주)",
  tag: "Claude 기초 교육",
  photo: "refs/kepcosolar-photo.jpg",
  logo: "refs/kepcosolar-logo.png",
  stats: [["참여 인원", "임직원 15명"], ["범위", "사용법 ~ 직무 적용"]]
}, {
  org: "(주)위지트",
  tag: "AI 기초과정",
  photo: "refs/wizit-photo.jpg",
  logo: "refs/wizit-logo.png",
  stats: [["참여 인원", "약 50명"], ["진행 횟수", "2회"]]
}];

/* === 과정 소개서 9종 (Drive PDF) === */
const BROCHURES = [
// 신규 2개를 앞에 둔다. 번호는 화면에 안 보이고 GA4 추적 ID(brochure-NN)로만 쓴다.
{
  no: "10",
  name: "노코드로 직접 만드는 AI 에이전트",
  author: "김정민",
  cat: "AI 에이전트",
  set: 3,
  freePass: true
}, {
  no: "11",
  name: "클로드가 다 해줌",
  author: "임정",
  cat: "AI 활용",
  set: 3,
  freePass: true
}, {
  no: "01",
  name: "Meta 현직자에게 배우는 Claude Code로 생산성 10배 만들기",
  author: "조선미",
  cat: "바이브 코딩"
}, {
  no: "02",
  name: "KBS AI 크리에이터의 브랜드 톤을 살리는 AI 콘텐츠 제작",
  author: "조세희",
  cat: "AI 콘텐츠"
}, {
  no: "03",
  name: "n8n으로 시작하는 노코드 AI 자동화",
  author: "임근석",
  cat: "노코드 자동화"
}, {
  no: "04",
  name: "데이터 실무자의 사고력 강화 AI 인과추론 실무",
  author: "신진수",
  cat: "데이터·AI"
}, {
  no: "05",
  name: "OpenClaw 스타일 AI Agent 보안 관제 시스템 만들기",
  author: "정강민",
  cat: "AI 보안"
}, {
  no: "06",
  name: "일 잘하는 사람은 이렇게 챗GPT를 씁니다",
  author: "장병준",
  cat: "AI 활용"
}, {
  no: "07",
  name: "누구나 아는 나만 모르는 챗GPT&제미나이 by 누나IT",
  author: "이성원",
  cat: "AI 활용"
}, {
  no: "08",
  name: "혼자 공부하는 바이브 코딩 with 클로드 코드",
  author: "조태호",
  cat: "바이브 코딩"
}, {
  no: "09",
  name: "핸즈온 바이브 코딩: 패키지",
  author: "정도현",
  cat: "바이브 코딩"
}];
/* 히어로 하단 4칸 — 자산 숫자 3개 + 결과 숫자 1개.
   페이지에 실제로 적혀 있는 값만 쓴다. */
const HERO_STATS = [{
  number: "30",
  suffix: "년+",
  label: "IT 교육 경력"
}, {
  number: "4,000",
  suffix: "종+",
  label: "검증된 콘텐츠"
}, {
  number: "200",
  suffix: "개+",
  label: "도입 기업"
}, {
  number: "94",
  suffix: "%",
  label: "평균 교육 이수율"
}];
const stats = [{
  number: "30",
  suffix: "년+",
  label: "IT 교육 경력"
}, {
  number: "4,000",
  suffix: "종+",
  label: "검증된 콘텐츠"
}, {
  number: "200",
  suffix: "개+",
  label: "도입 기업"
}];

/* === 확장된 파트너 데이터 === */
const partnersByIndustry = {
  "IT/플랫폼": ["ITCEN GLOBAL", "Kakao Entertainment", "upstage", "MQNIC", "SYNERGION"],
  "공공/교육": ["KOSA", "강원테크노파크", "SOFTITECH"],
  "그룹사": ["ITCEN ENTEC", "ITCEN CTS", "ITCEN CLOIT", "ITCEN PNS", "ITCEN IN4U", "ITCEN CORE", "WITHCEN", "ITCEN JAPAN"],
  "글로벌": ["O'REILLY", "Packt", "ZKM 투케이엠시스템즈", "C'PLATFORM"]
};
const partnerTickerCompanies = [{
  name: "ITCEN GLOBAL",
  logo: "/logos/itcen_global.svg"
}, {
  name: "Kakao Entertainment"
}, {
  name: "MQNIC"
}, {
  name: "KOSA"
}, {
  name: "SOFTITECH",
  logo: "/logos/softitech.png"
}, {
  name: "SYNERGION",
  logo: "/logos/synergion.png"
}, {
  name: "ZKM 투케이엠시스템즈",
  logo: "/logos/zkm.png"
}, {
  name: "ITCEN ENTEC",
  logo: "/logos/itcen_entec.svg"
}, {
  name: "ITCEN CTS",
  logo: "/logos/itcen_cts.svg"
}, {
  name: "ITCEN CLOIT",
  logo: "/logos/itcen_cloit.svg"
}, {
  name: "ITCEN PNS",
  logo: "/logos/itcen_pns.svg"
}, {
  name: "ITCEN IN4U",
  logo: "/logos/itcen_in4u.png"
}, {
  name: "C'PLATFORM",
  logo: "/logos/cplatform.svg"
}, {
  name: "ITCEN CORE",
  logo: "/logos/itcen_core.svg"
}, {
  name: "WITHCEN",
  logo: "/logos/withcen.svg"
}, {
  name: "ITCEN JAPAN"
}, {
  name: "강원테크노파크"
}, {
  name: "upstage"
}, {
  name: "Packt"
}, {
  name: "O'REILLY",
  logo: "https://cdn.oreillystatic.com/images/sitewide-headers/oreilly_logo_mark_red.svg"
}];
const bigNumbers = [{
  prefix: "+",
  number: "94",
  suffix: "%",
  label: "평균 교육 이수율",
  sub: "업계 평균 대비 22%p 높음"
}, {
  prefix: "",
  number: "4.7",
  suffix: "/5.0",
  label: "수강 만족도",
  sub: "2024~2025 기업교육 기준"
}, {
  prefix: "",
  number: "120",
  suffix: "명+",
  label: "저자 직강 강사진",
  sub: "베스트셀러 저자 네트워크"
}, {
  prefix: "",
  number: "200",
  suffix: "개+",
  label: "도입 기업",
  sub: "다양한 산업군 기업교육 운영"
}];
const featuredCourses = [{
  title: "비개발자를 위한 AI 리터러시",
  level: "입문",
  duration: "4주",
  format: "온라인+오프라인",
  hot: true,
  desc: "ChatGPT, Copilot 등 AI 도구를 실무에 바로 적용하는 핵심 과정",
  tags: ["AI", "비개발자", "실습형"]
}, {
  title: "바이브 코딩으로 업무 자동화",
  level: "중급",
  duration: "6주",
  format: "온라인",
  hot: true,
  desc: "코딩 경험 없이도 AI와 대화하며 업무 자동화 앱을 직접 만드는 과정",
  tags: ["자동화", "노코드", "AI"]
}, {
  title: "LLM/RAG 아키텍처 실무",
  level: "고급",
  duration: "8주",
  format: "블렌디드",
  hot: false,
  desc: "사내 데이터 기반 RAG 시스템을 설계하고 구축하는 엔지니어 심화 과정",
  tags: ["LLM", "RAG", "엔지니어"]
}, {
  title: "경영자를 위한 AX 전략",
  level: "경영",
  duration: "2주",
  format: "오프라인 워크숍",
  hot: false,
  desc: "AI 시대 비즈니스 전환 전략을 수립하는 경영진 전용 집중 프로그램",
  tags: ["경영진", "전략", "워크숍"]
}];
const authorInstructors = [{
  name: "조태호",
  bookTitle: "혼자 공부하는 바이브 코딩 with 클로드 코드",
  coverImg: "https://cdn-prod.hanbit.co.kr/books/17ac732a-e5f0-4c64-bb09-2008b61dc3ab.png",
  bookUrl: "https://www.hanbit.co.kr/store/books/look.php?p_code=B1785590517",
  specialty: "AI · 바이브 코딩",
  badge: "베스트셀러"
}, {
  name: "장피엠",
  bookTitle: "일 잘하는 사람은 이렇게 챗GPT를 씁니다",
  coverImg: "https://cdn-prod.hanbit.co.kr/books/439a86bd-4b00-4b17-8158-c0d2d78b3beb.png",
  bookUrl: "https://www.hanbit.co.kr/store/books/look.php?p_code=B3935197098",
  specialty: "AI · 업무 자동화",
  badge: "베스트셀러"
}, {
  name: "정도현",
  bookTitle: "핸즈온 바이브 코딩",
  coverImg: "https://cdn-prod.hanbit.co.kr/books/b8e13e99-5a79-46ff-9588-813d41a8ef08.jpg",
  bookUrl: "https://www.hanbit.co.kr/store/books/look.php?p_code=B3757318997",
  specialty: "바이브 코딩 · 개발",
  badge: "베스트셀러"
}, {
  name: "이성원",
  bookTitle: "누구나 아는 나만 모르는 챗GPT(개정판)",
  coverImg: "https://cdn-prod.hanbit.co.kr/books/bc93f033-eda1-425b-8a4f-379e05737332.jpg",
  bookUrl: "https://www.hanbit.co.kr/store/books/look.php?p_code=B5891808606",
  specialty: "AI · 업무 활용",
  badge: "베스트셀러"
}, {
  name: "신진수",
  bookTitle: "실무로 통하는 인과추론 with 파이썬",
  coverImg: "https://cdn-prod.hanbit.co.kr/books/B6208936856_m.jpg",
  bookUrl: "https://www.hanbit.co.kr/store/books/look.php?p_code=B6208936856",
  specialty: "데이터 · 인과추론",
  badge: "베스트셀러"
}];
const comparisons = [{
  category: "학습 자료",
  traditional: "외부 영상 강의만 제공",
  hanbit: "도서 + 영상 + 실습 환경 통합"
}, {
  category: "강사진",
  traditional: "외부 강사 섭외 (검증 어려움)",
  hanbit: "베스트셀러 저자 직강 (120명+ 네트워크)"
}, {
  category: "커리큘럼",
  traditional: "범용 과정 그대로 적용",
  hanbit: "기업별 직무 분석 기반 맞춤 설계"
}, {
  category: "사후관리",
  traditional: "교육 종료 후 관계 종료",
  hanbit: "성과 분석 리포트 + 후속 과정 추천"
}, {
  category: "글로벌 콘텐츠",
  traditional: "번역 없는 해외 자료 링크",
  hanbit: "O'Reilly · Packt 한국어 독점 제공"
}, {
  category: "학습 깊이",
  traditional: "짧은 영상 위주 (이론만)",
  hanbit: "도서로 깊은 이해 → 영상으로 실습 연결"
}];
const painPoints = [{
  problem: "AI 도구를 도입했지만,\n임직원이 제대로 활용하지 못합니다",
  solution: "AI 리터러시 코스 + 업무 자동화 실습",
  icon: "🤖",
  tag: "AI 활용"
}, {
  problem: "개발팀과 비개발 직군 사이\n소통의 벽이 높습니다",
  solution: "IT 인프라 기초 + 최소한의 프로그래밍 과정",
  icon: "🔗",
  tag: "조직 소통"
}, {
  problem: "교육은 했는데,\n실무 적용률이 낮습니다",
  solution: "저자 직강 + 도서 연계 통합 학습 패키지",
  icon: "📊",
  tag: "실무 적용"
}];
const differentiators = [{
  num: "01",
  tag: "업계 유일",
  title: "도서와 영상을 결합한\n통합 학습 경험",
  desc: "4,000종의 IT 도서와 전문 강의를 하나의 학습 경로로 설계합니다. 이론은 책으로 깊이 있게, 실습은 영상으로 빠르게.",
  bullets: ["베스트셀러 IT 도서 교재 제공", "영상 강의 + 실습 환경 일체형", "자기주도 학습 → 워크숍 연계"],
  visual: "book"
}, {
  num: "02",
  tag: "O'Reilly · Packt 파트너",
  title: "글로벌 표준의\nIT 기술 콘텐츠",
  desc: "미국 O'Reilly, 영국 Packt 등 세계 최고의 IT 출판사 콘텐츠를 한국어로 독점 제공합니다.",
  bullets: ["글로벌 파트너 12개사 제휴", "최신 기술 트렌드 실시간 반영", "영문 원서 + 한국어판 동시 제공"],
  visual: "global"
}, {
  num: "03",
  tag: "전담 매니저 배정",
  title: "기획부터 성과 리포트까지\n엔드투엔드 책임",
  desc: "직무 분석부터 커리큘럼 설계, 학습 성과 리포트까지. 전담 매니저가 교육의 처음부터 끝까지 함께합니다.",
  bullets: ["직무별 역량 진단 → 맞춤 설계", "교육 중 실시간 LMS 모니터링", "교육 후 성과 분석 리포트 제공"],
  visual: "process"
}];
/* === 로드맵 데이터 — courses-data.json에서 런타임 로드 === */
let roadmapCategories = [];
const _OLD_DATA_START = [{
  key: "ai-usage",
  label: "AI 활용",
  count: 22,
  desc: "실무자 · 비개발자 관점 — 프롬프트 · 노코드 자동화 · 바이브 코딩",
  subcats: ["프롬프트 엔지니어링", "노코드 업무 자동화", "바이브 코딩", "콘텐츠 제작"],
  courses: [{
    title: "GPT와 오픈AI API로 시작하는 프롬프트 엔지니어링",
    sub: "프롬프트 엔지니어링",
    level: "초중급",
    brand: "Packt",
    dur: "2h 17m"
  }, {
    title: "실무자를 위한 프롬프트 디자인",
    sub: "프롬프트 엔지니어링",
    level: "입문",
    brand: "한빛",
    dur: "3h"
  }, {
    title: "Claude 고급 프롬프팅 기법",
    sub: "프롬프트 엔지니어링",
    level: "중급",
    brand: "한빛",
    dur: "4h"
  }, {
    title: "n8n으로 시작하는 노코드 AI 자동화",
    sub: "노코드 업무 자동화",
    level: "중급",
    brand: "한빛",
    dur: "7h 11m"
  }, {
    title: "Make(Integromat) 업무 자동화",
    sub: "노코드 업무 자동화",
    level: "입문",
    brand: "한빛",
    dur: "5h"
  }, {
    title: "Zapier + ChatGPT 워크플로우",
    sub: "노코드 업무 자동화",
    level: "입문",
    brand: "한빛",
    dur: "3h 30m"
  }, {
    title: "핸즈온 바이브 코딩: 데브옵스",
    sub: "바이브 코딩",
    level: "초중급",
    brand: "한빛",
    dur: "5h 28m"
  }, {
    title: "핸즈온 바이브 코딩: 백엔드",
    sub: "바이브 코딩",
    level: "초중급",
    brand: "한빛",
    dur: "6h 32m"
  }, {
    title: "바이브 코딩으로 업무 앱 만들기",
    sub: "바이브 코딩",
    level: "입문",
    brand: "한빛",
    dur: "4h"
  }, {
    title: "개발 생산성 향상을 위한 체크리스트 12가지",
    sub: "바이브 코딩",
    level: "중급",
    brand: "한빛",
    dur: "3h 2m"
  }]
}, {
  key: "ai-agent",
  label: "AI 에이전트",
  count: 30,
  desc: "에이전트 설계 · 멀티 에이전트 · MCP · 자율형 AI 시스템",
  subcats: ["에이전트 기초", "멀티 에이전트", "MCP · 도구 연결"],
  courses: [{
    title: "AI 에이전트 설계 입문",
    sub: "에이전트 기초",
    level: "입문",
    brand: "한빛",
    dur: "4h"
  }, {
    title: "LangChain 기반 에이전트 개발",
    sub: "에이전트 기초",
    level: "중급",
    brand: "한빛",
    dur: "8h"
  }, {
    title: "AI Agent Fundamentals",
    sub: "에이전트 기초",
    level: "중급",
    brand: "Packt",
    dur: "6h"
  }, {
    title: "멀티 에이전트 시스템 구축",
    sub: "멀티 에이전트",
    level: "고급",
    brand: "한빛",
    dur: "10h"
  }, {
    title: "CrewAI 실전 프로젝트",
    sub: "멀티 에이전트",
    level: "중급",
    brand: "한빛",
    dur: "6h"
  }, {
    title: "MCP 서버 구축과 도구 연결",
    sub: "MCP · 도구 연결",
    level: "중급",
    brand: "한빛",
    dur: "5h"
  }, {
    title: "Function Calling 완벽 가이드",
    sub: "MCP · 도구 연결",
    level: "초중급",
    brand: "한빛",
    dur: "4h"
  }]
}, {
  key: "dx-strategy",
  label: "DX 전략",
  count: 12,
  desc: "경영진 · 리더 대상 — AI 전환 전략 · 데이터 기반 의사결정",
  subcats: ["AX 전략", "디지털 전환", "데이터 의사결정"],
  courses: [{
    title: "경영자를 위한 AX 전략",
    sub: "AX 전략",
    level: "중급",
    brand: "한빛",
    dur: "2주 워크숍"
  }, {
    title: "AI 시대 비즈니스 모델 혁신",
    sub: "AX 전략",
    level: "고급",
    brand: "한빛",
    dur: "1주"
  }, {
    title: "디지털 전환 로드맵 수립",
    sub: "디지털 전환",
    level: "중급",
    brand: "한빛",
    dur: "8h"
  }, {
    title: "데이터 기반 의사결정 프레임워크",
    sub: "데이터 의사결정",
    level: "입문",
    brand: "한빛",
    dur: "6h"
  }]
}, {
  key: "data-science",
  label: "데이터사이언스",
  count: 28,
  desc: "데이터 분석 · 머신러닝 · 딥러닝 · MLOps",
  subcats: ["데이터 분석", "머신러닝", "딥러닝 · LLM"],
  courses: [{
    title: "데이터 리터러시 입문",
    sub: "데이터 분석",
    level: "입문",
    brand: "한빛",
    dur: "4h"
  }, {
    title: "Python 데이터 분석",
    sub: "데이터 분석",
    level: "중급",
    brand: "한빛",
    dur: "8h"
  }, {
    title: "SQL 데이터 분석 기초",
    sub: "데이터 분석",
    level: "입문",
    brand: "한빛",
    dur: "5h"
  }, {
    title: "혼자 공부하는 머신러닝+딥러닝",
    sub: "머신러닝",
    level: "입문",
    brand: "한빛",
    dur: "12h"
  }, {
    title: "사이킷런 실무 머신러닝",
    sub: "머신러닝",
    level: "중급",
    brand: "한빛",
    dur: "10h"
  }, {
    title: "LLM/RAG 아키텍처 실무",
    sub: "딥러닝 · LLM",
    level: "고급",
    brand: "한빛",
    dur: "8주"
  }, {
    title: "Fine-tuning LLMs",
    sub: "딥러닝 · LLM",
    level: "고급",
    brand: "Packt",
    dur: "6h"
  }]
}, {
  key: "sw-dev",
  label: "SW 개발",
  count: 31,
  desc: "프로그래밍 언어 · 프레임워크 · 백엔드 · 아키텍처",
  subcats: ["Python", "JavaScript · Node.js", "Java · Spring"],
  courses: [{
    title: "혼자 공부하는 파이썬",
    sub: "Python",
    level: "입문",
    brand: "한빛",
    dur: "8h"
  }, {
    title: "파이썬 중급 프로그래밍",
    sub: "Python",
    level: "중급",
    brand: "한빛",
    dur: "10h"
  }, {
    title: "Node.js 교과서",
    sub: "JavaScript · Node.js",
    level: "중급",
    brand: "한빛",
    dur: "12h"
  }, {
    title: "React 실전 프로젝트",
    sub: "JavaScript · Node.js",
    level: "중급",
    brand: "한빛",
    dur: "8h"
  }, {
    title: "Java · Spring Boot 실무",
    sub: "Java · Spring",
    level: "중급",
    brand: "한빛",
    dur: "10h"
  }, {
    title: "클린 코드 & 리팩터링",
    sub: "Java · Spring",
    level: "고급",
    brand: "한빛",
    dur: "6h"
  }]
}, {
  key: "cloud",
  label: "클라우드",
  count: 4,
  desc: "AWS · Docker · Kubernetes · 클라우드 네이티브",
  subcats: ["AWS", "컨테이너 · K8s"],
  courses: [{
    title: "AWS 기초 · 실습",
    sub: "AWS",
    level: "입문",
    brand: "한빛",
    dur: "6h"
  }, {
    title: "AWS 아키텍처 설계",
    sub: "AWS",
    level: "중급",
    brand: "Packt",
    dur: "8h"
  }, {
    title: "Docker · Kubernetes 실무",
    sub: "컨테이너 · K8s",
    level: "중급",
    brand: "한빛",
    dur: "10h"
  }]
}, {
  key: "security",
  label: "보안",
  count: 1,
  desc: "정보보안 · 클라우드 보안 · AI 보안 윤리",
  subcats: ["보안 기초", "클라우드 보안"],
  courses: [{
    title: "정보보안 기초",
    sub: "보안 기초",
    level: "입문",
    brand: "한빛",
    dur: "5h"
  }, {
    title: "클라우드 보안 실무",
    sub: "클라우드 보안",
    level: "중급",
    brand: "한빛",
    dur: "6h"
  }]
}, {
  key: "db",
  label: "DB",
  count: 7,
  desc: "SQL · NoSQL · 데이터베이스 설계 · 운영",
  subcats: ["SQL · RDB", "NoSQL"],
  courses: [{
    title: "SQL 첫걸음",
    sub: "SQL · RDB",
    level: "입문",
    brand: "한빛",
    dur: "4h"
  }, {
    title: "데이터베이스 설계와 최적화",
    sub: "SQL · RDB",
    level: "중급",
    brand: "한빛",
    dur: "8h"
  }, {
    title: "MongoDB 실무",
    sub: "NoSQL",
    level: "중급",
    brand: "Packt",
    dur: "5h"
  }]
}, {
  key: "it-infra",
  label: "IT 인프라",
  count: 9,
  desc: "네트워크 · 리눅스 · IT 교양 · 비개발자 IT 기초",
  subcats: ["IT 기초", "네트워크 · 리눅스"],
  courses: [{
    title: "비개발자를 위한 IT 교양",
    sub: "IT 기초",
    level: "입문",
    brand: "한빛",
    dur: "4h"
  }, {
    title: "AI 리터러시",
    sub: "IT 기초",
    level: "입문",
    brand: "한빛",
    dur: "3h"
  }, {
    title: "리눅스 기초와 실습",
    sub: "네트워크 · 리눅스",
    level: "입문",
    brand: "한빛",
    dur: "6h"
  }, {
    title: "네트워크 인프라 이해하기",
    sub: "네트워크 · 리눅스",
    level: "중급",
    brand: "한빛",
    dur: "5h"
  }]
}];
/* 위 _OLD_DATA_START는 미사용 — JSON에서 로드 */
const LEVELS = ["심화", "중급", "초중급", "입문"];
const levelColors = {
  "입문": "#0d9488",
  "초중급": "#0891b2",
  "중급": "#2563eb",
  "심화": "#7c3aed"
};
const brandColors = {
  "한빛Original": "#e89a3c",
  "Packt": "#9ca3af",
  "Upstage": "#a78bfa",
  "한빛랩스": "#f472b6"
};
const courseData = {};
const caseStudies = [{
  company: "A사 (IT/플랫폼, 500명+)",
  challenge: "전사 AI 전환을 위한 비개발 직군의 AI 리터러시 교육 필요",
  course: "AI 리터러시 코스 + 업무 자동화 실습 (8주)",
  results: ["교육 이수율 94%", "만족도 4.7/5.0", "업무 자동화 적용 32건"],
  quote: "도서와 영상을 결합한 학습 방식 덕분에 실무 적용까지 연결되었습니다.",
  quoter: "HR팀 교육 담당자"
}, {
  company: "B사 (제조업, 1,000명+)",
  challenge: "신입 개발자 온보딩 교육 체계 수립",
  course: "IT 인프라 기초 + 프로그래밍 심화 (12주)",
  results: ["온보딩 기간 40% 단축", "기술 평가 점수 28% 향상"],
  quote: "저자 직강으로 현장 질문에 즉각 답변받을 수 있어 효과적이었습니다.",
  quoter: "CTO실 기술교육 매니저"
}, {
  company: "C사 (금융, 300명+)",
  challenge: "경영진 대상 AX 전략 수립 역량 강화",
  course: "AX 전략 코스 + 경영자 워크숍 (4주)",
  results: ["참여 임원 만족도 4.8/5.0", "AI 전환 로드맵 3건 도출"],
  quote: "한빛미디어 도서를 사전에 읽고 워크숍에 참여하니 깊이가 달랐습니다.",
  quoter: "경영기획실장"
}];
const processSteps = [{
  step: "01",
  title: "상담 및 요구조사",
  desc: "기업 니즈 파악\n직무별 역량 진단",
  icon: "💬"
}, {
  step: "02",
  title: "제안서 및 설계",
  desc: "커리큘럼 구성 설계\n비용 및 일정 협의",
  icon: "📋"
}, {
  step: "03",
  title: "실행 및 운영",
  desc: "교육 진행 · 도서 제공\nLMS 학습관리",
  icon: "🚀"
}, {
  step: "04",
  title: "평가 및 사후관리",
  desc: "성과 분석 리포트\n개선 과정 설계",
  icon: "📈"
}];
const faqs = [{
  q: "최소 수강 인원은 몇 명인가요?",
  a: "10명 이상부터 기업교육 프로그램을 운영하실 수 있습니다. 소규모 팀의 경우 별도 상담을 통해 맞춤 방안을 제안드립니다."
}, {
  q: "온라인/오프라인/블렌디드 모두 가능한가요?",
  a: "네, 모든 형태로 운영 가능합니다. 기업 환경에 맞는 최적의 학습 방식을 함께 설계해드립니다."
}, {
  q: "교육 기간은 보통 얼마나 걸리나요?",
  a: "과정에 따라 1일 특강부터 12주 심화 프로그램까지 다양합니다. 기업 일정에 맞춰 유연하게 조정 가능합니다."
}, {
  q: "수료증/인증서가 발급되나요?",
  a: "한빛미디어 명의의 수료 인증서가 발급됩니다."
}, {
  q: "비용은 어떻게 산정되나요?",
  a: "교육 인원, 기간, 과정 난이도에 따라 맞춤 견적을 제공합니다. 상담 시 예산 범위를 알려주시면 최적의 프로그램을 제안드립니다."
}, {
  q: "커리큘럼을 우리 회사 상황에 맞게 커스터마이징할 수 있나요?",
  a: "네, 기업 업종·직무·현재 역량 수준에 맞게 커리큘럼을 100% 커스터마이징합니다. 사전 니즈 조사 → 커리큘럼 설계 → 파일럿 강의 순으로 진행합니다."
}, {
  q: "LMS(학습관리시스템)를 제공하나요?",
  a: "자체 LMS 연동 또는 한빛미디어 제공 플랫폼을 활용할 수 있습니다. 수강 현황·진도율·퀴즈 결과를 실시간으로 확인하실 수 있습니다."
}, {
  q: "법인 세금계산서 발급이 가능한가요?",
  a: "네, 법인 세금계산서 발급이 가능합니다. 계약 후 담당자와 세금계산서 발행 정보를 안내드립니다. 선불·후불 결제 모두 협의 가능합니다."
}, {
  q: "교육 후 사후 지원은 어떻게 이루어지나요?",
  a: "교육 수료 후 1개월간 강사 Q&A 채널을 운영하며, 추가 심화 과정·후속 워크숍도 연계 가능합니다. 장기 파트너십을 맺은 기업에는 연간 학습 로드맵 컨설팅도 제공합니다."
}];
const partners = ["ITCEN GLOBAL", "Kakao Entertainment", "MQNIC", "KOSA", "SOFTITECH", "SYNERGION", "upstage", "Packt", "O'REILLY", "강원테크노파크"];
function AnimatedNumber({
  target,
  suffix
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setVisible(true);
    }, {
      threshold: 0.5
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    const num = parseInt(target.replace(/,/g, ""));
    const duration = 1500;
    const step = Math.ceil(num / (duration / 16));
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= num) {
        current = num;
        clearInterval(timer);
      }
      setCount(current);
    }, 16);
    return () => clearInterval(timer);
  }, [visible, target]);
  const formatted = count.toLocaleString();
  return /*#__PURE__*/React.createElement("span", {
    ref: ref
  }, formatted, suffix);
}

/* === 행태 분석 트래커 === */
const PromoAnalytics = {
  events: [],
  track(eventType, slotId, extra) {
    const event = {
      type: eventType,
      slotId,
      timestamp: new Date().toISOString(),
      page: window.location.pathname,
      ...extra
    };
    this.events.push(event);
    console.log('[Promo Analytics]', eventType, slotId, extra || '');
    // dataLayer 푸시 (GTM/GA 연동용)
    if (window.dataLayer) {
      window.dataLayer.push({
        event: 'promo_' + eventType,
        promo_slot: slotId,
        ...extra
      });
    }
  },
  trackView(slotId) {
    this.track('view', slotId);
  },
  trackClick(slotId, actionType) {
    this.track('click', slotId, {
      actionType
    });
    if (typeof gtag === 'function') gtag('event', 'promo_' + slotId + '_click', {
      action_type: actionType
    });
  },
  trackSubmit(slotId, resourceName) {
    this.track('submit', slotId, {
      resourceName
    });
  }
};
window.dataLayer = window.dataLayer || [];

/* === 뷰 트래킹 훅 === */
function useViewTracking(slotId, active) {
  const ref = useRef(null);
  const tracked = useRef(false);
  useEffect(() => {
    if (!active || tracked.current || !ref.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !tracked.current) {
        tracked.current = true;
        PromoAnalytics.trackView(slotId);
      }
    }, {
      threshold: 0.3
    });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [slotId, active]);
  return ref;
}

/* === 히어로 우측 비주얼 3종 — 슬라이드마다 교체 === */
function HeroVisualBrand() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel",
    style: {
      position: "absolute",
      top: 44,
      left: "50%",
      transform: "translateX(-50%)",
      width: 364,
      zIndex: 1,
      boxShadow: "var(--shadow-lg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel-inner"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: "var(--radius-sm)",
      background: "linear-gradient(135deg, var(--color-primary-normal), #2bc6ff)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 19,
      color: "#fff"
    }
  }, "\u2726"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: "var(--color-label-strong)",
      letterSpacing: -0.3
    }
  }, "AI \uB9DE\uCDA4 \uB7EC\uB2DD \uD2B8\uB799"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--color-label-alternative)"
    }
  }, "\uC9C1\uBB34\xB7\uC218\uC900\uBCC4 \uC790\uB3D9 \uC124\uACC4")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: "var(--color-label-assistive)",
      background: "var(--color-fill-normal)",
      padding: "4px 9px",
      borderRadius: "var(--radius-pill)"
    }
  }, "\uC608\uC2DC \uD654\uBA74")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 13,
      marginBottom: 18
    }
  }, [{
    n: "데이터 분석",
    v: 78
  }, {
    n: "머신러닝",
    v: 62
  }, {
    n: "클라우드 인프라",
    v: 45
  }].map((sk, i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "var(--color-label-neutral)"
    }
  }, sk.n), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: "var(--color-primary-heavy)"
    }
  }, sk.v, "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 7,
      borderRadius: "var(--radius-pill)",
      background: "var(--color-fill-normal)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "skill-fill",
    style: {
      width: sk.v + "%",
      height: "100%",
      borderRadius: "var(--radius-pill)",
      background: "linear-gradient(90deg, var(--color-primary-normal), #2bc6ff)"
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--color-line-alternative)",
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--color-label-alternative)",
      marginBottom: 10
    }
  }, "\uC6D4\uAC04 \uD559\uC2B5 \uD65C\uB3D9"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: 7,
      height: 44
    }
  }, [40, 56, 48, 72, 65, 88, 80].map((h, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      height: h + "%",
      borderRadius: "var(--radius-xs)",
      background: i >= 5 ? "var(--color-primary-normal)" : "var(--color-primary-soft)"
    }
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "hero-float-card card-2",
    style: {
      top: 0,
      right: -12,
      width: 178
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--color-label-alternative)",
      marginBottom: 8
    }
  }, "\uD3C9\uADE0 \uC774\uC218\uC728"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 30,
      fontWeight: 800,
      color: "var(--color-primary-heavy)",
      letterSpacing: -1
    }
  }, "94%"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: "var(--color-status-positive)"
    }
  }, "\u25B2 22%p")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--color-label-assistive)",
      marginTop: 2
    }
  }, "\uC5C5\uACC4 \uD3C9\uADE0 \uB300\uBE44")), /*#__PURE__*/React.createElement("div", {
    className: "hero-float-card card-3",
    style: {
      bottom: 24,
      left: -16,
      width: 226
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      marginBottom: 11
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: "var(--radius-sm)",
      background: "var(--color-primary-tint)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 17
    }
  }, "\uD83D\uDCDA"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: "var(--color-label-strong)"
    }
  }, "\uB3C4\uC11C+\uC601\uC0C1 \uD1B5\uD569 \uD559\uC2B5"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--color-label-alternative)"
    }
  }, "\uC5C5\uACC4 \uC720\uC77C \xB7 O'Reilly \xB7 Packt"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 5
    }
  }, ["Python", "AI", "Cloud"].map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      fontSize: 10,
      fontWeight: 600,
      color: "var(--color-primary-heavy)",
      background: "var(--color-primary-tint)",
      padding: "3px 9px",
      borderRadius: "var(--radius-pill)"
    }
  }, t)))));
}
function HeroVisualResource() {
  const rows = [{
    no: '01',
    t: '프로젝트 킥오프 기획서 초안 작성'
  }, {
    no: '02',
    t: 'WBS·마일스톤 자동 분해'
  }, {
    no: '03',
    t: '주간 진척 보고서 요약'
  }, {
    no: '04',
    t: '리스크 식별 및 대응안 도출'
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel",
    style: {
      position: "absolute",
      top: 52,
      left: "50%",
      transform: "translateX(-50%)",
      width: 364,
      zIndex: 1,
      boxShadow: "var(--shadow-lg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel-inner"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: "var(--radius-sm)",
      background: "linear-gradient(135deg, #0d9488, #2dd4bf)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 18,
      color: "#fff"
    }
  }, "PDF"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: "var(--color-label-strong)",
      letterSpacing: -0.3
    }
  }, "IT \uD504\uB85C\uC81D\uD2B8\uAD00\uB9AC \uD504\uB86C\uD504\uD2B8"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--color-label-alternative)"
    }
  }, "25\uD398\uC774\uC9C0 \xB7 \uD504\uB86C\uD504\uD2B8 25\uAC1C")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: "var(--color-primary-heavy)",
      background: "var(--color-primary-tint)",
      padding: "4px 9px",
      borderRadius: "var(--radius-pill)"
    }
  }, "\uBB34\uB8CC")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 9,
      marginBottom: 16
    }
  }, rows.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 12px",
      borderRadius: "var(--radius-sm)",
      background: "var(--color-bg-alternative)",
      border: "1px solid var(--color-line-alternative)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 800,
      color: "var(--color-primary-heavy)",
      fontVariantNumeric: "tabular-nums"
    }
  }, r.no), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "var(--color-label-neutral)",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, r.t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--color-line-alternative)",
      paddingTop: 13,
      display: "flex",
      alignItems: "center",
      gap: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--color-label-alternative)"
    }
  }, "\uC678 21\uAC1C \uD504\uB86C\uD504\uD2B8 \uC218\uB85D"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      fontSize: 11,
      fontWeight: 700,
      color: "var(--color-primary-heavy)"
    }
  }, "\uBCF5\uC0AC\uD574\uC11C \uBC14\uB85C \uC0AC\uC6A9 \u2192")))), /*#__PURE__*/React.createElement("div", {
    className: "hero-float-card card-2",
    style: {
      top: 6,
      right: -10,
      width: 190
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: "var(--radius-sm)",
      background: "var(--color-primary-tint)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 16
    }
  }, "\u2709\uFE0F"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: "var(--color-label-strong)"
    }
  }, "\uC774\uBA54\uC77C\uB85C \uC989\uC2DC \uBC1C\uC1A1"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--color-label-alternative)"
    }
  }, "\uC2E0\uCCAD \uD6C4 \uBC14\uB85C \uBC1B\uC544\uBCF4\uC138\uC694")))), /*#__PURE__*/React.createElement("div", {
    className: "hero-float-card card-3",
    style: {
      bottom: 20,
      left: -18,
      width: 246
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--color-label-alternative)",
      marginBottom: 10
    }
  }, "\uC774\uB7F0 \uC5C5\uBB34\uC5D0 \uC501\uB2C8\uB2E4"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 5
    }
  }, ["기획", "일정 관리", "보고서"].map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      fontSize: 10,
      fontWeight: 600,
      color: "var(--color-primary-heavy)",
      background: "var(--color-primary-tint)",
      padding: "3px 9px",
      borderRadius: "var(--radius-pill)"
    }
  }, t)))));
}
function HeroVisualDiagnosis() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel",
    style: {
      position: "absolute",
      top: 40,
      left: "50%",
      transform: "translateX(-50%)",
      width: 364,
      zIndex: 1,
      boxShadow: "var(--shadow-lg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel-inner"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: "var(--radius-sm)",
      background: "linear-gradient(135deg, #6366f1, #2dd4bf)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 18,
      color: "#fff"
    }
  }, "\uD83D\uDCCA"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: "var(--color-label-strong)",
      letterSpacing: -0.3
    }
  }, "AI \uC131\uC219\uB3C4 \uC9C4\uB2E8"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--color-label-alternative)"
    }
  }, "20\uBB38\uD56D \xB7 \uC57D 3\uBD84 \uC18C\uC694")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: "var(--color-label-assistive)",
      background: "var(--color-fill-normal)",
      padding: "4px 9px",
      borderRadius: "var(--radius-pill)"
    }
  }, "\uC608\uC2DC")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--color-label-alternative)"
    }
  }, "\uC9C4\uB2E8 \uC810\uC218"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 800,
      color: "var(--color-primary-heavy)",
      fontVariantNumeric: "tabular-nums"
    }
  }, "34 / 80\uC810")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      borderRadius: "var(--radius-pill)",
      background: "var(--color-fill-normal)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "skill-fill",
    style: {
      width: "42%",
      height: "100%",
      borderRadius: "var(--radius-pill)",
      background: "linear-gradient(90deg, #6366f1, var(--color-primary-normal))"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 7
    }
  }, MATURITY_LEVELS.map(lv => {
    const on = lv.lv === 2;
    return /*#__PURE__*/React.createElement("div", {
      key: lv.lv,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "9px 12px",
        borderRadius: "var(--radius-sm)",
        background: on ? "var(--color-primary-tint)" : "var(--color-bg-alternative)",
        border: "1px solid " + (on ? "var(--color-primary-normal)" : "var(--color-line-alternative)")
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 20,
        height: 20,
        borderRadius: "var(--radius-xs)",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 10,
        fontWeight: 800,
        color: on ? "#fff" : "var(--color-label-assistive)",
        background: on ? "var(--color-primary-normal)" : "var(--color-fill-normal)"
      }
    }, lv.lv), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: on ? 800 : 600,
        color: on ? "var(--color-primary-heavy)" : "var(--color-label-neutral)"
      }
    }, lv.name), /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: "auto",
        fontSize: 11,
        fontWeight: 700,
        color: on ? "var(--color-primary-heavy)" : "var(--color-label-assistive)"
      }
    }, lv.hours));
  })))), /*#__PURE__*/React.createElement("div", {
    className: "hero-float-card card-2",
    style: {
      top: 0,
      right: -10,
      width: 172
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--color-label-alternative)",
      marginBottom: 6
    }
  }, "\uC18C\uC694 \uC2DC\uAC04"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 30,
      fontWeight: 800,
      color: "var(--color-primary-heavy)",
      letterSpacing: -1
    }
  }, "3"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-label-neutral)"
    }
  }, "\uBD84")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--color-label-assistive)",
      marginTop: 2
    }
  }, "\uBB38\uD56D 20\uAC1C \xB7 \uB85C\uADF8\uC778 \uBD88\uD544\uC694")), /*#__PURE__*/React.createElement("div", {
    className: "hero-float-card card-3",
    style: {
      bottom: 16,
      left: -18,
      width: 244
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: "var(--radius-sm)",
      background: "var(--color-primary-tint)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 16
    }
  }, "\uD83D\uDDC2\uFE0F"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: "var(--color-label-strong)"
    }
  }, "\uB2E8\uACC4\uBCC4 \uCEE4\uB9AC\uD058\uB7FC \uC790\uB3D9 \uB9E4\uCE6D"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--color-label-alternative)"
    }
  }, "6H \xB7 12H \xB7 18H \xB7 24H \uACFC\uC815")))));
}
function HeroVisualConsult() {
  const steps = [{
    n: '01',
    t: '상담 신청',
    d: '3영업일 이내 연락',
    done: true
  }, {
    n: '02',
    t: '요구사항 분석',
    d: '직무·인원·수준 파악'
  }, {
    n: '03',
    t: '커리큘럼 설계',
    d: '과정 조합 + 일정'
  }, {
    n: '04',
    t: '제안서 전달',
    d: '견적 포함 · 무료'
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel",
    style: {
      position: "absolute",
      top: 98,
      right: 0,
      width: 352,
      zIndex: 1,
      boxShadow: "var(--shadow-lg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel-inner"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: "var(--radius-sm)",
      background: "linear-gradient(135deg, #f59e0b, #0d9488)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 18,
      color: "#fff"
    }
  }, "\uD83D\uDCAC"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: "var(--color-label-strong)",
      letterSpacing: -0.3
    }
  }, "\uBB34\uB8CC \uAD50\uC721 \uC0C1\uB2F4"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--color-label-alternative)"
    }
  }, "\uC804\uB2F4 \uB9E4\uB2C8\uC800 1:1 \uC9C4\uD589")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: "#b45309",
      background: "#fef3c7",
      padding: "4px 9px",
      borderRadius: "var(--radius-pill)"
    }
  }, "\uBB34\uB8CC")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 0
    }
  }, steps.map((st, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      gap: 12,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: "50%",
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 9,
      fontWeight: 800,
      color: st.done ? "#fff" : "var(--color-label-assistive)",
      background: st.done ? "var(--color-primary-normal)" : "var(--color-fill-normal)"
    }
  }, st.done ? "✓" : st.n), i < steps.length - 1 && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 2,
      flex: 1,
      minHeight: 18,
      background: "var(--color-line-alternative)"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: i < steps.length - 1 ? 14 : 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: "var(--color-label-strong)"
    }
  }, st.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--color-label-alternative)",
      marginTop: 2
    }
  }, st.d))))))), /*#__PURE__*/React.createElement("div", {
    className: "hero-float-card card-2",
    style: {
      top: 0,
      left: -22,
      right: "auto",
      width: 188,
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--color-label-alternative)",
      marginBottom: 6
    }
  }, "\uC9C0\uAE08\uAE4C\uC9C0"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 30,
      fontWeight: 800,
      color: "var(--color-primary-heavy)",
      letterSpacing: -1
    }
  }, "200"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-label-neutral)"
    }
  }, "\uAC1C+ \uAE30\uC5C5")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--color-label-assistive)",
      marginTop: 2
    }
  }, "\uAD50\uC721 \uB3C4\uC785\xB7\uC6B4\uC601 \uACBD\uD5D8")), /*#__PURE__*/React.createElement("div", {
    className: "hero-float-card card-3",
    style: {
      bottom: 26,
      left: 6,
      width: 244,
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: "var(--radius-sm)",
      background: "#fef3c7",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 16
    }
  }, "\uD83D\uDCC4"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: "var(--color-label-strong)"
    }
  }, "\uCEE4\uB9AC\uD058\uB7FC \uC81C\uC548\uC11C \uBB34\uB8CC"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--color-label-alternative)"
    }
  }, "\uACAC\uC801\xB7\uC77C\uC815 \uD3EC\uD568\uD574 \uBCF4\uB0B4\uB4DC\uB9BD\uB2C8\uB2E4")))));
}

/* === 하위 페이지 전용 비주얼 === */
function HeroVisualOffline() {
  /* 사진은 본문 레퍼런스 섹션에 기업명·로고·수치와 함께 이미 있다.
     히어로에 다시 깔면 중복이고, 흐림 처리된 스냅사진만으로는 톤도 안 맞는다.
     여기서는 '집합 교육이 어떻게 굴러가는지'를 구조로 보여준다. */
  const rows = [['교육 주제', '우리 회사 업무 자동화'], ['대상', '기획 · PM 직군'], ['기간', '2일 · 12시간'], ['장소', '사내 교육장 또는 외부']];
  const days = [{
    d: 'DAY 1',
    t: '과제 정의 → 도구 실습',
    s: '실제 업무에서 과제를 고른다'
  }, {
    d: 'DAY 2',
    t: '팀별 구현 → 결과 발표',
    s: '강사 코칭 아래 직접 만든다'
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel",
    style: {
      position: "absolute",
      top: 36,
      right: 0,
      width: 372,
      zIndex: 1,
      boxShadow: "var(--shadow-lg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel-inner"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      letterSpacing: 1.2,
      color: "var(--color-label-assistive)"
    }
  }, "OFFLINE PROGRAM"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      fontSize: 10,
      fontWeight: 700,
      color: "var(--color-label-assistive)",
      background: "var(--color-fill-normal)",
      padding: "4px 9px",
      borderRadius: "var(--radius-pill)"
    }
  }, "\uC124\uACC4 \uC608\uC2DC")), /*#__PURE__*/React.createElement("dl", {
    style: {
      margin: 0,
      display: "grid",
      gridTemplateColumns: "auto 1fr",
      rowGap: 9,
      columnGap: 14
    }
  }, rows.map(([k, v]) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: k
  }, /*#__PURE__*/React.createElement("dt", {
    style: {
      fontSize: 12,
      color: "var(--color-label-alternative)",
      whiteSpace: "nowrap"
    }
  }, k), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: 0,
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-label-strong)",
      textAlign: "right"
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "18px 0 0",
      paddingTop: 16,
      borderTop: "1px solid var(--color-line-alternative)",
      display: "flex",
      flexDirection: "column",
      gap: 13
    }
  }, days.map((x, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      gap: 11
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      fontSize: 10,
      fontWeight: 800,
      letterSpacing: 0.4,
      color: "#fff",
      background: "var(--color-primary-cta)",
      padding: "4px 8px",
      borderRadius: "var(--radius-xs)",
      height: "fit-content"
    }
  }, x.d), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-label-strong)",
      lineHeight: 1.45
    }
  }, x.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: "var(--color-label-alternative)",
      marginTop: 2
    }
  }, x.s))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      padding: "13px 14px",
      borderRadius: "var(--radius-sm)",
      background: "var(--color-primary-tint)",
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: "var(--color-primary-heavy)",
      whiteSpace: "nowrap"
    }
  }, "\uAD50\uC721\uC774 \uB05D\uB098\uBA74"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      fontSize: 12.5,
      fontWeight: 800,
      color: "var(--color-label-strong)",
      textAlign: "right"
    }
  }, "\uAC01\uC790 \uC4F0\uB294 \uC790\uB3D9\uD654 \uD504\uB85C\uADF8\uB7A8 1\uAC1C")))), /*#__PURE__*/React.createElement("div", {
    className: "hero-float-card card-3",
    style: {
      bottom: 4,
      left: -14,
      width: 238,
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: "var(--radius-sm)",
      background: "var(--color-primary-tint)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 15,
      fontWeight: 800,
      color: "var(--color-primary-heavy)"
    }
  }, "2"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: "var(--color-label-strong)"
    }
  }, "\uC804\uBB38 \uAC15\uC0AC + \uC804\uB2F4 \uB9E4\uB2C8\uC800"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: "var(--color-label-alternative)"
    }
  }, "\uD604\uC7A5 \uC138\uD305\uBD80\uD130 \uC6B4\uC601\uAE4C\uC9C0 \uB3D9\uD589")))));
}
function HeroVisualCurriculum() {
  const tiers = [{
    lv: '01',
    n: '이해',
    s: 'AI 활용',
    c: '#0d9488',
    w: '100%',
    cnt: '9개 과정'
  }, {
    lv: '02',
    n: '적용',
    s: 'AI 구축',
    c: '#0ea5e9',
    w: '86%',
    cnt: '15개 과정'
  }, {
    lv: '03',
    n: '창조',
    s: '실전 CDL',
    c: '#6366f1',
    w: '72%',
    cnt: '1개 과정'
  }, {
    lv: '04',
    n: '전문가',
    s: '사내 전파',
    c: '#f59e0b',
    w: '58%',
    cnt: '맞춤 설계'
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "ai-panel",
    style: {
      position: 'absolute',
      top: 44,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 372,
      zIndex: 1,
      boxShadow: 'var(--shadow-lg)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel-inner"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      letterSpacing: 1,
      color: 'var(--color-label-assistive)',
      marginBottom: 14
    }
  }, "COURSE ROADMAP"), tiers.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      marginBottom: i < tiers.length - 1 ? 14 : 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 800,
      color: t.c,
      fontVariantNumeric: 'tabular-nums'
    }
  }, t.lv), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      fontWeight: 800,
      color: 'var(--color-label-strong)'
    }
  }, t.n), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--color-label-alternative)'
    }
  }, t.s), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 11,
      fontWeight: 700,
      color: t.c
    }
  }, t.cnt)), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8,
      borderRadius: "var(--radius-pill)",
      background: 'var(--color-fill-normal)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "skill-fill",
    style: {
      width: t.w,
      height: '100%',
      borderRadius: "var(--radius-pill)",
      background: t.c
    }
  }))))));
}
function HeroVisualCases() {
  const refs = [{
    logo: 'refs/itcen-global-logo.png',
    name: '아이티센글로벌'
  }, {
    logo: 'refs/koryo-logo.png',
    name: '고려아카데미'
  }, {
    logo: 'refs/kepcosolar-logo.png',
    name: '한전솔라'
  }, {
    logo: 'refs/gwtp-logo.png',
    name: '강원테크노파크'
  }, {
    logo: 'refs/wizit-logo.png',
    name: '위즈아이티'
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "case-grid"
  }, refs.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "case-tile"
  }, /*#__PURE__*/React.createElement("img", {
    src: r.logo,
    alt: r.name,
    loading: "lazy"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "case-tile case-tile-more"
  }, "\uC678 195+")), /*#__PURE__*/React.createElement("div", {
    className: "hero-float-card card-3",
    style: {
      bottom: 6,
      left: -18,
      width: 232,
      zIndex: 3
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: 'var(--color-label-alternative)',
      marginBottom: 6
    }
  }, "\uD3C9\uADE0 \uAD50\uC721 \uC774\uC218\uC728"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 30,
      fontWeight: 800,
      color: 'var(--color-primary-heavy)',
      letterSpacing: -1
    }
  }, "94%"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--color-status-positive)'
    }
  }, "\uC5C5\uACC4 \uD3C9\uADE0 \uB300\uBE44 \u25B222%p"))));
}
const HERO_VISUALS = {
  brand: HeroVisualBrand,
  resource: HeroVisualResource,
  diagnosis: HeroVisualDiagnosis,
  consult: HeroVisualConsult,
  offline: HeroVisualOffline,
  curriculum: HeroVisualCurriculum,
  cases: HeroVisualCases
};

/* === 섹션 헤더 (좌우 분리) ===
   제목은 왼쪽에 크게, 보조 문장은 오른쪽 아래에. 가운데 정렬만 반복하면
   스크롤해도 리듬이 안 생긴다. 좁은 화면에서는 위아래로 접힌다. */
function SecHead({
  eyebrow,
  title,
  sub
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "sec-head-eyebrow"
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    className: "section-h2 sec-head-title"
  }, title)), sub && /*#__PURE__*/React.createElement("p", {
    className: "sec-head-sub"
  }, sub));
}

/* === 접기/펼치기 토글 ===
   순수 <details>라 JS 없이 동작하고, 접힌 내용도 HTML에 남아 검색엔진이 읽는다 */
function Toggle({
  title,
  summary,
  children,
  defaultOpen = false
}) {
  return /*#__PURE__*/React.createElement("details", {
    className: "tg",
    open: defaultOpen
  }, /*#__PURE__*/React.createElement("summary", {
    className: "tg-sum"
  }, /*#__PURE__*/React.createElement("span", {
    className: "tg-ico",
    "aria-hidden": "true"
  }, "\u25B8"), /*#__PURE__*/React.createElement("span", {
    className: "tg-title"
  }, title), summary && /*#__PURE__*/React.createElement("span", {
    className: "tg-sub"
  }, summary)), /*#__PURE__*/React.createElement("div", {
    className: "tg-body"
  }, children));
}

/* === 개인정보 수집·이용 동의 ===
   수집 항목/목적/보유기간을 고지하고 명시적 동의를 받는다. */
const PRIVACY_POLICY_URL = 'https://www.hanbit.co.kr/member/privacy_policy.html';
function ConsentBox({
  checked,
  onChange,
  items,
  purpose
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-bg-alternative)',
      border: '1px solid var(--color-line-alternative)',
      borderRadius: "var(--radius-sm)",
      padding: '14px 16px',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 9,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    onChange: e => onChange(e.target.checked),
    style: {
      width: 17,
      height: 17,
      marginTop: 1,
      flexShrink: 0,
      accentColor: 'var(--color-primary-normal)',
      cursor: 'pointer'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-label-normal)',
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-primary-heavy)'
    }
  }, "(\uD544\uC218)"), " \uAC1C\uC778\uC815\uBCF4 \uC218\uC9D1\xB7\uC774\uC6A9\uC5D0 \uB3D9\uC758\uD569\uB2C8\uB2E4")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--color-label-alternative)',
      lineHeight: 1.75,
      marginTop: 9,
      paddingLeft: 26
    }
  }, /*#__PURE__*/React.createElement("div", null, "\xB7 \uC218\uC9D1 \uD56D\uBAA9: ", items), /*#__PURE__*/React.createElement("div", null, "\xB7 \uC774\uC6A9 \uBAA9\uC801: ", purpose), /*#__PURE__*/React.createElement("div", null, "\xB7 \uBCF4\uC720 \uAE30\uAC04: \uBAA9\uC801 \uB2EC\uC131 \uD6C4 \uC9C0\uCCB4 \uC5C6\uC774 \uD30C\uAE30 (\uAD00\uACC4 \uBC95\uB839\uC5D0 \uB530\uB77C \uBCF4\uC874\uC774 \uD544\uC694\uD55C \uACBD\uC6B0 \uD574\uB2F9 \uAE30\uAC04\uAE4C\uC9C0)"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 5
    }
  }, "\uB3D9\uC758\uB97C \uAC70\uBD80\uD558\uC2E4 \uC218 \uC788\uC73C\uB098, \uAC70\uBD80 \uC2DC \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC774 \uC81C\uD55C\uB429\uB2C8\uB2E4.", ' ', /*#__PURE__*/React.createElement("a", {
    href: PRIVACY_POLICY_URL,
    target: "_blank",
    rel: "noreferrer",
    style: {
      color: 'var(--color-primary-heavy)',
      textDecoration: 'underline'
    }
  }, "\uAC1C\uC778\uC815\uBCF4\uCC98\uB9AC\uBC29\uCE68"))));
}

/* 리드·상담·애널리틱스가 모두 쓰는 Apps Script 엔드포인트 */
const GAS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzqLtrs8O-Gbc77eRTqczKCT5-5TUDFSxzE_cs42MbUUwXrbF-KtFb15wQnLqe7bJnvaw/exec';

/* === 직무 선택지 ===
   리드 질을 가르는 건 회사 규모보다 '누가 신청했나'다. HRD 담당자와 현업 개발자는
   후속 제안이 완전히 다르다. 두 폼 모두 같은 목록을 쓴다. */
const JOB_ROLES = ['HRD · 교육 담당', '개발 · 엔지니어링', '기획 · PM', '데이터 · AI', '마케팅 · 영업', '경영 · 임원', '기타'];

/* === 상담 신청 팝업 ===
   히어로에서 상담 버튼을 누르면 페이지 맨 아래 폼까지 내려보내는 대신 여기서 바로 받는다.
   본문 폼과 같은 GAS 엔드포인트를 쓰되 source로 어디서 들어왔는지 구분한다. */
function ConsultModal({
  onClose
}) {
  const [f, setF] = useState({
    company: '',
    name: '',
    email: '',
    phone: '',
    role: ''
  });
  const [agreed, setAgreed] = useState(false);
  const [state, setState] = useState('idle'); // idle | submitting | success | error
  const [err, setErr] = useState('');
  const canSubmit = f.company && f.name && (f.email || f.phone) && agreed;

  // Esc로 닫기 + 뒤 배경 스크롤 잠금
  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  const submit = () => {
    if (!f.company || !f.name) {
      setErr('회사명과 담당자명을 입력해주세요.');
      return;
    }
    if (!f.email && !f.phone) {
      setErr('이메일과 전화번호 둘 중 하나를 입력해주세요.');
      return;
    }
    if (!agreed) {
      setErr('개인정보 수집·이용에 동의해주세요.');
      return;
    }
    setErr('');
    setState('submitting');
    const params = new URLSearchParams({
      type: '상담신청',
      timestamp: new Date().toISOString(),
      company: f.company,
      name: f.name,
      contact: [f.email, f.phone].filter(Boolean).join(' / '),
      interest: '-',
      headcount: '-',
      timing: '-',
      // GAS에 직무·유입 위치 전용 컬럼이 없어 '추가 문의사항' 칸에 실어 보낸다
      message: [f.role && '직무: ' + f.role, '경로: 히어로 팝업'].filter(Boolean).join('\n')
    });
    fetch(GAS_ENDPOINT + '?' + params.toString(), {
      mode: 'no-cors'
    }).then(() => {
      setState('success');
      if (typeof gtag === 'function') gtag('event', 'consult_submit', {
        source: 'hero_modal'
      });
    }).catch(() => setState('error'));
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "lead-modal-overlay",
    onClick: e => {
      if (e.target === e.currentTarget) onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lead-modal",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "\uBB34\uB8CC \uAD50\uC721 \uC0C1\uB2F4 \uC2E0\uCCAD"
  }, /*#__PURE__*/React.createElement("button", {
    className: "lead-modal-close",
    onClick: onClose,
    "aria-label": "\uB2EB\uAE30"
  }, "\xD7"), state !== 'success' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "lead-modal-header"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 38,
      marginBottom: 10
    }
  }, "\uD83D\uDCAC"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 21,
      fontWeight: 800,
      color: 'var(--color-inverse-label)',
      marginBottom: 8,
      lineHeight: 1.35
    }
  }, "\uBB34\uB8CC \uAD50\uC721 \uC0C1\uB2F4 \uC2E0\uCCAD"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: 'rgba(255,255,255,0.62)',
      lineHeight: 1.6
    }
  }, "30\uBD84 \uC694\uAD6C \uD655\uC778 \uD6C4, \uB9DE\uCDA4 \uCEE4\uB9AC\uD058\uB7FC \xB7", /*#__PURE__*/React.createElement("br", null), "\uC6B4\uC601 \uBC29\uC2DD \xB7 \uC608\uC0C1 \uACAC\uC801\uC744 \uC815\uB9AC\uD574 \uBCF4\uB0B4\uB4DC\uB9BD\uB2C8\uB2E4"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: 'rgba(255,255,255,0.42)',
      marginTop: 10
    }
  }, "\uBB34\uB8CC \xB7 \uACC4\uC57D \uC758\uBB34 \uC5C6\uC74C \xB7 3\uC601\uC5C5\uC77C \uC774\uB0B4 \uC5F0\uB77D")), /*#__PURE__*/React.createElement("div", {
    className: "lead-modal-body"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-label-neutral)',
      display: 'block',
      marginBottom: 6
    }
  }, "\uD68C\uC0AC\uBA85 *"), /*#__PURE__*/React.createElement("input", {
    className: "lead-modal-input",
    placeholder: "\uD68C\uC0AC\uBA85\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694",
    value: f.company,
    onChange: e => {
      setF({
        ...f,
        company: e.target.value
      });
      setErr('');
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-label-neutral)',
      display: 'block',
      marginBottom: 6
    }
  }, "\uB2F4\uB2F9\uC790\uBA85 *"), /*#__PURE__*/React.createElement("input", {
    className: "lead-modal-input",
    placeholder: "\uC131\uD568\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694",
    value: f.name,
    onChange: e => {
      setF({
        ...f,
        name: e.target.value
      });
      setErr('');
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-label-neutral)',
      display: 'block',
      marginBottom: 6
    }
  }, "\uC774\uBA54\uC77C ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: 'var(--color-label-assistive)'
    }
  }, "(\uC774\uBA54\uC77C \uB610\uB294 \uC804\uD654 \uC911 \uD558\uB098 \uD544\uC218)")), /*#__PURE__*/React.createElement("input", {
    className: "lead-modal-input",
    type: "email",
    placeholder: "email@company.com",
    value: f.email,
    onChange: e => {
      setF({
        ...f,
        email: e.target.value
      });
      setErr('');
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-label-neutral)',
      display: 'block',
      marginBottom: 6
    }
  }, "\uC804\uD654\uBC88\uD638"), /*#__PURE__*/React.createElement("input", {
    className: "lead-modal-input",
    type: "tel",
    placeholder: "010-0000-0000",
    value: f.phone,
    onChange: e => {
      setF({
        ...f,
        phone: e.target.value
      });
      setErr('');
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-label-neutral)',
      display: 'block',
      marginBottom: 6
    }
  }, "\uC9C1\uBB34 ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: 'var(--color-label-assistive)'
    }
  }, "(\uC120\uD0DD)")), /*#__PURE__*/React.createElement("select", {
    className: "lead-modal-input",
    value: f.role,
    onChange: e => setF({
      ...f,
      role: e.target.value
    })
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "\uC120\uD0DD\uD558\uC9C0 \uC54A\uC74C"), JOB_ROLES.map(r => /*#__PURE__*/React.createElement("option", {
    key: r,
    value: r
  }, r))))), err && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: '#dc2626',
      marginTop: -8,
      marginBottom: 14
    }
  }, err), /*#__PURE__*/React.createElement(ConsentBox, {
    checked: agreed,
    onChange: v => {
      setAgreed(v);
      setErr('');
    },
    items: "\uD68C\uC0AC\uBA85, \uB2F4\uB2F9\uC790\uBA85, \uC774\uBA54\uC77C \uB610\uB294 \uC804\uD654\uBC88\uD638, \uC9C1\uBB34(\uC120\uD0DD)",
    purpose: "\uAE30\uC5C5\uAD50\uC721 \uC0C1\uB2F4 \uBC0F \uC81C\uC548 \uC548\uB0B4"
  }), /*#__PURE__*/React.createElement("button", {
    className: "lead-modal-submit",
    disabled: !canSubmit || state === 'submitting',
    onClick: submit
  }, state === 'submitting' ? '신청 중...' : '무료 상담 신청하기'), state === 'error' && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: '#dc2626',
      marginTop: 12,
      textAlign: 'center'
    }
  }, "\uC804\uC1A1\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4. 02-2128-8745\uB85C \uC5F0\uB77D \uC8FC\uC138\uC694."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: 'var(--color-label-assistive)',
      marginTop: 14,
      textAlign: 'center',
      lineHeight: 1.6
    }
  }, "\uB354 \uC790\uC138\uD55C \uB0B4\uC6A9(\uC778\uC6D0\xB7\uC2DC\uAE30\xB7\uAD00\uC2EC \uBD84\uC57C)\uC744 \uB0A8\uAE30\uACE0 \uC2F6\uB2E4\uBA74", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("a", {
    href: "#\uBB38\uC758\uD558\uAE30",
    onClick: onClose,
    style: {
      color: 'var(--color-primary-heavy)',
      fontWeight: 600
    }
  }, "\uC804\uCCB4 \uC0C1\uB2F4 \uD3FC"), "\uB3C4 \uC788\uC2B5\uB2C8\uB2E4"))) : /*#__PURE__*/React.createElement("div", {
    className: "lead-success"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lead-success-icon"
  }, "\u2705"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 22,
      fontWeight: 800,
      color: 'var(--color-label-normal)',
      marginBottom: 12
    }
  }, "\uC0C1\uB2F4 \uC2E0\uCCAD\uC774 \uC644\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4!"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: 'var(--color-label-alternative)',
      lineHeight: 1.7,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("strong", null, f.company), " ", f.name, " \uB2D8,", /*#__PURE__*/React.createElement("br", null), "\uC804\uB2F4 \uB9E4\uB2C8\uC800\uAC00 3\uC601\uC5C5\uC77C \uC774\uB0B4 \uC5F0\uB77D\uB4DC\uB9AC\uACA0\uC2B5\uB2C8\uB2E4."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: 'var(--color-label-assistive)',
      marginBottom: 28
    }
  }, "\uAE09\uD558\uC2DC\uBA74 02-2128-8745\uB85C \uC5F0\uB77D \uC8FC\uC138\uC694"), /*#__PURE__*/React.createElement("button", {
    className: "lead-modal-submit",
    onClick: onClose,
    style: {
      maxWidth: 200,
      margin: '0 auto'
    }
  }, "\uD655\uC778"))));
}

/* === 리드 캡처 모달 === */
function LeadCaptureModal({
  config,
  onClose,
  onConsult
}) {
  const [lead, setLead] = useState({
    company: '',
    name: '',
    email: '',
    role: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [agreed, setAgreed] = useState(false);
  // 직무는 필수. HRD 담당자인지 현업인지에 따라 후속 제안이 완전히 달라진다.
  const canSubmit = lead.company && lead.name && lead.email && lead.role && agreed;
  const handleSubmit = () => {
    if (!canSubmit) return;
    setSubmitting(true);
    PromoAnalytics.trackSubmit(config.slotId, config.resourceName);
    // API로 리드 데이터 전송
    const params = new URLSearchParams({
      type: '자료다운로드',
      timestamp: new Date().toISOString(),
      company: lead.company,
      name: lead.name,
      contact: lead.email,
      interest: config.resourceName || '-',
      headcount: '-',
      timing: '-',
      // GAS에 직무 전용 컬럼이 아직 없어 '추가 문의사항' 칸에 실어 보낸다
      message: lead.role ? '직무: ' + lead.role : '-'
    });
    fetch(`${GAS_ENDPOINT}?${params.toString()}`, {
      mode: 'no-cors'
    }).then(() => {
      setSubmitting(false);
      setSubmitted(true);
      if (typeof gtag === 'function') gtag('event', 'download_submit', {
        resource_name: config.resourceName
      });
    }).catch(() => {
      setSubmitting(false);
      setSubmitted(true);
    });
  };
  if (!config) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "lead-modal-overlay",
    onClick: e => {
      if (e.target === e.currentTarget) onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lead-modal"
  }, /*#__PURE__*/React.createElement("button", {
    className: "lead-modal-close",
    onClick: onClose
  }, "\xD7"), !submitted ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "lead-modal-header"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      marginBottom: 12
    }
  }, "\uD83D\uDCE5"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 22,
      fontWeight: 800,
      color: 'var(--color-inverse-label)',
      marginBottom: 8,
      lineHeight: 1.3
    }
  }, config.resourceName), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: 'rgba(255,255,255,0.55)',
      lineHeight: 1.6
    }
  }, config.resourceDesc)), /*#__PURE__*/React.createElement("div", {
    className: "lead-modal-body"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-label-neutral)',
      display: 'block',
      marginBottom: 6
    }
  }, "\uD68C\uC0AC\uBA85 *"), /*#__PURE__*/React.createElement("input", {
    className: "lead-modal-input",
    placeholder: "\uD68C\uC0AC\uBA85\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694",
    value: lead.company,
    onChange: e => setLead({
      ...lead,
      company: e.target.value
    })
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-label-neutral)',
      display: 'block',
      marginBottom: 6
    }
  }, "\uB2F4\uB2F9\uC790\uBA85 *"), /*#__PURE__*/React.createElement("input", {
    className: "lead-modal-input",
    placeholder: "\uC131\uD568\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694",
    value: lead.name,
    onChange: e => setLead({
      ...lead,
      name: e.target.value
    })
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-label-neutral)',
      display: 'block',
      marginBottom: 6
    }
  }, "\uC774\uBA54\uC77C *"), /*#__PURE__*/React.createElement("input", {
    className: "lead-modal-input",
    type: "email",
    placeholder: "email@company.com",
    value: lead.email,
    onChange: e => setLead({
      ...lead,
      email: e.target.value
    })
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-label-neutral)',
      display: 'block',
      marginBottom: 6
    }
  }, "\uC9C1\uBB34 *"), /*#__PURE__*/React.createElement("select", {
    className: "lead-modal-input",
    value: lead.role,
    onChange: e => setLead({
      ...lead,
      role: e.target.value
    })
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "\uC120\uD0DD\uD574\uC8FC\uC138\uC694"), JOB_ROLES.map(r => /*#__PURE__*/React.createElement("option", {
    key: r,
    value: r
  }, r))))), /*#__PURE__*/React.createElement(ConsentBox, {
    checked: agreed,
    onChange: setAgreed,
    items: "\uD68C\uC0AC\uBA85, \uB2F4\uB2F9\uC790\uBA85, \uC774\uBA54\uC77C, \uC9C1\uBB34",
    purpose: "\uC2E0\uCCAD \uC790\uB8CC \uBC1C\uC1A1 \uBC0F \uAE30\uC5C5\uAD50\uC721 \uC0C1\uB2F4 \uC548\uB0B4"
  }), /*#__PURE__*/React.createElement("button", {
    className: "lead-modal-submit",
    disabled: !canSubmit || submitting,
    onClick: handleSubmit
  }, submitting ? '처리 중...' : '무료 자료 받기'))) : /*#__PURE__*/React.createElement("div", {
    className: "lead-success"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lead-success-icon"
  }, "\u2705"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 22,
      fontWeight: 800,
      color: 'var(--color-label-normal)',
      marginBottom: 12
    }
  }, "\uC2E0\uCCAD\uC774 \uC644\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4!"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: 'var(--color-label-alternative)',
      lineHeight: 1.7,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("strong", null, lead.email), "\uB85C", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("strong", null, config.resourceName), "\uC744 \uBCF4\uB0B4\uB4DC\uB9AC\uACA0\uC2B5\uB2C8\uB2E4."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: 'var(--color-label-assistive)',
      marginBottom: 24
    }
  }, "\uC601\uC5C5\uC77C \uAE30\uC900 1\uC77C \uC774\uB0B4 \uBC1C\uC1A1\uB429\uB2C8\uB2E4"), /*#__PURE__*/React.createElement("div", {
    className: "bridge"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bridge-t"
  }, "\uC774 \uC790\uB8CC\uB97C \uC6B0\uB9AC \uC870\uC9C1\uC5D0 \uC801\uC6A9\uD558\uB824\uBA74?"), /*#__PURE__*/React.createElement("p", {
    className: "bridge-d"
  }, "30\uBD84 \uC694\uAD6C \uD655\uC778 \uD6C4 \uB9DE\uCDA4 \uCEE4\uB9AC\uD058\uB7FC \xB7 \uC6B4\uC601 \uBC29\uC2DD \xB7 \uC608\uC0C1 \uACAC\uC801\uC744 \uC815\uB9AC\uD574 \uBCF4\uB0B4\uB4DC\uB9BD\uB2C8\uB2E4. \uBB34\uB8CC\uC774\uACE0 \uACC4\uC57D \uC758\uBB34\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4."), /*#__PURE__*/React.createElement("button", {
    className: "lead-modal-submit",
    onClick: () => {
      onClose();
      onConsult && onConsult('download_bridge');
    }
  }, "\uAD50\uC721\uC548 \uBC1B\uC544\uBCF4\uAE30 \u2192")), /*#__PURE__*/React.createElement("button", {
    className: "bridge-skip",
    onClick: onClose
  }, "\uAD1C\uCC2E\uC544\uC694, \uC790\uB8CC\uB9CC \uBC1B\uC744\uAC8C\uC694"))));
}
function HanbitB2BPage() {
  const [activeTab, setActiveTab] = useState("비개발 직군");
  const [openFaq, setOpenFaq] = useState(null);
  // 레벨별 학습 경로 — 페이지의 본체라 PC에선 펼쳐둔다.
  // 모바일은 세 단계를 다 펼치면 10,900px이 넘어 접어둔 채 시작한다.
  const [roadmapOpen, setRoadmapOpen] = useState(false);
  useEffect(() => {
    setRoadmapOpen(window.matchMedia('(min-width: 992px)').matches);
  }, []);
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    role: "",
    interest: "",
    headcount: "",
    timing: "",
    message: ""
  });
  const [formState, setFormState] = useState("idle"); // idle | submitting | success | error
  const [scrolled, setScrolled] = useState(false);
  const [promoSlots, setPromoSlots] = useState([]);
  const [modalConfig, setModalConfig] = useState(null);
  const [consultOpen, setConsultOpen] = useState(false);

  // 프로모션 데이터 로딩
  useEffect(() => {
    Promise.resolve({
      json: async () => window.__DOWNLOAD_PROMO_CONFIG__
    }).then(r => r.json()).then(data => setPromoSlots(data.slots || [])).catch(err => console.warn('[Promo] Config load failed:', err));
  }, []);

  // 과정 소개서 클릭 — 기존 리드 캡처 모달 재사용 (download_click/submit 쌍 유지)
  const openBrochure = (b, auto) => {
    // auto: 광고·배너 링크로 들어와 신청창이 저절로 열린 경우 — 사람이 누른 download_click과 섞이지 않게 이벤트 이름을 분리한다
    if (typeof gtag === 'function') gtag('event', auto ? 'download_auto_open' : 'download_click', {
      resource: b.name
    });
    setModalConfig({
      slotId: 'brochure-' + b.no,
      resourceName: b.name,
      // 10·11은 온라인 + 오프라인 1일/2일 3종이 한 번에 나간다
      resourceDesc: b.author + ' 강사 · ' + b.cat + ' — ' + (b.set ? '온라인과 오프라인(1일·2일) 소개서 ' + b.set + '종을 한 번에 보내드립니다' : '커리큘럼 · 대상 · 운영 방식이 담긴 과정 소개서(PDF)')
    });
  };

  // 광고 클릭 핸들러
  const handlePromoClick = (slot, action, resourceName) => {
    // GA4 자료명은 제출 이벤트(resource_name)와 동일한 정식 이름으로 통일한다
    const label = action.resourceName || resourceName || slot.id;
    PromoAnalytics.trackClick(slot.id, action.type);
    if (typeof gtag === 'function') gtag('event', 'download_click', {
      resource: label
    });
    if (action.type === 'popup') {
      setModalConfig({
        slotId: slot.id,
        resourceName: action.resourceName,
        resourceDesc: action.resourceDesc
      });
    } else if (action.type === 'link' && action.url) {
      window.open(action.url, '_blank');
    } else if (action.type === 'scroll') {
      document.getElementById('문의하기')?.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  // 슬롯 찾기 헬퍼
  const getSlot = id => promoSlots.find(s => s.id === id && s.active);

  // 히어로 롤링
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const heroTouch = useRef(null);
  const heroResume = useRef(null);
  const goHero = n => setHeroIdx((n + HERO_SLIDES.length) % HERO_SLIDES.length);
  // 잠깐 멈췄다 스스로 재개 — 터치 기기에서 영구 정지되는 것 방지
  const pauseHero = (ms = 10000) => {
    setHeroPaused(true);
    clearTimeout(heroResume.current);
    heroResume.current = setTimeout(() => setHeroPaused(false), ms);
  };
  useEffect(() => () => clearTimeout(heroResume.current), []);
  useEffect(() => {
    if (heroPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // 첫 슬라이드는 조금 더 머문다. 차가운 광고 유입이 '기업교육'을 인식하기 전에
    // 자료·진단으로 넘어가면 첫인상이 바뀐다.
    const t = setTimeout(() => setHeroIdx(i => (i + 1) % HERO_SLIDES.length), heroIdx === 0 ? 7000 : 4000);
    return () => clearTimeout(t);
  }, [heroPaused, heroIdx]);

  // 버튼·도트 위에서만 멈춘다. 히어로 전체에 걸면 커서가 늘 그 위라 영영 안 넘어간다.
  const heroHover = matchMedia('(hover: hover)').matches ? {
    onMouseEnter: () => {
      clearTimeout(heroResume.current);
      setHeroPaused(true);
    },
    onMouseLeave: () => setHeroPaused(false)
  } : {};
  const runHeroAct = (sl, btn) => {
    const a = btn.act;
    if (typeof gtag === 'function') gtag('event', btn.track, {
      slide: sl.key
    });
    if (a.type === 'popup') {
      if (typeof gtag === 'function') gtag('event', 'download_click', {
        resource: a.resourceName
      });
      setModalConfig({
        slotId: 'hero-' + sl.key,
        resourceName: a.resourceName,
        resourceDesc: a.resourceDesc
      });
    } else if (a.type === 'link') {
      window.open(a.url, '_blank', 'noopener');
    } else if (a.type === 'consult') {
      openConsult('hero');
    } else {
      scrollTo(a.id);
    }
  };

  // 상담 팝업 — 히어로에서는 맨 아래 폼까지 내려보내지 않고 여기서 바로 받는다
  const openConsult = source => {
    if (typeof gtag === 'function') gtag('event', 'consult_modal_open', {
      source
    });
    setConsultOpen(true);
  };

  // 같은 페이지에 있으면 스크롤, 다른 페이지 섹션이면 그 페이지로 이동한다
  const scrollTo = id => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: "smooth"
      });
      return;
    }
    const target = SECTION_PAGE[id];
    if (target && PAGES[target]) {
      window.location.href = PAGES[target].path + '#' + encodeURIComponent(id);
    }
  };

  // 헤더: 조금 내려가면 불투명해지고, 좁은 화면에서는 메뉴 줄을 접어 읽을 공간을 돌려준다.
  // scrolled 상태가 선언만 돼 있고 켜지는 곳이 없어 그동안 작동하지 않았다.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 다른 페이지에서 #앵커를 달고 들어온 경우 — 마운트 후에 스크롤한다
  // 링크드인 광고처럼 #앵커를 붙일 수 없는 링크는 utm_campaign=dify_brochure_event(또는 ?go=brochure)로 과정 소개서 구간까지 내려 준다
  useEffect(() => {
    let id = window.location.hash ? decodeURIComponent(window.location.hash.slice(1)) : '';
    // ?brochure=10 이면 그 소개서 신청창을 바로 연다. utm_campaign=dify_brochure_event(링크드인 광고·강의 상세 배너)는 10번(노코드로 직접 만드는 AI 에이전트)
    const q = new URLSearchParams(window.location.search);
    let openNo = q.get('brochure') || (q.get('utm_campaign') === 'dify_brochure_event' ? '10' : '');
    const target = openNo ? BROCHURES.find(x => x.no === openNo) : null;
    if (!id && (target || q.get('go') === 'brochure')) id = '과정소개서';
    if (!id) return;
    const t = setTimeout(() => {
      // 신청창이 열리면 본문 스크롤이 잠기고(html에 smooth가 걸려 있어 'auto'는 애니메이션으로 처리됨), 창을 열 때는 'instant'로 먼저 이동해 둔다(닫으면 소개서 목록이 그 자리에 있다)
      document.getElementById(id)?.scrollIntoView({
        behavior: target ? 'instant' : 'smooth'
      });
      if (target) openBrochure(target, true);
    }, 260);
    return () => clearTimeout(t);
  }, []);
  const [contactError, setContactError] = useState("");
  const [contactAgreed, setContactAgreed] = useState(false);
  const handleContactSubmit = () => {
    if (!formData.email && !formData.phone) {
      setContactError("이메일과 전화번호 둘 중 하나를 입력해주세요.");
      return;
    }
    setContactError("");
    if (!contactAgreed) {
      setContactError("개인정보 수집·이용에 동의해주세요.");
      return;
    }
    if (!formData.company || !formData.name) return;
    setFormState("submitting");
    const contactStr = [formData.email, formData.phone].filter(Boolean).join(' / ');
    const params = new URLSearchParams({
      type: '상담신청',
      timestamp: new Date().toISOString(),
      company: formData.company,
      name: formData.name,
      contact: contactStr,
      interest: formData.interest || '-',
      headcount: formData.headcount || '-',
      timing: formData.timing || '-',
      // GAS에 직무 전용 컬럼이 아직 없어 '추가 문의사항' 앞에 붙여 보낸다
      message: [formData.role && '직무: ' + formData.role, formData.message].filter(Boolean).join('\n') || '-'
    });
    fetch(`${GAS_ENDPOINT}?${params.toString()}`, {
      mode: 'no-cors'
    }).then(() => {
      setFormState("success");
      if (typeof gtag === 'function') gtag('event', 'consult_submit', {
        interest: formData.interest,
        headcount: formData.headcount
      });
    }).catch(() => setFormState("error"));
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "'Pretendard', 'Noto Sans KR', sans-serif",
      color: "var(--color-label-normal)",
      background: "var(--color-bg-normal)",
      overflowX: "hidden"
    }
  }, /*#__PURE__*/React.createElement("style", null, `
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }

        /* 상단 고정 네비 — 히어로를 지나면 나타남 */
        .gnb {
          position: fixed; top: 0; left: 0; right: 0; z-index: 900;
          /* 히어로도 밝아져서 처음부터 화이트 글래스 */
          background: rgba(255, 255, 255, 0.78);
          -webkit-backdrop-filter: saturate(180%) blur(14px);
          backdrop-filter: saturate(180%) blur(14px);
          border-bottom: 1px solid rgba(13,148,136,0.10);
          transition: background .25s ease, border-color .25s ease, box-shadow .25s ease;
        }
        /* 스크롤하면 불투명해지며 그림자 */
        .gnb.scrolled {
          background: rgba(255,255,255,0.96);
          border-bottom-color: var(--color-line-alternative);
          box-shadow: var(--shadow-sm);
        }
        .gnb-inner {
          max-width: 1200px; margin: 0 auto; padding: 0 20px;
          height: 60px; display: flex; align-items: center; gap: 28px;
        }
        /* 좁은 화면: 로고·CTA 한 줄 + 메뉴 한 줄.
           860px 미만에서 메뉴를 통째로 숨기고 있었는데, 그러면 하위 페이지에
           들어간 모바일 방문자는 돌아갈 길이 로고밖에 없다 (방문자의 93%). */
        @media (max-width: 860px) {
          .gnb-inner {
            flex-direction: column; align-items: stretch; gap: 0;
            height: auto; padding: 0;
          }
          .gnb-top {
            display: flex; align-items: center; height: 56px; padding: 0 20px;
          }
          .gnb-links {
            margin: 0; gap: 18px; padding: 0 20px 9px;
            overflow-x: auto; -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            max-height: 40px; opacity: 1;
            transition: max-height .24s ease, opacity .16s ease, padding .24s ease;
          }
          .gnb-links::-webkit-scrollbar { display: none; }
          .gnb-link { font-size: 13.5px; padding: 4px 0; }
          /* 읽기 시작하면 접힌다 — 96px 고정 헤더는 812px 화면의 12%다.
             맨 위로 올리면 다시 나온다 */
          .gnb.scrolled .gnb-links {
            /* 플렉스 아이템은 min-height가 auto라 max-height:0만으로는 안 접힌다 */
            max-height: 0; min-height: 0; flex: none;
            opacity: 0; padding-top: 0; padding-bottom: 0;
            overflow: hidden; pointer-events: none;
          }
        }
        @media (min-width: 861px) {
          /* 넓은 화면에서는 한 줄로 되돌린다. display:contents면 DOM 순서(로고→CTA→메뉴)가
             그대로 드러나 CTA가 가운데로 끼어들므로 order로 자리를 잡아준다 */
          .gnb-top { display: contents; }
          .gnb-brand { order: 0; }
          .gnb-links { order: 1; }
          .gnb-cta { order: 2; margin-left: auto; }
        }
        @media (max-width: 860px) { :root { --gnb-h: 96px; --gnb-sticky: 56px; } }
        .gnb-brand {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 16px; font-weight: 800; letter-spacing: -0.4px;
          color: var(--color-label-strong); cursor: pointer; transition: color .25s ease;
          background: none; border: none; font-family: inherit; flex-shrink: 0;
          text-decoration: none;
        }
        /* 상용(www.hanbit.co.kr)이 쓰는 벡터 로고 그대로.
           박스(74×33)에 원형 마크까지 들어 있어 글자는 박스 높이보다 작게 보인다 */
        .gnb-logo { height: 27px; width: auto; display: block; }
        @media (max-width: 400px) { .gnb-logo { height: 24px; } }
        .gnb.scrolled .gnb-brand { color: var(--color-label-strong); }
        .gnb-links { display: flex; gap: 26px; margin-left: 4px; }
        .gnb-link {
          background: none; border: none; font-family: inherit; cursor: pointer;
          font-size: 14.5px; font-weight: 600; color: var(--color-label-neutral);
          padding: 6px 0; transition: color .25s ease; white-space: nowrap;
          text-decoration: none;
        }
        .gnb-link:hover { color: var(--color-primary-heavy); }
        /* 현재 페이지 표시 */
        .gnb-link.on { color: var(--color-primary-heavy); font-weight: 700; position: relative; }
        .gnb-link.on::after {
          content: ''; position: absolute; left: 0; right: 0; bottom: -2px;
          height: 2px; border-radius: var(--radius-xs); background: var(--color-primary-normal);
        }
        .gnb.scrolled .gnb-link { color: var(--color-label-neutral); }
        .gnb.scrolled .gnb-link:hover { color: var(--color-primary-heavy); }
        .gnb-cta {
          margin-left: auto; flex-shrink: 0;
          background: var(--color-primary-cta); color: #fff;
          border: none; font-family: inherit; cursor: pointer;
          font-size: 14px; font-weight: 700; padding: 10px 20px; border-radius: var(--radius-sm);
          transition: background .15s; white-space: nowrap;
        }
        .gnb-cta:hover { background: var(--color-primary-cta-hover); }

        /* 고정 네비에 제목이 가리지 않도록 */
        section[id] { scroll-margin-top: calc(var(--gnb-sticky) + 16px); }

        /* === 하위 페이지 상단 히어로 ===
           히어로와 같은 시각 언어(오로라·격자·틸)를 쓰되 한 단 낮은 높이로. */
        .page-head {
          --ink-label: #06131a;
          --ink-emerald: #0d8579;
          position: relative; overflow: hidden;
          background: linear-gradient(168deg, #ffffff 0%, #f4fbfa 48%, #eaf6f4 100%);
          border-bottom: 1px solid rgba(13,148,136,0.12);
          padding: 104px 20px 60px;
        }
        .page-head::after {
          content: ''; position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background-image:
            linear-gradient(rgba(13,148,136,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(13,148,136,0.07) 1px, transparent 1px);
          background-size: 34px 34px;
          -webkit-mask-image: radial-gradient(ellipse 80% 80% at 60% 40%, #000 0%, transparent 76%);
          mask-image: radial-gradient(ellipse 80% 80% at 60% 40%, #000 0%, transparent 76%);
        }
        .page-head-in {
          position: relative; z-index: 3;
          max-width: 1200px; margin: 0 auto;
          display: flex; align-items: center; gap: 48px;
        }
        .page-head-copy { flex: 1; min-width: 0; }
        .page-head-visual { flex: 0 0 430px; height: 448px; position: relative; }
        /* 모바일에서도 보여준다 — 방문자의 93%가 여기에 있는데 통째로 숨겨져 있었다.
           데스크톱용 고정 폭(364~430px) 그대로는 안 들어가므로 축소해서 띠로 넣는다. */
        @media (max-width: 991px) {
          .page-head-in { flex-direction: column; align-items: stretch; gap: 26px; }
          .page-head-visual {
            flex: none; width: 430px; height: 448px;
            transform: scale(0.42); transform-origin: top center;
            margin: 0 auto calc(-448px * 0.58); left: 50%; margin-left: -215px;
            pointer-events: none;
          }
          .page-head-visual .case-tile:hover { transform: none; }
        }
        .page-head-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 7px 15px 7px 12px; margin-bottom: 20px;
          background: rgba(255,255,255,0.78); border: 1px solid rgba(13,148,136,0.20);
          box-shadow: 0 2px 10px rgba(13,148,136,0.10); border-radius: var(--radius-pill);
          font-size: 12.5px; font-weight: 800; letter-spacing: 0.2px; color: #0d8579;
          backdrop-filter: blur(8px);
        }
        .page-head-title {
          font-size: 32px; font-weight: 800; letter-spacing: -1px; line-height: 1.3;
          color: #06131a; margin: 0 0 16px; max-width: 620px;
          word-break: keep-all; overflow-wrap: break-word; text-wrap: balance;
        }
        .page-head-desc {
          font-size: 17px; line-height: 1.7; color: rgba(28,44,52,0.76);
          margin: 0 0 28px; max-width: 560px;
        }
        .page-head-cta { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
        .page-head-cta .cta-secondary { display: inline-flex; align-items: center; }
        .page-chips {
          display: flex; flex-wrap: wrap; gap: 8px;
          list-style: none; margin: 26px 0 0; padding: 0;
        }
        .page-chip {
          font-size: 12.5px; font-weight: 600; color: var(--color-primary-heavy);
          background: rgba(13,148,136,0.09); border: 1px solid rgba(13,148,136,0.16);
          padding: 6px 13px; border-radius: var(--radius-pill);
        }
        @media (min-width: 768px) { .page-head-title { font-size: 40px; } }
        @media (max-width: 680px) {
          .page-head { padding: calc(var(--gnb-h) + 26px) 20px 44px; }
          .page-head-title { font-size: 26px; }
          .page-head-desc { font-size: 15.5px; margin-bottom: 22px; }
          .page-head-cta { gap: 10px; }
          .page-head-cta .cta-primary, .page-head-cta .cta-secondary { width: 100%; justify-content: center; text-align: center; }
          .page-chips { margin-top: 20px; gap: 6px; }
          .page-chip { font-size: 11.5px; padding: 5px 11px; }
        }

        /* 고객 사례 — 로고 타일 */
        .case-grid {
          position: absolute; top: 34px; right: 0; width: 396px;
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;
        }
        .case-tile {
          aspect-ratio: 3 / 2; border-radius: var(--radius-md); background: #fff;
          border: 1px solid rgba(13,148,136,0.14);
          box-shadow: var(--shadow-md);
          display: flex; align-items: center; justify-content: center; padding: 14px;
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .case-tile:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
        .case-tile img { max-width: 100%; max-height: 40px; object-fit: contain; filter: grayscale(1) opacity(0.66); }
        .case-tile-more {
          font-size: 13px; font-weight: 800; color: var(--color-primary-heavy);
          background: var(--color-primary-tint); border-color: rgba(13,148,136,0.22);
        }

        /* === 히어로 롤링 (B안: 비대칭 2열 · 좌우 분리 · 헤어라인 지표) ===
           슬라이드를 가로로 이어 붙여 트랙째 밀어낸다.
           트랙 높이는 가장 긴 슬라이드 기준으로 고정돼 하단 지표가 흔들리지 않는다. */
        .hero-viewport { position: relative; z-index: 3; width: 100%; overflow: hidden; }
        .hero-track {
          display: flex; width: 100%;
          transition: transform .62s cubic-bezier(.72, 0, .18, 1);
          will-change: transform;
        }
        .hero-pane { flex: 0 0 100%; min-width: 0; position: relative; }
        /* 오른쪽 위 옅은 면 — 좌우 비대칭의 축 */
        .hero-tint {
          position: absolute; top: 0; right: 0; width: 44%; height: 88%; pointer-events: none;
          -webkit-mask-image: linear-gradient(#000 62%, transparent 100%);
          mask-image: linear-gradient(#000 62%, transparent 100%);
        }
        @media (max-width: 991px) { .hero-tint { width: 54%; height: 34%; } }
        .hero-row {
          position: relative; z-index: 2;
          max-width: 1200px; margin: 0 auto; width: 100%; box-sizing: border-box;
          padding: clamp(40px, 5vw, 72px) 20px clamp(28px, 3vw, 44px);
          display: flex; flex-direction: column; align-items: flex-start;
        }
        /* 알약 배지 대신 밑줄 라벨 — 편집물의 어투 */
        .hero-eyebrow {
          font-size: 12.5px; font-weight: 800; letter-spacing: 1.2px;
          border-bottom: 2px solid currentColor; padding-bottom: 5px; word-break: keep-all;
        }
        .hero-split { width: 100%; margin-top: clamp(24px, 3vw, 34px); display: grid; grid-template-columns: 1fr; gap: 28px; }
        .hero-lead { min-width: 0; }
        .hero-h1 { min-width: 0; }
        .hero-aside { min-width: 0; }
        .hero-desc { font-size: 16.5px; line-height: 1.7; color: var(--ink-dim); margin: 20px 0 0; max-width: 30em; word-break: keep-all; }
        .hero-ctas { display: flex; gap: 10px; flex-wrap: wrap; }
        .hero-ctas .cta-primary { font-size: 16px; padding: 16px 30px; }
        .hero-ctas .cta-secondary { font-size: 15px; padding: 16px 22px; }

        /* 비주얼: 440×480 상자를 통째로 축소해 오른쪽 열에 얹고 화면 밖으로 조금 흘려보낸다 */
        .hero-visual { position: relative; height: 292px; margin-bottom: 22px; }
        .hero-visual-in {
          position: absolute; top: 0; right: -36px; width: 440px; height: 480px;
          transform: scale(0.61); transform-origin: top right;
        }

        /* 하단 지표 — 어두운 띠가 아니라 헤어라인 위 4칸 */
        .hero-foot {
          position: relative; z-index: 3;
          max-width: 1200px; margin: 0 auto; width: 100%; box-sizing: border-box;
          padding: 0 20px clamp(20px, 2.5vw, 30px);
        }
        .hero-stats { border-top: 1px solid var(--ink-label); display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .hero-stat { padding: 18px 20px 20px; border-right: 1px solid var(--ink-line); }
        .hero-stat:first-child { padding-left: 0; }
        .hero-stat:last-child { padding-right: 0; border-right: none; }
        .hero-stat-n { font-size: clamp(26px, 2.4vw, 32px); font-weight: 900; letter-spacing: -1.4px; line-height: 1; white-space: nowrap; }
        .hero-stat-l { font-size: 12.5px; color: var(--ink-faint); margin-top: 6px; word-break: keep-all; }

        /* 도트 대신 4칸 진행 바 */
        .hero-dots { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; margin-top: 12px; }
        .hero-dot { height: 3px; border: none; padding: 0; cursor: pointer; border-radius: var(--radius-xs); background: var(--ink-line); transition: background .22s; }
        .hero-dot:hover { background: rgba(13,148,136,0.45); }
        .hero-dot.on { background: var(--ink-emerald); }

        @media (min-width: 992px) {
          .hero-split { grid-template-columns: 1.15fr .85fr; gap: clamp(40px, 4vw, 56px); align-items: end; }
        }
        @media (prefers-reduced-motion: reduce) { .hero-track, .gnb-links { transition: none; } }
        @media (max-width: 991px) {
          /* 모바일에서도 비주얼을 보여준다 — 방문자의 93%가 여기에 있다.
             다만 첫 화면은 문구와 CTA가 차지해야 하므로 비주얼을 CTA 뒤로 보낸다. */
          .hero-aside { display: flex; flex-direction: column; }
          .hero-ctas { order: 1; }
          .hero-visual { order: 2; height: 214px; overflow: hidden; margin: 22px 0 0; }
          .hero-visual-in { right: auto; left: 0; transform: scale(0.44); transform-origin: top left; }
          .hero-visual .case-tile:hover { transform: none; }
        }
        @media (max-width: 680px) {
          /* 상단 고정 헤더(61px) 아래로 */
          .hero-row { padding: calc(var(--gnb-h) + 24px) 20px 22px; }
          .hero-eyebrow { font-size: 11.5px; letter-spacing: 1px; }
          .hero-split { margin-top: 22px; gap: 20px; }
          .hero-desc { font-size: 15px; margin-bottom: 16px; }
          .hero-ctas { gap: 9px; }
          .hero-ctas .cta-primary, .hero-ctas .cta-secondary { width: 100%; text-align: center; }
          /* 4칸은 좁으니 2×2로 */
          .hero-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .hero-stat { padding: 13px 14px 12px; }
          .hero-stat:nth-child(2n) { border-right: none; padding-right: 0; }
          .hero-stat:nth-child(2n+1) { padding-left: 0; }
          .hero-stat:nth-child(-n+2) { border-bottom: 1px solid var(--ink-line); }
          .hero-stat-l { font-size: 11.5px; margin-top: 5px; }
        }

        /* === 다운로드 완료 → 상담 브리지 === */
        .bridge {
          text-align: left; border-radius: var(--radius-md); padding: 20px 20px 18px;
          background: var(--color-primary-tint); border: 1px solid rgba(13,148,136,0.20);
        }
        .bridge-t {
          font-size: 15.5px; font-weight: 800; color: var(--color-label-strong);
          margin-bottom: 8px; word-break: keep-all;
        }
        .bridge-d {
          font-size: 13px; line-height: 1.65; color: var(--color-label-neutral);
          margin: 0 0 16px; word-break: keep-all;
        }
        .bridge-skip {
          display: block; margin: 14px auto 0; background: none; border: none;
          font-family: inherit; font-size: 13px; color: var(--color-label-alternative);
          cursor: pointer; text-decoration: underline; text-underline-offset: 3px;
        }
        .bridge-skip:hover { color: var(--color-label-neutral); }

        .bro-note {
          max-width: var(--measure); margin: -18px 0 26px;
          font-size: 14px; line-height: 1.75; color: var(--color-label-neutral);
        }
        .bro-note strong { color: var(--color-label-strong); font-weight: 700; }

        /* 무료 수강권 띠지 — 카드 상단을 가로로 채운다.
           헤더 줄에 배지로 넣었더니 번호와 붙어 보이고 눈에 안 띄었다.
           카드 padding(24px 22px)만큼 음수 마진으로 끌어내 가장자리까지 채운다. */
        .bro-card { overflow: hidden; }
        .bro-ribbon {
          margin: -24px -22px 18px; padding: 9px 22px;
          background: var(--color-primary-normal); color: #fff;
          font-size: 11.5px; font-weight: 800; letter-spacing: -0.2px;
          display: flex; align-items: center; gap: 6px;
        }

        /* === 과정 소개서 — 9개 그대로, 모바일에서만 행으로 눕힌다 === */
        @media (max-width: 680px) {
          .bro-ribbon {
            grid-column: 1 / -1; margin: -14px -16px 10px; padding: 7px 16px; font-size: 11px;
          }
          .bro-card {
            display: grid !important; grid-template-columns: 1fr auto;
            align-items: center; column-gap: 12px;
            padding: 14px 16px !important; border-radius: var(--radius-sm) !important;
          }
          .bro-head { grid-column: 1; margin-bottom: 6px !important; justify-content: flex-start !important; gap: 8px; }
          .bro-title { grid-column: 1; font-size: 14.5px !important; margin-bottom: 0 !important; word-break: keep-all; }
          .bro-author { grid-column: 1; margin: 4px 0 0 !important; font-size: 12px !important; }
          .bro-get {
            grid-column: 2; grid-row: 1 / 4;
            border-top: none !important; padding-top: 0 !important;
            font-size: 0 !important; white-space: nowrap;
          }
          .bro-get::after { content: '→'; font-size: 18px; color: var(--color-primary-heavy); }
        }

        /* === 섹션 헤더 (좌우 분리) === */
        .sec-head {
          display: grid; grid-template-columns: 1fr; gap: 14px;
          margin-bottom: clamp(32px, 4vw, 52px);
          padding-bottom: 20px; border-bottom: 1px solid var(--color-line-normal);
        }
        .sec-head-eyebrow {
          display: block; font-size: 12.5px; font-weight: 800;
          letter-spacing: 1.6px; text-transform: uppercase;
          color: var(--color-primary-heavy);
        }
        .sec-head-title {
          font-weight: 800; letter-spacing: -1px; line-height: 1.25;
          margin: 10px 0 0; color: var(--color-label-strong);
        }
        .sec-head-sub {
          margin: 0; font-size: 16px; line-height: 1.7;
          color: var(--color-label-alternative); max-width: 20em;
        }
        @media (min-width: 900px) {
          .sec-head { grid-template-columns: 1fr auto; align-items: end; gap: 40px; }
          .sec-head-sub { text-align: right; padding-bottom: 4px; }
        }
        @media (max-width: 680px) { .sec-head-sub { font-size: 14.5px; } }

        /* === 교육 유형 진입 카드 === */
        .track-grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
        @media (min-width: 900px) { .track-grid { grid-template-columns: repeat(3, 1fr); gap: 20px; } }
        .track-card {
          display: flex; flex-direction: column;
          background: var(--color-bg-normal); border: 1px solid var(--color-line-normal);
          border-radius: var(--radius-lg); padding: 28px 26px 24px;
          text-decoration: none; color: inherit; position: relative; overflow: hidden;
          transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
        }
        .track-card::before {
          content: ''; position: absolute; inset: 0 0 auto 0; height: 3px;
          background: linear-gradient(90deg, var(--color-primary-normal), #2dd4bf);
          transform: scaleX(0); transform-origin: left; transition: transform .3s ease;
        }
        .track-card:hover {
          transform: translateY(-4px); border-color: rgba(13,148,136,0.34);
          box-shadow: var(--shadow-lg);
        }
        .track-card:hover::before { transform: scaleX(1); }
        .track-tag {
          display: inline-flex; align-items: center; gap: 7px; align-self: flex-start;
          font-size: 12.5px; font-weight: 800; color: var(--color-primary-heavy);
          background: var(--color-primary-tint); padding: 6px 13px; border-radius: var(--radius-pill);
        }
        .track-pain {
          font-size: 13px; color: var(--color-label-alternative);
          margin: 18px 0 8px; line-height: 1.6;
        }
        .track-head {
          font-size: 19px; font-weight: 800; line-height: 1.45; letter-spacing: -0.4px;
          color: var(--color-label-strong); margin: 0 0 18px; white-space: pre-line;
          word-break: keep-all;
        }
        .track-pts { list-style: none; margin: 0 0 22px; padding: 0; display: grid; gap: 8px; }
        .track-pts li {
          position: relative; padding-left: 18px;
          font-size: 13.5px; line-height: 1.6; color: var(--color-label-neutral);
          word-break: keep-all;
        }
        .track-pts li::before {
          content: '✓'; position: absolute; left: 0; top: 0;
          color: var(--color-primary-normal); font-weight: 800; font-size: 12px;
        }
        .track-go {
          margin-top: auto; font-size: 14px; font-weight: 700;
          color: var(--color-primary-heavy);
        }
        @media (max-width: 680px) {
          .track-card { padding: 22px 20px 20px; }
          .track-head { font-size: 17.5px; margin-bottom: 14px; }
          .track-pts { margin-bottom: 18px; }
        }

        /* === 상담 오퍼 — 무엇을 받는지 === */
        .offer-list {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;
          list-style: none; margin: 28px 0 0; padding: 0; text-align: left;
        }
        .offer-item {
          background: var(--color-bg-normal); border: 1px solid var(--color-line-normal);
          border-radius: var(--radius-md); padding: 16px 18px;
          display: grid; grid-template-columns: auto 1fr; grid-template-rows: auto auto;
          column-gap: 10px; row-gap: 2px; align-items: center;
        }
        .offer-ico { grid-row: 1 / 3; font-size: 22px; }
        .offer-t { font-size: 14.5px; font-weight: 700; color: var(--color-label-strong); }
        .offer-d { font-size: 12.5px; color: var(--color-label-alternative); line-height: 1.5; }
        .offer-note {
          margin: 18px 0 0; font-size: 13.5px; line-height: 1.7;
          color: var(--color-label-neutral);
        }
        .offer-note strong { color: var(--color-primary-heavy); font-weight: 700; }
        @media (max-width: 680px) {
          .offer-list { grid-template-columns: 1fr; gap: 8px; margin-top: 22px; }
          .offer-item { padding: 13px 15px; }
          .offer-ico { font-size: 19px; }
          .offer-t { font-size: 14px; }
          .offer-d { font-size: 12px; }
          .offer-note { font-size: 13px; margin-top: 14px; }
        }

        /* === 폼 안의 '선택' 접힘 영역 === */
        .form-more {
          border: 1px dashed var(--color-line-normal);
          border-radius: var(--radius-sm); margin-bottom: 24px; background: var(--color-bg-alternative);
        }
        .form-more-sum {
          list-style: none; cursor: pointer; user-select: none;
          display: flex; align-items: center; gap: 9px;
          padding: 15px 18px; font-size: 14px; font-weight: 600;
          color: var(--color-label-neutral); transition: color .15s;
        }
        .form-more-sum::-webkit-details-marker { display: none; }
        .form-more-sum:hover { color: var(--color-primary-heavy); }
        .form-more-ico {
          color: var(--color-primary-normal); font-size: 12px;
          transition: transform .2s ease; flex-shrink: 0;
        }
        .form-more[open] .form-more-ico { transform: rotate(90deg); }
        .form-more-tag {
          margin-left: auto; font-size: 11.5px; font-weight: 700;
          color: var(--color-label-assistive); background: var(--color-fill-normal);
          padding: 3px 9px; border-radius: var(--radius-pill);
        }
        .form-more-body { padding: 2px 18px 4px; }
        @media (max-width: 680px) {
          .form-more-sum { padding: 14px 14px; font-size: 13.5px; }
          .form-more-body { padding: 2px 14px 4px; }
        }

        /* === 접기/펼치기 토글 === */
        .tg {
          border: 1px solid var(--color-line-normal);
          border-radius: var(--radius-md); background: var(--color-bg-normal);
          overflow: hidden; margin-bottom: 14px;
        }
        .tg-sum {
          list-style: none; cursor: pointer; user-select: none;
          display: flex; align-items: center; gap: 12px;
          padding: 20px 24px; transition: background .15s;
        }
        .tg-sum::-webkit-details-marker { display: none; }
        .tg-sum:hover { background: var(--color-bg-alternative); }
        .tg-ico {
          color: var(--color-primary-normal); font-size: 13px;
          flex-shrink: 0; transition: transform .2s ease;
        }
        .tg[open] .tg-ico { transform: rotate(90deg); }
        .tg-title {
          font-size: 17px; font-weight: 700; letter-spacing: -0.3px;
          color: var(--color-label-strong);
        }
        .tg-sub {
          font-size: 13px; color: var(--color-label-alternative);
          margin-left: auto; text-align: right;
        }
        .tg-body { padding: 4px 24px 24px; }
        @media (max-width: 680px) {
          .tg-sum { padding: 16px 16px; gap: 9px; flex-wrap: wrap; }
          .tg-title { font-size: 15.5px; }
          .tg-sub { margin-left: 0; width: 100%; text-align: left; font-size: 12.5px; padding-left: 22px; }
          .tg-body { padding: 4px 14px 18px; }
        }

        /* === 레벨별 학습경로 — 반응형 === */
        /* 상단 3단계 플로우 */
        .rm-stages { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; }
        /* 레벨 행: 토글 (헤더 = 색상 바) */
        .rm-row { display: block; }
        .rm-rail {
          list-style: none; cursor: pointer; user-select: none;
          display: flex; flex-direction: row; align-items: center; gap: 12px;
          padding: 16px 24px; text-align: left; transition: filter .15s;
        }
        .rm-rail::-webkit-details-marker { display: none; }
        .rm-rail:hover { filter: brightness(1.06); }
        .rm-rail > div { margin-bottom: 0 !important; }
        .rm-caret { margin-left: auto; color: #fff; font-size: 13px; transition: transform .2s ease; flex-shrink: 0; }
        .rm-row[open] .rm-caret { transform: rotate(180deg); }
        .rm-body { min-width: 0; padding: 24px 28px; }
        /* 과정 카드 그리드 */
        .rm-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }

        @media (max-width: 900px) {
          .rm-cards { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 680px) {
          .rm-stages { grid-template-columns: 1fr; }
          .rm-rail { padding: 14px 16px; gap: 9px; }
          .rm-rail-sub { white-space: normal !important; font-size: 11px !important; }
          .rm-body { padding: 18px 14px; }
          .rm-cards { grid-template-columns: 1fr; }
        }
        ::selection { background: var(--color-primary-normal); color: var(--color-inverse-label); }

        /* === NAV === */

        /* === HANBIT GLOBAL FOOTER (hanbit.co.kr 그대로) === */
        .hb-footer { background: #f4f5f6; border-top: 1px solid #e5e7eb; padding: 40px 24px 56px; }
        .hb-footer-inner { max-width: 1200px; margin: 0 auto; }
        .hb-foot-links { display: flex; flex-wrap: wrap; gap: 4px 0; align-items: center; margin-bottom: 22px; }
        .hb-foot-links a {
          font-size: 13px; font-weight: 600; color: #333; text-decoration: none; padding: 4px 16px 4px 0;
          margin-right: 16px; border-right: 1px solid #d6d9dd; line-height: 1;
        }
        .hb-foot-links a:last-child { border-right: none; }
        .hb-foot-links a:hover { color: var(--color-primary-normal); }
        .hb-foot-company { font-size: 12.5px; color: #888; line-height: 1.9; }
        .hb-foot-company strong { color: #555; font-weight: 700; margin-right: 10px; }
        .hb-foot-row { display: flex; flex-wrap: wrap; gap: 0 18px; }
        .hb-foot-bottom { display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; margin-top: 22px; }
        .hb-social { display: flex; gap: 10px; }
        .hb-social a {
          width: 34px; height: 34px; border-radius: var(--radius-pill); background: #e7e9ec; color: #555;
          display: flex; align-items: center; justify-content: center; text-decoration: none; transition: all 0.18s;
        }
        .hb-social a:hover { background: var(--color-primary-normal); color: #fff; }
        .hb-apps { display: flex; gap: 8px; }
        .hb-apps a {
          display: inline-flex; align-items: center; gap: 7px; padding: 8px 14px; border-radius: var(--radius-sm);
          background: #111; color: #fff; font-size: 12px; font-weight: 600; text-decoration: none; transition: opacity 0.18s;
        }
        .hb-apps a:hover { opacity: 0.82; }
        /* === HERO === */
        .hero-section {
          /* 히어로 스코프에서만 ink 토큰을 라이트로 뒤집는다.
             전역 --ink-* 는 그대로라 성과 숫자·클로징 섹션은 검정으로 남는다. */
          --ink-grad: #ffffff;
          --ink-label: #06131a;
          --ink-dim: rgba(28, 44, 52, 0.76);
          --ink-faint: rgba(46, 66, 76, 0.56);
          --ink-line: rgba(13, 148, 136, 0.20);
          --ink-card: rgba(13, 148, 136, 0.05);
          --ink-emerald: #0d8579;  /* 흰 배경에서 읽히는 진한 틸 */
          min-height: auto; display: block;
          background: var(--ink-grad);
          position: relative; overflow: hidden;
        }
        .hero-aurora {
          position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; z-index: 0;
        }
        .hero-aurora.a1 { width: 620px; height: 620px; top: -190px; right: -90px;
          background: radial-gradient(circle, rgba(45,212,191,0.30), transparent 66%); animation: auroraA 16s ease-in-out infinite; }
        .hero-aurora.a2 { width: 520px; height: 520px; bottom: -210px; left: -110px;
          background: radial-gradient(circle, rgba(13,148,136,0.16), transparent 66%); animation: auroraB 19s ease-in-out infinite; }
        .hero-aurora.a3 { width: 400px; height: 400px; top: 34%; left: 42%;
          background: radial-gradient(circle, rgba(45,212,191,0.14), transparent 68%); animation: auroraA 22s ease-in-out infinite reverse; }
        @keyframes auroraA { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-40px,30px) scale(1.12)} }
        @keyframes auroraB { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(50px,-30px) scale(1.1)} }


        /* floating cards in hero visual */
        .hero-float-card {
          position: absolute; border-radius: var(--radius-md); padding: 20px 24px;
          background: #ffffff; border: 1px solid rgba(13,148,136,0.14);
          box-shadow: var(--shadow-md); transition: transform 0.6s ease;
        }
        .hero-float-card:hover { transform: translateY(-4px) scale(1.02); }
        .hero-float-card.card-1 { top: 0; left: 20px; width: 260px; animation: floatA 6s ease-in-out infinite; }
        .hero-float-card.card-2 { top: 120px; right: 0; width: 240px; animation: floatB 7s ease-in-out infinite; }
        .hero-float-card.card-3 { bottom: 40px; left: 40px; width: 280px; animation: floatA 8s ease-in-out infinite; animation-delay: 1s; }

        @keyframes floatA { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes floatB { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        /* gradient keyword */
        .grad-text {
          /* 끝색이 #14b8a6이면 흰 배경에서 2.49:1 — 큰 글씨 기준(3:1)도 미달이라
             제목 끝부분이 흐려 보인다. 가장 밝은 쪽을 #0d9488(3.74:1)로 묶는다 */
          background: linear-gradient(96deg, #0b6b63 0%, #0d8579 52%, #0d9488 100%);
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; color: transparent;
        }
        /* live pulse dot */
        .pulse-dot { position: relative; width: 8px; height: 8px; border-radius: 50%; background: var(--color-primary-normal); flex-shrink: 0; }
        .pulse-dot::after {
          content: ''; position: absolute; inset: 0; border-radius: 50%;
          background: inherit; animation: pulseRing 2s ease-out infinite;
        }
        @keyframes pulseRing { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(3.4);opacity:0} }
        /* focal AI panel with rotating gradient border */
        .ai-panel { position: relative; border-radius: var(--radius-lg); padding: 2px; isolation: isolate; }
        .ai-panel::before {
          content: ''; position: absolute; inset: 0; border-radius: var(--radius-lg); z-index: -1; padding: 0;
          background: conic-gradient(from var(--ang, 0deg), #0d9488, #2dd4bf, #e2fffe, #0d9488);
          animation: spinBorder 6s linear infinite;
        }
        @property --ang { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes spinBorder { to { --ang: 360deg; } }
        @supports not (background: conic-gradient(from 0deg, red, blue)) {
          .ai-panel::before { background: linear-gradient(135deg, #0d9488, #2dd4bf); animation: none; }
        }
        .ai-panel-inner { background: #ffffff; border-radius: var(--radius-lg); padding: 22px; }
        .stat-card {
          text-align: center; padding: 20px;
          border-right: 1px solid rgba(255,255,255,0.1);
        }
        .stat-card:last-child { border-right: none; }

        /* === CARDS === */
        .pain-card {
          background: var(--color-bg-normal); border-radius: var(--radius-md); padding: 36px 32px;
          border: 1px solid var(--color-line-normal); transition: all 0.4s ease;
          position: relative; overflow: hidden;
        }
        .pain-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-primary-normal);
        }
        .pain-card::after {
          content: ''; position: absolute; bottom: 0; left: 0; right: 0;
          height: 3px; background: linear-gradient(90deg, var(--color-primary-normal), var(--color-primary-strong));
          transform: scaleX(0); transition: transform 0.4s ease;
        }
        .pain-card:hover::after { transform: scaleX(1); }

        .diff-card {
          padding: 48px 40px; border-radius: var(--radius-lg);
          background: var(--color-bg-normal); border: 1px solid var(--color-line-normal);
          transition: all 0.35s ease;
        }
        .diff-card:hover {
          background: var(--color-inverse-bg); color: var(--color-inverse-label); border-color: var(--color-inverse-bg);
          transform: translateY(-4px); box-shadow: var(--shadow-lg);
        }
        .diff-card:hover .diff-subtitle { color: var(--color-primary-on-dark) !important; }
        .diff-card:hover .diff-desc { color: rgba(255,255,255,0.7) !important; }
        .diff-card:hover .diff-num { color: var(--color-primary-strong) !important; }

        /* === TABS === */
        .tab-btn {
          padding: 12px 28px; border-radius: var(--radius-pill); border: 1.5px solid var(--color-line-normal);
          background: transparent; cursor: pointer; font-size: 15px;
          font-weight: 600; transition: all 0.3s ease; color: var(--color-label-alternative);
          font-family: inherit;
        }
        .tab-btn.active {
          background: var(--color-primary-normal); color: #fff; border-color: var(--color-primary-normal);
        }
        .tab-btn:hover:not(.active) { border-color: var(--color-primary-normal); color: var(--color-primary-normal); }

        /* === CHIPS === */
        .course-chip {
          display: inline-block; padding: 8px 18px; border-radius: var(--radius-sm);
          background: var(--color-fill-normal); font-size: 14px; font-weight: 600; color: var(--color-label-normal);
          margin: 4px; transition: all 0.2s;
        }
        .course-chip:hover { background: var(--color-primary-normal); color: var(--color-inverse-label); }

        .case-card {
          background: var(--color-bg-normal); border-radius: var(--radius-lg); padding: 40px;
          border: 1px solid var(--color-line-normal); transition: all 0.3s;
        }
        .case-card:hover { box-shadow: var(--shadow-md); }
        .process-card {
          text-align: center; padding: 32px 24px; position: relative;
        }

        /* === FAQ === */
        .faq-item {
          border-bottom: 1px solid var(--color-line-normal); cursor: pointer;
        }
        .faq-item:hover .faq-q { color: var(--color-primary-normal); }

        /* === CTA === */
        .cta-primary {
          display: inline-block; padding: 16px 40px; background: var(--color-primary-cta);
          color: #ffffff; border-radius: var(--radius-sm); font-size: 16px; font-weight: 600;
          text-decoration: none; border: none; cursor: pointer;
          transition: all 0.3s; font-family: inherit;
        }
        .cta-primary:hover { background: var(--color-primary-cta-hover); transform: translateY(-2px); box-shadow: var(--shadow-lg); }
        .cta-secondary {
          display: inline-block; padding: 16px 40px;
          background: #ffffff; color: var(--color-primary-heavy); border: 1.5px solid rgba(13,148,136,0.34);
          border-radius: var(--radius-sm); font-size: 16px; font-weight: 600;
          text-decoration: none; cursor: pointer; transition: all 0.3s; font-family: inherit;
        }
        .cta-secondary:hover { background: var(--color-primary-tint); border-color: var(--color-primary-normal); }

        /* === FORM === */
        .form-input {
          width: 100%; padding: 14px 18px; border: 1.5px solid var(--color-line-normal);
          border-radius: var(--radius-sm); font-size: 15px; font-family: inherit;
          transition: border-color 0.2s; background: var(--color-bg-normal); outline: none;
          color: var(--color-label-normal);
        }
        .form-input:focus { border-color: var(--color-primary-normal); }
        .form-input::placeholder { color: var(--color-label-assistive); }

        /* === ZIGZAG FEATURE (Featpaper-style) === */
        .zigzag-row {
          display: flex; flex-direction: column; gap: 32px;
          align-items: center; padding: 56px 0;
          border-bottom: 1px solid var(--color-line-alternative);
        }
        .zigzag-row:last-child { border-bottom: none; }
        @media (min-width: 992px) {
          .zigzag-row { flex-direction: row; gap: 80px; padding: 72px 0; }
          .zigzag-row.reverse { flex-direction: row-reverse; }
        }
        .zigzag-visual {
          flex: 0 0 100%; border-radius: var(--radius-lg); overflow: hidden;
          background: var(--color-fill-alternative); min-height: 260px;
          display: flex; align-items: center; justify-content: center;
          position: relative;
        }
        @media (min-width: 992px) { .zigzag-visual { flex: 0 0 480px; min-height: 340px; } }
        .zigzag-text { flex: 1; min-width: 0; }
        .zigzag-tag {
          display: inline-block; font-size: 12px; font-weight: 700;
          color: var(--color-primary-heavy); background: var(--color-primary-tint);
          padding: 5px 14px; border-radius: var(--radius-pill); margin-bottom: 16px;
        }
        .zigzag-title { font-size: 28px; font-weight: 800; letter-spacing: -0.5px; line-height: 1.35; margin-bottom: 12px; }
        @media (min-width: 768px) { .zigzag-title { font-size: 32px; } }
        .zigzag-desc { font-size: 16px; line-height: 1.75; color: var(--color-label-alternative); margin-bottom: 20px; }
        .zigzag-bullets { list-style: none; padding: 0; margin: 0; }
        .zigzag-bullets li {
          font-size: 15px; color: var(--color-label-neutral); padding: 6px 0;
          display: flex; align-items: center; gap: 10px;
        }
        .zigzag-bullets li::before { content: '✓'; color: var(--color-primary-normal); font-weight: 700; font-size: 14px; }

        /* visual mock elements inside zigzag cards */
        .visual-mock {
          width: 100%; height: 100%; display: flex; flex-direction: column;
          align-items: center; justify-content: center; padding: 40px; gap: 16px;
        }

        /* === TESTIMONIAL CAROUSEL (Featpaper-style) === */
        .testimonial-track {
          display: flex; gap: 24px; animation: scrollTestimonials 35s linear infinite;
          padding: 20px 0;
        }
        @keyframes scrollTestimonials {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .testimonial-card {
          flex: 0 0 380px; background: var(--color-bg-normal);
          border: 1px solid var(--color-line-normal); border-radius: var(--radius-lg);
          padding: 32px; transition: all 0.3s; box-shadow: var(--shadow-card);
        }
        .testimonial-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        /* === UPDATED BIG NUMBERS (+/- prefix, Featpaper-style) === */
        .bignumber-section { background: var(--color-bg-alternative); padding: 100px 20px; }
        @media (min-width: 768px) { .bignumber-section { padding: 120px 24px; } }
        .bignumber-item { text-align: center; padding: 40px 16px; }
        .bignumber-prefix {
          font-size: 28px; font-weight: 700; color: var(--ink-emerald);
          vertical-align: top; margin-right: 2px;
        }
        .bignumber-value { font-size: 56px; font-weight: 800; letter-spacing: -2px; color: var(--color-label-strong); line-height: 1; }
        @media (min-width: 768px) { .bignumber-value { font-size: 66px; } }
        .bignumber-label { font-size: 16px; font-weight: 600; color: var(--color-label-neutral); margin-top: 16px; }
        .bignumber-sub { font-size: 13px; color: var(--color-label-alternative); margin-top: 6px; }
        .bignumber-divider {
          width: 1px; background: var(--ink-line); align-self: stretch; margin: 20px 0;
        }

        /* === PARTNER GRID === */
        .partner-section { padding: 80px 20px; background: var(--color-bg-normal); }
        @media (min-width: 768px) { .partner-section { padding: 100px 24px; } }
        .partner-industry { margin-bottom: 28px; }
        .partner-industry-label {
          font-size: 12px; font-weight: 700; color: var(--color-primary-heavy);
          margin-bottom: 12px; display: block;
        }
        .partner-logo-item {
          display: inline-flex; align-items: center; justify-content: center;
          padding: 10px 22px; margin: 4px; border-radius: var(--radius-sm);
          background: var(--color-fill-alternative); border: 1px solid var(--color-line-alternative);
          font-size: 14px; font-weight: 600; color: var(--color-label-neutral);
          transition: all 0.25s;
        }
        .partner-logo-item:hover {
          background: var(--color-primary-tint); border-color: var(--color-primary-normal);
          color: var(--color-primary-heavy); transform: translateY(-2px);
        }

        /* === BIG NUMBERS === */
        .bignumber-section { background: var(--ink-grad); padding: 80px 20px; position: relative; overflow: hidden; }
        @media (min-width: 768px) { .bignumber-section { padding: 100px 24px; } }
        .bignumber-item { text-align: center; padding: 32px 16px; }
        .bignumber-value { font-size: 48px; font-weight: 800; letter-spacing: -1.5px; color: var(--ink-label); }
        @media (min-width: 768px) { .bignumber-value { font-size: 56px; } }
        .bignumber-label { font-size: 15px; font-weight: 600; color: var(--ink-dim); margin-top: 8px; }
        .bignumber-sub { font-size: 12px; color: var(--ink-faint); margin-top: 4px; }

        /* === FEATURED COURSES === */
        .course-card-featured {
          background: var(--color-bg-normal); border: 1px solid var(--color-line-normal);
          border-radius: var(--radius-md); padding: 28px; transition: all 0.3s; position: relative; overflow: hidden;
        }
        .course-card-featured:hover {
          transform: translateY(-4px); box-shadow: var(--shadow-lg);
          border-color: var(--color-primary-normal);
        }
        .course-hot {
          position: absolute; top: 16px; right: 16px; font-size: 10px; font-weight: 800;
          color: #fff; background: var(--color-status-cautionary); padding: 4px 10px;
          border-radius: var(--radius-pill); letter-spacing: 0.5px;
        }

        /* === COMPARISON === */
        /* 모바일: 항목명이 한 줄을 다 쓰는 머리글이 되고 그 아래 기존/한빛+가 나란히 선다.
           셀 3개를 그냥 세로로 쌓으면 어느 쪽 얘기인지 알 수 없고 표가 두 배로 길어진다 */
        .compare-row {
          display: grid; grid-template-columns: 1fr 1fr; gap: 0;
          border-bottom: 1px solid var(--color-line-alternative); padding: 0;
        }
        .compare-row > .compare-cell:first-child { grid-column: 1 / -1; }
        .compare-head > .compare-cell:first-child { display: none; }
        @media (min-width: 768px) {
          .compare-row { grid-template-columns: 160px 1fr 1fr; }
          .compare-row > .compare-cell:first-child { grid-column: auto; }
          .compare-head > .compare-cell:first-child { display: block; }
        }
        .compare-cell { padding: 18px 20px; font-size: 14px; line-height: 1.6; }
        @media (max-width: 767px) {
          .compare-cell { padding: 12px 16px; font-size: 13.5px; }
          .compare-row > .compare-cell:first-child { padding-bottom: 4px; }
          .compare-row > .compare-cell:last-child { border-left: 1px solid var(--color-line-alternative); }
        }

        /* === AUTHOR === */
        .author-track-wrap { overflow: hidden; position: relative; }
        .author-track {
          display: flex; gap: 16px; width: max-content;
          animation: scrollAuthors 36s linear infinite;
        }
        .author-track:hover { animation-play-state: paused; }
        .author-card {
          background: var(--color-bg-normal); border: 1px solid var(--color-line-normal);
          border-radius: var(--radius-md); padding: 20px; transition: all 0.3s;
          width: 220px; flex: 0 0 auto;
        }
        .author-card:hover { box-shadow: var(--shadow-md); transform: translateY(-4px); }

        /* === MID CTA === */
        .mid-cta {
          background: linear-gradient(135deg, var(--color-primary-heavy), var(--color-primary-normal));
          padding: 64px 20px; text-align: center; position: relative; overflow: hidden;
        }
        .mid-cta::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.06'%3E%3Ccircle cx='20' cy='20' r='1.5'/%3E%3C/g%3E%3C/svg%3E");
        }

        /* === ANIMATIONS === */
        .partner-scroll {
          display: flex; gap: 32px; animation: scrollPartners 36s linear infinite;
          white-space: nowrap;
        }
        @keyframes scrollPartners {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scrollAuthors {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.8s ease-out forwards; }
        .fade-up-d1 { animation-delay: 0.1s; opacity: 0; }
        .fade-up-d2 { animation-delay: 0.2s; opacity: 0; }
        .fade-up-d3 { animation-delay: 0.3s; opacity: 0; }
        .fade-up-d4 { animation-delay: 0.4s; opacity: 0; }

        /* === RESPONSIVE (모바일 퍼스트) ===
           xs(<768) 기본: grid 1열 / 작은 폰트
           sm(>=768): 2열, 폰트 키움
           lg(>=1200): 3~4열 데스크톱 */
        .grid-3, .grid-4 { display: grid; grid-template-columns: 1fr; gap: 16px; }
        @media (min-width: 768px) {
          .grid-3, .grid-4 { grid-template-columns: repeat(2, 1fr); gap: 20px; }
        }
        @media (min-width: 1200px) {
          .grid-3 { grid-template-columns: repeat(3, 1fr); gap: 24px; }
          .grid-4 { grid-template-columns: repeat(4, 1fr); gap: 16px; }
        }
        .form-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
        @media (min-width: 768px) { .form-grid { grid-template-columns: 1fr 1fr; } }

        /* B안은 제목이 주인공이다 — 화면 폭을 따라 크게 */
        .hero-h1 { font-size: clamp(27px, 4.2vw, 58px); word-break: keep-all; overflow-wrap: break-word; }

        .section-h2 { font-size: 28px; word-break: keep-all; overflow-wrap: break-word; }
        @media (min-width: 768px) { .section-h2 { font-size: 32px; } }
        @media (min-width: 1200px) { .section-h2 { font-size: 36px; } }

        .nav-links { display: none; }
        @media (min-width: 992px) { .nav-links { display: flex; } }

        /* === PROMO SLOTS === */

        /* Slot 1: 히어로 인라인 카드 — 히어로 섹션 안에 자연스럽게 녹아드는 형태 */
        .promo-hero-inline {
          max-width: 1200px; margin: 0 auto; padding: 0 20px;
          position: relative; z-index: 2;
        }
        .promo-hero-card {
          display: flex; align-items: center; gap: 20px; cursor: pointer;
          background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
          border-radius: var(--radius-md); padding: 20px 28px;
          backdrop-filter: blur(12px); transition: all 0.35s ease;
        }
        .promo-hero-card:hover {
          background: rgba(255,255,255,0.1); border-color: var(--color-primary-on-dark);
          transform: translateY(-2px); box-shadow: var(--shadow-lg);
        }
        @media (max-width: 767px) {
          .promo-hero-card { flex-direction: column; text-align: center; gap: 12px; }
        }

        /* Slot 2: 콘텐츠 카드 */
        .promo-content-card {
          background: var(--color-bg-normal); border: 1.5px solid var(--color-line-normal);
          border-radius: var(--radius-lg); padding: 36px 32px; cursor: pointer;
          transition: all 0.35s ease; position: relative; overflow: hidden;
        }
        .promo-content-card:hover {
          transform: translateY(-6px); border-color: var(--color-primary-normal);
          box-shadow: var(--shadow-teal);
        }
        .promo-content-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0;
          height: 4px; background: linear-gradient(90deg, var(--color-primary-normal), var(--color-primary-strong));
          transform: scaleX(0); transition: transform 0.35s ease; transform-origin: left;
        }
        .promo-content-card:hover::before { transform: scaleX(1); }

        /* Slot 3: 컴팩트 CTA */
        .promo-compact-cta {
          cursor: pointer; transition: all 0.3s ease;
        }
        .promo-compact-cta:hover .promo-compact-inner {
          border-color: var(--color-primary-normal);
          box-shadow: var(--shadow-teal);
          transform: translateY(-2px);
        }

        .promo-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 14px 32px; border-radius: var(--radius-sm); font-size: 15px; font-weight: 700;
          border: none; cursor: pointer; transition: all 0.3s ease; font-family: inherit;
        }

        .promo-tag {
          display: inline-block; font-size: 11px; font-weight: 800;
          padding: 4px 12px; border-radius: var(--radius-pill); letter-spacing: 0.5px;
        }

        /* === LEAD CAPTURE MODAL === */
        .lead-modal-overlay {
          position: fixed; inset: 0; z-index: 9999;
          background: var(--color-dimmer); display: flex; align-items: center; justify-content: center;
          animation: fadeIn 0.25s ease; padding: 20px;
        }
        .lead-modal {
          background: var(--color-bg-normal); border-radius: var(--radius-lg);
          width: 100%; max-width: 480px; position: relative;
          animation: slideUp 0.35s ease; overflow: hidden;
          box-shadow: var(--shadow-lg);
          /* 뒤 배경 스크롤을 잠그므로, 폼이 화면보다 길면 모달 안에서 스크롤돼야 한다 */
          max-height: calc(100dvh - 40px); overflow-y: auto;
        }
        .lead-modal .lead-modal-close { position: sticky; float: right; top: 16px; right: 16px; margin-left: -36px; }
        /* 좁은 화면에서는 팝업이 화면을 넘기 쉬워 여백을 줄인다 */
        @media (max-width: 680px) {
          .lead-modal-header { padding: 24px 22px 20px !important; }
          .lead-modal-header > div:first-of-type { font-size: 30px !important; margin-bottom: 6px !important; }
          .lead-modal-header h3 { font-size: 18.5px !important; margin-bottom: 6px !important; }
          .lead-modal-header p { font-size: 13px !important; }
          .lead-modal-body { padding: 20px 20px 26px !important; }
          .lead-modal-input { padding: 12px 15px; font-size: 14.5px; }
        }
        .lead-modal-header {
          background: linear-gradient(135deg, var(--color-inverse-bg), var(--color-inverse-bg-elevated));
          padding: 36px 36px 28px; text-align: center;
        }
        .lead-modal-body { padding: 32px 36px 36px; }
        .lead-modal-close {
          position: absolute; top: 16px; right: 16px; width: 36px; height: 36px;
          border-radius: 50%; border: none; cursor: pointer; font-size: 18px;
          background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.6);
          display: flex; align-items: center; justify-content: center;
          transition: all 0.2s; font-family: inherit;
        }
        .lead-modal-close:hover { background: rgba(255,255,255,0.2); color: #fff; }
        .lead-modal-input {
          width: 100%; padding: 14px 18px; border: 1.5px solid var(--color-line-normal);
          border-radius: var(--radius-sm); font-size: 15px; font-family: inherit;
          background: var(--color-bg-normal); outline: none; color: var(--color-label-normal);
          transition: border-color 0.2s;
        }
        .lead-modal-input:focus { border-color: var(--color-primary-normal); }
        .lead-modal-input::placeholder { color: var(--color-label-assistive); }
        .lead-modal-submit {
          width: 100%; padding: 16px; border: none; border-radius: var(--radius-sm);
          background: var(--color-primary-cta); color: #fff;
          font-size: 16px; font-weight: 700; cursor: pointer;
          transition: all 0.3s; font-family: inherit;
        }
        .lead-modal-submit:hover { background: var(--color-primary-cta-hover); transform: translateY(-1px); }
        .lead-modal-submit:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

        .lead-success { text-align: center; padding: 48px 36px; }
        .lead-success-icon { font-size: 56px; margin-bottom: 20px; }

        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(24px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }

        /* 고정 3단계 대신 화면 폭을 따라 — 넓은 여백이 무게감을 만든다 */
        .section-pad { padding: clamp(72px, 8vw, 132px) clamp(20px, 2.4vw, 32px); }
      `), /*#__PURE__*/React.createElement("header", {
    className: "gnb" + (scrolled ? " scrolled" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "gnb-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gnb-top"
  }, /*#__PURE__*/React.createElement("a", {
    className: "gnb-brand",
    href: "https://www.hanbit.co.kr",
    "aria-label": "\uD55C\uBE5B+ \uD648\uC73C\uB85C \uC774\uB3D9"
  }, /*#__PURE__*/React.createElement("img", {
    className: "gnb-logo",
    src: "/logos/hanbit-plus.svg",
    alt: "\uD55C\uBE5B+",
    width: "61",
    height: "27",
    decoding: "async"
  })), /*#__PURE__*/React.createElement("button", {
    className: "gnb-cta",
    "data-track": "gnb_consult_click",
    onClick: () => {
      if (typeof gtag === 'function') gtag('event', 'gnb_consult_click');
      openConsult('gnb');
    }
  }, "\uBB34\uB8CC \uC0C1\uB2F4 \uC2E0\uCCAD")), /*#__PURE__*/React.createElement("nav", {
    className: "gnb-links"
  }, NAV_ITEMS.map(n => /*#__PURE__*/React.createElement("a", {
    key: n.page,
    className: "gnb-link" + (PAGE === n.page ? " on" : ""),
    href: PAGES[n.page].path
  }, n.label))))), PAGE !== 'home' && PAGE_HEADS[PAGE] && (() => {
    const ph = PAGE_HEADS[PAGE];
    const Visual = HERO_VISUALS[ph.visual];
    return /*#__PURE__*/React.createElement("section", {
      className: "page-head"
    }, /*#__PURE__*/React.createElement("div", {
      className: "hero-aurora a1"
    }), /*#__PURE__*/React.createElement("div", {
      className: "hero-aurora a2"
    }), /*#__PURE__*/React.createElement("div", {
      className: "page-head-in"
    }, /*#__PURE__*/React.createElement("div", {
      className: "page-head-copy"
    }, /*#__PURE__*/React.createElement("div", {
      className: "page-head-eyebrow"
    }, /*#__PURE__*/React.createElement("span", {
      className: "pulse-dot"
    }), ph.eyebrow), /*#__PURE__*/React.createElement("h1", {
      className: "page-head-title"
    }, ph.title.split('|').map((t, i) => i % 2 ? /*#__PURE__*/React.createElement("span", {
      key: i,
      className: "grad-text"
    }, t) : t)), /*#__PURE__*/React.createElement("p", {
      className: "page-head-desc"
    }, ph.desc), /*#__PURE__*/React.createElement("div", {
      className: "page-head-cta"
    }, /*#__PURE__*/React.createElement("button", {
      className: "cta-primary",
      "data-track": "pagehead_consult_click",
      onClick: () => openConsult('page_head'),
      style: {
        fontSize: 16,
        padding: '15px 34px'
      }
    }, "\uBB34\uB8CC \uC0C1\uB2F4 \uC2E0\uCCAD"), ph.second && /*#__PURE__*/React.createElement("a", {
      className: "cta-secondary",
      href: PAGES[ph.second.page].path,
      "data-track": "pagehead_next_click",
      style: {
        fontSize: 15,
        padding: '15px 28px'
      }
    }, ph.second.label)), /*#__PURE__*/React.createElement("ul", {
      className: "page-chips"
    }, ph.chips.map(c => /*#__PURE__*/React.createElement("li", {
      key: c,
      className: "page-chip"
    }, c)))), /*#__PURE__*/React.createElement("div", {
      className: "page-head-visual"
    }, Visual && /*#__PURE__*/React.createElement(Visual, null))));
  })(), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'home'
  }, /*#__PURE__*/React.createElement("section", {
    className: "hero-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-viewport",
    onTouchStart: e => {
      heroTouch.current = e.touches[0].clientX;
      pauseHero();
    },
    onTouchEnd: e => {
      const dx = e.changedTouches[0].clientX - (heroTouch.current || 0);
      if (Math.abs(dx) > 45) goHero(heroIdx + (dx < 0 ? 1 : -1));
      heroTouch.current = null;
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-track",
    style: {
      transform: 'translateX(-' + heroIdx * 100 + '%)'
    }
  }, HERO_SLIDES.map((sl, si) => {
    const H = si === 0 ? 'h1' : 'div';
    const Visual = HERO_VISUALS[sl.visual];
    const off = si !== heroIdx;
    return /*#__PURE__*/React.createElement("div", {
      key: sl.key,
      className: "hero-pane",
      "aria-hidden": off,
      style: {
        pointerEvents: off ? 'none' : 'auto'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "hero-tint",
      "aria-hidden": "true",
      style: {
        background: 'linear-gradient(200deg, ' + sl.tone + '12 0%, ' + sl.tone + '20 100%)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "hero-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "hero-eyebrow",
      style: {
        color: sl.tone,
        borderBottomColor: sl.tone
      }
    }, sl.badge), /*#__PURE__*/React.createElement("div", {
      className: "hero-split"
    }, /*#__PURE__*/React.createElement("div", {
      className: "hero-lead"
    }, /*#__PURE__*/React.createElement(H, {
      className: "hero-h1",
      style: {
        fontWeight: 900,
        color: "var(--ink-label)",
        lineHeight: 1.14,
        letterSpacing: -2,
        margin: 0
      }
    }, sl.h1.map(heroLine)), /*#__PURE__*/React.createElement("p", {
      className: "hero-desc"
    }, sl.desc.map((d, di) => /*#__PURE__*/React.createElement(React.Fragment, {
      key: di
    }, di > 0 && ' ', d)))), /*#__PURE__*/React.createElement("div", {
      className: "hero-aside"
    }, /*#__PURE__*/React.createElement("div", {
      className: "hero-visual"
    }, /*#__PURE__*/React.createElement("div", {
      className: "hero-visual-in"
    }, /*#__PURE__*/React.createElement(Visual, null))), /*#__PURE__*/React.createElement("div", _extends({
      className: "hero-ctas"
    }, heroHover), /*#__PURE__*/React.createElement("button", {
      className: "cta-primary",
      "data-track": sl.primary.track,
      tabIndex: off ? -1 : 0,
      onClick: () => runHeroAct(sl, sl.primary)
    }, sl.primary.label), /*#__PURE__*/React.createElement("button", {
      className: "cta-secondary",
      "data-track": sl.secondary.track,
      tabIndex: off ? -1 : 0,
      onClick: () => runHeroAct(sl, sl.secondary)
    }, sl.secondary.label))))));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "hero-foot"
  }, /*#__PURE__*/React.createElement("div", {
    className: "fade-up fade-up-d4 hero-stats"
  }, HERO_STATS.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "hero-stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-stat-n",
    style: {
      color: i === HERO_STATS.length - 1 ? 'var(--ink-emerald)' : 'var(--ink-label)'
    }
  }, /*#__PURE__*/React.createElement(AnimatedNumber, {
    target: s.number,
    suffix: s.suffix
  })), /*#__PURE__*/React.createElement("div", {
    className: "hero-stat-l"
  }, s.label)))), /*#__PURE__*/React.createElement("div", _extends({
    className: "hero-dots"
  }, heroHover), HERO_SLIDES.map((sl, i) => /*#__PURE__*/React.createElement("button", {
    key: sl.key,
    className: 'hero-dot' + (i === heroIdx ? ' on' : ''),
    "aria-label": i + 1 + '번 슬라이드',
    "aria-current": i === heroIdx,
    onClick: () => {
      pauseHero();
      goHero(i);
    }
  })))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'home'
  }, (() => {
    const slot = getSlot('hero-banner');
    if (!slot) return null;
    return /*#__PURE__*/React.createElement("section", {
      onClick: () => handlePromoClick(slot, slot.action, slot.trackLabel),
      style: {
        padding: '48px 20px',
        background: 'var(--color-bg-alternative)',
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        gap: 32,
        padding: '40px 44px',
        borderRadius: "var(--radius-lg)",
        background: 'var(--color-bg-normal)',
        border: '1px solid var(--color-line-normal)',
        boxShadow: 'var(--shadow-sm)',
        transition: 'all 0.3s ease',
        flexWrap: 'wrap'
      },
      onMouseOver: e => {
        e.currentTarget.style.borderColor = 'var(--color-primary-normal)';
        e.currentTarget.style.boxShadow = '0 8px 40px rgba(3,174,160,0.1)';
      },
      onMouseOut: e => {
        e.currentTarget.style.borderColor = 'var(--color-line-normal)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 64,
        height: 64,
        borderRadius: "var(--radius-lg)",
        background: 'var(--color-primary-tint)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 32,
        flexShrink: 0
      }
    }, slot.accentEmoji || '📥'), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 200
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 20,
        fontWeight: 800,
        color: 'var(--color-label-normal)',
        letterSpacing: -0.3,
        lineHeight: 1.4
      }
    }, slot.title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: 'var(--color-label-alternative)',
        marginTop: 6,
        lineHeight: 1.5
      }
    }, slot.subtitle)), /*#__PURE__*/React.createElement("button", {
      className: "promo-btn",
      style: {
        background: 'var(--color-primary-cta)',
        color: '#fff',
        whiteSpace: 'nowrap',
        flexShrink: 0
      }
    }, slot.buttonText, " \u2192")));
  })()), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'home'
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '48px 0',
      background: 'var(--color-bg-normal)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--color-primary-heavy)',
      letterSpacing: 0
    }
  }, "\uAD6D\uB0B4 \uC8FC\uC694 \uAE30\uC5C5 \uC218\uAC15\uC0DD\uB4E4\uC774 \uD568\uAED8 \uB4E3\uACE0 \uC788\uC2B5\uB2C8\uB2E4"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--color-label-alternative)',
      marginTop: 8
    }
  }, "\uB2E4\uC591\uD55C \uC0B0\uC5C5\uAD70\uC758 \uAE30\uC5C5\uC774 \uC120\uD0DD\uD55C IT \uAD50\uC721 \uD30C\uD2B8\uB108")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: 80,
      background: 'linear-gradient(90deg, var(--color-bg-normal), transparent)',
      zIndex: 2
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0,
      width: 80,
      background: 'linear-gradient(270deg, var(--color-bg-normal), transparent)',
      zIndex: 2
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 0,
      animation: 'scrollPartners 45s linear infinite',
      width: 'max-content'
    }
  }, [...partnerTickerCompanies, ...partnerTickerCompanies].map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '10px 28px',
      whiteSpace: 'nowrap'
    }
  }, c.logo ? /*#__PURE__*/React.createElement("img", {
    src: c.logo,
    alt: c.name,
    style: {
      height: 26,
      maxWidth: 130,
      objectFit: 'contain',
      filter: 'grayscale(1) opacity(0.55)'
    }
  }) : c.svg ? /*#__PURE__*/React.createElement("span", {
    dangerouslySetInnerHTML: {
      __html: c.svg
    },
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      color: 'var(--color-label-alternative)',
      opacity: 0.75
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--color-label-alternative)'
    }
  }, c.name))))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'home'
  }, /*#__PURE__*/React.createElement("section", {
    className: "bignumber-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-aurora a2",
    style: {
      top: "-120px",
      right: "-80px",
      left: "auto",
      bottom: "auto",
      opacity: 0.7
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      position: "relative",
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 72
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--ink-emerald)",
      letterSpacing: 2
    }
  }, "BY THE NUMBERS"), /*#__PURE__*/React.createElement("h2", {
    className: "section-h2",
    style: {
      fontWeight: 800,
      marginTop: 12,
      color: "var(--ink-label)",
      letterSpacing: -1
    }
  }, "\uC22B\uC790\uB85C \uBCF4\uB294 \uD55C\uBE5B+ \uAE30\uC5C5\uAD50\uC721")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      alignItems: "stretch",
      flexWrap: "wrap"
    }
  }, bigNumbers.map((bn, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "bignumber-item",
    style: {
      flex: "1 1 200px",
      maxWidth: 280
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "bignumber-value"
  }, bn.prefix && /*#__PURE__*/React.createElement("span", {
    className: "bignumber-prefix"
  }, bn.prefix), /*#__PURE__*/React.createElement(AnimatedNumber, {
    target: bn.number,
    suffix: bn.suffix
  })), /*#__PURE__*/React.createElement("div", {
    className: "bignumber-label"
  }, bn.label), /*#__PURE__*/React.createElement("div", {
    className: "bignumber-sub"
  }, bn.sub)), i < bigNumbers.length - 1 && /*#__PURE__*/React.createElement("div", {
    className: "bignumber-divider"
  }))))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'home'
  }, /*#__PURE__*/React.createElement("section", {
    id: "\uC11C\uBE44\uC2A4",
    className: "section-pad",
    style: {
      background: "var(--color-bg-alternative)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(SecHead, {
    eyebrow: "Choose your track",
    title: "\uC5B4\uB5A4 \uBC29\uC2DD\uC774 \uC6B0\uB9AC \uC870\uC9C1\uC5D0 \uB9DE\uC744\uAE4C\uC694",
    sub: "\uC138 \uAC08\uB798 \uC911 \uAC00\uAE4C\uC6B4 \uAC83\uBD80\uD130 \uC0B4\uD3B4\uBCF4\uC138\uC694. \uC11E\uC5B4\uC11C \uC124\uACC4\uD560 \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4."
  }), /*#__PURE__*/React.createElement("div", {
    className: "track-grid"
  }, [{
    page: 'online',
    ico: '📚',
    tag: '온라인 팀 학습',
    head: '4,000종 도서+영상으로\n직무별 학습 경로',
    pain: '무엇을 어디까지 가르쳐야 할지 모르겠다면',
    pts: ['도서와 영상을 한 줄기로 묶은 커리큘럼', '베스트셀러 저자 직강 120명+', '학습 현황·성과 리포트 제공']
  }, {
    page: 'offline',
    ico: '🏢',
    tag: '오프라인 맞춤 실습',
    head: '우리 업무를 과제로,\n실제 결과물까지',
    pain: '교육은 받았는데 현업에 안 붙는다면',
    pts: ['산업·직무 과제 기반 설계', '사내 강의장·외부 장소 모두 운영', '전문 강사 + 전담 매니저 동행']
  }, {
    page: 'diagnosis',
    ico: '📊',
    tag: '3분 AI 진단',
    head: '무엇을 배울지 모르겠다면\n수준부터 확인',
    pain: '어디서부터 시작해야 할지 모르겠다면',
    pts: ['20문항 · 약 3분 · 로그인 불필요', '조직의 AI 활용 수준 4단계 진단', '단계에 맞는 커리큘럼 자동 매칭']
  }].map(t => /*#__PURE__*/React.createElement("a", {
    key: t.page,
    className: "track-card",
    href: PAGES[t.page].path,
    "data-track": 'track_card_' + t.page,
    onClick: () => {
      if (typeof gtag === 'function') gtag('event', 'track_card_click', {
        track: t.page
      });
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "track-tag"
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, t.ico), t.tag), /*#__PURE__*/React.createElement("p", {
    className: "track-pain"
  }, t.pain), /*#__PURE__*/React.createElement("h3", {
    className: "track-head"
  }, t.head), /*#__PURE__*/React.createElement("ul", {
    className: "track-pts"
  }, t.pts.map(p => /*#__PURE__*/React.createElement("li", {
    key: p
  }, p))), /*#__PURE__*/React.createElement("span", {
    className: "track-go"
  }, "\uC790\uC138\uD788 \uBCF4\uAE30 \u2192"))))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'home'
  }, (() => {
    const slot = getSlot('content-cards');
    if (!slot || !slot.cards) return null;
    return /*#__PURE__*/React.createElement("section", {
      style: {
        padding: '64px 20px',
        background: 'var(--color-bg-normal)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: '0 auto'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 36
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: 'var(--color-primary-normal)',
        letterSpacing: 2
      }
    }, "FREE RESOURCES"), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontSize: 24,
        fontWeight: 800,
        marginTop: 8,
        letterSpacing: -0.5
      }
    }, "\uBB34\uB8CC \uC790\uB8CC \uB2E4\uC6B4\uB85C\uB4DC"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 24
      }
    }, slot.cards.map((card, ci) => /*#__PURE__*/React.createElement("div", {
      key: ci,
      className: "promo-content-card",
      onClick: () => handlePromoClick(slot, card.action, card.trackLabel)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 56,
        height: 56,
        borderRadius: "var(--radius-md)",
        background: 'var(--color-primary-tint)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 28
      }
    }, card.emoji || '📄'), card.tag && /*#__PURE__*/React.createElement("span", {
      className: "promo-tag",
      style: {
        color: card.tag === 'HOT' ? '#fff' : 'var(--color-primary-heavy)',
        background: card.tag === 'HOT' ? 'var(--color-status-cautionary)' : 'var(--color-primary-tint)'
      }
    }, card.tag)), /*#__PURE__*/React.createElement("h3", {
      style: {
        fontSize: 19,
        fontWeight: 700,
        color: 'var(--color-label-normal)',
        marginBottom: 10,
        lineHeight: 1.4
      }
    }, card.title), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 14,
        color: 'var(--color-label-alternative)',
        lineHeight: 1.7,
        marginBottom: 24,
        minHeight: 44
      }
    }, card.desc), /*#__PURE__*/React.createElement("button", {
      className: "promo-btn",
      style: {
        background: 'var(--color-primary-cta)',
        color: '#fff',
        width: '100%',
        justifyContent: 'center'
      }
    }, card.buttonText, " \u2192"))))));
  })()), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'online'
  }, /*#__PURE__*/React.createElement("section", {
    className: "section-pad",
    style: {
      background: "var(--color-bg-alternative)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-primary-normal)",
      letterSpacing: 2
    }
  }, "WHY HANBIT+"), /*#__PURE__*/React.createElement("h2", {
    className: "section-h2",
    style: {
      fontWeight: 800,
      marginTop: 12,
      letterSpacing: -1
    }
  }, "IT \uC804\uBB38\uAC00\uB4E4\uC774 \uD55C\uBE5B+\uB97C \uC120\uD0DD\uD558\uB294 \uC774\uC720")), differentiators.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: `zigzag-row ${i % 2 === 1 ? 'reverse' : ''}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "zigzag-visual",
    style: {
      background: i === 0 ? "linear-gradient(135deg, #e8f5e3, #d1ecf1)" : i === 1 ? "linear-gradient(135deg, #e3ecf5, #f0e8f5)" : "linear-gradient(135deg, #f5f0e3, #e8f5e3)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "visual-mock"
  }, d.visual === "book" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      alignItems: "flex-end"
    }
  }, ["📕", "📗", "📘", "📙"].map((b, j) => /*#__PURE__*/React.createElement("div", {
    key: j,
    style: {
      width: 56,
      height: 72 + j * 8,
      borderRadius: "var(--radius-sm)",
      background: `rgba(3,174,160,${0.15 + j * 0.1})`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 28,
      boxShadow: "var(--shadow-sm)"
    }
  }, b))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 3,
      borderRadius: "var(--radius-xs)",
      background: "var(--color-primary-normal)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "var(--color-primary-heavy)"
    }
  }, "\uC774\uB860 \u2192 \uC2E4\uC2B5 \u2192 \uC801\uC6A9"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 3,
      borderRadius: "var(--radius-xs)",
      background: "var(--color-primary-normal)"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "6px 14px",
      borderRadius: "var(--radius-sm)",
      background: "rgba(255,255,255,0.8)",
      fontSize: 12,
      fontWeight: 600
    }
  }, "\uD83D\uDCD6 \uB3C4\uC11C"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "6px 14px",
      borderRadius: "var(--radius-sm)",
      background: "rgba(255,255,255,0.8)",
      fontSize: 12,
      fontWeight: 600
    }
  }, "\uD83C\uDFAC \uC601\uC0C1"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "6px 14px",
      borderRadius: "var(--radius-sm)",
      background: "rgba(255,255,255,0.8)",
      fontSize: 12,
      fontWeight: 600
    }
  }, "\uD83D\uDCBB \uC2E4\uC2B5"))), d.visual === "global" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 64,
      marginBottom: 8
    }
  }, "\uD83C\uDF0D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      flexWrap: "wrap",
      justifyContent: "center"
    }
  }, ["O'Reilly", "Packt", "Manning", "Apress"].map((p, j) => /*#__PURE__*/React.createElement("div", {
    key: j,
    style: {
      padding: "10px 20px",
      borderRadius: "var(--radius-sm)",
      background: "rgba(255,255,255,0.85)",
      fontSize: 14,
      fontWeight: 700,
      color: j < 2 ? "var(--color-primary-heavy)" : "var(--color-label-alternative)",
      boxShadow: "var(--shadow-sm)"
    }
  }, p)))), d.visual === "process" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 0,
      alignItems: "center"
    }
  }, ["진단", "설계", "실행", "평가"].map((s, j) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: j
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      height: 72,
      borderRadius: "50%",
      background: `rgba(3,174,160,${0.15 + j * 0.15})`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: "var(--color-primary-heavy)"
    }
  }, "STEP ", j + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: "var(--color-label-normal)",
      marginTop: 2
    }
  }, s)), j < 3 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 24,
      height: 2,
      background: "var(--color-primary-normal)",
      opacity: 0.4
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      padding: "8px 16px",
      borderRadius: "var(--radius-sm)",
      background: "rgba(255,255,255,0.8)",
      fontSize: 12,
      fontWeight: 600,
      color: "var(--color-primary-heavy)"
    }
  }, "\uC804\uB2F4 \uB9E4\uB2C8\uC800 \uBC30\uC815 \u2192 \uC5D4\uB4DC\uD22C\uC5D4\uB4DC \uAD00\uB9AC")))), /*#__PURE__*/React.createElement("div", {
    className: "zigzag-text"
  }, /*#__PURE__*/React.createElement("span", {
    className: "zigzag-tag"
  }, d.tag), /*#__PURE__*/React.createElement("h3", {
    className: "zigzag-title",
    style: {
      whiteSpace: "pre-line"
    }
  }, d.title), /*#__PURE__*/React.createElement("p", {
    className: "zigzag-desc"
  }, d.desc), /*#__PURE__*/React.createElement("ul", {
    className: "zigzag-bullets"
  }, d.bullets.map((b, j) => /*#__PURE__*/React.createElement("li", {
    key: j
  }, b))))))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'home'
  }, /*#__PURE__*/React.createElement("section", {
    className: "section-pad",
    style: {
      background: "var(--color-bg-alternative)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(SecHead, {
    eyebrow: "Why \uD55C\uBE5B+",
    title: "\uAE30\uC874 \uAE30\uC5C5\uAD50\uC721 vs \uD55C\uBE5B+",
    sub: "\uAC19\uC740 \uAD50\uC721\uBE44, \uB2E4\uB978 \uACB0\uACFC"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      border: "1px solid var(--color-line-normal)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "compare-row compare-head",
    style: {
      background: "var(--color-fill-normal)",
      borderBottom: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "compare-cell",
    style: {
      fontWeight: 700,
      fontSize: 13,
      color: "var(--color-label-alternative)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "compare-cell",
    style: {
      fontWeight: 700,
      fontSize: 13,
      color: "var(--color-label-alternative)",
      letterSpacing: 0.5
    }
  }, "\uAE30\uC874 \uAE30\uC5C5\uAD50\uC721"), /*#__PURE__*/React.createElement("div", {
    className: "compare-cell",
    style: {
      fontWeight: 700,
      fontSize: 13,
      color: "var(--color-primary-heavy)",
      letterSpacing: 0.5
    }
  }, "\uD55C\uBE5B+ \uAE30\uC5C5\uAD50\uC721")), comparisons.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "compare-row",
    style: {
      background: i % 2 === 0 ? "var(--color-bg-normal)" : "var(--color-bg-alternative)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "compare-cell",
    style: {
      fontWeight: 700,
      fontSize: 13,
      color: "var(--color-label-neutral)",
      background: "var(--color-fill-alternative)"
    }
  }, c.category), /*#__PURE__*/React.createElement("div", {
    className: "compare-cell",
    style: {
      color: "var(--color-label-alternative)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: 8,
      opacity: 0.4
    }
  }, "\u25B3"), c.traditional), /*#__PURE__*/React.createElement("div", {
    className: "compare-cell",
    style: {
      color: "var(--color-primary-heavy)",
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: 8
    }
  }, "\u2713"), c.hanbit))))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'home'
  }, /*#__PURE__*/React.createElement("section", {
    className: "mid-cta"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      zIndex: 1,
      maxWidth: 640,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 28,
      fontWeight: 800,
      color: "#fff",
      letterSpacing: -0.5,
      marginBottom: 12,
      lineHeight: 1.4
    }
  }, "\uC6B0\uB9AC \uC870\uC9C1\uC5D0 \uB9DE\uB294 \uAD50\uC721,", /*#__PURE__*/React.createElement("br", null), "\uC9C0\uAE08 \uBC14\uB85C \uC124\uACC4\uD574\uBCF4\uC138\uC694"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: "rgba(255,255,255,0.8)",
      marginBottom: 32
    }
  }, "\uC804\uB2F4 \uB9E4\uB2C8\uC800\uAC00 \uC9C1\uBB34 \uBD84\uC11D\uBD80\uD130 \uCEE4\uB9AC\uD058\uB7FC \uC124\uACC4\uAE4C\uC9C0 \uBB34\uB8CC\uB85C \uC0C1\uB2F4\uD574\uB4DC\uB9BD\uB2C8\uB2E4"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      justifyContent: "center",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "cta-primary",
    "data-track": "mid_consult_click",
    onClick: () => scrollTo("문의하기"),
    style: {
      background: "#fff",
      color: "var(--color-primary-heavy)"
    }
  }, "\uBB34\uB8CC \uC0C1\uB2F4 \uC2E0\uCCAD \u2192"))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'offline'
  }, /*#__PURE__*/React.createElement("section", {
    id: "\uC624\uD504\uB77C\uC778 \uAD50\uC721",
    className: "section-pad",
    style: {
      background: "var(--color-bg-normal)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-primary-normal)",
      letterSpacing: 2
    }
  }, "OFFLINE CUSTOM TRAINING"), /*#__PURE__*/React.createElement("h2", {
    className: "section-h2",
    style: {
      fontWeight: 800,
      marginTop: 12,
      letterSpacing: -1
    }
  }, "\uC6B0\uB9AC \uD68C\uC0AC \uC5C5\uBB34\uB85C \uC2E4\uC2B5\uD558\uB294", /*#__PURE__*/React.createElement("br", null), "\uC624\uD504\uB77C\uC778 \uB9DE\uCDA4 \uAD50\uC721"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-label-alternative)",
      marginTop: 12,
      fontSize: 16,
      maxWidth: 620,
      margin: "12px auto 0",
      lineHeight: 1.7
    }
  }, "\uC628\uB77C\uC778 \uCF58\uD150\uCE20 \uAD6C\uB3C5\uACFC \uBCC4\uAC1C\uB85C, \uACE0\uAC1D\uC0AC \uD604\uC7A5\uC5D0\uC11C \uC9C4\uD589\uD558\uB294 \uC124\uACC4\uD615 \uAD50\uC721\uC785\uB2C8\uB2E4.", /*#__PURE__*/React.createElement("br", null), "\uAD50\uC721\uC774 \uB05D\uB098\uBA74 \uAC01\uC790 ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "var(--color-primary-heavy)"
    }
  }, "\uC2E4\uC81C\uB85C \uC4F0\uB294 \uC790\uB3D9\uD654 \uD504\uB85C\uADF8\uB7A8 1\uAC1C"), "\uB97C \uB4E4\uACE0 \uB3CC\uC544\uAC11\uB2C8\uB2E4.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: 20,
      marginBottom: 56
    }
  }, [{
    n: "01",
    t: "챌린지 선정",
    d: "각자 자기 업무에서 반복되는 일을 찾아 자동화 과제로 정의합니다"
  }, {
    n: "02",
    t: "개발 · 코칭",
    d: "강사 1:1 검토와 중간 점검을 거치며 프로토타입을 완성합니다"
  }, {
    n: "03",
    t: "발표 · 이관",
    d: "전원이 결과물을 시연하고, 자동화 프로그램 패키지를 전달받습니다"
  }].map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: "var(--color-bg-alternative)",
      border: "1px solid var(--color-line-alternative)",
      borderRadius: "var(--radius-md)",
      padding: "28px 24px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 800,
      color: "var(--color-primary-normal)",
      letterSpacing: 1,
      marginBottom: 10
    }
  }, "CDL ", s.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: "var(--color-label-strong)",
      marginBottom: 8
    }
  }, s.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: "var(--color-label-alternative)",
      lineHeight: 1.65,
      margin: 0
    }
  }, s.d)))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 20,
      fontWeight: 800,
      color: "var(--color-label-strong)",
      marginBottom: 6
    }
  }, "\uC9C4\uD589\uD55C \uC624\uD504\uB77C\uC778 \uAD50\uC721"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: "var(--color-label-alternative)",
      margin: 0
    }
  }, "\uC81C\uC870\xB7\uACF5\uACF5\xB7\uC5D0\uB108\uC9C0\xB7\uCEE8\uC124\uD305 \uB4F1 \uC5EC\uB7EC \uC5C5\uC885\uC758 \uD604\uC7A5\uC5D0\uC11C \uC9C4\uD589\uD588\uC2B5\uB2C8\uB2E4")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: 20
    }
  }, OFFLINE_REFS.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: "#fff",
      border: "1px solid var(--color-line-alternative)",
      borderRadius: "var(--radius-md)",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      aspectRatio: "4 / 3",
      background: "var(--color-bg-alternative)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: r.photo,
    alt: r.org + " 교육 현장",
    loading: "lazy",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  }), r.logo && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 14,
      bottom: 14,
      background: "rgba(255,255,255,0.96)",
      borderRadius: "var(--radius-sm)",
      padding: "7px 12px",
      display: "flex",
      alignItems: "center",
      boxShadow: "var(--shadow-sm)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: r.logo,
    alt: r.org + " 로고",
    loading: "lazy",
    style: {
      height: 20,
      width: "auto",
      maxWidth: 120,
      objectFit: "contain",
      display: "block"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "20px 22px 22px",
      display: "flex",
      flexDirection: "column",
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16.5,
      fontWeight: 800,
      color: "var(--color-label-strong)",
      marginBottom: 3
    }
  }, r.org), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--color-primary-heavy)",
      fontWeight: 600,
      marginBottom: 16
    }
  }, r.tag), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--color-line-alternative)",
      paddingTop: 14,
      display: "flex",
      flexDirection: "column",
      gap: 8,
      marginTop: "auto"
    }
  }, r.stats.map(([k, v], j) => /*#__PURE__*/React.createElement("div", {
    key: j,
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: "var(--color-label-assistive)",
      flexShrink: 0
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      color: "var(--color-label-neutral)",
      textAlign: "right"
    }
  }, v))))))))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'diagnosis'
  }, /*#__PURE__*/React.createElement("section", {
    id: "\uC9C4\uB2E8",
    className: "section-pad",
    style: {
      background: "var(--color-bg-alternative)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-primary-normal)",
      letterSpacing: 2
    }
  }, "AI MATURITY CHECK"), /*#__PURE__*/React.createElement("h2", {
    className: "section-h2",
    style: {
      fontWeight: 800,
      marginTop: 12,
      letterSpacing: -1
    }
  }, "\uC5B4\uB5A4 \uAD50\uC721\uC774 \uD544\uC694\uD55C\uC9C0 \uBAA8\uB974\uACA0\uB2E4\uBA74,", /*#__PURE__*/React.createElement("br", null), "\uC9C4\uB2E8\uBD80\uD130 \uD574\uBCF4\uC138\uC694"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-label-alternative)",
      marginTop: 12,
      fontSize: 16,
      maxWidth: 600,
      margin: "12px auto 0",
      lineHeight: 1.7
    }
  }, "20\uAC1C \uBB38\uD56D\uC5D0 \uB2F5\uD558\uBA74 \uC870\uC9C1\uC758 AI \uD65C\uC6A9 \uC218\uC900\uC744 4\uB2E8\uACC4\uB85C \uC9C4\uB2E8\uD558\uACE0,", /*#__PURE__*/React.createElement("br", null), "\uADF8 \uACB0\uACFC\uC5D0 \uB9DE\uB294 \uD45C\uC900 \uCEE4\uB9AC\uD058\uB7FC\uC744 \uC81C\uC548\uD574\uB4DC\uB9BD\uB2C8\uB2E4.")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--ink-grad)",
      borderRadius: "var(--radius-lg)",
      padding: "36px 32px",
      marginBottom: 44,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      gap: 40,
      flexWrap: "wrap",
      marginBottom: 28
    }
  }, [["3분", "소요 시간"], ["20개", "문항"], ["4개", "진단 영역"], ["4단계", "레벨 판정"]].map(([v, k], i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 800,
      color: "#fff",
      lineHeight: 1.2
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "rgba(255,255,255,0.6)",
      marginTop: 4
    }
  }, k)))), /*#__PURE__*/React.createElement("a", {
    href: DIAGNOSIS_URL,
    target: "_blank",
    rel: "noopener noreferrer",
    "data-track": "diagnosis_start",
    onClick: () => {
      if (typeof gtag === 'function') gtag('event', 'diagnosis_start', {
        location: 'section'
      });
    },
    style: {
      display: "inline-block",
      background: "#fff",
      color: "var(--color-primary-heavy)",
      fontWeight: 700,
      fontSize: 16,
      padding: "16px 40px",
      borderRadius: "var(--radius-sm)",
      textDecoration: "none"
    }
  }, "\uBB34\uB8CC AI \uC131\uC219\uB3C4 \uC9C4\uB2E8 \uC2DC\uC791\uD558\uAE30 \u2192"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "rgba(255,255,255,0.5)",
      marginTop: 14,
      marginBottom: 0
    }
  }, "\uB85C\uADF8\uC778 \uC5C6\uC774 \uBC14\uB85C \uC9C4\uB2E8\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 20,
      fontWeight: 800,
      color: "var(--color-label-strong)",
      marginBottom: 6
    }
  }, "\uC9C4\uB2E8 \uACB0\uACFC\uBCC4 \uD45C\uC900 \uCEE4\uB9AC\uD058\uB7FC"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: "var(--color-label-alternative)",
      margin: 0
    }
  }, "\uB808\uBCA8\uC774 \uB192\uC744\uC218\uB85D \uC774\uB860\uC744 \uC904\uC774\uACE0 \uC2E4\uC2B5 \uBE44\uC911\uC744 \uB192\uC785\uB2C8\uB2E4")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: 16
    }
  }, MATURITY_LEVELS.map(m => /*#__PURE__*/React.createElement("a", {
    key: m.lv,
    href: m.url,
    target: "_blank",
    rel: "noopener noreferrer",
    "data-track": "level_proposal_click",
    onClick: () => {
      if (typeof gtag === 'function') gtag('event', 'level_proposal_click', {
        level: 'L' + m.lv
      });
    },
    style: {
      display: "block",
      background: "#fff",
      border: "1px solid var(--color-line-alternative)",
      borderRadius: "var(--radius-md)",
      padding: "26px 22px",
      textDecoration: "none",
      transition: "border-color .15s"
    },
    onMouseEnter: e => e.currentTarget.style.borderColor = "var(--color-primary-normal)",
    onMouseLeave: e => e.currentTarget.style.borderColor = "var(--color-line-alternative)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 800,
      color: "var(--color-primary-normal)",
      letterSpacing: 1
    }
  }, "LEVEL ", m.lv), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 20,
      fontWeight: 800,
      color: "var(--color-label-strong)"
    }
  }, m.hours)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: "var(--color-label-strong)",
      marginBottom: 4
    }
  }, m.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--color-label-assistive)",
      marginBottom: 14
    }
  }, "\uC9C4\uB2E8 ", m.score), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "var(--color-label-alternative)",
      lineHeight: 1.6,
      marginBottom: 16,
      minHeight: 42
    }
  }, m.target), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--color-line-alternative)",
      paddingTop: 14,
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--color-label-neutral)",
      fontWeight: 600
    }
  }, m.comp), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--color-label-assistive)"
    }
  }, m.tools)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-primary-heavy)"
    }
  }, "\uCEE4\uB9AC\uD058\uB7FC \uC790\uC138\uD788 \uBCF4\uAE30 \u2192"))))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'curriculum'
  }, /*#__PURE__*/React.createElement("section", {
    id: "\uACFC\uC815\uC548\uB0B4",
    style: {
      padding: '80px 0',
      background: 'var(--color-bg-normal)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '0 20px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--color-primary-normal)',
      letterSpacing: 2
    }
  }, "COURSE ROADMAP 2026"), /*#__PURE__*/React.createElement("h2", {
    className: "section-h2",
    style: {
      fontWeight: 800,
      marginTop: 12,
      letterSpacing: -1
    }
  }, "\uB808\uBCA8\uBCC4 \uD559\uC2B5 \uACBD\uB85C\uB97C \uD55C\uB208\uC5D0"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--color-label-alternative)',
      marginTop: 10,
      fontSize: 15
    }
  }, "AI \uC5D0\uC774\uC804\uD2B8 \uC2DC\uB300, \uC2E4\uBB34 \uC911\uC2EC IT \uAD50\uC721 \u2014 \uAE30\uC5C5 \uB9DE\uCDA4\uC73C\uB85C \uC124\uACC4\uD569\uB2C8\uB2E4")), /*#__PURE__*/React.createElement("div", {
    className: "rm-stages",
    style: {
      marginBottom: 56,
      borderRadius: "var(--radius-md)",
      overflow: 'hidden',
      border: '1px solid var(--color-line-normal)',
      position: 'relative'
    }
  }, [{
    level: '이해',
    sub: 'AI 활용',
    badge: 'STEP 01',
    emoji: '🌱',
    color: '#0d9488',
    courses: 9,
    cats: ['AI 입문 · 챗GPT 활용', '데이터 · 콘텐츠 직무 활용', '랭체인 · RAG 입문'],
    desc: '비개발자·실무자 관점에서 AI 도구를 익히고 업무에 바로 적용합니다'
  }, {
    level: '적용',
    sub: 'AI 구축',
    badge: 'STEP 02',
    emoji: '⚙️',
    color: '#0891b2',
    courses: 15,
    cats: ['AI 에이전트 · 자동화', '바이브 코딩', '모델 · 개발'],
    desc: '노코드 자동화부터 LLM·RAG까지, AI 시스템을 직접 구축합니다'
  }, {
    level: '창조',
    sub: '실전 CDL',
    badge: 'STEP 03',
    emoji: '🚀',
    color: '#7c3aed',
    courses: 1,
    cats: ['AI 챌린지 드리븐 러닝'],
    desc: '실제 도전 과제를 해결하며 AI를 실전 프로젝트로 완성합니다'
  }].map((stage, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: '32px 28px',
      background: 'var(--color-bg-normal)',
      borderRight: i < 2 ? '1px solid var(--color-line-normal)' : 'none',
      position: 'relative'
    }
  }, i < 2 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: -16,
      top: '50%',
      transform: 'translateY(-50%)',
      width: 32,
      height: 32,
      background: 'var(--color-bg-normal)',
      border: '1px solid var(--color-line-normal)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 14,
      zIndex: 1
    }
  }, "\u2192"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 10px',
      borderRadius: "var(--radius-xs)",
      background: stage.color + '18',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: stage.color,
      letterSpacing: 1
    }
  }, stage.badge)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 32,
      marginBottom: 8
    }
  }, stage.emoji), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 900,
      color: stage.color,
      letterSpacing: -1
    }
  }, stage.level), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-label-alternative)',
      marginBottom: 12
    }
  }, stage.sub), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: 'var(--color-label-alternative)',
      lineHeight: 1.6,
      marginBottom: 20
    }
  }, stage.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, stage.cats.map((cat, j) => /*#__PURE__*/React.createElement("div", {
    key: j,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 13,
      color: 'var(--color-label-neutral)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: stage.color,
      flexShrink: 0
    }
  }), cat))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      paddingTop: 16,
      borderTop: '1px solid var(--color-line-alternative)',
      fontSize: 13,
      fontWeight: 700,
      color: stage.color
    }
  }, stage.courses, "\uAC1C \uACFC\uC815")))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-md)",
      overflow: 'hidden',
      border: '1px solid var(--color-line-normal)'
    }
  }, [{
    lvl: '고급',
    lvd: '창조\n실전 CDL',
    cnt: 1,
    color: '#7c3aed',
    isCDL: true,
    cdlTitle: 'AI 챌린지 드리븐 러닝 (CDL)',
    cdlDesc: '명확한 도전 과제(Challenge)를 직접 해결하는 과정에서 배우는(Learning) 실무 중심 오프라인 교육 · VOD로 익힌 AI를 실전 프로젝트로 완성',
    cdlLink: 'https://m.hanbit.co.kr/b2b'
  }, {
    lvl: '중급',
    lvd: '적용\nAI 구축',
    cnt: 15,
    color: '#0891b2',
    groups: [{
      title: 'AI 에이전트 · 자동화',
      cards: [{
        title: 'GPTs를 넘어, 노코드로 직접 만드는 AI 에이전트',
        instructor: '브레인크루',
        cred: '한빛 X 브레인크루 MOU',
        cc: '#6366f1',
        pills: ['예정'],
        price: '',
        soonLabel: '오픈 예정'
      }, {
        title: 'n8n으로 시작하는 노코드 AI 자동화',
        instructor: '임근석',
        cred: '쓸모랩 대표',
        cc: '#6366f1',
        pills: ['7h 11m', '36차시'],
        price: '200,000원',
        link: 'https://www.hanbit.co.kr/product/C2627086851'
      }, {
        title: 'Meta 현직자에게 배우는 Claude Code로 생산성 10배 만들기',
        instructor: '조선미',
        cred: 'Meta 현직자',
        cc: '#0891b2',
        pills: ['약 6시간', '27차시'],
        price: '180,000원',
        link: 'https://www.hanbit.co.kr/product/C9630185898'
      }]
    }, {
      title: '바이브 코딩',
      cards: [{
        title: '핸즈온 바이브 코딩: 데브옵스',
        instructor: '정개발',
        cred: 'AWS 트레이너',
        cc: '#d97706',
        pills: ['5h 28m', '23차시'],
        price: '100,000원',
        link: 'https://www.hanbit.co.kr/product/C0526915637'
      }, {
        title: '핸즈온 바이브 코딩: 백엔드',
        instructor: '정개발',
        cred: 'AWS 트레이너',
        cc: '#d97706',
        pills: ['6h 32m', '18차시'],
        price: '100,000원',
        link: 'https://www.hanbit.co.kr/product/C0945730581'
      }, {
        title: '핸즈온 바이브 코딩: 보안',
        instructor: '정개발',
        cred: 'AWS 트레이너',
        cc: '#d97706',
        pills: ['4h 52m', '17차시'],
        price: '100,000원',
        link: 'https://www.hanbit.co.kr/product/C4868389117'
      }, {
        title: '핸즈온 바이브 코딩: 패키지',
        instructor: '정개발',
        cred: 'AWS 트레이너',
        cc: '#d97706',
        pills: ['12h 12m', '51차시'],
        price: '240,000원',
        link: 'https://www.hanbit.co.kr/product/C7620533084'
      }, {
        title: '핸즈온 바이브 코딩: 프론트엔드',
        instructor: '정개발',
        cred: 'AWS 트레이너',
        cc: '#d97706',
        pills: ['6h 37m', '17차시'],
        price: '100,000원',
        link: 'https://www.hanbit.co.kr/product/C0890296422'
      }]
    }, {
      title: '모델 · 개발',
      cards: [{
        title: 'AI 에이전트와 함께하는 Vision AI 서비스 구축 풀사이클',
        instructor: 'Ray',
        cred: '글로벌 IT기업 AI 엔지니어',
        cc: '#0891b2',
        pills: ['2h 52m', '34차시'],
        price: '124,000원',
        link: 'https://www.hanbit.co.kr/product/C4718996175'
      }, {
        title: 'LLM 경량화 전략',
        instructor: '김남범',
        cred: '세종대 겸임교수',
        cc: '#059669',
        pills: ['2h 10m', '10차시'],
        price: '33,000원',
        link: 'https://www.hanbit.co.kr/product/C2662926629'
      }, {
        title: 'OpenClaw 스타일 AI Agent 보안 관제 시스템 만들기',
        instructor: '정강민',
        cred: '라지엘랩스 대표',
        cc: '#6366f1',
        pills: ['5h 53m', '29차시'],
        price: '200,000원',
        link: 'https://www.hanbit.co.kr/product/C2621078067'
      }, {
        title: '데이터 실무자의 사고력 강화',
        instructor: '신진수',
        cred: '크래프톤 데이터분석가',
        cc: '#0891b2',
        pills: ['7h 59m', '27차시'],
        price: '150,000원',
        link: 'https://www.hanbit.co.kr/product/C0781073345'
      }, {
        title: '실전 예제로 다지는 머신러닝&딥러닝 with 파이썬(AI 기초편)',
        instructor: '김진희',
        cred: 'MS 출신 AI·데이터 강사',
        cc: '#0891b2',
        pills: ['7h 16m', '13차시'],
        price: '75,000원',
        link: 'https://www.hanbit.co.kr/product/C6243800881'
      }, {
        title: '실전 예제로 다지는 머신러닝&딥러닝 with 파이썬(AI 심화편)',
        instructor: '김진희',
        cred: 'MS 출신 AI·데이터 강사',
        cc: '#0891b2',
        pills: ['4h 36m', '11차시'],
        price: '100,000원',
        link: 'https://www.hanbit.co.kr/product/C9628090812'
      }, {
        title: '실전 예제로 배우는 랭체인과 RAG',
        instructor: '안상준',
        cred: '대기업 NLP 엔지니어',
        cc: '#6366f1',
        pills: ['3h 35m', '13차시'],
        price: '57,000원',
        link: 'https://www.hanbit.co.kr/product/C8974456745'
      }]
    }]
  }, {
    lvl: '초급',
    lvd: '이해\nAI 활용',
    cnt: 9,
    color: '#0d9488',
    groups: [{
      title: 'AI 입문 · 챗GPT 활용',
      cards: [{
        title: '10가지 업무 시나리오로 배우는 생성형 AI 실무 활용',
        instructor: '서승완',
        cred: '베스트셀러 저자',
        cc: '#d97706',
        pills: ['5h 48m', '23차시'],
        price: '99,000원',
        link: 'https://www.hanbit.co.kr/product/C7807017187'
      }, {
        title: '난생처음 인공지능 입문',
        instructor: '서지영',
        cred: 'MS AI 스페셜리스트',
        cc: '#0891b2',
        pills: ['8h 9m', '19차시'],
        price: '50,000원',
        link: 'https://www.hanbit.co.kr/product/C4219214980'
      }, {
        title: '누구나 아는 나만 모르는 챗GPT&제미나이 by 누나IT',
        instructor: '이성원',
        cred: '유튜버(57만)',
        cc: '#7c3aed',
        pills: ['4h 54m', '15차시'],
        price: '250,000원',
        link: 'https://www.hanbit.co.kr/product/C8111146329'
      }, {
        title: '일 잘하는 사람은 이렇게 챗GPT를 씁니다',
        instructor: '장피엠',
        cred: '유튜버(11만)',
        cc: '#7c3aed',
        pills: ['3h 44m', '14차시'],
        price: '120,000원',
        link: 'https://www.hanbit.co.kr/product/C9781055629'
      }]
    }, {
      title: '데이터 · 콘텐츠 직무 활용',
      cards: [{
        title: 'KBS AI 크리에이터의 브랜드 톤을 살리는 AI 콘텐츠 제작',
        instructor: '조세희',
        cred: 'KBS AI 크리에이터',
        cc: '#dc2626',
        pills: ['40차시'],
        price: '',
        link: 'https://www.hanbit.co.kr/product/C9677626017'
      }, {
        title: 'ChatGPT 코드 인터프리터로 배우는 데이터 분석',
        instructor: '홍민기',
        cred: '티맥스BI 연구원',
        cc: '#059669',
        pills: ['3h 59m', '9차시'],
        price: '44,000원',
        link: 'https://www.hanbit.co.kr/product/C3100231002'
      }, {
        title: '초개인화 마케팅 의사결정 실무',
        instructor: '김경원',
        cred: '인천대 교수',
        cc: '#059669',
        pills: ['4h 17m', '11차시'],
        price: '114,000원',
        link: 'https://www.hanbit.co.kr/product/C5787513960'
      }]
    }, {
      title: '랭체인 · RAG 입문',
      cards: [{
        title: '누구나 쉽게 랭체인 마스터! — QA 챗봇 개발 가이드',
        instructor: '백혜림',
        cred: '솔트룩스 LLM 엔지니어',
        cc: '#6366f1',
        pills: ['1h 33m', '7차시'],
        price: '32,000원',
        link: 'https://www.hanbit.co.kr/product/C2663026630'
      }, {
        title: '누구나 쉽게 랭체인 마스터! — 랭체인 완벽 입문',
        instructor: '백혜림',
        cred: '솔트룩스 LLM 엔지니어',
        cc: '#6366f1',
        pills: ['3h 7m', '10차시'],
        price: '38,000원',
        link: 'https://www.hanbit.co.kr/product/C3063330633'
      }]
    }]
  }].map((tier, ti) => /*#__PURE__*/React.createElement("details", {
    key: ti + (roadmapOpen ? '-o' : '-c'),
    className: "rm-row",
    open: roadmapOpen,
    style: {
      borderTop: ti > 0 ? '1px solid var(--color-line-normal)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("summary", {
    className: "rm-rail",
    style: {
      background: tier.color
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 900,
      color: '#fff',
      letterSpacing: -0.5,
      marginBottom: 6
    }
  }, tier.lvl), /*#__PURE__*/React.createElement("div", {
    className: "rm-rail-sub",
    style: {
      fontSize: 11,
      color: 'rgba(255,255,255,0.75)',
      lineHeight: 1.6,
      marginBottom: 16,
      whiteSpace: 'pre-line'
    }
  }, tier.lvd), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: '#fff',
      background: 'rgba(255,255,255,0.22)',
      padding: '3px 14px',
      borderRadius: "var(--radius-lg)"
    }
  }, tier.cnt, "\uAC1C"), /*#__PURE__*/React.createElement("span", {
    className: "rm-caret",
    "aria-hidden": "true"
  }, "\u25BE")), /*#__PURE__*/React.createElement("div", {
    className: "rm-body",
    style: {
      background: 'var(--color-bg-normal)'
    }
  }, tier.isCDL ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      padding: '20px 24px',
      background: tier.color + '0d',
      borderRadius: "var(--radius-sm)",
      border: '1px solid ' + tier.color + '30'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 800,
      color: tier.color,
      marginBottom: 8
    }
  }, tier.cdlTitle), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: 'var(--color-label-alternative)',
      lineHeight: 1.7,
      margin: 0
    }
  }, tier.cdlDesc)), /*#__PURE__*/React.createElement("a", {
    href: tier.cdlLink,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      flexShrink: 0,
      background: tier.color,
      color: '#fff',
      padding: '10px 20px',
      borderRadius: "var(--radius-sm)",
      fontSize: 13,
      fontWeight: 700,
      textDecoration: 'none',
      whiteSpace: 'nowrap'
    }
  }, "\uBB38\uC758\uD558\uAE30 \u2192")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28
    }
  }, tier.groups.map((grp, gi) => /*#__PURE__*/React.createElement("div", {
    key: gi
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      width: 3,
      height: 16,
      background: tier.color,
      borderRadius: "var(--radius-xs)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--color-label-strong)'
    }
  }, grp.title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--color-label-assistive)'
    }
  }, grp.cards.length)), /*#__PURE__*/React.createElement("div", {
    className: "rm-cards"
  }, grp.cards.map((card, ci) => /*#__PURE__*/React.createElement("div", {
    key: ci,
    style: {
      borderRadius: "var(--radius-sm)",
      border: '1px solid var(--color-line-normal)',
      background: 'var(--color-bg-normal)',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--color-label-normal)',
      lineHeight: 1.5,
      marginBottom: 8,
      flex: 1
    }
  }, card.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 10,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--color-label-neutral)'
    }
  }, card.instructor), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: card.cc,
      background: card.cc + '1a',
      padding: '1px 7px',
      borderRadius: "var(--radius-xs)"
    }
  }, card.cred)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      flexWrap: 'wrap'
    }
  }, card.pills.map((p, pi) => /*#__PURE__*/React.createElement("span", {
    key: pi,
    style: {
      fontSize: 11,
      padding: '2px 7px',
      borderRadius: "var(--radius-xs)",
      background: 'var(--color-fill-normal)',
      color: 'var(--color-label-alternative)',
      fontWeight: 600,
      whiteSpace: 'nowrap'
    }
  }, p))), card.price && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--color-label-strong)',
      whiteSpace: 'nowrap',
      marginLeft: 8
    }
  }, card.price)), card.link ? /*#__PURE__*/React.createElement("a", {
    href: card.link,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      display: 'inline-block',
      padding: '8px 16px',
      background: 'var(--color-label-normal)',
      color: '#fff',
      borderRadius: "var(--radius-xs)",
      fontSize: 12,
      fontWeight: 600,
      textDecoration: 'none',
      alignSelf: 'flex-start'
    }
  }, "\uBBF8\uB9AC\uBCF4\uAE30 \u2192") : /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      padding: '8px 16px',
      background: 'var(--color-fill-normal)',
      color: 'var(--color-label-assistive)',
      borderRadius: "var(--radius-xs)",
      fontSize: 12,
      fontWeight: 600
    }
  }, card.soonLabel || '오픈 예정'))))))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 48,
      padding: '32px',
      borderRadius: "var(--radius-md)",
      background: 'var(--color-fill-alternative)',
      border: '1px solid var(--color-line-alternative)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: 'var(--color-label-neutral)',
      marginBottom: 16
    }
  }, "\uBCF4\uC720 \uACFC\uC815 \uC678 \uAE30\uC5C5 \uB2C8\uC988\uC5D0 \uB9DE\uB294 ", /*#__PURE__*/React.createElement("strong", null, "\uB9DE\uCDA4\uD615 \uACFC\uC815 \uAC1C\uBC1C"), "\uB3C4 \uAC00\uB2A5\uD569\uB2C8\uB2E4"), /*#__PURE__*/React.createElement("button", {
    className: "cta-primary",
    "data-track": "roadmap_consult_click",
    onClick: () => scrollTo("문의하기"),
    style: {
      padding: '12px 32px',
      fontSize: 14
    }
  }, "\uC804\uCCB4 \uB85C\uB4DC\uB9F5 \uC0C1\uB2F4\uBC1B\uAE30 \u2192"))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'curriculum'
  }, /*#__PURE__*/React.createElement("section", {
    className: "section-pad",
    style: {
      background: "var(--color-bg-alternative)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      marginBottom: 48,
      flexWrap: "wrap",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-primary-normal)",
      letterSpacing: 2
    }
  }, "POPULAR COURSES"), /*#__PURE__*/React.createElement("h2", {
    className: "section-h2",
    style: {
      fontWeight: 800,
      marginTop: 12,
      letterSpacing: -1
    }
  }, "\uC9C0\uAE08 \uAC00\uC7A5 \uB9CE\uC774 \uCC3E\uB294 \uACFC\uC815")), /*#__PURE__*/React.createElement("button", {
    className: "cta-secondary",
    "data-track": "featured_courses_click",
    onClick: () => scrollTo("과정안내"),
    style: {
      color: "var(--color-primary-normal)",
      borderColor: "var(--color-primary-normal)",
      padding: "10px 24px",
      fontSize: 14
    }
  }, "\uC804\uCCB4 \uACFC\uC815 \uBCF4\uAE30 \u2192")), /*#__PURE__*/React.createElement("div", {
    className: "grid-4"
  }, featuredCourses.map((fc, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "course-card-featured"
  }, fc.hot && /*#__PURE__*/React.createElement("span", {
    className: "course-hot"
  }, "\uD83D\uDD25 \uC778\uAE30"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: "var(--color-primary-heavy)",
      background: "var(--color-primary-tint)",
      padding: "3px 10px",
      borderRadius: "var(--radius-pill)"
    }
  }, fc.level), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--color-label-alternative)",
      background: "var(--color-fill-normal)",
      padding: "3px 10px",
      borderRadius: "var(--radius-pill)"
    }
  }, fc.duration)), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      lineHeight: 1.4,
      marginBottom: 10,
      color: "var(--color-label-normal)"
    }
  }, fc.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      lineHeight: 1.6,
      color: "var(--color-label-alternative)",
      marginBottom: 16,
      minHeight: 42
    }
  }, fc.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6
    }
  }, fc.tags.map((t, j) => /*#__PURE__*/React.createElement("span", {
    key: j,
    style: {
      fontSize: 11,
      color: "var(--color-label-alternative)",
      background: "var(--color-fill-normal)",
      padding: "3px 10px",
      borderRadius: "var(--radius-xs)"
    }
  }, "#", t))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      paddingTop: 16,
      borderTop: "1px solid var(--color-line-alternative)",
      fontSize: 12,
      color: "var(--color-label-alternative)"
    }
  }, "\uD83D\uDCCD ", fc.format))))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'home'
  }, /*#__PURE__*/React.createElement("section", {
    id: "\uACFC\uC815\uC18C\uAC1C\uC11C",
    className: "section-pad",
    style: {
      background: "var(--color-bg-alternative)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(SecHead, {
    eyebrow: "Course brochure",
    title: "\uACFC\uC815 \uC18C\uAC1C\uC11C \uB0B4\uB824\uBC1B\uAE30",
    sub: "\uCEE4\uB9AC\uD058\uB7FC \xB7 \uB300\uC0C1 \xB7 \uC6B4\uC601 \uBC29\uC2DD\uC774 \uC815\uB9AC\uB41C \uC18C\uAC1C\uC11C\uC785\uB2C8\uB2E4. \uC0AC\uB0B4 \uAC80\uD1A0\uB098 \uD488\uC758\uC5D0 \uADF8\uB300\uB85C \uD65C\uC6A9\uD558\uC2E4 \uC218 \uC788\uC2B5\uB2C8\uB2E4."
  }), /*#__PURE__*/React.createElement("p", {
    className: "bro-note"
  }, "\uD604\uC7A5 \uAD50\uC721\uC744 \uC815\uD558\uC2DC\uAE30 \uC804\uC5D0, \uB2F4\uB2F9\uC790\uBD84\uC774 ", /*#__PURE__*/React.createElement("strong", null, "\uBA3C\uC800 \uC774\uB7EC\uB2DD\uC73C\uB85C \uB4E4\uC5B4 \uBCF4\uACE0"), " \uC9C1\uC6D0\uBD84\uB4E4\uAED8 \uB9DE\uB294 \uC218\uC900\uC778\uC9C0 \uD310\uB2E8\uD558\uC2E4 \uC218 \uC788\uB3C4\uB85D ", /*#__PURE__*/React.createElement("strong", null, "\uC218\uAC15 \uCFE0\uD3F0\uC744 \uD568\uAED8 \uBCF4\uB0B4\uB4DC\uB9BD\uB2C8\uB2E4.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: 16
    }
  }, BROCHURES.map(b => /*#__PURE__*/React.createElement("div", {
    key: b.no,
    onClick: () => openBrochure(b),
    className: "bro-card",
    "data-track": "brochure_click",
    style: {
      background: "#fff",
      border: "1px solid var(--color-line-alternative)",
      borderRadius: "var(--radius-md)",
      padding: "24px 22px",
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      transition: "border-color .15s, transform .15s"
    },
    onMouseEnter: e => {
      e.currentTarget.style.borderColor = "var(--color-primary-normal)";
      e.currentTarget.style.transform = "translateY(-2px)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.borderColor = "var(--color-line-alternative)";
      e.currentTarget.style.transform = "none";
    }
  }, b.freePass && /*#__PURE__*/React.createElement("div", {
    className: "bro-ribbon"
  }, "\uD83C\uDF9F \uBB34\uB8CC \uC218\uAC15\uAD8C \uC99D\uC815 \xB7 \uC774\uB7EC\uB2DD \uBA3C\uC800 \uB4E4\uC5B4\uBCF4\uC138\uC694"), /*#__PURE__*/React.createElement("div", {
    className: "bro-head",
    style: {
      display: "flex",
      alignItems: "center",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: "var(--color-primary-heavy)",
      background: "var(--color-primary-tint)",
      padding: "4px 10px",
      borderRadius: "var(--radius-xs)"
    }
  }, b.cat)), /*#__PURE__*/React.createElement("div", {
    className: "bro-title",
    style: {
      fontSize: 15.5,
      fontWeight: 700,
      color: "var(--color-label-strong)",
      lineHeight: 1.5,
      marginBottom: 10,
      flex: 1
    }
  }, b.name), /*#__PURE__*/React.createElement("div", {
    className: "bro-author",
    style: {
      fontSize: 13,
      color: "var(--color-label-alternative)",
      marginBottom: 16
    }
  }, b.author, " \uAC15\uC0AC"), /*#__PURE__*/React.createElement("div", {
    className: "bro-get",
    style: {
      borderTop: "1px solid var(--color-line-alternative)",
      paddingTop: 14,
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-primary-heavy)"
    }
  }, "\uD83D\uDCC4 \uC18C\uAC1C\uC11C \uBC1B\uAE30 \u2192"))))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'online'
  }, /*#__PURE__*/React.createElement("section", {
    className: "section-pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 56
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-primary-normal)",
      letterSpacing: 2
    }
  }, "INSTRUCTOR NETWORK"), /*#__PURE__*/React.createElement("h2", {
    className: "section-h2",
    style: {
      fontWeight: 800,
      marginTop: 12,
      letterSpacing: -1
    }
  }, "\uC2E4\uC81C \uBCA0\uC2A4\uD2B8\uC140\uB7EC \uC800\uC790\uAC00 \uC9C1\uC811 \uAC00\uB974\uCE69\uB2C8\uB2E4"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-label-alternative)",
      marginTop: 12,
      fontSize: 16,
      maxWidth: 560,
      margin: "12px auto 0"
    }
  }, "\uAC80\uC99D\uB41C \uC800\uC790 \uB124\uD2B8\uC6CC\uD06C\uAC00 \uAE30\uC5C5\uAD50\uC721 \uAC15\uC0AC\uC9C4\uC73C\uB85C \uD568\uAED8\uD569\uB2C8\uB2E4")), /*#__PURE__*/React.createElement("div", {
    className: "author-track-wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "author-track"
  }, [...authorInstructors, ...authorInstructors].map((ai, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    className: "author-card",
    href: ai.bookUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      textDecoration: 'none',
      color: 'inherit',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: ai.coverImg,
    alt: ai.bookTitle,
    style: {
      width: '100%',
      height: 220,
      objectFit: 'contain',
      borderRadius: "var(--radius-sm)",
      background: '#f8f9fa'
    }
  }), ai.badge && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 8,
      left: 8,
      background: ai.badge.includes('1') ? '#e89a3c' : ai.badge === '스테디' ? 'var(--color-primary-normal)' : '#374151',
      color: '#fff',
      fontSize: 11,
      fontWeight: 700,
      padding: '3px 8px',
      borderRadius: "var(--radius-xs)"
    }
  }, ai.badge)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "var(--color-label-alternative)",
      lineHeight: 1.5,
      marginBottom: 8,
      minHeight: 40,
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, ai.bookTitle), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      marginBottom: 8
    }
  }, ai.name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "var(--color-label-neutral)",
      background: "var(--color-fill-normal)",
      padding: "4px 12px",
      borderRadius: "var(--radius-pill)"
    }
  }, ai.specialty))))), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: "center",
      marginTop: 32,
      color: "var(--color-label-alternative)",
      fontSize: 14
    }
  }, "\uADF8 \uC678 120\uBA85+ \uC800\uC790 \uB124\uD2B8\uC6CC\uD06C\uC5D0\uC11C \uAE30\uC5C5 \uB2C8\uC988\uC5D0 \uB9DE\uB294 \uCD5C\uC801\uC758 \uAC15\uC0AC\uB97C \uB9E4\uCE6D\uD574\uB4DC\uB9BD\uB2C8\uB2E4")))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'cases'
  }, /*#__PURE__*/React.createElement("section", {
    id: "\uACE0\uAC1D\uC0AC\uB840",
    className: "section-pad",
    style: {
      background: "var(--color-bg-alternative)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-primary-heavy)",
      letterSpacing: 2
    }
  }, "SUCCESS STORIES"), /*#__PURE__*/React.createElement("h2", {
    className: "section-h2",
    style: {
      fontWeight: 800,
      marginTop: 12,
      color: "var(--color-label-strong)",
      letterSpacing: -1
    }
  }, "\uC774\uB7F0 \uACE0\uBBFC\uC744 \uAC00\uC9C4 \uAE30\uC5C5\uC774 \uCC3E\uC544\uC654\uC2B5\uB2C8\uB2E4"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-label-alternative)",
      marginTop: 12,
      fontSize: 16
    }
  }, "\uB3C4\uC785 \uC0AC\uB840\uB97C \uD1B5\uD574 \uC6B0\uB9AC \uC870\uC9C1\uC5D0 \uB9DE\uB294 \uAD50\uC721\uC744 \uC124\uACC4\uD574\uBCF4\uC138\uC694"), /*#__PURE__*/React.createElement("p", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      marginTop: 18,
      fontSize: 13,
      color: "var(--color-label-neutral)",
      background: "var(--color-fill-normal)",
      padding: "7px 14px",
      borderRadius: "var(--radius-pill)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\uD83D\uDD12"), "\uC544\uB798 \uC0AC\uB840\uB294 ", /*#__PURE__*/React.createElement("strong", {
    style: {
      fontWeight: 700
    }
  }, "\uACE0\uAC1D\uC0AC \uC694\uCCAD\uC73C\uB85C \uAE30\uC5C5\uBA85\uC744 \uC775\uBA85 \uCC98\uB9AC"), "\uD588\uC2B5\uB2C8\uB2E4. \uC218\uCE58\uB294 \uAD50\uC721 \uC885\uB8CC \uD6C4 \uC2E4\uCE21\uAC12\uC785\uB2C8\uB2E4."))), /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: "hidden",
      marginBottom: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "testimonial-track"
  }, [...caseStudies, ...caseStudies, ...caseStudies, ...caseStudies].map((cs, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "testimonial-card"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 32,
      color: "var(--color-primary-normal)",
      marginBottom: 16,
      lineHeight: 1,
      opacity: 0.35
    }
  }, "\""), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      color: "var(--color-label-neutral)",
      lineHeight: 1.7,
      marginBottom: 24,
      fontWeight: 600
    }
  }, cs.quote), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--color-line-alternative)",
      paddingTop: 16,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      marginRight: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: "var(--color-label-strong)",
      whiteSpace: "nowrap"
    }
  }, cs.quoter), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--color-label-alternative)",
      marginTop: 2,
      whiteSpace: "nowrap"
    }
  }, cs.company)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap",
      justifyContent: "flex-end"
    }
  }, cs.results.slice(0, 2).map((r, j) => /*#__PURE__*/React.createElement("span", {
    key: j,
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: "var(--color-primary-heavy)",
      background: "var(--color-primary-tint)",
      padding: "4px 10px",
      borderRadius: "var(--radius-xs)"
    }
  }, r)))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid-3"
  }, caseStudies.map((cs, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: "var(--color-bg-normal)",
      border: "1px solid var(--color-line-normal)",
      borderRadius: "var(--radius-lg)",
      padding: 32,
      boxShadow: "var(--shadow-card)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--color-primary-heavy)",
      marginBottom: 12
    }
  }, cs.company), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: "var(--color-label-neutral)",
      lineHeight: 1.6,
      marginBottom: 16
    }
  }, cs.challenge), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-primary-tint)",
      borderRadius: "var(--radius-sm)",
      padding: "10px 14px",
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--color-primary-heavy)",
      fontWeight: 600
    }
  }, "\uC801\uC6A9 \uACFC\uC815"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "var(--color-label-strong)",
      marginTop: 4,
      fontWeight: 600
    }
  }, cs.course)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6
    }
  }, cs.results.map((r, j) => /*#__PURE__*/React.createElement("span", {
    key: j,
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: "var(--color-label-neutral)",
      background: "var(--color-fill-normal)",
      padding: "5px 12px",
      borderRadius: "var(--radius-xs)"
    }
  }, r))))))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'cases'
  }, /*#__PURE__*/React.createElement("section", {
    className: "section-pad",
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    title: "\uB3C4\uC785 \uD504\uB85C\uC138\uC2A4",
    summary: "\uC0C1\uB2F4 \u2192 \uC124\uACC4 \u2192 \uC6B4\uC601 \u2192 \uC131\uACFC \uB9AC\uD3EC\uD2B8",
    defaultOpen: true
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid-4"
  }, processSteps.map((ps, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "process-card"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 44,
      marginBottom: 16
    }
  }, ps.icon), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 800,
      color: "var(--color-primary-normal)",
      marginBottom: 8
    }
  }, "STEP ", ps.step), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      marginBottom: 10
    }
  }, ps.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: "var(--color-label-alternative)",
      lineHeight: 1.6,
      whiteSpace: "pre-line"
    }
  }, ps.desc), i < 3 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: -8,
      top: "50%",
      transform: "translateY(-50%)",
      fontSize: 20,
      color: "var(--color-label-assistive)"
    }
  }, "\u2192"))))))), /*#__PURE__*/React.createElement("section", {
    id: "\uBB38\uC758\uD558\uAE30",
    className: "section-pad",
    style: {
      background: "linear-gradient(180deg, var(--color-bg-normal) 0%, #ecfdf5 100%)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 800,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 56
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "section-h2",
    style: {
      fontWeight: 800,
      color: "var(--color-label-strong)",
      letterSpacing: -1,
      marginBottom: 16
    }
  }, "\uBB34\uB8CC \uAD50\uC721 \uC0C1\uB2F4 \uC2E0\uCCAD"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-label-neutral)",
      fontSize: 16,
      lineHeight: 1.7
    }
  }, "30\uBD84 \uC694\uAD6C \uD655\uC778 \uD6C4, \uC6B0\uB9AC \uC870\uC9C1\uC5D0 \uB9DE\uB294 \uAD50\uC721\uC548\uC744 \uC815\uB9AC\uD574 \uBCF4\uB0B4\uB4DC\uB9BD\uB2C8\uB2E4"), /*#__PURE__*/React.createElement("ul", {
    className: "offer-list"
  }, [['📋', '맞춤 커리큘럼', '직무·수준별 과정 조합과 차시'], ['🗓️', '운영 방식과 일정', '온라인·오프라인·블렌디드 중 적합안'], ['💰', '예상 견적', '인원 기준 개략 비용']].map(([ico, t, d]) => /*#__PURE__*/React.createElement("li", {
    key: t,
    className: "offer-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "offer-ico",
    "aria-hidden": "true"
  }, ico), /*#__PURE__*/React.createElement("span", {
    className: "offer-t"
  }, t), /*#__PURE__*/React.createElement("span", {
    className: "offer-d"
  }, d)))), /*#__PURE__*/React.createElement("p", {
    className: "offer-note"
  }, "\uC0C1\uB2F4\uACFC \uC81C\uC548\uC11C\uB294 ", /*#__PURE__*/React.createElement("strong", null, "\uBB34\uB8CC"), "\uC774\uACE0 ", /*#__PURE__*/React.createElement("strong", null, "\uACC4\uC57D \uC758\uBB34\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4"), ". \uAD50\uC721 \uB300\uC0C1\uC774\uB098 \uC2DC\uAE30\uAC00 \uC544\uC9C1 \uC815\uD574\uC9C0\uC9C0 \uC54A\uC544\uB3C4 \uAD1C\uCC2E\uC2B5\uB2C8\uB2E4.")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-bg-normal)",
      border: "1px solid var(--color-line-normal)",
      borderRadius: "var(--radius-lg)",
      padding: 40,
      boxShadow: "var(--shadow-lg)"
    }
  }, formState === "success" ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "48px 20px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 56,
      marginBottom: 20
    }
  }, "\u2705"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 22,
      fontWeight: 800,
      marginBottom: 12
    }
  }, "\uC0C1\uB2F4 \uC2E0\uCCAD\uC774 \uC644\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4!"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: "var(--color-label-alternative)",
      lineHeight: 1.7
    }
  }, "\uB2F4\uB2F9 \uB9E4\uB2C8\uC800\uAC00 ", /*#__PURE__*/React.createElement("strong", null, "3\uC601\uC5C5\uC77C \uC774\uB0B4"), " \uC5F0\uB77D\uB4DC\uB9AC\uACA0\uC2B5\uB2C8\uB2E4.", /*#__PURE__*/React.createElement("br", null), "\uAE34\uAE09 \uBB38\uC758\uB294 \uC544\uB798 \uC5F0\uB77D\uCC98\uB85C \uC9C1\uC811 \uC5F0\uB77D\uD574\uC8FC\uC138\uC694."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      gap: 24,
      marginTop: 24,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--color-label-alternative)"
    }
  }, "\uAE30\uC5C5\uAD50\uC721 \uCD1D\uAD04 \uC1A1\uACBD\uC11D \uBD80\uC7A5 \xB7 02-2128-8745"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--color-label-alternative)"
    }
  }, "\uC601\uC5C5 \uB2F4\uB2F9 \uC7A5\uACBD\uD658 \uCC45\uC784 \xB7 02-2128-8747")), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setFormState("idle");
      setFormData({
        company: "",
        name: "",
        email: "",
        phone: "",
        interest: "AI/데이터",
        headcount: "",
        timing: "",
        message: ""
      });
    },
    style: {
      marginTop: 28,
      background: "var(--color-primary-cta)",
      border: "none",
      borderRadius: "var(--radius-sm)",
      padding: "12px 32px",
      fontSize: 15,
      fontWeight: 700,
      color: "#fff",
      cursor: "pointer"
    }
  }, "\uD655\uC778")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "form-grid",
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--color-label-neutral)",
      display: "block",
      marginBottom: 8
    }
  }, "\uD68C\uC0AC\uBA85 *"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "\uD68C\uC0AC\uBA85\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694",
    value: formData.company,
    onChange: e => setFormData({
      ...formData,
      company: e.target.value
    })
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--color-label-neutral)",
      display: "block",
      marginBottom: 8
    }
  }, "\uB2F4\uB2F9\uC790\uBA85 *"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "\uC131\uD568\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694",
    value: formData.name,
    onChange: e => setFormData({
      ...formData,
      name: e.target.value
    })
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-grid",
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--color-label-neutral)",
      display: "block",
      marginBottom: 8
    }
  }, "\uC774\uBA54\uC77C ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: "var(--color-label-assistive)"
    }
  }, "(\uC774\uBA54\uC77C \uB610\uB294 \uC804\uD654 \uC911 \uD558\uB098 \uD544\uC218)")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "email",
    placeholder: "email@company.com",
    value: formData.email,
    onChange: e => {
      setFormData({
        ...formData,
        email: e.target.value
      });
      setContactError("");
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--color-label-neutral)",
      display: "block",
      marginBottom: 8
    }
  }, "\uC804\uD654\uBC88\uD638"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "tel",
    placeholder: "010-0000-0000",
    value: formData.phone,
    onChange: e => {
      setFormData({
        ...formData,
        phone: e.target.value
      });
      setContactError("");
    }
  }))), contactError && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "#dc2626",
      marginBottom: 16,
      marginTop: -8
    }
  }, contactError), /*#__PURE__*/React.createElement("details", {
    className: "form-more"
  }, /*#__PURE__*/React.createElement("summary", {
    className: "form-more-sum"
  }, /*#__PURE__*/React.createElement("span", {
    className: "form-more-ico",
    "aria-hidden": "true"
  }, "\u25B8"), "\uB354 \uC815\uD655\uD55C \uC81C\uC548\uC744 \uBC1B\uACE0 \uC2F6\uB2E4\uBA74", /*#__PURE__*/React.createElement("span", {
    className: "form-more-tag"
  }, "\uC120\uD0DD")), /*#__PURE__*/React.createElement("div", {
    className: "form-more-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-grid",
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--color-label-neutral)",
      display: "block",
      marginBottom: 8
    }
  }, "\uC9C1\uBB34"), /*#__PURE__*/React.createElement("select", {
    className: "form-input",
    value: formData.role,
    onChange: e => setFormData({
      ...formData,
      role: e.target.value
    })
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "\uC120\uD0DD\uD574\uC8FC\uC138\uC694"), JOB_ROLES.map(r => /*#__PURE__*/React.createElement("option", {
    key: r,
    value: r
  }, r)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--color-label-neutral)",
      display: "block",
      marginBottom: 8
    }
  }, "\uAD00\uC2EC \uAD50\uC721 \uBD84\uC57C"), /*#__PURE__*/React.createElement("select", {
    className: "form-input",
    value: formData.interest,
    onChange: e => setFormData({
      ...formData,
      interest: e.target.value
    })
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "\uC120\uD0DD\uD574\uC8FC\uC138\uC694"), /*#__PURE__*/React.createElement("option", {
    value: "AI/\uB370\uC774\uD130"
  }, "AI / \uB370\uC774\uD130"), /*#__PURE__*/React.createElement("option", {
    value: "\uBC14\uC774\uBE0C\uCF54\uB529/\uC790\uB3D9\uD654"
  }, "\uBC14\uC774\uBE0C \uCF54\uB529 / \uC5C5\uBB34 \uC790\uB3D9\uD654"), /*#__PURE__*/React.createElement("option", {
    value: "\uAC1C\uBC1C/\uD504\uB85C\uADF8\uB798\uBC0D"
  }, "\uAC1C\uBC1C / \uD504\uB85C\uADF8\uB798\uBC0D"), /*#__PURE__*/React.createElement("option", {
    value: "IT\uC778\uD504\uB77C/\uBCF4\uC548"
  }, "IT\uC778\uD504\uB77C / \uBCF4\uC548"), /*#__PURE__*/React.createElement("option", {
    value: "AX\uC804\uB7B5/\uACBD\uC601"
  }, "AX\uC804\uB7B5 / \uACBD\uC601"), /*#__PURE__*/React.createElement("option", {
    value: "\uAE30\uD0C0"
  }, "\uAE30\uD0C0 (\uC0C1\uB2F4 \uC2DC \uD611\uC758)")))), /*#__PURE__*/React.createElement("div", {
    className: "form-grid",
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--color-label-neutral)",
      display: "block",
      marginBottom: 8
    }
  }, "\uC218\uAC15 \uC608\uC815 \uC778\uC6D0"), /*#__PURE__*/React.createElement("select", {
    className: "form-input",
    value: formData.headcount,
    onChange: e => setFormData({
      ...formData,
      headcount: e.target.value
    })
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "\uC120\uD0DD\uD574\uC8FC\uC138\uC694"), /*#__PURE__*/React.createElement("option", {
    value: "10\uBA85 \uBBF8\uB9CC"
  }, "10\uBA85 \uBBF8\uB9CC"), /*#__PURE__*/React.createElement("option", {
    value: "10~30\uBA85"
  }, "10~30\uBA85"), /*#__PURE__*/React.createElement("option", {
    value: "30~100\uBA85"
  }, "30~100\uBA85"), /*#__PURE__*/React.createElement("option", {
    value: "100~300\uBA85"
  }, "100~300\uBA85"), /*#__PURE__*/React.createElement("option", {
    value: "300\uBA85 \uC774\uC0C1"
  }, "300\uBA85 \uC774\uC0C1"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--color-label-neutral)",
      display: "block",
      marginBottom: 8
    }
  }, "\uAD50\uC721 \uD76C\uB9DD \uC2DC\uAE30"), /*#__PURE__*/React.createElement("select", {
    className: "form-input",
    value: formData.timing,
    onChange: e => setFormData({
      ...formData,
      timing: e.target.value
    })
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "\uC120\uD0DD\uD574\uC8FC\uC138\uC694"), /*#__PURE__*/React.createElement("option", {
    value: "1\uAC1C\uC6D4 \uC774\uB0B4"
  }, "1\uAC1C\uC6D4 \uC774\uB0B4"), /*#__PURE__*/React.createElement("option", {
    value: "1~3\uAC1C\uC6D4 \uB0B4"
  }, "1~3\uAC1C\uC6D4 \uB0B4"), /*#__PURE__*/React.createElement("option", {
    value: "3~6\uAC1C\uC6D4 \uB0B4"
  }, "3~6\uAC1C\uC6D4 \uB0B4"), /*#__PURE__*/React.createElement("option", {
    value: "6\uAC1C\uC6D4 \uC774\uD6C4"
  }, "6\uAC1C\uC6D4 \uC774\uD6C4"), /*#__PURE__*/React.createElement("option", {
    value: "\uBBF8\uC815"
  }, "\uBBF8\uC815 (\uC0C1\uB2F4 \uD6C4 \uACB0\uC815)")))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--color-label-neutral)",
      display: "block",
      marginBottom: 8
    }
  }, "\uCD94\uAC00 \uBB38\uC758\uC0AC\uD56D"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-input",
    placeholder: "\uAD50\uC721 \uBAA9\uC801, \uD604\uC7AC \uC870\uC9C1 \uC0C1\uD669, \uD2B9\uBCC4 \uC694\uCCAD\uC0AC\uD56D \uB4F1\uC744 \uC790\uC720\uB86D\uAC8C \uC801\uC5B4\uC8FC\uC138\uC694.",
    rows: 3,
    value: formData.message,
    onChange: e => setFormData({
      ...formData,
      message: e.target.value
    }),
    style: {
      resize: "vertical",
      lineHeight: 1.6
    }
  })))), /*#__PURE__*/React.createElement(ConsentBox, {
    checked: contactAgreed,
    onChange: setContactAgreed,
    items: "\uD68C\uC0AC\uBA85, \uB2F4\uB2F9\uC790\uBA85, \uC774\uBA54\uC77C \uB610\uB294 \uC804\uD654\uBC88\uD638, \uC9C1\uBB34\xB7\uBB38\uC758 \uB0B4\uC6A9(\uC120\uD0DD)",
    purpose: "\uAE30\uC5C5\uAD50\uC721 \uC0C1\uB2F4 \uBC0F \uC81C\uC548 \uC548\uB0B4"
  }), /*#__PURE__*/React.createElement("button", {
    className: "cta-primary",
    style: {
      width: "100%",
      padding: "18px",
      fontSize: 17,
      borderRadius: "var(--radius-md)",
      opacity: formState === "submitting" ? 0.7 : 1
    },
    disabled: formState === "submitting" || !contactAgreed || !formData.company || !formData.name || !formData.email && !formData.phone,
    onClick: handleContactSubmit
  }, formState === "submitting" ? "처리 중..." : "무료 상담 신청하기"), formState === "error" && /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: "center",
      marginTop: 12,
      fontSize: 13,
      color: "var(--color-status-negative)"
    }
  }, "\uC624\uB958\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4. \uC544\uB798 \uC5F0\uB77D\uCC98\uB85C \uC9C1\uC811 \uBB38\uC758\uD574\uC8FC\uC138\uC694."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      gap: 24,
      marginTop: 28,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--color-label-alternative)"
    }
  }, "\uAE30\uC5C5\uAD50\uC721 \uCD1D\uAD04 \uC1A1\uACBD\uC11D \uBD80\uC7A5 \xB7 02-2128-8745 \xB7 ksong@hanbit.co.kr"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--color-label-alternative)"
    }
  }, "\uC601\uC5C5 \uB2F4\uB2F9 \uC7A5\uACBD\uD658 \uCC45\uC784 \xB7 02-2128-8747 \xB7 kyeonghwan@hanbit.co.kr")))))), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'home'
  }, (() => {
    const slot = getSlot('cta-banner');
    if (!slot) return null;
    return /*#__PURE__*/React.createElement("section", {
      className: "promo-compact-cta",
      onClick: () => handlePromoClick(slot, slot.action),
      style: {
        padding: '40px 20px',
        background: 'var(--color-bg-alternative)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "promo-compact-inner",
      style: {
        maxWidth: 800,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 16,
        padding: '28px 36px',
        borderRadius: "var(--radius-md)",
        background: 'var(--color-bg-normal)',
        border: '1.5px solid var(--color-line-normal)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
        transition: 'all 0.3s ease'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        flex: 1,
        minWidth: 200
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 44,
        height: 44,
        borderRadius: "var(--radius-sm)",
        background: 'var(--color-primary-tint)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 22,
        flexShrink: 0
      }
    }, "\uD83D\uDCEC"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontWeight: 700,
        color: 'var(--color-label-normal)'
      }
    }, slot.title), slot.subtitle && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: 'var(--color-label-alternative)',
        marginTop: 4
      }
    }, slot.subtitle))), /*#__PURE__*/React.createElement("button", {
      className: "promo-btn",
      style: {
        background: 'var(--color-primary-cta)',
        color: '#fff',
        whiteSpace: 'nowrap',
        padding: '12px 28px',
        fontSize: 14
      }
    }, slot.buttonText, " \u2192")));
  })()), /*#__PURE__*/React.createElement(PageOnly, {
    on: 'home'
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "100px 20px",
      maxWidth: 800,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "section-h2",
    style: {
      fontWeight: 800,
      letterSpacing: -1,
      marginBottom: 48,
      textAlign: "center"
    }
  }, "\uC790\uC8FC \uBB3B\uB294 \uC9C8\uBB38"), faqs.map((faq, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "faq-item",
    onClick: () => setOpenFaq(openFaq === i ? null : i)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "24px 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "faq-q",
    style: {
      fontSize: 16,
      fontWeight: 600,
      transition: "color 0.2s",
      color: "var(--color-label-normal)"
    }
  }, faq.q), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 20,
      color: "var(--color-label-assistive)",
      transform: openFaq === i ? "rotate(45deg)" : "none",
      transition: "transform 0.3s"
    }
  }, "+")), openFaq === i && /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 24,
      fontSize: 15,
      color: "var(--color-label-alternative)",
      lineHeight: 1.7
    }
  }, faq.a))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--ink-grad)",
      padding: "96px 20px",
      textAlign: "center",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-aurora a1",
    style: {
      top: "-180px",
      right: "50%",
      marginRight: "-280px",
      opacity: 0.7
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "section-h2",
    style: {
      fontWeight: 800,
      color: "var(--ink-label)",
      letterSpacing: -0.5,
      marginBottom: 12
    }
  }, "AI \uC2DC\uB300\uC758 \uC2E4\uBB34 \uB7EC\uB2DD \uD5C8\uBE0C"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--ink-dim)",
      fontSize: 16,
      marginBottom: 36
    }
  }, "\uBE44\uC988\uB2C8\uC2A4 \uACB0\uACFC\uC640 \uADC0\uC0AC\uC758 \uC131\uC7A5\uC744 \uAC00\uC7A5 \uC911\uC694\uD55C \uAC00\uCE58\uB85C \uBBFF\uC2B5\uB2C8\uB2E4"), /*#__PURE__*/React.createElement("button", {
    className: "cta-primary",
    "data-track": "bottom_consult_click",
    onClick: () => scrollTo("문의하기"),
    style: {
      boxShadow: "var(--shadow-teal)"
    }
  }, "\uAE30\uC5C5\uAD50\uC721 \uBB38\uC758\uD558\uAE30 \u2192"))), /*#__PURE__*/React.createElement("footer", {
    className: "hb-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hb-footer-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hb-foot-links"
  }, /*#__PURE__*/React.createElement("a", {
    href: "https://cs.hanbit.co.kr",
    target: "_blank",
    rel: "noreferrer"
  }, "\uACE0\uAC1D\uC13C\uD130"), /*#__PURE__*/React.createElement("a", {
    href: "https://www.hanbit.co.kr/publisher/",
    target: "_blank",
    rel: "noreferrer"
  }, "\uD68C\uC0AC\uC18C\uAC1C"), /*#__PURE__*/React.createElement("a", {
    href: "https://cs.hanbit.co.kr/ko/categories/%ED%95%9C%EB%B9%9B-%EC%84%9C%EB%B9%84%EC%8A%A4-%EC%86%8C%EA%B0%9C-8780a4fa",
    target: "_blank",
    rel: "noreferrer"
  }, "\uC11C\uBE44\uC2A4 \uC18C\uAC1C"), /*#__PURE__*/React.createElement("a", {
    href: "https://www.hanbit.co.kr/member/use_agreement.html",
    target: "_blank",
    rel: "noreferrer"
  }, "\uC774\uC6A9\uC57D\uAD00"), /*#__PURE__*/React.createElement("a", {
    href: "https://www.hanbit.co.kr/member/privacy_policy.html",
    target: "_blank",
    rel: "noreferrer"
  }, "\uAC1C\uC778\uC815\uBCF4\uCC98\uB9AC\uBC29\uCE68"), /*#__PURE__*/React.createElement("a", {
    href: "https://www.hanbit.co.kr/b2b",
    target: "_blank",
    rel: "noreferrer"
  }, "\uAE30\uC5C5\uAD50\uC721")), /*#__PURE__*/React.createElement("div", {
    className: "hb-foot-company"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hb-foot-row"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "\uD55C\uBE5B\uC564(\uC8FC)")), /*#__PURE__*/React.createElement("span", null, "\uB300\uD45C\uC774\uC0AC \uC784\uBC31\uC900"), /*#__PURE__*/React.createElement("span", null, "\uC8FC\uC18C : \uC11C\uC6B8 \uC11C\uB300\uBB38\uAD6C \uC5F0\uD76C\uB85C2\uAE38 62")), /*#__PURE__*/React.createElement("div", {
    className: "hb-foot-row"
  }, /*#__PURE__*/React.createElement("span", null, "\uC774\uBA54\uC77C : support@hanbit.co.kr"), /*#__PURE__*/React.createElement("span", null, "\uC804\uD654 : 02-325-5544"), /*#__PURE__*/React.createElement("span", null, "\uD329\uC2A4 : 02-325-9697")), /*#__PURE__*/React.createElement("div", {
    className: "hb-foot-row"
  }, /*#__PURE__*/React.createElement("span", null, "\uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638 : 353-87-02918"), /*#__PURE__*/React.createElement("span", null, "\uD1B5\uC2E0\uD310\uB9E4\uBC88\uD638 : 2024-\uC11C\uC6B8\uC11C\uB300\uBB38-0847"), /*#__PURE__*/React.createElement("span", null, "\uD3C9\uC0DD\uAD50\uC721\uC2DC\uC124 \uC2E0\uACE0 \uBC88\uD638 : \uC81C2023-24\uD638")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      color: "#aab0b6"
    }
  }, "\xA9 2026 HanbitN Inc.")), /*#__PURE__*/React.createElement("div", {
    className: "hb-foot-bottom"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hb-social"
  }, /*#__PURE__*/React.createElement("a", {
    href: "https://www.instagram.com/developer_recipe/",
    target: "_blank",
    rel: "noreferrer",
    "aria-label": "Instagram"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "18",
    height: "18",
    rx: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17.5",
    cy: "6.5",
    r: "1",
    fill: "currentColor",
    stroke: "none"
  }))), /*#__PURE__*/React.createElement("a", {
    href: "https://www.youtube.com/hanbitmedia93",
    target: "_blank",
    rel: "noreferrer",
    "aria-label": "YouTube"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22 8.2a3 3 0 0 0-2.1-2.1C18 5.5 12 5.5 12 5.5s-6 0-7.9.6A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.6 7.9.6 7.9.6s6 0 7.9-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22.4 12 31 31 0 0 0 22 8.2ZM10 15V9l5.2 3Z"
  }))), /*#__PURE__*/React.createElement("a", {
    href: "https://www.facebook.com/hanbitmedia",
    target: "_blank",
    rel: "noreferrer",
    "aria-label": "Facebook"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14 9h3V5.5h-3c-2.2 0-3.8 1.7-3.8 3.9V11H7.5v3.5h2.7V22h3.6v-7.5h2.7l.5-3.5h-3.2V9.6c0-.4.3-.6.6-.6Z"
  }))), /*#__PURE__*/React.createElement("a", {
    href: "https://blog.hanbit.co.kr/",
    target: "_blank",
    rel: "noreferrer",
    "aria-label": "Blog"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 4h16v13H7l-3 3z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 9h8M8 12.5h5"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "hb-apps"
  }, /*#__PURE__*/React.createElement("a", {
    href: "https://apps.apple.com/kr/app/%ED%95%9C%EB%B9%9B/id6758975480",
    target: "_blank",
    rel: "noreferrer"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M17.05 12.04c-.03-2.6 2.12-3.85 2.22-3.91-1.21-1.77-3.09-2.01-3.76-2.04-1.6-.16-3.12.94-3.93.94-.81 0-2.06-.92-3.39-.89-1.74.03-3.35 1.01-4.25 2.57-1.81 3.14-.46 7.79 1.3 10.34.86 1.25 1.88 2.65 3.22 2.6 1.29-.05 1.78-.83 3.34-.83 1.55 0 2 .83 3.37.81 1.39-.03 2.27-1.27 3.12-2.53.98-1.45 1.39-2.85 1.41-2.92-.03-.01-2.7-1.04-2.73-4.12zM14.6 4.59c.71-.86 1.19-2.06 1.06-3.25-1.02.04-2.26.68-2.99 1.54-.66.76-1.23 1.98-1.08 3.15 1.14.09 2.3-.58 3.01-1.44z"
  })), "App Store"), /*#__PURE__*/React.createElement("a", {
    href: "https://play.google.com/store/apps/details?id=kr.co.hanbitn.hanbitplus",
    target: "_blank",
    rel: "noreferrer"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 3.3v17.4c0 .5.5.8.9.6l9.4-8.3c.4-.3.4-.9 0-1.2L4.9 2.7c-.4-.3-.9 0-.9.6z",
    opacity: ".9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M14.3 11.8 17 9.4l-2.7-2.4-9.4 8.3z",
    opacity: ".6"
  })), "Google Play"))))), consultOpen && /*#__PURE__*/React.createElement(ConsultModal, {
    onClose: () => setConsultOpen(false)
  }), modalConfig && /*#__PURE__*/React.createElement(LeadCaptureModal, {
    config: modalConfig,
    onClose: () => setModalConfig(null),
    onConsult: openConsult
  }));
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(/*#__PURE__*/React.createElement(HanbitB2BPage, null));