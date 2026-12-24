import { site } from './content.js';

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const each = (list, fn) => list.map(fn).join('');

export const sections = ['home', 'focus', 'experience', 'work', 'skills', 'about', 'contact'];

export function render(t, lang, root) {
  const ext = 'target="_blank" rel="noopener"';
  const on = (l) => (lang === l ? 'aria-current="true"' : '');
  const item = (x) => `<h3>${esc(x.name)}</h3><p>${esc(x.text)}</p>`;

  return `
<a class="skip" href="#focus">${esc(t.skip)}</a>
<header class="top">
  <a class="mark" href="#home">Erdem Aksoy</a>
  <button class="whip" type="button" aria-pressed="false" hidden>
    <svg viewBox="0 0 32 32" aria-hidden="true"><path class="grip" d="M4 28 12 20"/><path d="M12 20C20 12 29 13 28 20c-1 6-11 5-10-1 1-7 8-12 9-15"/></svg>
    <span>${esc(t.robot.whip)}</span>
  </button>
  <div class="lang" role="group" aria-label="${esc(t.langLabel)}">
    <a href="${root}" hreflang="tr" lang="tr" data-set="tr" ${on('tr')}>TR</a>
    <a href="${root}en/" hreflang="en" lang="en" data-set="en" ${on('en')}>EN</a>
  </div>
</header>
<main>

<section id="home">
  <h1>Erdem<br>Aksoy</h1>
  <div class="intro">
    <p class="role">${esc(t.hero.role)}</p>
    <p>${esc(t.hero.lead)}</p>
    <p class="links">
      <a href="#focus">${esc(t.hero.primary)}</a>
      ${site.cv ? `<a data-cv href="${root}${site.cv}" download>${esc(t.hero.cv)}</a>` : ""}
    </p>
  </div>
</section>

<section id="focus">
  <h2>${esc(t.focus.title)}</h2>
  ${each(t.focus.main, (x) => `<article class="big" data-code="${x.code}">${item(x)}</article>`)}
  <div class="more">${each(t.focus.more, (x) => `<article data-code="${x.code}">${item(x)}</article>`)}</div>
</section>

<section id="experience" class="split">
  <h2>${esc(t.experience.title)}</h2>
  <ol data-box>
    ${each(t.experience.jobs, (j) => `
    <li data-code="${j.code}">
      <h3>${esc(j.role)}</h3>
      <p class="meta">${esc(j.company)}<br>${esc(j.dates)}</p>
      <p>${esc(j.text)}</p>
    </li>`)}
  </ol>
</section>

<section id="work" class="split">
  <h2>${esc(t.work.title)}</h2>
  <ul data-box>${each(t.work.items, (x) => `<li data-code="${x.code}">${item(x)}</li>`)}</ul>
</section>

<section id="skills" class="split">
  <h2>${esc(t.skills.title)}</h2>
  <div data-box>
    <ul class="list">${each(t.skills.list, (x) => `<li>${esc(x)}</li>`)}</ul>
    <dl>${each(t.skills.tools, ([k, v, code]) => `<div data-code="${code}"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)}</dl>
  </div>
</section>

<section id="about">
  <img src="${root}erdem-aksoy.webp" width="675" height="900" alt="${esc(t.about.photoAlt)}" loading="lazy" decoding="async">
  <div>
    <h2>${esc(t.about.title)}</h2>
    ${each(t.about.text, (p) => `<p>${esc(p)}</p>`)}
    <h3>${esc(t.about.eduTitle)}</h3>
    <ul>${each(t.about.edu, (e) => `
      <li><b>${esc(e.degree)}</b><br>${esc(e.school)}<br>${esc(e.dates)}, ${esc(t.about.gpaLabel)} ${esc(e.gpa)}</li>`)}</ul>
    <h3>${esc(t.about.langTitle)}</h3>
    <p>${esc(t.about.langs)}</p>
  </div>
</section>

<section id="contact">
  <h2>${esc(t.contact.title)}</h2>
  <p>${esc(t.contact.text)}</p>
  <a class="mailto" href="mailto:${site.email}">${site.email.replace('@', '<wbr>@')}</a>
  <p class="links">
    <button type="button" data-copy="${site.email}" data-done="${esc(t.contact.copied)}">${esc(t.contact.copy)}</button>
    <a href="${site.linkedin}" ${ext}>LinkedIn</a>
    <a href="${site.github}" ${ext}>GitHub</a>
    ${site.cv ? `<a data-cv href="${root}${site.cv}" download>${esc(t.contact.cv)}</a>` : ""}
  </p>
</section>
</main>

<nav class="rail" aria-label="${esc(t.railLabel)}">
  <div class="line"><i class="fill"></i></div>
  <ul>${each(sections, (s) => `<li><a href="#${s}" data-stop="${s}"><span>${esc(t.nav[s])}</span></a></li>`)}</ul>
</nav>`;
}

export function renderHead(t, lang, s) {
  const path = lang === 'en' ? '/en/' : '/';
  const tags = [
    `<title>${esc(t.title)}</title>`,
    `<meta name="description" content="${esc(t.description)}">`,
    `<meta name="theme-color" content="#120e0b">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${esc(t.title)}">`,
    `<meta property="og:description" content="${esc(t.description)}">`,
    `<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'tr_TR'}">`,
  ];
  if (s.url) {
    tags.push(
      `<link rel="canonical" href="${s.url}${path}">`,
      `<link rel="alternate" hreflang="tr" href="${s.url}/">`,
      `<link rel="alternate" hreflang="en" href="${s.url}/en/">`,
      `<meta property="og:url" content="${s.url}${path}">`,
      `<meta property="og:image" content="${s.url}/og.jpg">`,
      `<meta name="twitter:card" content="summary_large_image">`,
    );
  }
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Erdem Aksoy',
    jobTitle: lang === 'en' ? 'Software Engineer' : 'Yazılım Mühendisi',
    email: `mailto:${s.email}`,
    sameAs: [s.linkedin, s.github],
    ...(s.url && { url: s.url }),
  };
  tags.push(`<script type="application/ld+json">${JSON.stringify(person)}</script>`);
  return tags.join('\n    ');
}
