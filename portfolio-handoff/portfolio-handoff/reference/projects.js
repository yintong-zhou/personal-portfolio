// Projects archive: filter + show more. Vanilla JS, no dependencies.
// To add a project, append to PROJECTS. Replace the [Project name] placeholders.
const CH = ['第一章','第二章','第三章','第四章','第五章','第六章','第七章','第八章','第九章','第十章','第十一章','第十二章'];
const PROJECTS = [
  ['[Project name]','Web',['TypeScript','React','PostgreSQL']],
  ['[Project name]','Backend',['Go','gRPC','Kubernetes']],
  ['[Project name]','Backend',['Python','FastAPI','Redis']],
  ['[Project name]','Web',['Rust','WebAssembly','WebGL']],
  ['[Project name]','Tools',['Node.js','CLI','GitHub Actions']],
  ['[Project name]','Web',['Next.js','Tailwind CSS','Postgres']],
  ['[Project name]','Tools',['Python','Docker','Terraform']],
  ['[Project name]','Backend',['Go','PostgreSQL','Redis']],
  ['[Project name]','Web',['React','D3','TypeScript']],
].map((b, i) => ({ ch: CH[i], title: b[0], cat: b[1], tags: b[2] }));
const CATS = ['All', 'Web', 'Backend', 'Tools'];
const PAGE_SIZE = 6;
let cat = 'All', showAll = false;
const $ = (id) => document.getElementById(id);
const cardHtml = (p) => {
  const tags = p.tags.map((t) => `<span class="chip" style="min-height:28px;font-size:11px;padding:0 10px">${t}</span>`).join('');
  return `<a class="cc" href="#contact">
<div class="ccs" aria-hidden="true"><div class="lattice" style="position:absolute;inset:0;opacity:.16"></div><div class="bob" style="position:absolute;right:24px;top:22px;width:56px;height:56px;border-radius:50%;background:rgba(95,211,176,.7);border:2px solid #09090B"></div><span class="zh" lang="zh-Hans" style="position:absolute;left:16px;bottom:12px;font-size:30px;line-height:1">${p.ch}</span></div>
<div style="display:flex;flex-direction:column;gap:14px;padding:24px;flex-grow:1">
<div style="display:flex;justify-content:space-between;align-items:center"><span class="mono" style="font-size:12px;color:var(--accent);font-weight:500">${p.cat}</span><span class="ra" aria-hidden="true"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
<h3 style="font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.1">${p.title}</h3>
<p style="font-size:15px;line-height:1.6;color:var(--muted-foreground)">[One line: what it does and the result.]</p>
<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:auto">
${tags}
</div></div>
</a>`;
};
function render() {
  const filtered = PROJECTS.filter((p) => cat === 'All' || p.cat === cat);
  const shown = showAll ? filtered : filtered.slice(0, PAGE_SIZE);
  const hidden = filtered.length - PAGE_SIZE;
  $('count').textContent = filtered.length + ' projects';
  $('filters').innerHTML = CATS.map((c) => {
    const n = PROJECTS.filter((p) => c === 'All' || p.cat === c).length;
    return `<button type="button" class="fchip${c === cat ? ' on' : ''}" aria-pressed="${c === cat}" data-cat="${c}">${c} <span class="mono" style="font-size:12px;font-weight:500">${n}</span></button>`;
  }).join('');
  $('grid').innerHTML = shown.map(cardHtml).join('');
  $('more-wrap').style.display = hidden > 0 ? 'flex' : 'none';
  $('more').textContent = showAll ? 'Show less' : 'Show ' + hidden + ' more';
}
$('filters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]');
  if (b) { cat = b.dataset.cat; showAll = false; render(); }
});
$('more').addEventListener('click', () => { showAll = !showAll; render(); });
render();
