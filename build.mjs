import { access, cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { categories, incidents } from "./catalog.mjs";
import { contactsFor, emergencyContact } from "./contacts.mjs";
import { icon } from "./icons.mjs";

const siteName = "Emergency Services";
const assets = fileURLToPath(new URL("./assets/", import.meta.url));
const output = fileURLToPath(new URL("./dist/", import.meta.url));
const headersFile = fileURLToPath(new URL("./deploy/_headers", import.meta.url));
const byCategory = new Map(categories.map((category) => [category.id, category]));
const { number } = emergencyContact;
const contactDate = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });
const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = (text) => text.replace(/[&<>"']/g, (char) => entities[char]);
const categoryUrl = (categoryId) => `${categoryId}/index.html`;
const incidentUrl = (incident) => `${incident.category}/${incident.id}/index.html`;

function callButton() {
  return `<a class="call-button" href="tel:${number}">${icon("phone")}Call ${number}</a>`;
}

function contactCitation({ source, authority, checked }) {
  return `<p class="small">Verified <time datetime="${checked}">${contactDate.format(new Date(checked))}</time> &middot; <a href="${escape(source)}">${escape(authority)}</a></p>`;
}

function otherContact(contact) {
  const dial = contact.number.replaceAll(" ", "");
  return `<li>
    <p><a href="tel:${dial}"><strong>${escape(contact.number)}</strong> &mdash; ${escape(contact.title)}</a>
    <br>${escape(contact.scope)}<br>${escape(contact.purpose)}</p>
    ${contactCitation(contact)}
  </li>`;
}

function page(title, root, content, player = false) {
  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${escape(title === siteName ? title : `${title} | ${siteName}`)}</title>
  <link rel="stylesheet" href="${root}assets/site.css">
  ${player ? `<script defer src="${root}assets/player.js"></script>` : ""}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="site-name" href="${root}index.html">${siteName}</a>
      ${callButton()}
    </div>
  </header>
  <main class="shell" id="main" tabindex="-1">
    ${content}
  </main>
  <footer class="site-footer">
    <div class="shell">Review draft. Guidance and demonstrations are pending safety review. In an emergency in India, call <a href="tel:${number}">${number}</a> and follow the dispatcher.</div>
  </footer>
</body>
</html>
`;
}

function symbol(name) {
  return `<span class="symbol">${icon(name)}</span>`;
}

function breadcrumbs(links, current) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>
    ${links.map(([href, label]) => `<li><a href="${href}">${escape(label)}</a></li>`).join("")}
    <li><span aria-current="page">${escape(current)}</span></li>
  </ol></nav>`;
}

function guidesFor(categoryId) {
  return incidents.filter((incident) => incident.category === categoryId || incident.alsoIn?.includes(categoryId));
}

function homePage() {
  return page(siteName, "./", `
    <section class="hero">
      <p class="eyebrow">India &middot; Review draft</p>
      <h1>${siteName}</h1>
      <p>Find an emergency by category. If there is immediate danger in India, call ${number} first.</p>
    </section>
    <section aria-labelledby="categories-heading">
      <h2 class="section-title" id="categories-heading">Choose an emergency category</h2>
      <ul class="category-grid" role="list">
        ${categories.map((category) => `<li><a class="category-tile" href="${categoryUrl(category.id)}">
          ${symbol(category.symbol)}
          <strong>${escape(category.title)}</strong>
          <span>${guidesFor(category.id).length} incident guides</span>
        </a></li>`).join("")}
      </ul>
    </section>
  `);
}

function categoryPage(category) {
  const root = "../";
  const guides = guidesFor(category.id);
  const contacts = contactsFor(category.id);
  return page(category.title, root, `
    ${breadcrumbs([[`${root}index.html`, "All categories"]], category.title)}
    <div class="page-heading">${symbol(category.symbol)}<h1>${escape(category.title)}</h1></div>
    <div class="category-layout">
      <aside class="panel contacts" aria-labelledby="contacts-heading">
        <h2 id="contacts-heading">Emergency contact</h2>
        <p><strong>${escape(emergencyContact.scope)}</strong><br>${escape(emergencyContact.purpose)}</p>
        ${callButton()}
        ${contactCitation(emergencyContact)}
        ${contacts.length ? `<h3>Other verified contacts</h3>
          <ul class="other-contacts" role="list">${contacts.map(otherContact).join("")}</ul>` : ""}
      </aside>
      <section class="guide-list" aria-labelledby="guides-heading">
        <h2 id="guides-heading">Incidents</h2>
        <ul role="list">
          ${guides.map((guide) => `<li><a class="incident-link" href="${root}${incidentUrl(guide)}">
            ${symbol(guide.symbol)}<strong>${escape(guide.title)}</strong><span class="arrow" aria-hidden="true">&rarr;</span>
          </a></li>`).join("")}
        </ul>
      </section>
    </div>
  `);
}

function stepCard(step, index, root) {
  const media = `${root}assets/demos/${step.id}`;
  const title = escape(step.title);
  return `<li class="step panel${step.demo ? " step-with-demo" : ""}">
    <div class="step-text">
      <span class="step-number" aria-hidden="true">${index + 1}</span>
      <h3>${title}</h3>
      ${step.action ? `<p>${escape(step.action)}</p>` : ""}
      ${step.self ? `<p><strong>If it happens to you:</strong> ${escape(step.self)}</p>` : ""}
      ${step.helping ? `<p><strong>If you are helping someone:</strong> ${escape(step.helping)}</p>` : ""}
      ${step.precaution ? `<p><strong>Precaution:</strong> ${escape(step.precaution)}</p>` : ""}
    </div>
    ${step.demo ? `<div class="step-media">
      <picture>
        <source media="(prefers-reduced-motion: no-preference)" srcset="${media}.webp">
        <img src="${media}.png" width="480" height="270" loading="lazy" decoding="async" alt="${escape(step.demo.alt)}">
      </picture>
      <button class="demo-button" type="button" aria-controls="demo-${step.id}" aria-expanded="false">Play demo<span class="sr-only">: ${title}</span></button>
      <div class="demo" id="demo-${step.id}" hidden>
        <video controls playsinline preload="none" width="480" height="270" data-src="${media}.webm" data-captions="${media}.vtt" aria-label="Demo: ${title}"></video>
        <p class="demo-status small" role="status"></p>
      </div>` : ""}
      <noscript><p class="small">Video playback requires JavaScript. The written step and diagram are available.</p></noscript>
    </div>
  </li>`;
}

function incidentPage(incident) {
  const root = "../../";
  const parent = byCategory.get(incident.category);
  return page(incident.title, root, `
    ${breadcrumbs([
      [`${root}index.html`, "All categories"],
      [`${root}${categoryUrl(parent.id)}`, parent.title],
    ], incident.title)}
    <div class="page-heading">${symbol(incident.symbol)}<h1>${escape(incident.title)}</h1></div>
    <p class="summary">${escape(incident.summary)}</p>
    <p class="notice"><strong>Precaution:</strong> ${escape(incident.notice)}</p>
    <section aria-labelledby="steps-heading">
      <h2 id="steps-heading">What to do</h2>
      ${incident.steps.some((step) => !step.demo) ? '<p class="small">Demonstrations for these written steps are not yet available in this draft.</p>' : ""}
      <ol class="steps" role="list">
        ${incident.steps.map((step, index) => stepCard(step, index, root)).join("")}
      </ol>
    </section>
    <section class="sources" aria-labelledby="sources-heading">
      <h2 id="sources-heading">Guidance sources</h2>
      <ul>${incident.sources.map(([label, url]) => `<li><a href="${escape(url)}">${escape(label)}</a></li>`).join("")}</ul>
    </section>
  `, incident.steps.some((step) => step.demo));
}

// Netlify serves this for unknown URLs at any depth, so its links must be root-absolute.
function notFoundPage() {
  return page("Page not found", "/", `
    <h1>Page not found</h1>
    <p class="summary">This page is not part of the emergency guide. If someone is in immediate danger in India, call <a href="tel:${number}">${number}</a>.</p>
    <p><a href="/index.html">Browse all emergency categories</a></p>
  `);
}

export async function buildSite(directory = output) {
  const pages = [
    ["index.html", homePage()],
    ["404.html", notFoundPage()],
    ...categories.map((category) => [categoryUrl(category.id), categoryPage(category)]),
    ...incidents.map((incident) => [incidentUrl(incident), incidentPage(incident)]),
  ];

  const paths = new Set();
  for (const [file] of pages) {
    if (paths.has(file)) {
      throw new Error(`Duplicate page route: ${file}`);
    }
    paths.add(file);
  }

  const demoSteps = incidents.flatMap(({ steps }) => steps.filter(({ demo }) => demo));
  await Promise.all(demoSteps.flatMap(({ id }) =>
    ["png", "webp", "webm"].map((extension) => access(join(assets, "demos", `${id}.${extension}`)))));

  await mkdir(directory, { recursive: true });
  await cp(assets, join(directory, "assets"), { recursive: true });
  await cp(headersFile, join(directory, "_headers"));
  await Promise.all(pages.map(async ([file, content]) => {
    const target = join(directory, ...file.split("/"));
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, content, "utf8");
  }));
  await Promise.all(demoSteps.map(({ id, demo }) => {
    const seconds = String(demo.seconds ?? 4).padStart(2, "0");
    return writeFile(join(directory, "assets", "demos", `${id}.vtt`),
      `WEBVTT\n\n00:00:00.000 --> 00:00:${seconds}.000\n${demo.caption}\n`, "utf8");
  }));
  return pages.length;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  await rm(output, { recursive: true, force: true });
  console.log(`Built ${await buildSite()} pages in dist.`);
}
