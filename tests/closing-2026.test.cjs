'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = p => fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('public system branding is WINF ONE, not WINF OS', () => {
  for (const p of ['partners/ecossistema/index.html','partners/carro-midia/index.html','ghost-shop/index.html','ghost-shop/vitrine/index.html']) {
    assert.match(read(p), /WINF ONE/);
    assert.doesNotMatch(read(p), /WINF OS(?:™|\b)/);
  }
});
test('Wraith collection and territorial vitrine anchors actually exist', () => {
  assert.match(read('aerocore/wraith/index.html'), /href="\/aerocore\/#arsenal"/);
  assert.equal((read('aerocore/index.html').match(/id="arsenal"/g)||[]).length,1);
  assert.match(read('aerocore/onde-comprar/index.html'), /href="\/onde-comprar\/#vitrine-territorios"/);
  assert.equal((read('onde-comprar/index.html').match(/id="vitrine-territorios"/g)||[]).length,1);
  const js=read('aerocore/assets/onde-comprar.js');
  assert.match(js, /\['#territorios', '#vitrine-territorios'\]\.includes/);
  assert.match(js, /' cidade com atendimento WINF'/);
  assert.doesNotThrow(()=>new Function(js));
});
test('client confirmation remains nonindexable and suppresses referrers', () => {
  const html=read('confirmar/index.html');
  assert.match(html, /name="robots" content="noindex,nofollow"/);
  assert.match(html, /name="referrer" content="no-referrer"/);
});
