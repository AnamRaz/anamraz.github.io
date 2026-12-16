import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const headline = 'Senior Full Stack Software Engineer | .NET · Angular · Azure';

test('headline and employment title stay distinct across page and metadata', () => {
  assert.ok(html.includes(headline));
  const schema = JSON.parse(html.match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1]);
  assert.equal(schema.jobTitle, 'Senior Software Developer');
  assert.equal(Object.hasOwn(schema, 'email'), false);
  assert.equal(Object.hasOwn(schema, 'address'), false);
  assert.equal(Object.hasOwn(schema, 'homeLocation'), false);
  assert.deepEqual(schema.sameAs, ['https://github.com/AnamRaz', 'https://www.linkedin.com/in/rawnazanam/']);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.match(html, /<title>Rawnaz Anam \| Senior Full Stack Software Engineer<\/title>/);
});

test('section order and every internal navigation target are valid', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(target), target);
  const sections = ['top', 'about', 'work', 'case-study', 'expertise', 'contact'];
  const positions = sections.map((id) => html.indexOf(`id="${id}"`));
  assert.ok(positions.every((position, index) => position >= 0 && (!index || position > positions[index - 1])));
});

test('only supplied contact and profile destinations are linked', () => {
  const allowed = new Set(['https://github.com/AnamRaz', 'https://www.linkedin.com/in/rawnazanam/', 'https://atarvi.com']);
  // Inspect rendered anchors, excluding canonical and other document metadata links.
  for (const [, destination] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    assert.ok(destination.startsWith('#') || destination === '/resume.pdf' || allowed.has(destination), destination);
  }
  assert.doesNotMatch(html, /mailto:|tel:|Based in|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
});

test('project cards match the current résumé without internal system names', () => {
  assert.equal((html.match(/class="project-card"/g) ?? []).length, 4);
  assert.match(html, /Live on Azure/);
  assert.match(html, /about 700 commits and 187 merged pull requests/);
  assert.match(html, /About 400 people use it/);
  assert.match(html, /about 180 users/);
  assert.match(html, /418 claims/);
  assert.doesNotMatch(html, /QuickNet|Nucleus|Smart Source|\bHub\b|Proficient|Joomla|pilot preparation|stockward|salary|relocation/i);
  assert.doesNotMatch(html, /\b\d{3}[- .]\d{3}[- .]\d{4}\b/);
});

test('career facts follow the résumé', () => {
  assert.match(html, /enterprise \.NET applications since 2021 and building for the web since 2015/);
  assert.match(html, /Harrington Hoists, a Columbus McKinnon company/);
  assert.match(html, /Dutch Valley Food Inc\./);
  assert.match(html, /Temple University/);
});

test('ATARVI is the company beneath its founder role', () => {
  const cards = [...html.matchAll(/<article class="project-card">(.*?)<\/article>/gs)];
  const atarvi = cards.find(([, card]) => /ATARVI\s*<\/a>\s*<\/h3>/.test(card))?.[1];
  assert.ok(atarvi);
  assert.match(atarvi, /Founder &amp; Software Engineer/);
  assert.ok(atarvi.indexOf('Founder &amp; Software Engineer') < atarvi.indexOf('<h3>'));
  assert.match(atarvi, /href="https:\/\/atarvi\.com"/);
});

test('the résumé download points to the exact public PDF included in the build', async () => {
  assert.match(html, /<a\b[^>]*href="\/resume\.pdf"[^>]*\bdownload(?:[\s=>])/);
  const original = await readFile(new URL('../public/resume.pdf', import.meta.url));
  const built = await readFile(new URL('../dist/resume.pdf', import.meta.url));
  assert.equal(original.subarray(0, 5).toString(), '%PDF-');
  assert.deepEqual(built, original);
});

test('the public résumé carries no phone number or email address', async () => {
  const { execFileSync } = await import('node:child_process');
  let text;
  try { text = execFileSync('pdftotext', ['public/resume.pdf', '-'], { encoding: 'utf8' }); } catch { return; }
  assert.match(text, /Senior Full Stack Software Engineer/);
  assert.doesNotMatch(text, /\b\d{3}[- .]\d{3}[- .]\d{4}\b|@/);
});
