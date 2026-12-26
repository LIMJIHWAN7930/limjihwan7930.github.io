// 프로젝트를 추가할 때: data/projects.json 과 data/works.json 에 한 줄씩 넣고
// 사진은 img/<id>/01.jpg, 02.jpg ... 와 대표 사진 cover.jpg 로 저장한다.
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const view = $('#view'), viewer = $('#viewer'), strip = $('#strip');
const CAREER = [['2009. 09', 'Dextor Design 근무'], ['2010. 10', 'Hyun & Jeon Design Partners 근무'], ['2015. 03', 'HYUNDAI Design 근무'], ['2023. 07', '주식회사 다봄디자인'], ['2023. 08', '(주)성진종합건설'], ['2024. 05', '(주)이룸건설개발']];
const PRESS = [['Archiworld 203', 'Yangpyeong J House'], ['Archiworld 204', 'Coffee House'], ['Archiworld 204', 'Tanbeol-dong 243 Building'], ['Archidaily (2012.01)', 'Tanbeol-dong 243 Building'], ['Atlas of world Architecture (2012)', 'Tanbeol-dong 243 Building'], ['전원속의 내집 (2012.07)', 'Yangpyeong J House'], ['I+PLUS 03', 'The Apartment in Nonhyun (ACROHILLS)']];
const ALSO = [['Archidaily (2012.01)', 'Tanbeol-dong 243 Building'], ['Atlas of world Architecture (2012)', 'Tanbeol-dong 243 Building'], ['전원속의 내집 (2012.07)', 'Yangpyeong J House']];
const CONTACT = [['전화', '010-9297-7930', 'tel:010-9297-7930'], ['이메일', 'lkb7931@naver.com', 'mailto:lkb7931@naver.com'], ['카카오톡', 'lkb7930']];
let projects = [], works = [], articles = [], wall = [];

const file = (p, n) => `img/${p.id}/${String(n).padStart(2, '0')}.jpg`;
const card = p => `<a class="card" href="#${p.id}"><div class="pic">${p.photos.length ? `<img src="img/${p.id}/cover.jpg" alt="" loading="lazy">` : '사진 준비 중'}</div><b>${esc(p.title)}</b><small>${p.date}</small></a>`;
const shots = (list, src, alt, from = 0) => {
  const cols = [[], []], tall = [0, 0];
  list.forEach(([w, h], i) => {
    const c = tall[0] <= tall[1] ? 0 : 1;
    tall[c] += h / w;
    cols[c].push(`<button type="button" data-i="${from + i}" style="order:${i}" aria-label="사진 ${i + 1} 크게 보기"><img src="${src(i + 1)}" width="${w}" height="${h}" alt="${esc(alt)} 사진 ${i + 1}" loading="${i < 2 ? 'eager' : 'lazy'}"></button>`);
  });
  return `<div class="shots">${cols.filter(c => c.length).map(c => `<div>${c.join('')}</div>`).join('')}</div>`;
};
const thumbs = p => `<div class="thumbs">${p.photos.map((_, i) => `<button type="button" data-i="${i}" aria-label="사진 ${i + 1} 크게 보기"><img src="${file(p, i + 1)}" alt="${esc(p.title)} 사진 ${i + 1}" loading="${i < 10 ? 'eager' : 'lazy'}"></button>`).join('')}</div>`;
let open = null;

// 첫 화면 순서는 사이트를 열 때마다 새로 섞는다. 프로젝트를 보고 돌아올 때는 그대로 둔다.
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
function home() {
  view.innerHTML = `<h1 class="sr">임지환 인테리어 포트폴리오</h1><section class="wrap wall" aria-label="대표 사진">${wall.map((p, i) => `<a href="#${p.id}"><img src="img/${p.id}/cover.jpg" alt="${esc(p.title)}" loading="${i < 18 ? 'eager' : 'lazy'}"><span>${esc(p.title)}</span></a>`).join('')}</section>`;
}
function list() {
  view.innerHTML = `<section class="wrap head"><h1>Project</h1></section><section class="wrap grid">${projects.map(card).join('')}</section>`;
}
function project(p) {
  const i = projects.indexOf(p), a = projects[i - 1], b = projects[i + 1];
  view.innerHTML = `<section class="wrap head"><h1>${esc(p.title)}</h1><p>${p.date}</p></section><section class="wrap">${p.photos.length ? thumbs(p) : '<p>사진 준비 중</p>'}
  <div class="near">${a ? `<a href="#${a.id}"><small>이전 프로젝트</small>${esc(a.title)}</a>` : '<span></span>'}${b ? `<a href="#${b.id}"><small>다음 프로젝트</small>${esc(b.title)}</a>` : ''}</div></section>`;
  open = { list: p.photos, src: n => file(p, n), alt: p.title };
}
function profile() {
  const years = [...new Set(works.map(w => w[0].slice(0, 4)))];
  view.innerHTML = `<section class="wrap head"><h1>임지환 Lim Ji Hwan</h1></section>
  <section class="wrap"><div class="split"><h2>Biography</h2><ul class="rows">${CAREER.map(c => `<li><time>${c[0]}</time><span>${esc(c[1])}</span></li>`).join('')}</ul></div>
  <div class="split"><h2>Project</h2><div>${years.map(y => `<div class="year"><h3>${y}</h3><ul class="rows">${works.filter(w => w[0].startsWith(y)).map(w => `<li><time>${w[0].slice(6)}월</time>${w[2] ? `<a href="#${w[2]}">${esc(w[1])}</a>` : `<span>${esc(w[1])}</span>`}</li>`).join('')}</ul></div>`).join('')}</div></div>
  <div class="split"><h2>Press</h2><ul class="rows books">${PRESS.map(c => `<li><time>${esc(c[0])}</time><span>${esc(c[1])}</span></li>`).join('')}</ul></div></section>`;
}
function press() {
  const src = n => `img/press/${String(n).padStart(2, '0')}.jpg`;
  let from = 0;
  const body = articles.map(a => {
    const start = from;
    from += a.photos.length;
    return `<section class="article"><h2>${esc(a.title)}</h2><p>${esc(a.book)}${a.project ? ` · <a href="#${a.project}">프로젝트 사진 보기</a>` : ''}</p>${shots(a.photos, n => src(start + n), a.title, start)}</section>`;
  }).join('');
  view.innerHTML = `<section class="wrap head"><h1>Press</h1></section><div class="wrap">${body}<h2>그 밖의 수록 매체</h2><ul class="lines">${ALSO.map(p => `<li><span>${esc(p[0])}</span><span>${esc(p[1])}</span></li>`).join('')}</ul></div>`;
  open = { list: articles.flatMap(a => a.photos), src, alt: '매체 수록 지면' };
}
function contact() {
  view.innerHTML = `<section class="wrap head"><h1>Contact</h1></section><section class="wrap"><ul class="reach">${CONTACT.map(c => `<li><span>${c[0]}</span>${c[2] ? `<a href="${c[2]}">${c[1]}</a>` : `<b>${c[1]}</b>`}<button type="button" data-copy="${c[1]}">복사</button></li>`).join('')}</ul></section>`;
}
let homeY = 0;
addEventListener('scroll', () => { if (view.querySelector('.wall')) homeY = scrollY; }, { passive: true });
function route() {
  if (viewer.open) viewer.close();
  const id = location.hash.slice(1), p = projects.find(x => x.id === id);
  const pages = { projects: list, profile, press, contact }, key = p ? 'projects' : pages[id] ? id : '';
  p ? project(p) : (pages[id] || home)();
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + key ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  scrollTo(0, (view.dataset.now === undefined || p || pages[id]) ? 0 : homeY);
  view.dataset.now = id;
}
const at = () => Math.round(strip.scrollLeft / strip.clientWidth);
const go = d => strip.children[at() + d]?.scrollIntoView({ inline: 'center', behavior: 'smooth' });
view.addEventListener('click', async e => {
  const b = e.target.closest('button');
  if (b?.dataset.copy) {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = '복사됨'; } catch { b.textContent = '복사 안 됨'; }
    setTimeout(() => b.textContent = '복사', 1500);
  }
  if (b?.dataset.i) {
    strip.innerHTML = open.list.map(([w, h], i) => `<div><img src="${open.src(i + 1)}" width="${w}" height="${h}" alt="${esc(open.alt)} 사진 ${i + 1}" loading="lazy"></div>`).join('');
    viewer.showModal();
    strip.scrollLeft = b.dataset.i * strip.clientWidth;
    count();
  }
});
function count() { $('#count').textContent = `${at() + 1} / ${strip.children.length}`; }
strip.addEventListener('scroll', count);
$('#prev').onclick = () => go(-1);
$('#next').onclick = () => go(1);
$('#close').onclick = () => viewer.close();
viewer.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(d); } });
addEventListener('hashchange', route);
const get = f => fetch(`data/${f}.json`, { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject(f));
Promise.all([get('projects'), get('works'), get('press')]).then(r => { [projects, works, articles] = r; wall = shuffle(projects.filter(p => p.photos.length)); route(); })
  .catch(() => view.innerHTML = '<p class="wrap head">내용을 불러오지 못했습니다. 새로고침해 주세요.</p>');
}
