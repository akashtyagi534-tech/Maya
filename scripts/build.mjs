#!/usr/bin/env node
// Generates the static licence pages and README from data/notices.json + licenses/*.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(ROOT, 'data/notices.json'), 'utf8'));
const licences = data.licences;

const esc = (s) => String(s)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

const totalComponents = licences.reduce((n, l) => n + l.components.length, 0);
const licenceIds = new Set(licences.map((l) => l.id));

function readNotice(rel) {
  return readFileSync(join(ROOT, rel), 'utf8');
}

function head(title, prefix = '') {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="Maya ${esc(data.version)} — open-source licence notices, separated by licence type: ${licences.map((l) => l.spdx).join(', ')}.">
<link rel="stylesheet" href="${prefix}assets/site.css">
</head>
<body>
<div class="wrap">`;
}

function topbar(prefix = '') {
  return `<div class="topbar">
  <a class="brand" href="${prefix}index.html"><span class="badge-icon">M</span> Maya · Licences</a>
  <span class="spacer"></span>
  <span class="pill mono">v${esc(data.version)}</span>
</div>`;
}

function footer(prefix = '') {
  return `<footer>
  <span>Maya ${esc(data.version)} — licences of the included components.</span>
  <span>Generated ${esc(data.generated)} · <a href="${prefix}data/notices.json">notices.json</a></span>
</footer>
</div>
</body>
</html>
`;
}

function licenceCard(l, prefix = '') {
  return `<a class="card card-link" href="${prefix}${l.id}/index.html">
  <div class="eyebrow">${esc(l.spdx)}</div>
  <h3>${esc(l.name)}</h3>
  <p>${esc(l.short)}</p>
  <div class="meta">
    <span class="pill accent mono">${l.components.length} component${l.components.length === 1 ? '' : 's'}</span>
  </div>
  <span class="card-arrow">View licence &amp; components →</span>
</a>`;
}

function indexPage() {
  return `${head(`Maya ${data.version} — Licence Notices`)}
${topbar()}
<section class="hero">
  <h1>Open-source licences,<br>separated by type.</h1>
  <p>Maya ${esc(data.version)} includes components under ${licences.length} licence families. Each licence has its own page with the canonical licence text, a plain summary, and the components that use it — with their copyright notices and source links.</p>
  <div class="pills">
    <span class="pill accent mono">${totalComponents} components</span>
    <span class="pill mono">${licences.length} licences</span>
    <span class="pill">Maya ${esc(data.version)}</span>
  </div>
</section>

<h2>Licences <span class="hint">har licence ka apna page</span></h2>
<div class="grid">
${licences.map((l) => licenceCard(l, '')).join('\n')}
</div>

<h2>Repository layout</h2>
<div class="card">
  <p>Every page is generated from <a href="data/notices.json">data/notices.json</a> and the raw notice files in <a href="licenses/">licenses/</a>. Run <span class="pill mono">node scripts/build.mjs</span> after editing the data.</p>
  <pre class="licence-text short" style="margin-top:12px">licenses/&lt;licence&gt;/*.txt   raw upstream licence / notice texts
data/notices.json          structured component map
scripts/build.mjs          static page generator
&lt;licence&gt;/index.html        one page per licence</pre>
</div>
${footer()}`;
}

function summaryCol(title, items, cls) {
  return `<div class="card">
  <div class="label ${cls}">${esc(title)}</div>
  <ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
</div>`;
}

function componentCard(c, prefix) {
  const files = c.notices.map((rel) => {
    const href = `${prefix}${rel}`;
    return `<a href="${esc(href)}">${esc(rel.replace(/^licenses\//, ''))}</a>`;
  }).join('');
  const links = c.links.map((l) => `<a href="${esc(l.url)}" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join('');
  const mixed = (c.mixed || []).map((m) => {
    const target = licenceIds.has(m.id) ? `${prefix}${m.id}/index.html` : null;
    return target
      ? `<a href="${target}">${esc(m.label)} →</a>`
      : `<span class="pill">${esc(m.label)}</span>`;
  }).join('');
  return `<article class="component">
  <div class="component-head">
    <h3>${esc(c.name)}</h3>
  </div>
  <p>${esc(c.use)}</p>
  <span class="copyright">${esc(c.copyright)}</span>
  ${links ? `<div class="links">${links}</div>` : ''}
  ${mixed ? `<div class="mixed">${mixed}</div>` : ''}
  ${files ? `<div class="files">${files}</div>` : ''}
</article>`;
}

function licencePage(l) {
  const canonical = readNotice(l.canonical);
  const isLong = canonical.split('\n').length > 40;
  const others = licences.filter((o) => o.id !== l.id);
  return `${head(`${l.name} (${l.spdx}) — Maya ${data.version}`, '../')}
${topbar('../')}
<div class="crumb"><a href="../index.html">All licences</a> / ${esc(l.spdx)}</div>
<section class="hero">
  <div class="pills" style="margin:0 0 12px">
    <span class="pill accent mono">${esc(l.spdx)}</span>
    <span class="pill mono">${l.components.length} component${l.components.length === 1 ? '' : 's'}</span>
  </div>
  <h1>${esc(l.name)}</h1>
  <p>${esc(l.short)}</p>
</section>

<div class="summary-grid">
  ${summaryCol('Permissions', l.summary.permissions, 'tag-ok')}
  ${summaryCol('Conditions', l.summary.conditions, 'tag-warn')}
  ${summaryCol('Limitations', l.summary.limitations, 'tag-danger')}
</div>

<h2>Licence text <span class="hint">${esc(l.canonical.replace(/^licenses\//, ''))}</span></h2>
<pre class="licence-text${isLong ? '' : ' short'}" id="licence-text">${esc(canonical)}</pre>
<p style="font-size:0.78rem;margin-top:8px"><a href="../${esc(l.canonical)}">Open raw text ↗</a></p>

<h2>Components under ${esc(l.spdx)} <span class="hint">${l.components.length}</span></h2>
${l.components.map((c) => componentCard(c, '../')).join('\n')}

<h2>Other licences</h2>
<div class="grid">
${others.map((o) => licenceCard(o, '../')).join('\n')}
</div>
${footer('../')}`;
}

function readme() {
  const rows = licences.map((l) => `| [${l.name}](${l.id}/index.html) | \`${l.spdx}\` | ${l.components.length} | ${l.components.map((c) => c.name).join('; ')} |`);
  return `# Maya — Licence Notices

Open-source licence notices for the components included with **Maya ${data.version}**, separated by licence type. Every licence has its own page (static HTML, no build step needed to view).

Live site: https://akashtyagi534-tech.github.io/Maya/

## Licence pages

| Licence | SPDX | Components | Included for |
|---|---|---|---|
${rows.join('\n')}

## Structure

- \`index.html\` — landing page with all licence types
- \`<licence>/index.html\` — canonical licence text + components + copyright notices
- \`licenses/<licence>/\` — raw upstream licence and third-party notice files
- \`data/notices.json\` — structured source of truth
- \`scripts/build.mjs\` — regenerates all HTML + README (\`node scripts/build.mjs\`)

## Notes

- Licence files are reproduced verbatim from the published upstream notices.
- Source-code licences and model-weight licences are listed separately. Some components (Pocket TTS, Indus Pocket TTS, SentencePiece, WebRTC AEC3) carry more than one licence — cross-links point to the matching page.
- \`CC-BY-4.0\`, \`OFL-1.1\`, \`Apache-2.0\`, \`MIT\`, \`ISC\` and \`BSD-3-Clause\` texts belong to their respective authors.

_Generated ${data.generated}_
`;
}

writeFileSync(join(ROOT, 'index.html'), indexPage());
for (const l of licences) {
  mkdirSync(join(ROOT, l.id), { recursive: true });
  writeFileSync(join(ROOT, l.id, 'index.html'), licencePage(l));
}
writeFileSync(join(ROOT, 'README.md'), readme());
writeFileSync(join(ROOT, '.nojekyll'), '');
console.log(`Built ${licences.length + 1} HTML pages for ${licences.length} licences / ${totalComponents} components.`);
