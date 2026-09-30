// index.src.html (JSX 원본) → index.html (배포용, Babel 런타임 불필요)
//   사용법:  node build.mjs
//   최초 1회: npm i -D @babel/core @babel/preset-react
import { readFileSync, writeFileSync } from 'node:fs';
import { transformSync } from '@babel/core';

const SRC = new URL('./index.src.html', import.meta.url);
const OUT = new URL('./index.html', import.meta.url);

let html = readFileSync(SRC, 'utf8');
const OPEN = '<script type="text/babel" data-presets="react-classic">';
const i = html.indexOf(OPEN);
if (i < 0) throw new Error('index.src.html에서 babel script 블록을 찾지 못했습니다');
const start = i + OPEN.length;
const end = html.indexOf('</script>', start);

const jsx = html.slice(start, end);
const { code } = transformSync(jsx, {
  filename: 'app.jsx',
  presets: [['@babel/preset-react', { runtime: 'classic' }]],
  compact: false, babelrc: false, configFile: false,
});

html = html.slice(0, i) + '<script>\n' + code + '\n</script>' + html.slice(end + '</script>'.length);
html = html.replace('<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>\n', '');
// 남은 Babel 참조가 있으면 빌드 실패시킴 (런타임 오류 방지)
if (/\bBabel\./.test(html)) throw new Error('index.html에 Babel 참조가 남아 있습니다');
if (html.includes('@babel/standalone')) throw new Error('babel 로더가 제거되지 않았습니다');

writeFileSync(OUT, html);
console.log(`빌드 완료  JSX ${(jsx.length/1024).toFixed(0)}KB -> JS ${(code.length/1024).toFixed(0)}KB`);
