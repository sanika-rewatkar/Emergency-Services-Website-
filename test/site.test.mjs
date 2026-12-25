import assert from "node:assert/strict";
import { access, mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { after, before, test } from "node:test";
import { buildSite } from "../build.mjs";

let directory;

before(async () => {
  directory = await mkdtemp(join(tmpdir(), "emergency-services-test-"));
  await buildSite(directory);
});

after(async () => {
  if (directory) {
    await rm(directory, { recursive: true, force: true });
  }
});

const read = (file) => readFile(join(directory, file), "utf8");

test("the home page opens 16 populated categories that link to all 145 incident routes", async () => {
  const home = await read("index.html");
  const tiles = Array.from(home.matchAll(/class="category-tile" href="([^"]+)"/g), ([, href]) => href);
  assert.equal(new Set(tiles).size, 16);
  assert.equal(tiles.length, 16);

  const guides = new Set();
  for (const href of tiles) {
    const category = await read(href);
    assert.match(category, /aria-labelledby="guides-heading"/);
    assert.match(category, /class="panel contacts"/);
    assert.match(category, /href="tel:112"/);
    assert.match(category, /<time datetime="\d{4}-\d{2}-\d{2}">/);
    const links = Array.from(category.matchAll(/class="incident-link" href="([^"]+)"/g), ([, link]) => link);
    assert.ok(links.length > 0, `No guides linked from ${href}`);
    for (const link of links) {
      guides.add(new URL(link, pathToFileURL(join(directory, href))).href);
    }
  }
  assert.equal(guides.size, 145);
});

test("additional contacts are dialable and display their actual service coverage", async () => {
  const threats = await read(join("assault-and-threats", "index.html"));
  assert.match(threats, /href="tel:181"[\s\S]+?<br>India, except West Bengal/);
  const poisoning = await read(join("poisoning-and-hazardous-materials", "index.html"));
  assert.match(poisoning, /href="tel:1800116117"><strong>1800 116 117<\/strong>/);
  assert.match(poisoning, /poisoning advice, not an ambulance service/);
  const pregnancy = await read(join("pregnancy-childbirth-newborns", "index.html"));
  assert.match(pregnancy, /href="tel:102"[\s\S]+?<br>Delhi only/);
  const rescue = await read(join("search-rescue-and-entrapment", "index.html"));
  assert.doesNotMatch(rescue, /href="tel:(181|102|1800116117)"/);
});

test("the hazardous-materials link opens the canonical assault guide for acid attack", async () => {
  const assault = await read(join("assault-and-threats", "index.html"));
  const hazards = await read(join("poisoning-and-hazardous-materials", "index.html"));
  const href = /href="([^"]+\/acid-attack\/index\.html)"/;
  assert.ok(assault.match(href));
  assert.equal(hazards.match(href)?.[1], assault.match(href)[1]);
  const incident = await read(join("assault-and-threats", "acid-attack", "index.html"));
  assert.match(incident, /<h1>Acid attack<\/h1>/);
  assert.match(incident, /href="\.\.\/\.\.\/assault-and-threats\/index\.html"/);
});

test("each of the 293 written steps has its own deferred demo, captions, and still diagram", async () => {
  const files = await readdir(directory, { recursive: true });
  const pages = files.filter((file) => file.endsWith(".html"));
  assert.equal(pages.length, 163);
  const demoIds = new Set();
  for (const file of pages) {
    const html = await read(file);
    const base = pathToFileURL(join(directory, file));
    for (const [, target] of html.matchAll(/(?:href|src|srcset|data-captions)="([^"]+)"/g)) {
      if (!/^(?:#|tel:|https:)/.test(target)) {
        await access(target.startsWith("/") ? join(directory, ...target.split("/")) : new URL(target, base));
      }
    }
    for (const [, id] of html.matchAll(/aria-controls="(demo-[^"]+)" aria-expanded="false"/g)) {
      assert.ok(!demoIds.has(id), `Repeated demo: ${id}`);
      demoIds.add(id);
      assert.match(html, new RegExp(`<div class="demo" id="${id}" hidden>`));
    }
    const videos = Array.from(html.matchAll(/<video\b[^>]+>/g), ([tag]) => tag);
    if (file.split(/[\\/]/).length === 3) {
      assert.match(html, /class="summary">[^<]+/);
      assert.match(html, /class="notice"><strong>Precaution:<\/strong> [^<]+/);
      const stepCount = Array.from(html.matchAll(/<li class="step panel\b/g)).length;
      assert.ok(stepCount >= 2, `Missing steps: ${file}`);
      assert.equal(videos.length, stepCount, `Missing videos: ${file}`);
      assert.equal((html.match(/class="demo-button"/g) ?? []).length, stepCount);
      assert.match(html, /<h2 id="sources-heading">Guidance sources<\/h2>\s*<ul><li><a href="https:\/\//);
      assert.doesNotMatch(html, /Demonstrations for these written steps are not yet available/);
    }
    for (const video of videos) {
      assert.match(video, /preload="none"[^>]+data-src="[^"]+\.webm" data-captions="[^"]+\.vtt"/);
      assert.doesNotMatch(video, /(?:\sautoplay|\ssrc=)/);
    }
    if (videos.length) {
      assert.doesNotMatch(html, /<track\b/);
      assert.equal(videos.length, (html.match(/<source media="\(prefers-reduced-motion: no-preference\)"/g) ?? []).length);
    }
  }
  assert.equal(demoIds.size, 293);
});

test("the Netlify output has security headers and a root-relative 404 page", async () => {
  const headers = await read("_headers");
  assert.match(headers, /^\/\*\r?\n\s+X-Content-Type-Options: nosniff/);
  assert.match(headers, /X-Frame-Options: DENY/);
  assert.doesNotMatch(headers, /Content-Security-Policy/);

  const notFound = await read("404.html");
  assert.match(notFound, /<h1>Page not found<\/h1>/);
  assert.match(notFound, /href="\/assets\/site\.css"/);
  assert.match(notFound, /href="\/index\.html"/);
});
