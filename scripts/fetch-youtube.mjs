// Kanalın YouTube akışını okuyup sitede henüz olmayan uzun videoları
// src/data/youtube-feed.json dosyasına ekler. GitHub Actions her gün çalıştırır.
// Elle: node scripts/fetch-youtube.mjs   (test: node scripts/fetch-youtube.mjs ornek.xml)

import { readFile, writeFile } from 'node:fs/promises';

const CHANNEL_ID = 'UCNpE0pm_tSrDsmsAXtIugUA';
const FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const OUT = new URL('../src/data/youtube-feed.json', import.meta.url);
const MANUAL = new URL('../src/data/episodes.ts', import.meta.url);
// Bu tarihten eski videolar (KONTRA Online dönemi) bölüm arşivine girmez
const SEASON_START = '2026-09-01';

const decode = (s) =>
  s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]).trim() : '';
};

export function parseFeed(xml) {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: tag(e, 'yt:videoId'),
    title: tag(e, 'title'),
    published: tag(e, 'published'),
    description: tag(e, 'media:description'),
  }));
}

// Shorts'u ayırmak için: youtube.com/shorts/ID normal videolarda başka adrese yönlendirir
async function isShort(id) {
  try {
    const r = await fetch(`https://www.youtube.com/shorts/${id}`, { method: 'HEAD', redirect: 'manual' });
    return r.status === 200;
  } catch {
    return false;
  }
}

const slugify = (s) =>
  s.toLocaleLowerCase('tr')
    .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70).replace(/-+$/, '');

const toSec = (stamp) => stamp.split(':').map(Number).reduce((a, n) => a * 60 + n, 0);

export function toEpisode(v) {
  // Numara başlıkta yoksa açıklamadaki "17. bölümünde" ifadesinden alınır
  const no = Number(v.title.match(/#\s?(\d+)/)?.[1] ?? v.description.match(/(\d+)\.\s*bölüm/i)?.[1]) || null;
  const title = v.title
    .replace(/\s*[|·-]\s*Moto\s?101\s*#?\s*\d*\s*$/i, '')
    .replace(/\s*\|\s*Moto\s?101.*$/i, '')
    .trim();

  const lines = v.description.split('\n').map((l) => l.trim());
  const chapters = [];
  for (const l of lines) {
    const m = l.match(/^(\d{1,2}:\d{2}(?::\d{2})?)\s*[-–—]?\s*(.+)$/);
    if (m) chapters.push({ t: toSec(m[1]), tr: m[2].trim(), en: m[2].trim() });
  }
  // Özet: bölüm listesinden ve hashtag'lerden önceki ilk iki anlamlı paragraf
  const paras = v.description
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter((p) => p && !/^\d{1,2}:\d{2}/.test(p) && !p.startsWith('#') && !/^(⏱️|bölüm|bu bölümde)/i.test(p))
    .filter((p) => !/abone ol|bildirimleri aç|yorum(lar)?a yaz/i.test(p))
    .slice(0, 2);

  return {
    id: v.id,
    no,
    slug: slugify(title) || v.id,
    date: v.published.slice(0, 10),
    duration: '',
    guests: [],
    topics: [],
    title: { tr: title, en: title },
    summary: { tr: paras, en: paras },
    chapters: chapters.length >= 2 && chapters[0].t === 0 ? chapters : [],
    crash: null,
    shorts: [],
    auto: true,
  };
}

async function main() {
  const local = process.argv[2];
  const xml = local ? await readFile(local, 'utf8') : await (await fetch(FEED)).text();
  if (!xml.includes('<entry>')) throw new Error('YouTube akışı okunamadı');

  const manualIds = new Set([...(await readFile(MANUAL, 'utf8')).matchAll(/id:\s*'([\w-]{11})'/g)].map((m) => m[1]));
  const existing = JSON.parse(await readFile(OUT, 'utf8').catch(() => '[]'));
  const known = new Map(existing.map((e) => [e.id, e]));

  for (const v of parseFeed(xml)) {
    if (!v.id || v.published.slice(0, 10) < SEASON_START || manualIds.has(v.id) || known.has(v.id)) continue;
    if (!local && (await isShort(v.id))) continue;
    known.set(v.id, toEpisode(v));
    console.log('Yeni bölüm:', v.title);
  }

  // Elle tamamlanan bölümler otomatik listeden çıkar
  const next = [...known.values()].filter((e) => !manualIds.has(e.id)).sort((a, b) => b.date.localeCompare(a.date));
  const out = JSON.stringify(next, null, 2) + '\n';
  if (out !== JSON.stringify(existing, null, 2) + '\n') {
    await writeFile(OUT, out);
    console.log(`${next.length} otomatik bölüm kaydedildi.`);
  } else {
    console.log('Yeni bölüm yok.');
  }
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch((e) => { console.error(e); process.exit(1); });
