// Static site builder for 週刊テックダイジェスト (issue hubs + standalone topic articles).
//
//   posts/<issue>/index.md        issue hub   (frontmatter: title, date, type: weekly|extra, summary)
//   posts/<issue>/<slug>.md       topic article (frontmatter: title, date, teaser, cover, cover_caption, order)
//   public/images/<issue>/...     images for the issue and its articles
//
//   <issue> = YYYY-MM-DD (weekly) | YYYY-MM-DD-extra-<slug> (extra)
//   URLs:  /posts/<issue>/  and  /posts/<issue>/<slug>/
//
// Output: dist/ (pure static) + deploy/manifest.json, deploy/uploads.json, deploy/b64/<sha>.b64 (for Vercel MCP).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const POSTS = path.join(ROOT, 'posts');
const PUBLIC = path.join(ROOT, 'public');
const ASSETS = path.join(ROOT, 'assets');
const DIST = path.join(ROOT, 'dist');
const DEPLOY = path.join(ROOT, 'deploy');
const SITE_TITLE = '週刊テックダイジェスト';
const SITE_DESC = 'フロントエンドエンジニアのための週刊テックニュース（＋号外）。1トピック1記事でじっくり読む。';
const SITE_URL = 'https://tech-digest-psi.vercel.app';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const warnings = [];
const warn = (m) => { warnings.push(m); console.warn('⚠ ' + m); };

function parseFrontmatter(src, file) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) throw new Error(`${file}: frontmatter (--- ... ---) がありません`);
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const mm = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!mm) continue;
    let v = mm[2].replace(/\s+#\s.*$/, '').trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    data[mm[1]] = v;
  }
  return { data, body: src.slice(m[0].length) };
}

function ytId(href) {
  try {
    const u = new URL(href);
    if (u.hostname === 'youtu.be') return u.pathname.slice(1).split('/')[0] || null;
    if (/(^|\.)youtube\.com$/.test(u.hostname)) {
      if (u.searchParams.get('v')) return u.searchParams.get('v');
      const m = u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{6,})/);
      if (m) return m[1];
    }
  } catch {}
  return null;
}

function makeMarked(issue) {
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href);
        const id = external ? ytId(href) : null;
        const cls = id && /<img /.test(text) ? ' class="yt"' : '';
        const t = title ? ` title="${esc(title)}"` : '';
        const tgt = external ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${esc(href)}"${t}${tgt}${cls}>${text}</a>`;
      },
      heading({ tokens, depth, text }) {
        const inner = this.parser.parseInline(tokens);
        const aux = depth === 2 && /^(参考リンク|関連動画|出典)/.test(text.trim());
        return `<h${depth}${aux ? ' class="aux"' : ''}>${inner}</h${depth}>\n`;
      },
      image({ href, title, text }) {
        return imgTag({ src: href, alt: text, lazy: true, decoding: 'async' });
      },
      paragraph({ tokens, text }) {
        const bare = text.trim();
        // 1) bare YouTube URL paragraph -> thumbnail card (if thumbnail downloaded)
        const id = /^https?:\/\/\S+$/.test(bare) ? ytId(bare) : null;
        if (id && fs.existsSync(path.join(PUBLIC, 'images', issue, `yt-${id}.jpg`))) {
          return `<figure class="video"><a class="yt" href="${esc(bare)}" target="_blank" rel="noopener noreferrer">${imgTag({ src: `/images/${issue}/yt-${id}.jpg`, alt: 'YouTube 動画サムネイル', lazy: true })}</a><figcaption>YouTube で再生</figcaption></figure>\n`;
        }
        // 2) paragraph with a single image (optionally linked) -> <figure> with caption from image title
        if (tokens.length === 1 && (tokens[0].type === 'image' || (tokens[0].type === 'link' && tokens[0].tokens?.length === 1 && tokens[0].tokens[0].type === 'image'))) {
          const img = tokens[0].type === 'image' ? tokens[0] : tokens[0].tokens[0];
          const isVideo = tokens[0].type === 'link' && ytId(tokens[0].href);
          const capText = img.title ? this.parser.parseInline(marked.Lexer.lexInline(img.title)) : '';
          const cap = isVideo ? `<figcaption><span class="yt-label">▶ YouTube で再生（新しいタブ）</span>${capText}</figcaption>` : (capText ? `<figcaption>${capText}</figcaption>` : '');
          return `<figure${isVideo ? ' class="video"' : ''}>${this.parser.parseInline(tokens)}${cap}</figure>\n`;
        }
        return `<p>${this.parser.parseInline(tokens)}</p>\n`;
      },
    },
  });
  return marked;
}

function fmtDate(d) {
  const m = String(d).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return esc(d);
  const wd = '日月火水木金土'[new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay()];
  return `${+m[1]}年${+m[2]}月${+m[3]}日（${wd}）`;
}
const badge = (type) => type === 'extra' ? '<span class="badge extra">号外</span>' : '<span class="badge weekly">週刊</span>';

function rfc822Jst(date, time, type) {
  const m = String(date).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return '';
  const y = +m[1], mo = +m[2], day = +m[3];
  const tm = String(time || '').match(/^(\d{1,2}):(\d{2})$/);
  const hh = tm ? +tm[1] : (type === 'extra' ? 18 : 9);
  const mi = tm ? +tm[2] : (type === 'extra' ? 9 : 5);
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(Date.UTC(y, mo - 1, day)).getUTCDay()];
  const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][mo - 1];
  const pad = (n) => String(n).padStart(2, '0');
  return `${wd}, ${pad(day)} ${mon} ${y} ${pad(hh)}:${pad(mi)}:00 +0900`;
}

// issues は新しい順。次の号 = より新しい号、前の号 = より古い号。リンク先は号のハブ。
function issueNav(issues, idx) {
  const newer = issues[idx - 1], older = issues[idx + 1];
  if (!newer && !older) return '';
  return `<nav class="issue-nav" aria-label="前後の号">
  ${older ? `<a class="prev" href="/posts/${older.issue}/"><small>前の号</small>${esc(older.title)}</a>` : '<span></span>'}
  ${newer ? `<a class="next" href="/posts/${newer.issue}/"><small>次の号</small>${esc(newer.title)}</a>` : '<span></span>'}
</nav>`;
}
// CommonMark's emphasis rules often fail next to Japanese punctuation (e.g. **非推奨（deprecated）**に).
// Convert **bold** to <strong> outside fenced code blocks / inline code before parsing.
function cjkBold(md) {
  return md.split(/(^```[\s\S]*?^```)/m).map((chunk, i) => i % 2 ? chunk :
    chunk.split(/(`[^`\n]*`)/).map((c, j) => j % 2 ? c : c.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')).join('')).join('');
}
const textLen = (html) => html.replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, '').length;

// ---- SEO helpers ----
// サイト内パス（/images/... など）を絶対 URL にする。すでに http(s) ならそのまま。
const absUrl = (p) => (!p ? '' : /^https?:\/\//i.test(p) ? p : SITE_URL + (p.startsWith('/') ? p : '/' + p));
// JSON-LD は < を \u003c にして </script> などで script が壊れないようにする。
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n`;
const isoJst = (date, time, type) => {
  const m = String(date).match(/^(\d{4}-\d{2}-\d{2})/);
  if (!m) return '';
  const tm = String(time || '').match(/^(\d{1,2}):(\d{2})$/);
  const hh = tm ? +tm[1] : (type === 'extra' ? 18 : 9);
  const mi = tm ? +tm[2] : (type === 'extra' ? 9 : 5);
  return `${m[1]}T${String(hh).padStart(2, '0')}:${String(mi).padStart(2, '0')}:00+09:00`;
};
const org = () => ({ '@type': 'Organization', name: SITE_TITLE, url: `${SITE_URL}/` });
const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url })),
});
const xmlDate = (d) => (String(d).match(/^\d{4}-\d{2}-\d{2}/) || [''])[0];

// canonicalPath: サイト内パス（'/' や '/posts/...'）。null なら canonical / og:url を出さない（404）。
// noindex: true なら robots noindex を出す（404 のみ）。
function layout({ title, desc, body, ogImage, wide, head = '', canonicalPath = null, ogType = 'website', noindex = false, jsonLdData = [] }) {
  const pageUrl = canonicalPath ? SITE_URL + canonicalPath : '';
  const image = absUrl(ogImage);
  const seo = [
    noindex ? '<meta name="robots" content="noindex">' : '',
    pageUrl ? `<link rel="canonical" href="${esc(pageUrl)}">` : '',
    `<meta property="og:type" content="${esc(ogType)}">`,
    `<meta property="og:site_name" content="${esc(SITE_TITLE)}">`,
    '<meta property="og:locale" content="ja_JP">',
    pageUrl ? `<meta property="og:url" content="${esc(pageUrl)}">` : '',
    image ? `<meta property="og:image" content="${esc(image)}">` : '',
    `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(desc)}">`,
    image ? `<meta name="twitter:image" content="${esc(image)}">` : '',
    ...jsonLdData.map(jsonLd),
  ].filter(Boolean).join('\n');
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${seo}
<link rel="alternate" type="application/rss+xml" title="${esc(SITE_TITLE)}" href="${SITE_URL}/feed.xml">
<link rel="icon" href="data:,">
<link rel="stylesheet" href="/styles.css">
${head}<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<header class="site"><div class="wrap"><a class="brand" href="/"><span aria-hidden="true">📰 </span>${esc(SITE_TITLE)}</a></div></header>
<main class="${wide ? 'wide' : 'narrow'}">
${body}
</main>
<footer class="site"><div class="wrap">各記事は出典をもとに作成しています。画像の権利は各出典元に帰属します。詳細は必ずリンク先の一次情報をご確認ください。</div></footer>
</body>
</html>
`;
}

function rmrf(p) { fs.rmSync(p, { recursive: true, force: true }); }
function copyDir(src, dst) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}
function walk(dir, base = dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, base, out); else out.push(path.relative(base, p).split(path.sep).join('/'));
  }
  return out.sort();
}
function writePage(rel, html) {
  const out = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}
function checkImages(html, where) {
  for (const [, src] of html.matchAll(/<(?:img\s[^>]*\bsrc|source\s[^>]*\bsrcset)="(\/[^"]+)"/g)) {
    if (!fs.existsSync(path.join(DIST, decodeURI(src)))) warn(`画像が見つかりません: ${src} (${where})`);
  }
}

// public/images の png/jpg を dist に WebP でも出力し、寸法を記録する。
// HTML は <picture> で WebP を優先し、img src は元形式のまま（og:image も元形式）。
const imageMeta = new Map(); // '/images/...' -> { width, height, webp }
const WEBP_QUALITY = 80;

function fmtBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

function imgTag({ src, alt = '', className, lazy = false, decoding = 'async' }) {
  const meta = imageMeta.get(src);
  const attrs = [];
  if (className) attrs.push(`class="${esc(className)}"`);
  attrs.push(`src="${esc(src)}"`, `alt="${esc(alt)}"`);
  if (meta?.width && meta?.height) attrs.push(`width="${meta.width}"`, `height="${meta.height}"`);
  if (lazy) attrs.push('loading="lazy"');
  if (decoding) attrs.push(`decoding="${decoding}"`);
  const img = `<img ${attrs.join(' ')}>`;
  if (meta?.webp) return `<picture><source type="image/webp" srcset="${esc(meta.webp)}">${img}</picture>`;
  return img;
}

async function convertImages() {
  const dir = path.join(DIST, 'images');
  if (!fs.existsSync(dir)) return;
  let srcBytes = 0, webpBytes = 0, converted = 0, skipped = 0, larger = 0;
  const files = walk(dir).filter((rel) => /\.(png|jpe?g|webp)$/i.test(rel));
  for (const rel of files) {
    const full = path.join(dir, rel);
    const webPath = '/images/' + rel;
    const ext = path.extname(rel).toLowerCase();
    try {
      const meta = await sharp(full).metadata();
      if (!meta.width || !meta.height) { warn(`画像の寸法が取れません: ${webPath}`); continue; }
      const entry = { width: meta.width, height: meta.height, webp: null };
      if (ext === '.webp') { imageMeta.set(webPath, entry); skipped++; continue; }
      const webpRel = rel.replace(/\.(png|jpe?g)$/i, '.webp');
      const webpFull = path.join(dir, webpRel);
      const webpPath = '/images/' + webpRel;
      if (fs.existsSync(path.join(PUBLIC, 'images', webpRel))) {
        warn(`WebP 出力先が元画像と衝突するためスキップ: ${webpPath}`);
        imageMeta.set(webPath, entry);
        skipped++;
        continue;
      }
      await sharp(full).webp({ quality: WEBP_QUALITY }).toFile(webpFull);
      const origSize = fs.statSync(full).size;
      const newSize = fs.statSync(webpFull).size;
      if (newSize >= origSize) {
        fs.unlinkSync(webpFull);
        imageMeta.set(webPath, entry);
        larger++;
        continue;
      }
      entry.webp = webpPath;
      imageMeta.set(webPath, entry);
      srcBytes += origSize;
      webpBytes += newSize;
      converted++;
    } catch (err) {
      warn(`画像の変換に失敗: ${webPath} (${err.message})`);
    }
  }
  const saved = srcBytes - webpBytes;
  const pct = srcBytes ? ((saved / srcBytes) * 100).toFixed(1) : '0.0';
  console.log(`✔ images: WebP ${converted}枚 ${fmtBytes(srcBytes)} → ${fmtBytes(webpBytes)}（${pct}% 削減、${fmtBytes(saved)}）。寸法のみ ${skipped}、WebP の方が大きいため未採用 ${larger}`);
}

async function main() {
// ---- load ----
rmrf(DIST); fs.mkdirSync(DIST, { recursive: true });
copyDir(PUBLIC, DIST);
copyDir(ASSETS, DIST);
await convertImages();

const ISSUE_RE = /^(\d{4}-\d{2}-\d{2})(?:-extra-([a-z0-9-]+))?$/;
const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;
const issues = [];
for (const e of fs.readdirSync(POSTS, { withFileTypes: true })) {
  if (!e.isDirectory()) { if (e.name.endsWith('.md')) warn(`posts/${e.name}: 旧形式（フラットな .md）は無視されます。posts/<issue>/index.md へ移行してください`); continue; }
  const m = e.name.match(ISSUE_RE);
  if (!m) { warn(`posts/${e.name}: フォルダ名規則外のためスキップ`); continue; }
  const issue = e.name, dir = path.join(POSTS, issue);
  const hubFile = path.join(dir, 'index.md');
  if (!fs.existsSync(hubFile)) { warn(`posts/${issue}/index.md がありません（スキップ）`); continue; }
  const hub = parseFrontmatter(fs.readFileSync(hubFile, 'utf8'), `${issue}/index.md`);
  if (hub.data.draft === 'true') { console.log(`skip draft issue: ${issue}`); continue; }
  for (const k of ['title', 'date', 'summary']) if (!hub.data[k]) throw new Error(`${issue}/index.md: frontmatter に ${k} がありません`);
  const type = (hub.data.type || (m[2] ? 'extra' : 'weekly')).toLowerCase() === 'extra' ? 'extra' : 'weekly';
  const marked = makeMarked(issue);
  const articles = [];
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'index.md')) {
    const slug = f.replace(/\.md$/, '');
    if (!SLUG_RE.test(slug)) { warn(`${issue}/${f}: slug は [a-z0-9-] のみ（スキップ）`); continue; }
    const { data, body } = parseFrontmatter(fs.readFileSync(path.join(dir, f), 'utf8'), `${issue}/${f}`);
    if (data.draft === 'true') continue;
    for (const k of ['title', 'date', 'teaser', 'cover']) if (!data[k]) throw new Error(`${issue}/${f}: frontmatter に ${k} がありません`);
    const html = marked.parse(cjkBold(body));
    const len = textLen(html);
    if (len < 700) warn(`${issue}/${slug}: 本文が短めです（${len}字）`);
    articles.push({ ...data, slug, html, len, order: Number(data.order ?? 99) });
  }
  articles.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
  if (!articles.length) warn(`${issue}: 記事がありません`);
  issues.push({ ...hub.data, issue, type, introHtml: marked.parse(cjkBold(hub.body)), articles, cover: hub.data.cover || articles[0]?.cover || '' });
}
// 同じ日付の号は任意の frontmatter `time`（HH:MM, JST）が新しい順、次にフォルダ名の逆順
issues.sort((a, b) => (a.date === b.date ? (String(b.time || '').localeCompare(String(a.time || '')) || b.issue.localeCompare(a.issue)) : b.date.localeCompare(a.date)));

// ---- article pages ----
issues.forEach((is, issueIdx) => {
  is.articles.forEach((a, i) => {
    const prev = is.articles[i - 1], next = is.articles[i + 1];
    const hero = `<figure class="hero">${imgTag({ src: a.cover, alt: '', decoding: 'async' })}${a.cover_caption ? `<figcaption>${makeMarked(is.issue).parseInline(a.cover_caption)}</figcaption>` : ''}</figure>`;
    const others = is.articles.map((o, j) => `<li${o === a ? ' aria-current="page"' : ''}><span class="num">${j + 1}</span>${o === a ? `<span>${esc(o.title)}</span>` : `<a href="/posts/${is.issue}/${o.slug}/">${esc(o.title)}</a>`}</li>`).join('\n');
    const body = `<nav class="crumbs" aria-label="パンくずリスト"><ol><li><a href="/">トップ</a></li><li class="crumb-issue" title="${esc(is.title)}"><a href="/posts/${is.issue}/">${esc(is.title)}</a></li><li aria-current="page">No.${i + 1}</li></ol></nav>
<article class="article ${is.type}">
<header class="article-head">
  <div class="meta">${badge(is.type)}<a href="/posts/${is.issue}/"><span class="num">No.${i + 1}</span></a><span>全${is.articles.length}本中</span><span class="sep">·</span><time datetime="${esc(a.date)}">${fmtDate(a.date)}</time><span class="sep">·</span><span>${Math.max(1, Math.round(a.len / 500))}分で読めます</span></div>
  <h1>${esc(a.title)}</h1>
  <p class="lead">${esc(a.teaser)}</p>
</header>
${hero}
<div class="prose">
${a.html}
</div>
</article>
<nav class="pager" aria-label="前後の記事">
  ${prev ? `<a class="prev" href="/posts/${is.issue}/${prev.slug}/"><small>← 前の記事</small>${esc(prev.title)}</a>` : '<span></span>'}
  ${next ? `<a class="next" href="/posts/${is.issue}/${next.slug}/"><small>次の記事 →</small>${esc(next.title)}</a>` : '<span></span>'}
</nav>
<nav class="issue-toc" aria-labelledby="toc-h">
  <h2 id="toc-h">${badge(is.type)}この号の記事</h2>
  <ol>${others}</ol>
  <p><a href="/posts/${is.issue}/">${esc(is.title)} の目次へ</a></p>
</nav>
${issueNav(issues, issueIdx)}`;
    const articlePath = `/posts/${is.issue}/${a.slug}/`;
    const published = isoJst(is.date, is.time, is.type);
    const articleLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title,
      description: a.teaser,
      ...(published ? { datePublished: published } : {}),
      inLanguage: 'ja',
      mainEntityOfPage: { '@type': 'WebPage', '@id': SITE_URL + articlePath },
      ...(a.cover ? { image: [absUrl(a.cover)] } : {}),
      author: org(),
      publisher: org(),
    };
    const html = layout({
      title: `${a.title} | ${SITE_TITLE}`, desc: a.teaser, body, ogImage: a.cover,
      canonicalPath: articlePath, ogType: 'article',
      jsonLdData: [articleLd, breadcrumbLd([['トップ', `${SITE_URL}/`], [is.title, `${SITE_URL}/posts/${is.issue}/`], [a.title, SITE_URL + articlePath]])],
    });
    checkImages(html, `${is.issue}/${a.slug}`);
    writePage(`posts/${is.issue}/${a.slug}/index.html`, html);
  });
});

// ---- issue hub pages ----
const articleCard = (is, a, i) => `<li class="acard">
  <a href="/posts/${is.issue}/${a.slug}/">
    ${imgTag({ src: a.cover, alt: '', className: 'thumb', lazy: i > 0 })}
    <div class="acard-body">
      <div class="meta"><span class="num">No.${i + 1}</span><time datetime="${esc(a.date)}">${fmtDate(a.date)}</time></div>
      <h3>${esc(a.title)}</h3>
      <p>${esc(a.teaser)}</p>
    </div>
  </a>
</li>`;
issues.forEach((is, issueIdx) => {
  const body = `<nav class="crumbs" aria-label="パンくずリスト"><ol><li><a href="/">トップ</a></li><li class="crumb-issue" title="${esc(is.title)}" aria-current="page">${esc(is.title)}</li></ol></nav>
<section class="hub-head ${is.type}">
  <div class="meta">${badge(is.type)}<time datetime="${esc(is.date)}">${fmtDate(is.date)}</time><span class="sep">·</span><span>${is.articles.length}本の記事</span></div>
  <h1>${esc(is.title)}</h1>
  <div class="intro">${is.introHtml}</div>
</section>
<ul class="acards">
${is.articles.map((a, i) => articleCard(is, a, i)).join('\n')}
</ul>
${issueNav(issues, issueIdx)}`;
  const hubPath = `/posts/${is.issue}/`;
  const hubUrl = SITE_URL + hubPath;
  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: is.title,
    description: is.summary,
    url: hubUrl,
    inLanguage: 'ja',
    isPartOf: { '@type': 'WebSite', name: SITE_TITLE, url: `${SITE_URL}/` },
    ...(isoJst(is.date, is.time, is.type) ? { datePublished: isoJst(is.date, is.time, is.type) } : {}),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: is.articles.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.title, url: `${SITE_URL}/posts/${is.issue}/${a.slug}/` })),
    },
  };
  const html = layout({
    title: `${is.title} | ${SITE_TITLE}`, desc: is.summary, body, ogImage: is.cover, wide: true,
    canonicalPath: hubPath,
    jsonLdData: [collectionLd, breadcrumbLd([['トップ', `${SITE_URL}/`], [is.title, hubUrl]])],
  });
  checkImages(html, `${is.issue}/index`);
  writePage(`posts/${is.issue}/index.html`, html);
});

// ---- top page ----
const cards = issues.map((is, idx) => `<li class="card" data-type="${is.type}">
  <a class="card-main" href="/posts/${is.issue}/">
    ${is.cover ? imgTag({ src: is.cover, alt: '', className: 'thumb', lazy: idx > 0 }) : '<div class="thumb ph"></div>'}
    <div class="card-body">
      <div class="meta">${badge(is.type)}<time datetime="${esc(is.date)}">${fmtDate(is.date)}</time><span class="sep">·</span><span>${is.articles.length}本</span>${idx === 0 ? '<span class="latest">最新号</span>' : ''}</div>
      <h2>${esc(is.title)}</h2>
      <p>${esc(is.summary)}</p>
    </div>
  </a>
  ${is.articles.length > 1 ? `<ol class="card-articles">
    ${is.articles.map((a) => `<li><a href="/posts/${is.issue}/${a.slug}/">${esc(a.title)}</a></li>`).join('\n    ')}
  </ol>` : ''}
</li>`).join('\n');
const nW = issues.filter((p) => p.type === 'weekly').length, nE = issues.length - nW;
// ---- calendar data (top page) ----
// 1記事 = 1件。日付は「この記事が載った号の発行日」(号の frontmatter `date`)。記事自身の `date` はニュースの日付として表示に使う。
// 将来タグなどで絞り込む場合は、各要素にフィールドを足して assets/calendar.js の filters に条件を追加する。
const calArticles = issues.flatMap((is) => is.articles.map((a, i) => ({
  d: is.date, ad: a.date, type: is.type, issue: is.issue, it: is.title, no: i + 1, url: `/posts/${is.issue}/${a.slug}/`, t: a.title,
})));
const calJson = JSON.stringify({ articles: calArticles }).replace(/</g, '\\u003c');
// カレンダーはビルド時に最新月を HTML で出しておき（初回のレイアウトシフトを防ぐ）、calendar.js が水和する。
// グリッドは常に6行で出し、月を移動しても高さが変わらないようにする（assets/calendar.js の monthRows と同じ形）。
const calCount = new Map();
for (const a of calArticles) calCount.set(a.d, (calCount.get(a.d) || 0) + 1);
const calLastMonth = [...calCount.keys()].sort().pop()?.slice(0, 7) || '';
const calFirstMonth = [...calCount.keys()].sort()[0]?.slice(0, 7) || '';
function calMonthRows(m) {
  const [y, mo] = m.split('-').map(Number);
  const startWd = new Date(Date.UTC(y, mo - 1, 1)).getUTCDay();
  const nDays = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const latest = [...calCount.keys()].filter((d) => d.startsWith(m)).sort().pop();
  const cells = [];
  for (let i = 0; i < 42; i++) {
    const day = i - startWd + 1;
    if (day < 1 || day > nDays) { cells.push('<td></td>'); continue; }
    const s = `${m}-${String(day).padStart(2, '0')}`;
    const wd = i % 7, n = calCount.get(s) || 0;
    const cls = ['day']; if (!n) cls.push('zero'); if (wd === 0 || day === 1) cls.push('rs'); if (wd === 6 || day === nDays) cls.push('re');
    cells.push(`<td><button type="button" class="${cls.join(' ')}" data-date="${s}" aria-label="${mo}月${day}日（${'日月火水木金土'[wd]}）、記事${n}件" aria-pressed="false" tabindex="${s === latest ? 0 : -1}"><span class="dn">${day}</span><span class="cnt" aria-hidden="true">${n || ''}</span></button></td>`);
  }
  return Array.from({ length: 6 }, (_, r) => `<tr>${cells.slice(r * 7, r * 7 + 7).join('')}</tr>`).join('\n');
}
const calMonthTotal = calArticles.filter((a) => a.d.startsWith(calLastMonth)).length;
const calendarHtml = `<div class="cal-layout" id="cal-layout">
<section class="cal" id="cal" aria-labelledby="cal-h">
  <h2 id="cal-h" class="visually-hidden">カレンダーで探す</h2>
  <div class="cal-nav">
    <button type="button" class="cal-step" data-step="-1" aria-label="前の月"${calLastMonth <= calFirstMonth ? ' disabled' : ''}><span aria-hidden="true">‹</span></button>
    <p class="cal-month" id="cal-month" aria-live="polite">${calLastMonth ? `${+calLastMonth.slice(0, 4)}年${+calLastMonth.slice(5, 7)}月` : ''}<span class="visually-hidden">、記事${calMonthTotal}件</span></p>
    <button type="button" class="cal-step" data-step="1" aria-label="次の月" disabled><span aria-hidden="true">›</span></button>
    <div class="seg" role="group" aria-label="選び方">
      <button type="button" data-mode="day" aria-pressed="true">日付</button><button type="button" data-mode="range" aria-pressed="false">期間</button>
    </div>
  </div>
  <table class="cal-grid" aria-labelledby="cal-month">
    <thead><tr>${[...'日月火水木金土'].map((w, i) => `<th scope="col"${i === 0 ? ' class="sun"' : i === 6 ? ' class="sat"' : ''}><abbr title="${w}曜日">${w}</abbr></th>`).join('')}</tr></thead>
    <tbody>
${calLastMonth ? calMonthRows(calLastMonth) : ''}
    </tbody>
  </table>
  <div class="cal-range" id="cal-range" hidden>
    <p class="cal-hint" id="cal-hint">開始日と終了日をタップしてください。</p>
    <div class="cal-presets" role="group" aria-label="よく使う期間">
      <button type="button" data-preset="this-week" aria-pressed="false">今週</button><button type="button" data-preset="this-month" aria-pressed="false">今月</button>
    </div>
  </div>
</section>
<section class="cal-results" id="cal-results" aria-labelledby="cal-results-h">
  <div class="cal-results-head">
    <h2 id="cal-results-h" tabindex="-1"></h2>
    <button type="button" class="cal-clear" data-clear>絞り込みを解除</button>
  </div>
  <ul class="cal-list"></ul>
</section>
</div>
<p class="visually-hidden" id="cal-status" role="status" aria-live="polite"></p>
<script type="application/json" id="cal-data">${calJson}</script>
<script src="/calendar.js" defer></script>`;
// JS 無効ならカレンダーを出さない。絞り込み URL なら、描画前に一覧を隠して横並びにしておく（初回のシフト防止）。
const calHead = `<noscript><style>.cal-layout{display:none!important}</style></noscript>
<script>/[?&](date|from)=/.test(location.search)&&document.documentElement.classList.add('cal-f')</script>\n`;
const indexBody = `<section class="hero-top">
<h1>${esc(SITE_TITLE)}</h1>
<p>${esc(SITE_DESC)}</p>
</section>
<div class="home-grid">
${calendarHtml}
<div class="tabs" role="radiogroup" aria-label="号の種類で絞り込み">
  <input type="radio" name="f" id="f-all" checked><label for="f-all">すべて（${issues.length}）</label>
  <input type="radio" name="f" id="f-weekly"${nW ? '' : ' disabled'}><label for="f-weekly">週刊（${nW}）</label>
  <input type="radio" name="f" id="f-extra"${nE ? '' : ' disabled'}><label for="f-extra">号外（${nE}）</label>
  <ul class="cards">
${cards || '<li class="empty">まだ記事がありません。</li>'}
  </ul>
</div>
</div>`;
const websiteLd = { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_TITLE, url: `${SITE_URL}/`, description: SITE_DESC, inLanguage: 'ja' };
writePage('index.html', layout({ title: SITE_TITLE, desc: SITE_DESC, body: indexBody, wide: true, head: calHead, canonicalPath: '/', ogImage: issues[0]?.cover || '', jsonLdData: [websiteLd] }));
writePage('404.html', layout({ title: `ページが見つかりません | ${SITE_TITLE}`, desc: SITE_DESC, body: '<section class="hero-top"><h1>ページが見つかりません</h1><p><a href="/">トップへ戻る</a></p></section>', noindex: true }));

// ---- RSS 2.0 (all topic articles, newest issue first) ----
const items = [];
for (const is of issues) {
  const pubDate = rfc822Jst(is.date, is.time, is.type);
  for (const a of is.articles) {
    const link = `${SITE_URL}/posts/${is.issue}/${a.slug}/`;
    items.push(`    <item>
      <title>${esc(a.title)}</title>
      <link>${esc(link)}</link>
      <guid isPermaLink="true">${esc(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${esc(a.teaser)}</description>
    </item>`);
  }
}
const lastBuild = issues[0] ? rfc822Jst(issues[0].date, issues[0].time, issues[0].type) : '';
const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(SITE_TITLE)}</title>
    <link>${SITE_URL}/</link>
    <description>${esc(SITE_DESC)}</description>
    <language>ja</language>
    ${lastBuild ? `<lastBuildDate>${lastBuild}</lastBuildDate>` : ''}
${items.join('\n')}
  </channel>
</rss>
`;
writePage('feed.xml', feed);

// ---- sitemap.xml / robots.txt ----
const sitemapEntries = [
  ['/', xmlDate(issues[0]?.date)],
  ...issues.flatMap((is) => [
    [`/posts/${is.issue}/`, xmlDate(is.date)],
    ...is.articles.map((a) => [`/posts/${is.issue}/${a.slug}/`, xmlDate(a.date) || xmlDate(is.date)]),
  ]),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(([p, lm]) => `  <url>\n    <loc>${esc(SITE_URL + p)}</loc>${lm ? `\n    <lastmod>${lm}</lastmod>` : ''}\n  </url>`).join('\n')}
</urlset>
`;
writePage('sitemap.xml', sitemap);
writePage('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// ---- deploy manifest (Vercel MCP upload_file + create_deployment) ----
rmrf(DEPLOY); fs.mkdirSync(path.join(DEPLOY, 'b64'), { recursive: true });
const files = walk(DIST).map((rel) => {
  const buf = fs.readFileSync(path.join(DIST, rel));
  const sha = crypto.createHash('sha1').update(buf).digest('hex');
  fs.writeFileSync(path.join(DEPLOY, 'b64', `${sha}.b64`), buf.toString('base64'));
  return { file: rel, sha, size: buf.length };
});
fs.writeFileSync(path.join(DEPLOY, 'manifest.json'), JSON.stringify(files));
const uniq = [...new Map(files.map((f) => [f.sha, f])).values()];
fs.writeFileSync(path.join(DEPLOY, 'uploads.json'), JSON.stringify(uniq.map((f) => ({ sha: f.sha, size: f.size, b64: path.join(DEPLOY, 'b64', `${f.sha}.b64`), example: f.file })), null, 2));
// URL list for verification
const urls = ['/', '/feed.xml', '/sitemap.xml', '/robots.txt', ...issues.flatMap((is) => [`/posts/${is.issue}/`, ...is.articles.map((a) => `/posts/${is.issue}/${a.slug}/`)]), ...files.filter((f) => f.file.startsWith('images/')).map((f) => '/' + f.file)];
fs.writeFileSync(path.join(DEPLOY, 'urls.txt'), urls.join('\n') + '\n');

for (const is of issues) {
  console.log(`[${is.type}] ${is.issue}: ${is.title}`);
  for (const a of is.articles) console.log(`   - ${a.slug} (${a.len}字) ${a.title}`);
}
console.log(`✔ ${issues.length} issue(s), ${issues.reduce((n, i) => n + i.articles.length, 0)} article(s), ${files.length} files (${uniq.length} unique) -> dist/ ; deploy/manifest.json, deploy/urls.txt`);
if (warnings.length) console.log(`⚠ warnings: ${warnings.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
