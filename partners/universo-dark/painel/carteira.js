import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getAuth, setPersistence, browserSessionPersistence, signInWithEmailAndPassword, onAuthStateChanged, signOut, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';

const auth = getAuth(initializeApp({
      apiKey: "AIzaSyBs5nRf528evxnNQUIsxf8Ygrkzxi1KEv4",
      authDomain: "winf-auth.firebaseapp.com",
      projectId: "winf-auth",
      storageBucket: "winf-auth.appspot.com",
      messagingSenderId: "218399040481",
      appId: "1:218399040481:web:1f971f1a71a70812c728a0"
  }));
const byId = id => document.getElementById(id);
const form = byId('acesso');
const status = byId('status');
const reports = byId('fechamentos');
const money = value => (value / 100).toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
let request;
let generation = 0;

function renderReport(item) {
  const article = document.createElement('article');
  article.className = 'box';
  const heading = document.createElement('h3');
  heading.textContent = item.titulo;
  const info = document.createElement('p');
  info.textContent = [item.trimestre, item.modalidade === 'importacao' ? 'Importação' : 'Expansão', item.lote].join(' · ');
  article.append(heading, info);
  const dl = document.createElement('dl');
  const rows = [];
  if (item.modalidade === 'importacao') {
    const unit = item.unidadeEstoque === 'metros' ? ' m' : ' bobinas';
    rows.push(['Estoque inicial', item.saldoInicial + unit], ['Entradas', item.recebidas + unit], ['Saídas', item.vendidas + unit], ['Estoque final', item.estoqueFinal + unit]);
  }
  rows.push(['Vendas recebidas', money(item.vendasRecebidasCentavos)], ['Custos', money(item.custosCentavos)], ['Despesas e tributos', money(item.despesasCentavos)], ['Resultado apurado', money(item.resultadoCentavos)], ['Reservas', money(item.reservasCentavos)], ['Sua participação apurada', money(item.participacaoCentavos)]);
  for (const [label,value] of rows) {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = label; dd.textContent = value; dl.append(dt,dd);
  }
  article.append(dl);
  return article;
}

function renderPosition(item) {
  const article = document.createElement('article');
  article.className = 'box';
  const heading = document.createElement('h3');
  heading.textContent = item.titulo;
  const details = document.createElement('p');
  details.textContent = [item.modalidade === 'importacao' ? 'Importação' : 'Expansão territorial', item.referencia].join(' · ');
  const balance = document.createElement('p');
  balance.textContent = 'Seu aporte conciliado: ' + money(item.aportadoCentavos);
  article.append(heading, details, balance);
  if (item.modalidade === 'importacao') {
    const stock = document.createElement('p');
    const format = value => Number(value).toLocaleString('pt-BR') + ' m';
    stock.textContent = 'Lote recebido: ' + format(item.entradaMetros) + ' · Entregue pela Black Shop™: ' + format(item.saidaMetros) + ' · Saldo físico: ' + format(item.entradaMetros - item.saidaMetros);
    article.append(stock);
  }
  return article;
}

function section(title, items, render) {
  const group = document.createElement('section');
  const heading = document.createElement('h2');
  heading.textContent = title;
  group.append(heading, ...items.map(render));
  return group;
}

async function showAccount(user) {
  const current = ++generation;
  request?.abort();
  reports.replaceChildren();
  form.hidden = Boolean(user);
  byId('conta').hidden = !user;
  byId('email-ativo').textContent = user?.email || '';
  status.textContent = '';
  if (!user) return;
  request = new AbortController();
  const signal = request.signal;
  status.textContent = 'Consultando sua carteira…';
  try {
    const token = await user.getIdToken();
    const get = route => fetch('https://winf-node.onrender.com/api/universo-dark/' + route, {
      headers:{ Authorization:'Bearer ' + token }, cache:'no-store', signal
    });
    const results = await Promise.all([get('carteira'), get('posicoes')]);
    if (current !== generation) return;
    for (const result of results) {
      if (result.ok) continue;
      if (result.status === 403) throw Error('Esta conta ainda não foi habilitada como investidor. Entre em contato com a WINF.');
      if (result.status === 401) throw Error('Sua sessão expirou. Saia e entre novamente.');
      throw Error('O serviço de fechamentos está indisponível. Tente atualizar.');
    }
    const [data, positions] = await Promise.all(results.map(response => response.json()));
    if (current !== generation) return;
    const groups = [];
    if (positions.posicoes.length) groups.push(section('Minhas operações', positions.posicoes, renderPosition));
    if (data.fechamentos.length) groups.push(section('Fechamentos trimestrais', data.fechamentos, renderReport));
    reports.replaceChildren(...groups);
    status.textContent = data.fechamentos.length ? 'Fechamentos publicados pela WINF.' : 'Sua carteira ainda não tem fechamentos publicados.';
  } catch (error) {
    if (current === generation) status.textContent = error instanceof TypeError ? 'Falha de conexão. Tente atualizar.' : error.message;
  }
}

try {
  await setPersistence(auth,browserSessionPersistence);
  onAuthStateChanged(auth, showAccount);
  byId('entrar').disabled = false;
  byId('recuperar').disabled = false;
} catch { status.textContent = 'Não foi possível iniciar a autenticação neste navegador.'; }

form.addEventListener('submit', async event => {
  event.preventDefault();
  byId('entrar').disabled = true;
  try { await signInWithEmailAndPassword(auth, byId('email').value.trim(), byId('senha').value); }
  catch { status.textContent = 'Não foi possível entrar. Confira o e-mail, a senha e sua conexão.'; }
  finally { byId('senha').value = ''; byId('entrar').disabled = false; }
});
byId('recuperar').addEventListener('click', async () => {
  if (!byId('email').reportValidity()) return;
  try {
    await sendPasswordResetEmail(auth,byId('email').value.trim());
    status.textContent = 'Se houver conta para esse e-mail, verifique as instruções na sua caixa de entrada.';
  } catch { status.textContent = 'Não foi possível solicitar a recuperação agora.'; }
});
byId('sair').addEventListener('click', () => signOut(auth));
byId('atualizar').addEventListener('click', () => showAccount(auth.currentUser));
