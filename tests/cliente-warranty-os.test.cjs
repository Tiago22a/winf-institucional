const test=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=readFileSync(path.join(__dirname,'../cliente/index.html'),'utf8');
const result={innerHTML:'',classList:{remove(){}},scrollIntoView(){}};
const context=vm.createContext({document:{getElementById:()=>result},lucide:{createIcons(){}},
 sanitizeText:v=>String(v??'').replace(/[<&>]/g,ch=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[ch])),
 formatDateBR:v=>v||'—',formatCityDisplay:(city,uf)=>city+' / '+uf});
vm.runInContext(html.slice(html.indexOf('function renderWarranty(w)'), html.indexOf('function renderQuote(q)')),context);
test('customer print view shows the public O.S. code without private document ID',()=>{
 context.renderWarranty({id:'CERT',serviceOrderRef:'ABC123',serviceOrderId:'PRIVATE-DOC'});
 assert.match(result.innerHTML,/Ordem de Serviço vinculada[\s\S]*#ABC123/);
 assert.doesNotMatch(result.innerHTML,/PRIVATE-DOC/);
});
test('legacy and invalid references do not show an empty or unsafe field',()=>{
 for(const serviceOrderRef of [undefined,'','<script>']){
  context.renderWarranty({id:'CERT',serviceOrderRef});
  assert.doesNotMatch(result.innerHTML,/Ordem de Serviço vinculada/);
 }
});
test('only the shared site return arrow remains',()=>{
 assert.equal((html.match(/\bdata-winf-return\b/g)||[]).length,1);
 assert.doesNotMatch(html,/onclick="goBack\(\)"|data-lucide="chevron-left"/);
});
