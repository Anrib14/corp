import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('all browser assets use the displayed release version', () => {
  const read = file => readFileSync(new URL('../'+file, import.meta.url), 'utf8');
  const html = read('index.html');
  const version = html.match(/TOOLKIT \/ v([\d.]+)/)[1];
  for (const asset of ['style.css','app.mjs']) assert.ok(html.includes('"'+asset+'?v='+version+'"'));
  for (const module of ['app.mjs','analytics.mjs']) {
    for (const [,path] of read(module).matchAll(/from ['"](\.\/[^'"]+)['"]/g)) {
      assert.ok(path.endsWith('?v='+version), path);
      read(path.split('?')[0]);
    }
  }
});
