// index.src.html (JSX 원본) → 페이지별 HTML + 공유 번들
//   사용법:  node build.mjs
//   최초 1회: npm i -D @babel/core @babel/preset-react
//
//   출력: app.js(공유 번들) · data.js(공유 데이터) · 페이지별 HTML · sitemap.xml
//   페이지 목록과 메타는 pages.config.mjs 에 있다.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { transformSync } from '@babel/core';
import { SITE, PAGES } from './pages.config.mjs';

const src = new URL('./index.src.html', import.meta.url);
const at = (f) => new URL('./' + f, import.meta.url);
let html = readFileSync(src, 'utf8');

// ── 1) JSX → JS, 공유 번들로 분리 ──────────────────────────
const OPEN = '<script type="text/babel" data-presets="react-classic">';
const i = html.indexOf(OPEN);
if (i < 0) throw new Error('index.src.html에서 babel script 블록을 찾지 못했습니다');
const jsxStart = i + OPEN.length;
const jsxEnd = html.indexOf('</script>', jsxStart);
const jsx = html.slice(jsxStart, jsxEnd);
const { code } = transformSync(jsx, {
  filename: 'app.jsx',
  presets: [['@babel/preset-react', { runtime: 'classic' }]],
  compact: false, babelrc: false, configFile: false,
});
writeFileSync(at('app.js'), code);
// 배포 후 브라우저가 옛 번들을 물고 있지 않도록 내용 해시를 붙인다
const vApp = createHash('sha1').update(code).digest('hex').slice(0, 8);
html = html.slice(0, i) + `<script defer src="/app.js?v=${vApp}"></script>` + html.slice(jsxEnd + '</script>'.length);

// ── 2) 인라인 데이터도 공유 파일로 (6페이지에 복사되면 낭비) ──
const DOPEN = '<script>\nwindow.__DOWNLOAD_COURSES_DATA__';
const d = html.indexOf(DOPEN);
if (d < 0) throw new Error('데이터 스크립트 블록을 찾지 못했습니다');
const dEnd = html.indexOf('</script>', d);
const data = html.slice(d + '<script>'.length, dEnd);
writeFileSync(at('data.js'), data.trim() + '\n');
const vData = createHash('sha1').update(data).digest('hex').slice(0, 8);
html = html.slice(0, d) + `<script defer src="/data.js?v=${vData}"></script>` + html.slice(dEnd + '</script>'.length);

// ── 3) Babel 로더 제거 · 잔존 확인 ─────────────────────────
html = html.replace('<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>\n', '');
if (/\bBabel\./.test(html)) throw new Error('Babel 참조가 남아 있습니다');
if (html.includes('@babel/standalone')) throw new Error('babel 로더가 제거되지 않았습니다');

// ── 4) 페이지별 HTML ───────────────────────────────────────
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// 템플릿에서 갈아끼울 구간의 원본 값
const BASE = {
  title: '한빛+ 기업교육 · 기업 맞춤 IT 교육 파트너',
  desc: '4,000종 검증된 IT 콘텐츠와 30년 교육 노하우. 도서·영상 통합 학습, 베스트셀러 저자 직강, 직무별 맞춤 커리큘럼으로 조직의 AI·IT 역량을 강화합니다.',
  ogDesc: '4,000종 검증된 IT 콘텐츠와 30년 교육 노하우. 도서·영상 통합 학습, 베스트셀러 저자 직강으로 조직의 AI·IT 역량을 강화합니다.',
  twDesc: '4,000종 검증된 IT 콘텐츠와 30년 교육 노하우로 조직의 AI·IT 역량을 강화합니다.',
};
const bootStart = html.indexOf('<div id="root">');
const bootEnd = html.indexOf('</div></div></div>', bootStart) + '</div></div></div>'.length;
if (bootStart < 0 || bootEnd < bootStart) throw new Error('정적 본문(#root) 블록을 찾지 못했습니다');

for (const p of PAGES) {
  let out = html;
  // 정적 본문 — 페이지마다 다른 내용으로 (중복 콘텐츠 방지)
  const boot = `<div id="root"><div class="seo-boot"><div class="seo-boot-in">
  <h1>${esc(p.h1)}</h1>${p.body}
  <h2>무료 교육 상담</h2>
  <p>전담 매니저가 직무 분석부터 커리큘럼 설계, 운영, 성과 리포트까지 함께 설계합니다.
     상담과 제안서는 무료이며 3영업일 이내 연락드립니다.</p>
  <ul>
    <li>기업교육 총괄 송경석 부장 · 02-2128-8745 · ksong@hanbit.co.kr</li>
    <li>영업 담당 장경환 책임 · 02-2128-8747 · kyeonghwan@hanbit.co.kr</li>
  </ul>
</div></div></div>`;
  out = out.slice(0, bootStart) + boot + out.slice(bootEnd);

  // 메타
  out = out.split(`<title>${BASE.title}</title>`).join(`<title>${esc(p.title)}</title>`);
  out = out.split(`content="${BASE.desc}"`).join(`content="${esc(p.desc)}"`);
  out = out.split(`content="${BASE.ogDesc}"`).join(`content="${esc(p.desc)}"`);
  out = out.split(`content="${BASE.twDesc}"`).join(`content="${esc(p.desc)}"`);
  out = out.split(`<link rel="canonical" href="${SITE}/" />`).join(`<link rel="canonical" href="${SITE}${p.url}" />`);
  out = out.split(`<meta property="og:url" content="${SITE}/" />`).join(`<meta property="og:url" content="${SITE}${p.url}" />`);
  // 어느 페이지인지 번들에 알려준다
  out = out.replace('<div id="root">', `<script>window.__PAGE__=${JSON.stringify(p.key)};</script>\n<div id="root">`);

  writeFileSync(at(p.out), out);
}

// ── 5) sitemap ─────────────────────────────────────────────
const today = new Date().toISOString().slice(0, 10);
writeFileSync(at('sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  PAGES.map(p => `  <url>\n    <loc>${SITE}${p.url}</loc>\n    <lastmod>${today}</lastmod>\n` +
    `    <changefreq>weekly</changefreq>\n    <priority>${p.key === 'home' ? '1.0' : '0.8'}</priority>\n  </url>`).join('\n') +
  `\n</urlset>\n`);

console.log(`빌드 완료  JSX ${(jsx.length/1024).toFixed(0)}KB -> app.js ${(code.length/1024).toFixed(0)}KB, data.js ${(data.length/1024).toFixed(0)}KB`);
console.log(`페이지 ${PAGES.length}개: ${PAGES.map(p => p.out).join(', ')}`);
