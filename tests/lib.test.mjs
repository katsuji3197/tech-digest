import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  esc,
  parseFrontmatter,
  ytId,
  fmtDate,
  badge,
  rfc822Jst,
  issueNav,
  cjkBold,
  textLen,
  absUrl,
  isoJst,
  xmlDate,
  fmtBytes,
} from '../scripts/lib.mjs';

describe('esc', () => {
  it('escapes HTML special characters', () => {
    assert.equal(
      esc('<a href="x">&</a>'),
      '&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;',
    );
  });

  it('treats null and undefined as empty', () => {
    assert.equal(esc(null), '');
    assert.equal(esc(undefined), '');
  });
});

describe('parseFrontmatter', () => {
  it('parses fields and separates the body', () => {
    const { data, body } = parseFrontmatter(
      '---\ntitle: Hello\ndate: 2026-12-19\n---\nBody\n',
      'index.md',
    );
    assert.deepEqual(data, { title: 'Hello', date: '2026-12-19' });
    assert.equal(body, 'Body\n');
  });

  it('strips surrounding quotes', () => {
    const { data } = parseFrontmatter('---\ntitle: "Hello"\n---\n', 'index.md');
    assert.equal(data.title, 'Hello');
  });

  it('throws when frontmatter is missing', () => {
    assert.throws(() => parseFrontmatter('# Hello\n', 'index.md'), /frontmatter/);
  });
});

describe('ytId', () => {
  it('extracts ids from watch, short, and shorts URLs', () => {
    assert.equal(ytId('https://www.youtube.com/watch?v=abc123XYZ'), 'abc123XYZ');
    assert.equal(ytId('https://youtu.be/abc123XYZ?t=10'), 'abc123XYZ');
    assert.equal(ytId('https://www.youtube.com/shorts/abc123XYZ'), 'abc123XYZ');
  });

  it('returns null for non-YouTube and invalid URLs', () => {
    assert.equal(ytId('https://example.com/watch?v=abc123XYZ'), null);
    assert.equal(ytId('not a url'), null);
  });
});

describe('dates', () => {
  it('formats a Japanese date with weekday', () => {
    assert.equal(fmtDate('2026-12-19'), '2026年12月19日（土）');
  });

  it('uses weekly and extra default times in JST', () => {
    assert.equal(
      rfc822Jst('2026-12-19', '', 'weekly'),
      'Sat, 19 Dec 2026 09:05:00 +0900',
    );
    assert.equal(
      rfc822Jst('2026-12-19', '', 'extra'),
      'Sat, 19 Dec 2026 18:09:00 +0900',
    );
    assert.equal(isoJst('2026-12-19', '7:03', 'weekly'), '2026-12-19T07:03:00+09:00');
  });

  it('returns empty for invalid dates', () => {
    assert.equal(rfc822Jst('2026/12/19', '', 'weekly'), '');
    assert.equal(isoJst('invalid', '', 'weekly'), '');
    assert.equal(xmlDate('invalid'), '');
    assert.equal(xmlDate('2026-12-19T09:05:00+09:00'), '2026-12-19');
  });
});

describe('cjkBold', () => {
  it('converts bold next to Japanese punctuation', () => {
    assert.equal(
      cjkBold('**非推奨（deprecated）**に'),
      '<strong>非推奨（deprecated）</strong>に',
    );
  });

  it('does not convert inside inline code', () => {
    assert.equal(cjkBold('`**x**` と **y**'), '`**x**` と <strong>y</strong>');
  });
});

describe('misc helpers', () => {
  it('counts text without tags, whitespace, or pre blocks', () => {
    assert.equal(textLen('<p>あ い</p><pre>ignored</pre>'), 2);
  });

  it('formats byte boundaries', () => {
    assert.equal(fmtBytes(1023), '1023 B');
    assert.equal(fmtBytes(1024), '1.0 KB');
    assert.equal(fmtBytes(1024 * 1024), '1.00 MB');
  });

  it('makes site paths absolute and leaves external URLs alone', () => {
    assert.equal(absUrl('/images/a.png'), 'https://tech-digest-psi.vercel.app/images/a.png');
    assert.equal(absUrl('images/a.png'), 'https://tech-digest-psi.vercel.app/images/a.png');
    assert.equal(absUrl('https://example.com/a.png'), 'https://example.com/a.png');
    assert.equal(absUrl(''), '');
  });

  it('renders weekly and extra badges', () => {
    assert.match(badge('extra'), /号外/);
    assert.match(badge('weekly'), /週刊/);
  });

  it('renders issue navigation only when a neighbour exists', () => {
    const issues = [
      { issue: '2026-12-19', title: 'New' },
      { issue: '2026-12-12', title: 'Old' },
    ];
    assert.match(issueNav(issues, 0), /\/posts\/2026-12-12\//);
    assert.match(issueNav(issues, 1), /\/posts\/2026-12-19\//);
    assert.equal(issueNav([issues[0]], 0), '');
  });
});
