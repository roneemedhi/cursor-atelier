import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import { cursorSvg, cursorCss } from '../logic.js';

test('cursor', () => {
  assert.match(cursorSvg('heart', '#f00', '#fff', 40), /<svg/);
  assert.match(cursorCss('<svg/>'), /cursor:/);
});

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('release fixes: inline logic, initial state, no stretched theme pill', () => {
  assert.match(html, /#theme\{align-self:flex-start/);
  assert.doesNotMatch(html, /from'\.\/logic\.js'/);
  assert.match(html, /© Ronee Medhi/);
});

test('ui audit: semantic tokens, no-FOUC theme init, focus, hex labels, exact CSS panel', () => {
  for (const token of ['--bg-primary', '--bg-surface', '--text-primary', '--text-secondary', '--border-subtle', '--accent-primary']) {
    assert.match(html, new RegExp(token.replace(/-/g, '\\-') + ':'));
  }
  assert.match(html, /\[data-theme="dark"\]/);
  // theme resolved in <head> before the stylesheet paints
  assert.ok(html.indexOf('prefers-color-scheme') < html.indexOf('<style>'));
  assert.match(html, /aria-pressed/);
  assert.match(html, /:focus-visible\{outline:3px/);
  assert.match(html, /id="colorHex"/);
  assert.match(html, /id="outlineHex"/);
  // exact CSS must wrap inside its panel instead of widening the page
  assert.match(html, /pre\{[^}]*overflow-wrap:anywhere/);
  assert.doesNotMatch(html, /data:image\/svg\+xml,\.\.\./);
  // secondary button text token flips with theme (was white-on-white in dark)
  assert.match(html, /button\.secondary\{background:var\(--secondary-bg\);color:var\(--secondary-text\)\}/);
});
