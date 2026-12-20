// Pure helpers for the static site builder (scripts/build.mjs).
// Extracted so they can be unit-tested with `node --test` without
// running the build (which deletes and regenerates dist/).
export const SITE_URL = 'https://tech-digest-psi.vercel.app';

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function parseFrontmatter(src, file) {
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

export function ytId(href) {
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

export function fmtDate(d) {
  const m = String(d).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return esc(d);
  const wd = '日月火水木金土'[new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay()];
  return `${+m[1]}年${+m[2]}月${+m[3]}日（${wd}）`;
}

export const badge = (type) => type === 'extra' ? '<span class="badge extra">号外</span>' : '<span class="badge weekly">週刊</span>';

export function rfc822Jst(date, time, type) {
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

export function issueNav(issues, idx) {
  const newer = issues[idx - 1], older = issues[idx + 1];
  if (!newer && !older) return '';
  return `<nav class="issue-nav" aria-label="前後の号">
  ${older ? `<a class="prev" href="/posts/${older.issue}/"><small>前の号</small>${esc(older.title)}</a>` : '<span></span>'}
  ${newer ? `<a class="next" href="/posts/${newer.issue}/"><small>次の号</small>${esc(newer.title)}</a>` : '<span></span>'}
</nav>`;
}

// CommonMark's emphasis rules often fail next to Japanese punctuation (e.g. **非推奨（deprecated）**に).
// Convert **bold** to <strong> outside fenced code blocks / inline code before parsing.
export function cjkBold(md) {
  return md.split(/(^```[\s\S]*?^```)/m).map((chunk, i) => i % 2 ? chunk :
    chunk.split(/(`[^`\n]*`)/).map((c, j) => j % 2 ? c : c.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')).join('')).join('');
}

export const textLen = (html) => html.replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, '').length;

// サイト内パス（/images/... など）を絶対 URL にする。すでに http(s) ならそのまま。
export const absUrl = (p) => (!p ? '' : /^https?:\/\//i.test(p) ? p : SITE_URL + (p.startsWith('/') ? p : '/' + p));

export const isoJst = (date, time, type) => {
  const m = String(date).match(/^(\d{4}-\d{2}-\d{2})/);
  if (!m) return '';
  const tm = String(time || '').match(/^(\d{1,2}):(\d{2})$/);
  const hh = tm ? +tm[1] : (type === 'extra' ? 18 : 9);
  const mi = tm ? +tm[2] : (type === 'extra' ? 9 : 5);
  return `${m[1]}T${String(hh).padStart(2, '0')}:${String(mi).padStart(2, '0')}:00+09:00`;
};

export const xmlDate = (d) => (String(d).match(/^\d{4}-\d{2}-\d{2}/) || [''])[0];

export function fmtBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

