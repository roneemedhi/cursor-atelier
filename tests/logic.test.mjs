import test from'node:test';import assert from'node:assert';import{cursorSvg,cursorCss}from'../logic.js';test('cursor',()=>{assert.match(cursorSvg('heart','#f00','#fff',40),/<svg/);assert.match(cursorCss('<svg/>'),/cursor:/)})
import fs from'node:fs';
test('release fixes: inline logic, initial state, no stretched theme pill',()=>{
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert.match(html,/#theme\{align-self:flex-start/);
 assert.doesNotMatch(html,/from'\.\/logic\.js'/);
 assert.match(html,/© Ronee Medhi/);
});
