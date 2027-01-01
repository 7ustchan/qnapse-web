// news/<날짜>.json을 검사하고 news/index.json을 다시 만든다. 실행: node scripts/news.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('../news/', import.meta.url);
const errors = [];
const seenIds = new Set();
const seenTitles = new Set();
const index = [];
const text = (v) => typeof v === 'string' && v.trim() !== '';
const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));

for (const file of readdirSync(dir).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().reverse()) {
  const date = file.slice(0, 10);
  let list;
  try {
    list = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
  } catch (e) {
    errors.push(`${file}: JSON 오류 (${e.message})`);
    continue;
  }
  if (!isDate(date) || !Array.isArray(list) || !list.length) {
    errors.push(`${file}: 날짜가 틀렸거나 기사가 없음`);
    continue;
  }
  for (const a of list) {
    const bad = (why) => errors.push(`${file} / ${a.id}: ${why}`);
    for (const k of ['id', 'tag', 'eventDate', 'title', 'line', 'why']) if (!text(a[k])) bad(`${k} 없음`);
    if (!new RegExp(`^${date}-[a-z0-9-]+$`).test(a.id)) bad('id는 <파일 날짜>-<영문 소문자> 형식');
    if (!isDate(a.eventDate) || a.eventDate > date) bad('eventDate가 잘못됨');
    if (seenIds.has(a.id) || seenTitles.has(a.title)) bad('id나 제목이 중복됨');
    seenIds.add(a.id);
    seenTitles.add(a.title);
    if (!Array.isArray(a.body) || !a.body.some((b) => text(b.p))) bad('본문 없음');
    else if (!a.body.every((b) => text(b.p) !== text(b.h))) bad('본문 블록은 p나 h 하나만');
    if (!Array.isArray(a.sources) || !a.sources.length) bad('출처 없음');
    else if (!a.sources.every((s) => text(s.name) && /^https:\/\//.test(s.url))) bad('출처는 이름과 https 주소가 필요');
    index.push({ id: a.id, tag: a.tag, title: a.title, line: a.line });
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
writeFileSync(new URL('index.json', dir), JSON.stringify(index, null, 1) + '\n');
console.log(`기사 ${index.length}개, 정상`);
