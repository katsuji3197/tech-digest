// トップページのカレンダー（日付・期間で記事を絞り込む）。依存なしの素の JS。
// build.mjs が最新月のグリッドを HTML で出しておき、このスクリプトは水和・操作・URL の復元を担う。
// データ: <script id="cal-data"> に { articles: [{ d, ad, type, issue, it, no, url, t }] }
//   d = 掲載日（号の発行日、JST の YYYY-MM-DD）。カレンダーの件数はこの日付で数える。
// URL: ?date=YYYY-MM-DD（1日）または ?from=YYYY-MM-DD&to=YYYY-MM-DD（期間）。ほかのクエリ（将来の tag など）は保持する。
// 表示状態: <html class="cal-f"> = 絞り込み中（号の一覧を隠し、PC では横並び）。head の小さなスクリプトが初回に付ける。
(() => {
  'use strict';
  const html = document.documentElement;
  const root = document.getElementById('cal');
  const dataEl = document.getElementById('cal-data');
  if (!root || !dataEl) return;
  let data;
  try { data = JSON.parse(dataEl.textContent); } catch { html.classList.remove('cal-f'); return; }
  const articles = data.articles || [];
  if (!articles.length) { html.classList.remove('cal-f'); return; }

  const results = document.getElementById('cal-results');
  const list = results.querySelector('.cal-list');
  const heading = document.getElementById('cal-results-h');
  const status = document.getElementById('cal-status');
  const hint = document.getElementById('cal-hint');
  const rangeBox = document.getElementById('cal-range');
  const monthLabel = document.getElementById('cal-month');
  const tbody = root.querySelector('tbody');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // ---- dates (all as 'YYYY-MM-DD' strings, computed in UTC to avoid zone drift) ----
  const RE = /^(\d{4})-(\d{2})-(\d{2})$/;
  const toDate = (s) => { const m = s.match(RE); return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])); };
  const iso = (d) => d.toISOString().slice(0, 10);
  const addDays = (s, n) => { const d = toDate(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const valid = (s) => typeof s === 'string' && RE.test(s) && iso(toDate(s)) === s;
  const ym = (s) => s.slice(0, 7);
  const addMonths = (m, n) => iso(new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7) - 1 + n, 1))).slice(0, 7);
  const daysIn = (m) => new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7), 0)).getUTCDate();
  const WD = '日月火水木金土';
  const jp = (s, withYear) => { const d = toDate(s); return `${withYear ? d.getUTCFullYear() + '年' : ''}${d.getUTCMonth() + 1}月${d.getUTCDate()}日（${WD[d.getUTCDay()]}）`; };
  const jpShort = (s) => { const d = toDate(s); return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日`; };
  const todayJst = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // ---- index ----
  const byDay = new Map();
  for (const a of articles) { if (!byDay.has(a.d)) byDay.set(a.d, []); byDay.get(a.d).push(a); }
  const days = [...byDay.keys()].sort();
  // 初期表示は最新記事の月。月送りは今月（JST）まで進める（「今月」プリセットで記事がまだない月も見られるように）。
  const firstMonth = ym(days[0]), latestMonth = ym(days[days.length - 1]);
  const lastMonth = ym(todayJst()) > latestMonth ? ym(todayJst()) : latestMonth;
  const count = (s) => (byDay.get(s) || []).length;

  // ---- state ----
  // sel: null | { from, to }（1日なら from === to）。pending: 期間モードで開始日だけ選んだ状態（このあいだは結果を出さない）。
  const state = { mode: 'day', sel: null, pending: null, month: latestMonth, focus: null };

  // 絞り込み条件の一覧。将来タグなどを足すときはここに述語を追加する。
  const filters = [
    (a) => !state.sel || (a.d >= state.sel.from && a.d <= state.sel.to),
  ];
  const matches = () => articles.filter((a) => filters.every((f) => f(a)))
    .sort((x, y) => (y.d.localeCompare(x.d)) || (y.issue.localeCompare(x.issue)) || (x.no - y.no));

  // ---- presets ----
  const startOfWeek = (s) => addDays(s, -toDate(s).getUTCDay()); // 日曜始まり
  function presetRange(name) {
    const t = todayJst();
    if (name === 'this-week') { const from = startOfWeek(t); return { from, to: addDays(from, 6) }; }
    if (name === 'this-month') return { from: ym(t) + '-01', to: `${ym(t)}-${daysIn(ym(t))}` };
    return null;
  }

  // ---- URL ----
  function readUrl() {
    const q = new URLSearchParams(location.search);
    const date = q.get('date'), from = q.get('from'), to = q.get('to');
    if (valid(date)) return { from: date, to: date, mode: 'day' };
    if (valid(from) && valid(to)) return from <= to ? { from, to, mode: 'range' } : { from: to, to: from, mode: 'range' };
    if (valid(from)) return { from, to: from, mode: 'range' };
    return null;
  }
  function writeUrl(push) {
    const q = new URLSearchParams(location.search);
    q.delete('date'); q.delete('from'); q.delete('to');
    if (state.sel) {
      if (state.sel.from === state.sel.to && state.mode === 'day') q.set('date', state.sel.from);
      else { q.set('from', state.sel.from); q.set('to', state.sel.to); }
    }
    const qs = q.toString();
    const url = location.pathname + (qs ? '?' + qs : '') + location.hash;
    if (url === location.pathname + location.search + location.hash) return;
    history[push ? 'pushState' : 'replaceState'](null, '', url);
  }

  // ---- render calendar (always 6 rows, same markup as build.mjs) ----
  const inSel = (s) => !!state.sel && !state.pending && s >= state.sel.from && s <= state.sel.to;
  function renderCalendar() {
    const m = state.month;
    const startWd = toDate(m + '-01').getUTCDay();
    const nDays = daysIn(m);
    const t = todayJst();
    if (!state.focus || ym(state.focus) !== m) {
      state.focus = (state.pending && ym(state.pending) === m && state.pending) || (state.sel && ym(state.sel.from) === m && state.sel.from) || (ym(t) === m && t) || days.filter((d) => ym(d) === m).pop() || m + '-01';
    }
    const total = days.filter((d) => ym(d) === m).reduce((n, d) => n + count(d), 0);
    monthLabel.innerHTML = `${+m.slice(0, 4)}年${+m.slice(5, 7)}月<span class="visually-hidden">、記事${total}件</span>`;
    root.querySelector('[data-step="-1"]').disabled = m <= firstMonth;
    root.querySelector('[data-step="1"]').disabled = m >= lastMonth;
    let out = '';
    for (let i = 0; i < 42; i++) {
      if (i % 7 === 0) out += i ? '</tr><tr>' : '<tr>';
      const day = i - startWd + 1;
      if (day < 1 || day > nDays) { out += '<td></td>'; continue; }
      const s = `${m}-${String(day).padStart(2, '0')}`;
      const wd = i % 7, n = count(s);
      const cls = ['day'];
      if (!n) cls.push('zero');
      if (wd === 0 || day === 1) cls.push('rs');
      if (wd === 6 || day === nDays) cls.push('re');
      if (s === t) cls.push('today');
      const sel = inSel(s), endpoint = sel && (s === state.sel.from || s === state.sel.to);
      if (sel) { cls.push('in'); if (s === state.sel.from) cls.push('start'); if (s === state.sel.to) cls.push('end'); }
      if (state.pending === s) cls.push('pending');
      const label = [`${jpShort(s)}（${WD[wd]}）、記事${n}件`];
      if (s === t) label.push('今日');
      if (state.pending === s) label.push('期間の開始日');
      else if (sel && state.sel.from !== state.sel.to) label.push(s === state.sel.from ? '選択中の期間の開始日' : s === state.sel.to ? '選択中の期間の終了日' : '選択中の期間');
      // aria-pressed は「押した日」（1日選択・期間の両端・開始日）だけ。期間の中間日はラベルで伝える。
      const pressed = state.pending === s || (sel && (state.sel.from === state.sel.to || endpoint));
      out += `<td><button type="button" class="${cls.join(' ')}" data-date="${s}" aria-label="${label.join('、')}" aria-pressed="${pressed}" tabindex="${s === state.focus ? 0 : -1}"${s === t ? ' aria-current="date"' : ''}><span class="dn">${day}</span><span class="cnt" aria-hidden="true">${n || ''}</span></button></td>`;
    }
    tbody.innerHTML = out + '</tr>';
  }

  // ---- render results ----
  function fade(el) {
    if (!html.classList.contains('cal-anim') || reduceMotion.matches) return;
    el.classList.remove('cal-fade'); void el.offsetWidth; el.classList.add('cal-fade');
  }
  function renderControls() {
    for (const b of root.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode));
    rangeBox.hidden = state.mode !== 'range';
    hint.textContent = state.pending ? `開始日：${jp(state.pending)}。終了日をタップしてください。` : '開始日と終了日をタップしてください。';
    for (const b of root.querySelectorAll('[data-preset]')) {
      const r = presetRange(b.dataset.preset);
      b.setAttribute('aria-pressed', String(!!(state.sel && !state.pending && r && r.from === state.sel.from && r.to === state.sel.to)));
    }
  }
  function renderResults(moveFocus) {
    const wasFiltered = html.classList.contains('cal-f');
    const filtered = !!(state.sel || state.pending);
    html.classList.toggle('cal-f', filtered);
    if (!filtered) {
      if (wasFiltered) fade(document.querySelector('.tabs'));
      return;
    }
    if (state.pending) {
      // 期間の途中: 古い結果は消し、開始日だけ選んでいることを示す
      heading.innerHTML = `${jp(state.pending, true)}〜<span class="cal-n">終了日を選択中</span>`;
      list.innerHTML = '<li class="cal-wait">カレンダーで終了日をタップすると、その期間の記事を表示します。</li>';
      fade(results);
      status.textContent = `開始日に${jp(state.pending)}を選びました。終了日を選んでください。`;
      return;
    }
    const hits = matches();
    const { from, to } = state.sel;
    const label = from === to ? `${jp(from, true)}の記事` : `${jp(from, true)}〜${jp(to, from.slice(0, 4) !== to.slice(0, 4))}の記事`;
    heading.innerHTML = `${label}<span class="cal-n">${hits.length}件</span>`;
    list.innerHTML = hits.length ? hits.map((a) => `<li class="cal-item ${a.type}">
  <a href="${a.url}">
    <span class="meta"><span class="badge ${a.type}">${a.type === 'extra' ? '号外' : '週刊'}</span><time datetime="${a.d}">${jp(a.d)}</time><span class="sep">·</span><span>No.${a.no}</span></span>
    <span class="cal-title">${esc(a.t)}</span>
    <span class="cal-issue">${esc(a.it)}</span>
  </a>
</li>`).join('') : '<li class="empty">この期間の記事はありません。前後の日付や、ほかの月も見てみてください。</li>';
    fade(results);
    status.textContent = `${label}、${hits.length}件を表示しています。`;
    if (moveFocus) heading.focus({ preventScroll: true });
  }

  function render(opts = {}) { renderCalendar(); renderControls(); renderResults(opts.moveFocus); if (opts.focusCell) focusCell(); }
  function focusCell() { const b = tbody.querySelector(`[data-date="${state.focus}"]`); if (b) b.focus(); }

  // ---- actions ----
  function clear() {
    state.sel = null; state.pending = null;
    writeUrl(true);
    render();
    status.textContent = '絞り込みを解除しました。すべての号を表示しています。';
  }
  function setMode(mode) {
    if (state.mode === mode) return;
    state.mode = mode;
    if (mode === 'range') {
      // 1日を選んでいたら、それを期間の開始日にする（古い結果は消す）
      if (state.sel && state.sel.from === state.sel.to) { state.pending = state.sel.from; state.sel = null; writeUrl(true); }
    } else if (state.pending) {
      // 開始日だけ選んだ途中なら、その日を1日選択にする
      state.sel = { from: state.pending, to: state.pending }; state.pending = null; writeUrl(true);
    } else if (state.sel && state.sel.from === state.sel.to) writeUrl(false);
    render();
  }
  function onDay(s) {
    state.focus = s;
    if (state.mode === 'day') {
      if (state.sel && state.sel.from === s && state.sel.to === s) { clear(); focusCell(); return; }
      state.sel = { from: s, to: s }; state.pending = null; writeUrl(true);
    } else if (!state.pending) {
      state.pending = s; state.sel = null; writeUrl(true);
    } else {
      const a = state.pending, b = s;
      state.sel = a <= b ? { from: a, to: b } : { from: b, to: a };
      state.pending = null; writeUrl(true);
    }
    render({ focusCell: true });
  }
  function preset(name) {
    const r = presetRange(name);
    if (!r) return;
    state.mode = 'range'; state.sel = r; state.pending = null;
    writeUrl(true);
    state.month = ym(r.to) > lastMonth ? (ym(r.from) > lastMonth ? lastMonth : ym(r.from)) : ym(r.to);
    if (state.month < firstMonth) state.month = firstMonth;
    state.focus = null;
    render({ moveFocus: true });
  }

  const interacted = () => html.classList.add('cal-anim');
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    interacted();
    if (b.dataset.date) onDay(b.dataset.date);
    else if (b.dataset.step) { state.month = addMonths(state.month, +b.dataset.step); state.focus = null; renderCalendar(); }
    else if (b.dataset.mode) setMode(b.dataset.mode);
    else if (b.dataset.preset) preset(b.dataset.preset);
  });
  results.addEventListener('click', (e) => { if (e.target.closest('[data-clear]')) { interacted(); clear(); focusCell(); } });

  // キーボード: 矢印キーで日付を移動、Home/End で週の端、PageUp/PageDown で前後の月、Esc で期間選択の取り消し
  tbody.addEventListener('keydown', (e) => {
    const b = e.target.closest('[data-date]');
    if (!b) return;
    const s = b.dataset.date;
    const wd = toDate(s).getUTCDay();
    const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -wd, End: 6 - wd };
    let next;
    if (e.key in moves) next = addDays(s, moves[e.key]);
    else if (e.key === 'PageUp' || e.key === 'PageDown') {
      const m = addMonths(ym(s), e.key === 'PageUp' ? -1 : 1);
      next = `${m}-${String(Math.min(+s.slice(8), daysIn(m))).padStart(2, '0')}`;
    } else if (e.key === 'Escape' && state.pending) { interacted(); state.pending = null; render({ focusCell: true }); e.preventDefault(); return; }
    else return;
    e.preventDefault();
    if (ym(next) < firstMonth || ym(next) > lastMonth) return;
    state.focus = next;
    if (ym(next) !== state.month) { state.month = ym(next); renderCalendar(); }
    else for (const c of tbody.querySelectorAll('[data-date]')) c.tabIndex = c.dataset.date === next ? 0 : -1;
    focusCell();
  });

  function restore() {
    const r = readUrl();
    state.pending = null;
    if (r) { state.mode = r.mode; state.sel = { from: r.from, to: r.to }; state.month = ym(r.from); }
    else { state.sel = null; state.month = latestMonth; }
    if (state.month < firstMonth) state.month = firstMonth;
    if (state.month > lastMonth) state.month = lastMonth;
    state.focus = null;
    render();
  }
  window.addEventListener('popstate', restore);
  restore();
})();
