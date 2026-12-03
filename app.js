'use strict';
/* ============ Configuração ============ */
const CHAVE = 'estudos.sete-barras.v1';
const PROVA_ISO = { agente: '2026-12-20', contador: '2027-01-10' };
const ETAPAS = {
  agente: { titulo: 'Etapa 1 — Agente Administrativo', nota: 'Câmara Municipal. Sugestão: terminar antes da prova de 20/12/2026. Ao final, um primeiro contato com Contabilidade Pública.' },
  contador: { titulo: 'Etapa 2 — Contador', nota: 'Prefeitura Municipal. Foco nos conteúdos específicos de Contador, com revisões curtas dos conteúdos gerais. Prova em 10/01/2027.' }
};
const TRACKS = { all: 'Tudo', agente: 'Agente', contador: 'Contador' };
const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const DIAS = ['D','S','T','Q','Q','S','S'];

/* ============ Estado salvo no aparelho ============ */
let S = { done: {}, track: 'all' };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(CHAVE)) || {}); } catch (e) {}
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} };

const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const hojeISO = () => iso(new Date());
const parseISO = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fmtBR = s => { const [y, m, d] = s.split('-'); return `${d}/${m}/${y}`; };
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ============ Índices dos dados ============ */
const INDICE = {}; // id -> { texto, contexto }
ROTEIRO.forEach(b => b.itens.forEach((t, i) => { b.itens[i] = { id: `${b.id}.${i + 1}`, texto: t }; INDICE[`${b.id}.${i + 1}`] = { texto: t, contexto: `Roteiro · ${b.materia}` }; }));
CONTEUDO.forEach(m => m.topicos.forEach(t => { INDICE[t.id] = { texto: t.texto, contexto: `Conteúdo · ${m.nome}` }; }));

/* Ligações roteiro <-> edital: tópico ligado = estudado quando todos os itens ligados (de uma mesma etapa) estão marcados */
const ETAPA_DO_BLOCO = Object.fromEntries(ROTEIRO.map(b => [b.id, b.etapa]));
const TOPICO_ITENS = {}; // topico -> { etapa: [itens] }
Object.entries(LIGACOES).forEach(([top, itens]) => {
  if (!INDICE[top]) console.warn('Tópico inexistente em LIGACOES:', top);
  itens.forEach(it => {
    if (!INDICE[it]) { console.warn('Item inexistente em LIGACOES:', it); return; }
    const g = (TOPICO_ITENS[top] = TOPICO_ITENS[top] || {});
    (g[ETAPA_DO_BLOCO[it.split('.')[0]]] = g[ETAPA_DO_BLOCO[it.split('.')[0]]] || []).push(it);
  });
});
const itensDoTopico = top => [...new Set(Object.values(TOPICO_ITENS[top]).flat())];
const isDone = id => TOPICO_ITENS[id] ? Object.values(TOPICO_ITENS[id]).some(g => g.every(i => S.done[i])) : !!S.done[id];

// Backup/versão antiga: tópico ligado marcado direto -> passa a valer nos itens do roteiro
Object.keys(S.done).forEach(id => { if (TOPICO_ITENS[id]) { itensDoTopico(id).forEach(i => { S.done[i] = S.done[i] || S.done[id]; }); delete S.done[id]; } });

const blocosVisiveis = () => ROTEIRO.filter(b => S.track === 'all' || b.etapa === S.track);
const tagVisivel = tag => S.track === 'all' || tag === 'COMUM' || (S.track === 'agente' && tag === 'CÂMARA') || (S.track === 'contador' && tag === 'CONTADOR');
const topicosVisiveis = m => m.topicos.filter(t => tagVisivel(t.tag));
const feitos = ids => ids.filter(isDone).length;
const blocoIds = b => b.itens.map(i => i.id);
const blocoCompleto = b => feitos(blocoIds(b)) === b.itens.length;

/* ============ Ações ============ */
function marcar(ids, valor) {
  const hoje = hojeISO();
  ids = [...new Set(ids.flatMap(id => TOPICO_ITENS[id] ? itensDoTopico(id) : [id]))];
  ids.forEach(id => { if (valor) { if (!S.done[id]) S.done[id] = hoje; } else delete S.done[id]; });
  salvar();
  const r = rotaAtual();
  if (r === 'roteiro' || r === 'conteudo') { // atualiza só o que mudou, para não reiniciar um vídeo em andamento
    const novo = document.createElement('div'); novo.innerHTML = TELAS[r]();
    morph(view, novo);
  } else render();
}

function morph(a, b) { // sincroniza o DOM atual (a) com o novo (b), sem tocar em .videos nem no estado "open"
  const ac = [...a.childNodes], bc = [...b.childNodes];
  if (ac.length !== bc.length) { a.replaceChildren(...bc); return; }
  ac.forEach((x, i) => {
    const y = bc[i];
    if (x.nodeName !== y.nodeName) { x.replaceWith(y); return; }
    if (x.nodeType === 3) { if (x.data !== y.data) x.data = y.data; return; }
    if (x.nodeType !== 1 || x.classList.contains('videos')) return;
    [...x.attributes].forEach(at => { if (at.name !== 'open' && !y.hasAttribute(at.name)) x.removeAttribute(at.name); });
    [...y.attributes].forEach(at => { if (at.name !== 'open' && x.getAttribute(at.name) !== at.value) x.setAttribute(at.name, at.value); });
    if (x.type === 'checkbox') x.checked = y.checked;
    morph(x, y);
  });
}

/* ============ Componentes ============ */
const barra = (pct, ok) => `<div class="bar ${ok ? 'ok' : ''}" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>`;
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const chev = '<svg class="chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
const tagHTML = t => `<span class="tag ${t.toLowerCase().replace('â', 'a')}">${t}</span>`;

function diasAte(isoStr) {
  const h = parseISO(hojeISO());
  return Math.round((parseISO(isoStr) - h) / 864e5);
}

function sequencia() { // dias seguidos estudando, terminando hoje ou ontem
  const dias = new Set(Object.values(S.done));
  let d = parseISO(hojeISO()), n = 0;
  if (!dias.has(iso(d))) d.setDate(d.getDate() - 1);
  while (dias.has(iso(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/* ============ Telas ============ */
const abertos = new Set(); // blocos abertos (para não fechar ao marcar)
const abertasMat = new Set();
let mesCal = new Date(); mesCal.setDate(1);
let diaSel = hojeISO();

function telaInicio() {
  const vis = blocosVisiveis();
  const proximo = vis.find(b => !blocoCompleto(b));
  const totalIt = vis.reduce((n, b) => n + b.itens.length, 0);
  const feitosIt = vis.reduce((n, b) => n + feitos(blocoIds(b)), 0);
  const blocosOk = vis.filter(blocoCompleto).length;
  const mats = CONTEUDO.map(m => topicosVisiveis(m)).flat();
  const matOk = feitos(mats.map(t => t.id));
  const hoje = hojeISO();
  const hojeN = Object.values(S.done).filter(d => d === hoje).length;
  const provas = Object.keys(PROVA_ISO).filter(k => S.track === 'all' || S.track === k);

  const instalar = (() => {
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    if (standalone || !ios) return '';
    return '<div class="hint">📲 Para instalar no iPhone/iPad: toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.</div>';
  })();

  return `<div class="stack">
    <div class="hero"><h2>Olá! 👋</h2><div class="muted">Sem pressa e sem data fixa: vá marcando o que já estudou.</div></div>

    <div class="grid2">${provas.map(k => {
      const n = diasAte(PROVA_ISO[k]);
      return `<div class="card countdown"><div class="n">${n > 0 ? n : n === 0 ? 'Hoje' : '—'}</div>
        <div class="t">${n > 0 ? (n === 1 ? 'dia' : 'dias') + ' para a prova' : n === 0 ? 'é dia de prova!' : 'prova realizada'}</div>
        <div class="d"><b>${k === 'agente' ? 'Agente Administrativo' : 'Contador'}</b><br>${fmtBR(PROVA_ISO[k])}</div></div>`;
    }).join('')}</div>

    <div class="card next">
      <span class="lbl">Próximo passo</span>
      ${proximo ? `<span class="nm">${esc(proximo.materia)}</span>
        <span class="muted small-t">${ETAPAS[proximo.etapa].titulo} · ${feitos(blocoIds(proximo))}/${proximo.itens.length} tópicos</span>
        <ul>${proximo.itens.filter(i => !isDone(i.id)).slice(0, 4).map(i => `<li>${esc(i.texto)}</li>`).join('')}</ul>
        <div><a class="btn primary" href="#roteiro" data-abrir="${proximo.id}">Abrir no roteiro</a></div>`
        : `<span class="nm">Roteiro concluído 🎉</span><span class="muted">Use o tempo restante para revisar e fazer questões.</span>`}
    </div>

    <div class="card stat">
      <div><div class="n">${hojeN}</div><div class="t">tópicos hoje</div></div>
      <div><div class="n">${sequencia()}</div><div class="t">dias seguidos</div></div>
      <div><div class="n">${new Set(Object.values(S.done)).size}</div><div class="t">dias estudados</div></div>
    </div>

    <div class="card">
      <div class="prog-row"><b>Roteiro</b><span class="muted small-t">${blocosOk}/${vis.length} blocos · ${pct(feitosIt, totalIt)}%</span></div>
      ${barra(pct(feitosIt, totalIt))}
      <div class="prog-row" style="margin-top:14px"><b>Conteúdo do edital</b><span class="muted small-t">${matOk}/${mats.length} tópicos · ${pct(matOk, mats.length)}%</span></div>
      ${barra(pct(matOk, mats.length), true)}
    </div>
    ${instalar}
    <div class="card"><h3 style="font-size:1rem;margin-bottom:6px">Seus dados</h3>
      <p class="muted small-t" style="margin:0 0 10px">Tudo fica salvo só neste aparelho. Faça um backup de vez em quando.</p>
      <div class="foot">
        <button class="btn small" data-act="exportar">Exportar backup</button>
        <button class="btn small" data-act="importar">Importar backup</button>
        <button class="btn small danger" data-act="zerar">Zerar progresso</button>
      </div>
    </div>
  </div>`;
}

function telaRoteiro() {
  const etapas = ['agente', 'contador'].filter(k => S.track === 'all' || S.track === k);
  const html = etapas.map(k => {
    const bl = ROTEIRO.filter(b => b.etapa === k);
    const ok = bl.filter(blocoCompleto).length;
    const prova = PROVAS.find(p => p.etapa === k);
    return `<div class="group-h"><h2>${ETAPAS[k].titulo}</h2><span class="sub">${ok}/${bl.length} blocos</span></div>
      <p class="group-note">${ETAPAS[k].nota}</p>
      ${bl.map(blocoHTML).join('')}
      <div class="prova"><span style="font-size:1.4rem">🎯</span><div><b>Prova — ${fmtBR(PROVA_ISO[k])}</b><span class="muted small-t">${esc(prova.texto)}</span></div></div>`;
  }).join('');
  return `<div class="hint">Os blocos estão em ordem sugerida, mas <b>sem datas</b>: estude no seu ritmo. Toque no bloco para ver os tópicos e marque o que já viu. O que você marca aqui também aparece como estudado na aba <b>Conteúdo</b>, e vice-versa.</div>${html}`;
}

function blocoHTML(b) {
  const n = feitos(blocoIds(b)), t = b.itens.length, done = n === t;
  const estado = done ? 'chk' : n ? 'chk mixed' : 'chk';
  return `<details class="blk ${done ? 'done' : ''}" id="${b.id}" data-id="${b.id}" ${abertos.has(b.id) ? 'open' : ''}>
    <summary>
      <input type="checkbox" class="${estado}" data-bloco="${b.id}" ${done ? 'checked' : ''} aria-label="Marcar bloco inteiro: ${esc(b.materia)}">
      <div class="info"><div class="ttl">${esc(b.materia)}</div>
        <div class="meta">Bloco ${b.n} · ${done ? 'concluído' : n ? `${n} de ${t} tópicos` : `${t} tópicos`}</div></div>
      ${chev}
    </summary>
    <div class="mini"><i style="width:${pct(n, t)}%"></i></div>
    <ul class="itens">${b.itens.map(i => itemHTML(i.id, esc(i.texto))).join('')}</ul>
    ${VIDEOS[b.id] ? `<div class="videos" data-videos="${b.id}">${videosHTML(b.id)}</div>` : ''}
    ${QUESTOES[b.id] ? `<div class="videos questao" data-questao="${b.id}">${questaoHTML(b.id)}</div>` : ''}
  </details>`;
}

/* ---- Questão de prova + resolução em vídeo ---- */
const questaoVideoAberto = {}; // bloco -> true/false
const fmt = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); // **negrito** do original
function questaoHTML(bid) {
  const q = QUESTOES[bid], v = q.video, aberto = !!questaoVideoAberto[bid];
  const player = !aberto ? '' : navigator.onLine === false
    ? `<p class="muted small-t vmsg">Sem internet agora. Os vídeos precisam de conexão.</p>`
    : `<div class="ratio"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?rel=0" title="${esc(v.titulo)}" loading="lazy"
         allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
  return `<h3 class="videos-h">Questão para praticar · ${esc(q.tema)}</h3>
    <p class="qfonte">Questão ${q.numero} · ${esc(q.fonte)}</p>
    <details class="qtexto"><summary>${esc(q.texto.titulo)} (toque para ler)</summary>
      <div class="qtxt">${q.texto.paragrafos.map(p => `<p>${esc(p)}</p>`).join('')}<p class="qcred">${esc(q.texto.fonte)}</p></div></details>
    <p class="qenun">${fmt(q.enunciado)}</p>
    <ol class="qalt">${q.alternativas.map((a, i) => `<li><span class="qlet">${'ABCDE'[i]}</span><span>${fmt(a)}</span></li>`).join('')}</ol>
    <div class="vop ${aberto ? 'on' : ''}">
      <button class="vbtn" data-qvideo="${bid}" aria-expanded="${aberto}">
        <span class="vnum">Vídeo</span>
        <span class="vinfo"><b>Ver a resolução desta questão</b><small>${esc(v.canal)} · ${esc(v.titulo)}</small></span>${chev}
      </button>${player}
      ${aberto ? `<a class="vlink" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">Abrir no YouTube ↗</a>` : ''}
    </div>`;
}

/* ---- Vídeo-aulas (iframe só é criado quando a pessoa toca na opção) ---- */
const videoSel = {}; // bloco -> índice da opção aberta
function videosHTML(bid) {
  const lista = VIDEOS[bid], sel = videoSel[bid];
  return `<h3 class="videos-h">Vídeo-aulas sobre este tema</h3>` + lista.map((v, i) => {
    const aberto = sel === i;
    const player = !aberto ? '' : navigator.onLine === false
      ? `<p class="muted small-t vmsg">Sem internet agora. Os vídeos precisam de conexão: o roteiro e as marcações continuam funcionando offline.</p>`
      : `<div class="ratio"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?rel=0" title="${esc(v.titulo)}" loading="lazy"
           allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
    return `<div class="vop ${aberto ? 'on' : ''}">
      <button class="vbtn" data-video="${bid}" data-op="${i}" aria-expanded="${aberto}">
        <span class="vnum">Opção ${i + 1}</span>
        <span class="vinfo"><b>${esc(v.titulo)}</b><small>${esc(v.canal)} · ${esc(v.cobre)}</small></span>${chev}
      </button>${player}
      ${aberto ? `<a class="vlink" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">Abrir no YouTube ↗</a>` : ''}
    </div>`;
  }).join('');
}

function itemHTML(id, conteudo) {
  const on = isDone(id);
  return `<li class="${on ? 'on' : ''}"><input type="checkbox" class="chk" id="c-${id}" data-item="${id}" ${on ? 'checked' : ''}><label for="c-${id}">${conteudo}</label></li>`;
}

function telaConteudo() {
  const html = CONTEUDO.map(m => {
    const tops = topicosVisiveis(m);
    if (!tops.length) return '';
    const n = feitos(tops.map(t => t.id)), done = n === tops.length;
    return `<details class="blk ${done ? 'done' : ''}" data-mat="${m.id}" ${abertasMat.has(m.id) ? 'open' : ''}>
      <summary>
        <input type="checkbox" class="${done ? 'chk' : n ? 'chk mixed' : 'chk'}" data-materia="${m.id}" ${done ? 'checked' : ''} aria-label="Marcar matéria inteira: ${esc(m.nome)}">
        <div class="info"><div class="ttl">${esc(m.nome)}</div><div class="meta">${n} de ${tops.length} tópicos</div></div>${chev}
      </summary>
      <div class="mini"><i style="width:${pct(n, tops.length)}%"></i></div>
      <ul class="itens">${tops.map(t => itemHTML(t.id, `${tagHTML(t.tag)}${esc(t.texto)}`)).join('')}</ul>
    </details>`;
  }).join('');
  return `<div class="stack">
    <div class="card legend"><span>${tagHTML('COMUM')}nos dois concursos</span><span>${tagHTML('CÂMARA')}Agente</span><span>${tagHTML('CONTADOR')}Contador</span></div>
    <div>${html}</div>
    <p class="muted small-t">Organização editorial a partir dos anexos dos editais; não substitui a leitura do edital oficial.</p>
  </div>`;
}

function telaCalendario() {
  const ano = mesCal.getFullYear(), mes = mesCal.getMonth();
  const porDia = {};
  Object.entries(S.done).forEach(([id, d]) => (porDia[d] = porDia[d] || []).push(id));
  const provaDe = {}; Object.entries(PROVA_ISO).forEach(([k, d]) => provaDe[d] = k);
  const hoje = hojeISO();
  const primeiro = new Date(ano, mes, 1).getDay();
  const dias = new Date(ano, mes + 1, 0).getDate();
  let celulas = DIAS.map(d => `<div class="dow">${d}</div>`).join('');
  for (let i = 0; i < primeiro; i++) celulas += '<div class="day out"></div>';
  for (let d = 1; d <= dias; d++) {
    const k = `${ano}-${pad(mes + 1)}-${pad(d)}`;
    const n = (porDia[k] || []).length;
    const cls = ['day', n ? 'studied' : '', k === hoje ? 'today' : '', k === diaSel ? 'sel' : '', provaDe[k] ? 'exam' : ''].join(' ');
    celulas += `<button class="${cls}" data-dia="${k}" aria-label="${d} de ${MESES[mes]}${n ? ', ' + n + ' tópicos estudados' : ''}${provaDe[k] ? ', dia de prova' : ''}">
      ${d}${n ? '<span class="dot" style="width:' + Math.min(5 + n * 2, 22) + 'px"></span>' : ''}${provaDe[k] ? '<span class="flag">PROVA</span>' : ''}</button>`;
  }
  const doDia = porDia[diaSel] || [];
  const titulo = provaDe[diaSel] ? `<div class="hint" style="margin-bottom:10px">🎯 Prova de ${provaDe[diaSel] === 'agente' ? 'Agente Administrativo' : 'Contador'}</div>` : '';
  const lista = doDia.length
    ? `<ul class="day-list">${doDia.map(id => `<li>${esc(INDICE[id].texto)}<small>${esc(INDICE[id].contexto)}</small></li>`).join('')}</ul>`
    : '<div class="empty">Nada marcado neste dia.</div>';
  return `<div class="stack">
    <div class="card">
      <div class="cal-h"><button class="btn" data-mes="-1" aria-label="Mês anterior">‹</button>
        <h2>${MESES[mes][0].toUpperCase() + MESES[mes].slice(1)} de ${ano}</h2><button class="btn" data-mes="1" aria-label="Próximo mês">›</button></div>
      <div class="cal">${celulas}</div>
      <p class="muted small-t" style="margin:10px 0 0">Os dias ficam verdes quando você marca algo como estudado. Não há tarefas presas a datas.</p>
    </div>
    <div class="card"><h3 style="font-size:1rem;margin-bottom:4px">${fmtBR(diaSel)}${diaSel === hoje ? ' · hoje' : ''}</h3>${titulo}${lista}</div>
  </div>`;
}

/* ============ Render e rotas ============ */
const view = document.getElementById('view');
const TELAS = { inicio: telaInicio, roteiro: telaRoteiro, conteudo: telaConteudo, calendario: telaCalendario };
const rotaAtual = () => { const r = location.hash.slice(1); return TELAS[r] ? r : 'inicio'; };

function render() {
  const y = window.scrollY, r = rotaAtual();
  view.innerHTML = TELAS[r]();
  document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === r));
  document.querySelectorAll('#track button').forEach(b => b.setAttribute('aria-checked', b.dataset.track === S.track));
  window.scrollTo(0, y);
}
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });

/* ============ Eventos ============ */
document.getElementById('track').addEventListener('click', e => {
  const b = e.target.closest('[data-track]'); if (!b) return;
  S.track = b.dataset.track; salvar(); render();
});

view.addEventListener('toggle', e => {
  const d = e.target; if (!d.matches('details.blk')) return;
  const [set, id] = d.dataset.id ? [abertos, d.dataset.id] : [abertasMat, d.dataset.mat];
  d.open ? set.add(id) : set.delete(id);
}, true);

view.addEventListener('click', e => {
  const t = e.target;
  const qv = t.closest('[data-qvideo]');
  if (qv) {
    const bid = qv.dataset.qvideo;
    questaoVideoAberto[bid] = !questaoVideoAberto[bid];
    const cont = qv.closest('.questao'), txt = cont.querySelector('.qtexto')?.open;
    cont.innerHTML = questaoHTML(bid);
    if (txt) cont.querySelector('.qtexto').open = true; // mantém o texto-base aberto
    return;
  }
  const vb = t.closest('[data-video]');
  if (vb) {
    const bid = vb.dataset.video, op = Number(vb.dataset.op);
    if (videoSel[bid] === op) delete videoSel[bid]; else videoSel[bid] = op;
    vb.closest('.videos').innerHTML = videosHTML(bid); return;
  }
  if (t.matches('[data-bloco]')) { // não abre/fecha o bloco ao marcar
    e.stopPropagation();
    const b = ROTEIRO.find(x => x.id === t.dataset.bloco);
    marcar(blocoIds(b), t.checked); return;
  }
  if (t.matches('[data-materia]')) {
    e.stopPropagation();
    const m = CONTEUDO.find(x => x.id === t.dataset.materia);
    marcar(topicosVisiveis(m).map(x => x.id), t.checked); return;
  }
  if (t.matches('[data-item]')) { marcar([t.dataset.item], t.checked); return; }
  const dia = t.closest('[data-dia]'); if (dia) { diaSel = dia.dataset.dia; render(); return; }
  const mes = t.closest('[data-mes]');
  if (mes) { mesCal.setMonth(mesCal.getMonth() + Number(mes.dataset.mes)); render(); return; }
  const ab = t.closest('[data-abrir]');
  if (ab) { abertos.add(ab.dataset.abrir); setTimeout(() => document.getElementById(ab.dataset.abrir)?.scrollIntoView({ block: 'center' }), 50); return; }
  const act = t.closest('[data-act]'); if (act) acao(act.dataset.act);
});

/* ============ Backup ============ */
function acao(a) {
  if (a === 'exportar') {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
    const el = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `backup-estudos-${hojeISO()}.json` });
    el.click(); setTimeout(() => URL.revokeObjectURL(el.href), 1000);
  } else if (a === 'importar') {
    const inp = Object.assign(document.createElement('input'), { type: 'file', accept: 'application/json,.json' });
    inp.onchange = async () => {
      try {
        const dados = JSON.parse(await inp.files[0].text());
        if (!dados || typeof dados.done !== 'object') throw 0;
        if (!confirm('Substituir o progresso atual pelo do backup?')) return;
        S = Object.assign({ done: {}, track: 'all' }, dados); salvar(); render();
      } catch (e) { alert('Arquivo de backup inválido.'); }
    };
    inp.click();
  } else if (a === 'zerar') {
    if (confirm('Apagar todo o progresso deste aparelho? Isso não pode ser desfeito.')) { S.done = {}; salvar(); render(); }
  }
}

/* ============ PWA ============ */
let promptInstalar;
const btnInstalar = document.getElementById('install');
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); promptInstalar = e; btnInstalar.hidden = false; });
btnInstalar.addEventListener('click', async () => {
  if (!promptInstalar) return;
  promptInstalar.prompt(); await promptInstalar.userChoice; promptInstalar = null; btnInstalar.hidden = true;
});
window.addEventListener('appinstalled', () => { btnInstalar.hidden = true; });
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

render();
