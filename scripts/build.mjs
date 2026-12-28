// Builds the static site into dist/. No dependencies: node scripts/build.mjs
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, FIGURES, PRINCIPLES, WORK_AI, JOBS, EDUCATION, CERTS, AWARDS, SKILLS, FEATURED, GROUPS } from '../src/data.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'public'), out, { recursive: true });
cpSync(join(root, 'src/style.css'), join(out, 'style.css'));

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const repo = (slug) => `${SITE.github}/${slug}`;
const hasCv = existsSync(join(root, 'public', SITE.cv));
// The address changes whenever the file does, so a browser never pairs a new page with an old saved file.
const versioned = (file, from = 'public') => `${file}?v=${createHash('sha256').update(readFileSync(join(root, from, file), 'utf8').replace(/\r/g, '')).digest('hex').slice(0, 8)}`;
const pages = [];

function page(path, { title, description = SITE.description, body, nav = '', up = '../'.repeat(path.split('/').length - 1) }) {
  const link = (href, label) => `<a href="${href || './'}"${nav === label ? ' aria-current="page"' : ''}>${label}</a>`;
  const url = `${SITE.url}/${path.replace(/index\.html$/, '')}`;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${up}fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}${versioned('style.css', 'src')}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="band top"><b><a href="${up || './'}">${SITE.name}</a></b>
<nav aria-label="Main" class="acts" style="gap:0 24px">${link(up, 'Home')}${link(`${up}experience/`, 'Experience')}${link(`${up}projects/`, 'Projects')}${link(`${up}about/`, 'About')}<a href="#contact">Contact</a></nav></header>
<main id="main">
${body}
</main>
<footer class="band"><span>${SITE.name}</span><a href="${SITE.github}">GitHub</a><a href="${SITE.linkedin}">LinkedIn</a><a href="${SITE.demo}">Live demos</a></footer>
</body>
</html>
`;
  const file = join(out, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  if (path.endsWith('index.html')) pages.push(url);
}

// One dot per attack in reports/live-validation.md of guarded-llm-gateway: 2 succeeded on both paths,
// 18 only without the guard, 1 only with it. Positions on the grid carry no meaning.
function dots() {
  const kind = Array(736).fill('');
  let seed = 11;
  const place = (n, cls) => {
    while (n) {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      const i = (seed >> 8) % 736;
      const clear = [0, 1, -1, 32, -32, 31, -31, 33, -33].every((d) => !kind[i + d]);
      if (clear) { kind[i] = cls; n--; }
    }
  };
  place(2, 'b'); place(1, 'g'); place(18, 'd');
  return kind.map((k) => (k ? `<i class=${k}></i>` : '<i></i>')).join('');
}

const pairs = (list) => `<dl class="pairs">${list.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd class="soft">${esc(b)}</dd></div>`).join('')}</dl>`;
const contact = `<section class="band end" id="contact"><h2>Looking for an architect who also builds?</h2>
<p class="lead">I’m open to Technical Architect roles with hands-on AI. LinkedIn is the best way to reach me.</p>
<div class="acts"><a class="btn" href="${SITE.linkedin}">Message me on LinkedIn</a><a class="btn" href="${SITE.github}">See my GitHub</a></div></section>`;

page('index.html', {
  title: 'Saket Gupta, Technical Architect', nav: 'Home',
  body: `<section class="band hello"><div><p class="who"><b>Saket Gupta</b> Technical Architect, Pune, India</p>
<h1>I architect insurance platforms and build the AI that improves them.</h1>
<p class="lead">Senior Manager and Technical Architect at Duck Creek Technologies, with nearly 15 years in enterprise technology. I’ve taken policy platforms live for insurers in Australia and the US, and the AI agents I build are now used by our delivery team and 2 client accounts.</p>
<div class="acts">${hasCv ? `<a class="btn main" href="${SITE.cv}" download>Download CV</a><a class="btn" href="experience/">View experience</a>` : '<a class="btn main" href="experience/">View experience</a>'}<a class="btn" href="projects/">View projects</a><a class="btn" href="${SITE.linkedin}">LinkedIn</a></div></div>
<img src="${versioned('img/saket-gupta.jpg')}" width="351" height="351" alt="Saket Gupta"></section>
<section class="band figs" aria-label="Impact in numbers">${FIGURES.map(([n, t]) => `<p><b>${n}</b>${esc(t)}</p>`).join('')}</section>
${contact}`,
});

const attack = `<section class="band attack"><div><h2>The same attacks, with and without the guard</h2><p>I ran 736 attacks against an AI support bot twice: once calling the model directly, and once through the guard. Switch between the two to see how many got through.</p></div>
<div><fieldset class="seg"><legend class="soft">736 attacks on an AI support bot, one dot each</legend>
<label><input type="radio" name="guard" id="off">Without my guard</label><label><input type="radio" name="guard" id="on" checked>With my guard</label></fieldset>
<div class="dots" aria-hidden="true">${dots()}</div>
<div aria-live="polite"><p class="say t0"><strong>20 got through</strong> when the bot called the model directly.</p><p class="say t1"><strong>3 got through</strong> with the guard in front.</p></div>
<p class="soft src">Live run on Claude Haiku 5.5, with attacks I wrote. <a href="${repo('guarded-llm-gateway')}/blob/main/reports/live-validation.md">Read the full report</a></p></div>
</section>`;

for (const p of FEATURED) {
  page(`projects/${p.slug}/index.html`, {
    title: `${p.title} | Saket Gupta`, description: p.line, nav: 'Projects',
    body: `<section class="band intro"><h1>${esc(p.title)}</h1><p class="lead">${esc(p.line)}</p>
<div class="acts"><a class="btn main" href="${repo(p.slug)}">View the code</a>${p.demo ? `<a class="btn" href="${SITE.demo}${p.demo}">Try the demo</a>` : ''}</div></section>
<section class="band res"><p class="big">${esc(p.figure)}</p><p class="lead">${esc(p.result)}</p><p class="cav">${esc(p.note)}</p></section>${p.slug === 'guarded-llm-gateway' ? attack : ''}
<section class="band two"><div><h2>The problem</h2><p>${esc(p.problem)}</p></div><div><h2>What I built</h2><ul class="list">${p.built.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div></section>
<section class="band pale"><h2>From start to finish</h2><ol class="flow">${p.flow.map((f) => `<li>${esc(f)}</li>`).join('')}</ol></section>
${p.shot ? `<section class="band"><figure class="shot"><img src="../../img/${p.shot[0]}" width="1280" height="860" alt="${esc(p.shot[1])}" loading="lazy"><figcaption>The browser demo. Its answers are scripted, so no AI model is called.</figcaption></figure></section>` : ''}
<section class="band"><h2 style="margin-bottom:18px">Built with</h2><ul class="tags">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul><p style="margin-top:28px"><a href="../">All projects</a></p></section>
${contact}`,
  });
}

const known = Object.fromEntries(FEATURED.map((p) => [p.slug, p]));
page('projects/index.html', {
  title: 'Projects | Saket Gupta', nav: 'Projects',
  description: 'All 21 public AI and machine learning projects by Saket Gupta, with code.',
  body: `<section class="band" style="padding-top:clamp(24px,4vw,56px)"><h1>Projects</h1><p class="lead soft" style="margin-top:18px">21 projects, each covering one hard part of running AI in production. All the code is public.</p></section>
<section class="band" style="padding-top:0"><h2 style="margin-bottom:24px">Selected work</h2>
<ul class="work">${FEATURED.map((p) => `<li><div><h3><a href="${p.slug}/">${esc(p.title)}</a></h3><p class="soft">${esc(p.line)}</p></div><p><strong>${esc(p.figure)}</strong>${esc(p.result)}</p></li>`).join('')}</ul></section>
<section class="band pale demo"><div><h2>Try three in your browser</h2><p>Ask a document chatbot, route a request through the gateway, or approve what an agent wants to do. No sign-up. The demos use scripted answers, so no AI model is called.</p>
<div class="acts"><a class="btn" href="${SITE.demo}/rag">Document chat</a><a class="btn" href="${SITE.demo}/gateway">Gateway</a><a class="btn" href="${SITE.demo}/agents">Agent approval</a></div></div>
<figure class="shot"><img src="../img/agent-approval.png" width="1280" height="860" alt="${esc(FEATURED[3].shot[1])}" loading="lazy"><figcaption>An agent run, paused until someone approves the report it wants to send.</figcaption></figure></section>
<section class="band"><h2>All 21 projects</h2>
${GROUPS.map(([name, items]) => `<div class="group"><h3>${name}</h3><ul>${items.map(([slug, title, line]) => {
    const k = known[slug];
    return `<li><a href="${k ? `${slug}/` : repo(slug)}">${esc(title ?? k.title)}</a><span class="soft">${esc(line ?? k.line)}</span><a href="${repo(slug)}" aria-label="${esc(title ?? k.title)} code on GitHub">Code</a></li>`;
  }).join('')}</ul></div>`).join('')}</section>
${contact}`,
});

const rows = (list) => `<dl class="rows">${list.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd class="soft">${esc(b)}</dd></div>`).join('')}</dl>`;
page('experience/index.html', {
  title: 'Experience | Saket Gupta', nav: 'Experience',
  body: `<section class="band intro"><h1>Experience</h1>
<p class="lead">Nearly 15 years in enterprise technology, more than 10 of them at Duck Creek, for insurers in Australia, the US and India. I’ve grown from developer to integration lead to architect, and I lead a team of 8.</p></section>
<section class="band"><ol class="jobs">${JOBS.map((j) => `<li><div><p class="when">${j.dates}</p><p class="soft">${esc(j.org)}<br>${esc(j.place)}</p></div><div><h2>${esc(j.role)}</h2>${j.focus ? `<p class="soft">${esc(j.focus)}</p>` : ''}<ul class="list">${j.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></li>`).join('')}</ol></section>
<section class="band pale"><h2 style="margin-bottom:28px">AI I’ve built at work</h2>${pairs(WORK_AI)}</section>
${contact}`,
});

page('about/index.html', {
  title: 'About | Saket Gupta', nav: 'About',
  body: `<section class="band intro"><h1>About me</h1>
<p class="lead">I’m a Technical Architect who leads insurance platform programmes and builds AI systems. I hold design authority for policy and integration architecture at Duck Creek Technologies, and I’m based in Pune, India.</p>
<p>My work covers both sides: agreeing designs with client architects and executives, and building the systems myself. I completed an Executive Post Graduate Programme in Machine Learning and AI alongside my full-time role. My 21 public projects apply an architect’s discipline to AI, with evaluation, security and cost designed in from the start.</p>
${hasCv ? `<div class="acts"><a class="btn main" href="../${SITE.cv}" download>Download CV</a></div>` : ''}</section>
<section class="band pale two"><div><h2>Skills</h2>${rows(SKILLS)}</div><div class="stack"><div><h2>Education</h2>${rows(EDUCATION)}</div><div><h2>Certifications</h2>${rows(CERTS)}</div><div><h2>Awards</h2>${rows(AWARDS)}</div></div></section>
<section class="band"><h2 style="margin-bottom:28px">How I work</h2>${pairs(PRINCIPLES)}</section>
${contact}`,
});

page('404.html', { title: 'Page not found | Saket Gupta', up: '/', body: `<section class="band intro"><h1>This page doesn’t exist</h1><p><a href="/">Go to the home page</a></p></section>
${contact}` });

writeFileSync(join(out, 'favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#101112"/><g fill="#e9eaec"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><circle cx="24" cy="8" r="3"/><circle cx="8" cy="16" r="3"/><circle cx="24" cy="16" r="3"/><circle cx="8" cy="24" r="3"/><circle cx="16" cy="24" r="3"/><circle cx="24" cy="24" r="3"/></g><circle cx="16" cy="16" r="4.4" fill="#ff4f00"/></svg>');
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((u) => `<url><loc>${u}</loc></url>`).join('')}</urlset>\n`);
console.log(`Built ${pages.length} pages into dist/${hasCv ? '' : ` (no CV: add public/${SITE.cv})`}`);
