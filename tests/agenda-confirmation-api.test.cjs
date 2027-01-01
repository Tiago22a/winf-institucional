const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.resolve(__dirname,'../confirmar/index.html'),'utf8');
test('public confirmation uses backend capability and does not read arbitrary public quote or Firestore day',()=>{
 assert.match(html,/api\/agenda\/confirmation\//);
 assert.match(html,/request\('preview'\)/);
 assert.match(html,/request\('confirm'\)/);
 assert.doesNotMatch(html,/orcamentosPublicos|firebase-firestore|updateDoc|location.hash/);
 assert.match(html,/referrerPolicy:'no-referrer'/);
 assert.match(html,/body:JSON.stringify\(credentials\)/);
});
test('confirmation button appears after validated response and unavailable link hides information',()=>{
 assert.match(html,/if \(result.day !== day \|\| result.time !== time\) return unavailable\(\)/);
 assert.match(html,/button.hidden = slot.hidden = false/);
 assert.match(html,/if \(error.invalid\) return unavailable\(\)/);
 assert.match(html,/panel.hidden = true/);
});
