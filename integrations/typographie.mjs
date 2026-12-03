// Après la construction du site, retouche le HTML :
// 1. typographie française (espaces insécables avant ? ! : ; », après «, entre un nombre et son unité) ;
// 2. pas de mot seul sur la dernière ligne des titres, boutons et paragraphes ;
// 3. place l'encadré « au milieu de l'article » avant le 3e intertitre.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

const NNBSP = ' '; // espace fine insécable
const NBSP = ' ';  // espace insécable
const SKIP = new Set(['script', 'style', 'code', 'pre', 'textarea', 'svg']);

function frenchSpaces(t) {
  return t
    .replace(/[  ]+([?!;:»])/g, NNBSP + '$1')
    .replace(/«[  ]+/g, '«' + NNBSP)
    .replace(/(\d)[ ]+(€|\$|%|€\/mois|\$\/mois)/g, '$1' + NBSP + '$2')
    .replace(/(\d)[ ](\d{3})(?!\d)/g, '$1' + NBSP + '$2');
}

function walkText($, node) {
  $(node).contents().each((_, c) => {
    if (c.type === 'text') c.data = frenchSpaces(c.data);
    else if (c.type === 'tag' && !SKIP.has(c.name)) walkText($, c);
  });
}

// Dernier nœud texte non vide d'un élément.
function lastTextNode(node) {
  const kids = node.children || [];
  for (let i = kids.length - 1; i >= 0; i--) {
    const k = kids[i];
    if (k.type === 'text' && k.data.trim()) return k;
    if (k.type === 'tag' && !SKIP.has(k.name)) {
      const t = lastTextNode(k);
      if (t) return t;
    }
  }
  return null;
}

function glueLastWord($, el) {
  const words = $(el).text().trim().split(/\s+/);
  if (words.length < 4) return;
  const t = lastTextNode(el);
  if (!t) return;
  // Relie le dernier mot (et la ponctuation qui suit) au mot précédent.
  t.data = t.data.replace(/[ ]+(\S{1,14})(\s*)$/, NBSP + '$1$2');
}

function processFile(file) {
  const html = readFileSync(file, 'utf8');
  const $ = cheerio.load(html, { decodeEntities: false });
  walkText($, $('body')[0]);
  $('h1, h2, h3, h4, p, li, figcaption, .btn, .tile-label, .goal p, .pick p, .card p, .section-sub, .lead').each((_, el) => glueLastWord($, el));

  // Encadré du milieu : avant le 3e intertitre (h2) de l'article, sinon retiré.
  const mid = $('aside.mid-cta');
  if (mid.length) {
    const h2s = $('article.prose > h2');
    if (h2s.length >= 4) $(h2s[2]).before(mid.removeAttr('hidden'));
    else mid.remove();
  }
  writeFileSync(file, $.html());
}

function walkDir(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walkDir(p);
    else if (p.endsWith('.html')) processFile(p);
  }
}

export default function typographie() {
  return {
    name: 'outilpedia-typographie',
    hooks: {
      'astro:build:done': ({ dir }) => walkDir(fileURLToPath(dir)),
    },
  };
}
