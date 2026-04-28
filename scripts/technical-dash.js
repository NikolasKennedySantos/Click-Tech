// ===============================
// DADOS DO TÉCNICO LOGADO
// ===============================

const tecnicoLogado = JSON.parse(
  localStorage.getItem("tecnicoLogado")
);

// Mostrar nome no topo
if (tecnicoLogado) {

  const nomeUsuario =
    document.querySelector(".nav-user span");

  if (nomeUsuario) {
    nomeUsuario.textContent =
      "Olá, " + tecnicoLogado.nome;
  }

}
// ========== DADOS ==========
const solicitacoes = [
  { cliente: "John Smith",    dispositivo: "iPhone 13",         problema: "Screen replacement" },
  { cliente: "Emma Davis",    dispositivo: "MacBook Pro 2021",  problema: "Battery replacement" },
  { cliente: "Michael Chen",  dispositivo: "Samsung Galaxy S22",problema: "Charging port repair" },
  { cliente: "Sarah Johnson", dispositivo: "iPad Air",          problema: "Water damage assessment" },
  { cliente: "David Lee",     dispositivo: "iPhone 12",         problema: "Camera replacement" }
];
const newService = [];

// ——— NOVOS ARRAYS ———
const andamento  = []; // serviços em andamento
const concluidos = []; // serviços finalizados

let ordemAtualIndex   = null; // índice no newService sendo editado
let ordemCounter      = 1;
let andamentoVisiveis = 2;    // quantos cards de andamento estão visíveis
let concluidosVisiveis = 2;
let filtroAtivo = 'todos';


// ========== TABS ==========
function showTab(name, btn) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  btn.classList.add('active');
}

// ========== HAMBURGUER ==========
function toggleMenu(btn) {
  btn.classList.toggle('open');
  document.getElementById('nav-dropdown').classList.toggle('open');
}
document.addEventListener('click', function(e) {
  if (!e.target.closest('nav')) {
    const ham = document.querySelector('.hamburger');
    const dd  = document.getElementById('nav-dropdown');
    if (ham) ham.classList.remove('open');
    if (dd)  dd.classList.remove('open');
  }
});

// ========== SOLICITAÇÕES (NOVAS) ==========
let visibleCount = 2;

function renderSolicitacoes() {
  const lista  = document.getElementById('lista-solicitacoes');
  const badge  = document.getElementById('badge-solicitacoes');
  if (!lista) return;
  lista.innerHTML = '';
  badge.textContent = solicitacoes.length;

  solicitacoes.slice(0, visibleCount).forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'repair-card';
    card.innerHTML = `
      <div class="repair-card-header">
        <span class="repair-name">${s.cliente}</span>
      </div>
      <div class="repair-device">${s.dispositivo}</div>
      <div class="repair-service">${s.problema}</div>
      <div class="btn-group">
        <button class="btn btn-green" onclick="aceitarSolicitacao(${i})">Aceitar</button>
        <button class="btn btn-outline" onclick="recusarSolicitacao(${i})">Recusar</button>
      </div>`;
    lista.appendChild(card);
  });
}

function aceitarSolicitacao(index) {
  const aceita = solicitacoes.splice(index, 1)[0];
  newService.push(aceita);
  renderSolicitacoes();
  atualizarBadgeOrdens(); // ← adicione esta linha
}

function recusarSolicitacao(index) {
  solicitacoes.splice(index, 1);
  renderSolicitacoes();
}

// ========== PAINEL ORDENS DE SERVIÇO ==========
function abrirOS() {
  renderOSCards();
  document.getElementById('os-container').classList.add('open');
  const ham = document.querySelector('.hamburger');
  const dd  = document.getElementById('nav-dropdown');
  if (ham) ham.classList.remove('open');
  if (dd)  dd.classList.remove('open');
}

function fecharOS() {
  document.getElementById('os-container').classList.remove('open');
}

function renderOSCards() {
  const lista = document.getElementById('os-cards-list');
  lista.innerHTML = '';

  if (newService.length === 0) {
    lista.innerHTML = '<div class="os-empty">Nenhuma ordem aguardando. Aceite solicitações primeiro.</div>';
    return;
  }

  newService.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'os-card';
    card.innerHTML = `
      <div class="os-card-info">
        <div class="os-card-name">${s.cliente}</div>
        <div class="os-card-device">📱 ${s.dispositivo}</div>
        <div class="os-card-problem">🔧 ${s.problema}</div>
      </div>
      <span class="os-card-badge">Pendente</span>
      <button class="btn-gerar" onclick="abrirModal(${i})">Gerar Ordem</button>`;
    lista.appendChild(card);
  });
}

// fecha ao clicar fora do painel
document.getElementById('os-container').addEventListener('click', function(e) {
  if (e.target === this) fecharOS();
});

// ========== MODAL FORMULÁRIO ==========
function abrirModal(index) {
  ordemAtualIndex = index;
  const s = newService[index];

  // preenche automático
  document.getElementById('f-num').value         = String(ordemCounter).padStart(3, '0');
  document.getElementById('f-data').value        = new Date().toISOString().split('T')[0];
  document.getElementById('f-nome').value        = s.cliente;
  document.getElementById('f-dispositivo').value = s.dispositivo;
  document.getElementById('f-problema').value    = s.problema;

  // limpa campos editáveis
  ['f-telefone','f-email','f-acessorios','f-diagnostico','f-servico','f-valor','f-prazo','f-obs']
    .forEach(id => { document.getElementById(id).value = ''; });

  document.getElementById('modal-os').classList.add('open');
}

function fecharModal() {
  document.getElementById('modal-os').classList.remove('open');
  ordemAtualIndex = null;
}

document.getElementById('modal-os').addEventListener('click', function(e) {
  if (e.target === this) fecharModal();
});

// ========== CONFIRMAR + GERAR PDF ==========
function confirmarOrdem() {
  const btn = document.getElementById('btn-confirmar');
  btn.classList.add('loading');
  btn.textContent = '⏳ Gerando PDF...';

  setTimeout(() => {
    const dadosFormulario = {
      numero:      document.getElementById('f-num').value,
      data:        document.getElementById('f-data').value,
      telefone:    document.getElementById('f-telefone').value || '—',
      email:       document.getElementById('f-email').value || '—',
      acessorios:  document.getElementById('f-acessorios').value || '—',
      diagnostico: document.getElementById('f-diagnostico').value || '—',
      servico:     document.getElementById('f-servico').value || '—',
      valor:       document.getElementById('f-valor').value
                     ? `R$ ${parseFloat(document.getElementById('f-valor').value).toFixed(2)}`
                     : '—',
      prazo:       document.getElementById('f-prazo').value || '—',
      obs:         document.getElementById('f-obs').value || '—'
    };

    const clienteBase     = newService.splice(ordemAtualIndex, 1)[0];
    const clienteCompleto = Object.assign({}, clienteBase, dadosFormulario);
    atualizarBadgeOrdens();

    andamento.push(clienteCompleto);
    gerarPDF();

    renderAndamento();
    renderConcluidos();
    renderOSCards();

    btn.classList.remove('loading');
    btn.innerHTML = '📄 Confirmar Ordem';
    fecharModal();
    fecharOS();
  }, 600);
}

function gerarPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const num        = document.getElementById('f-num').value;
  const data       = document.getElementById('f-data').value;
  const nome       = document.getElementById('f-nome').value;
  const telefone   = document.getElementById('f-telefone').value || '—';
  const email      = document.getElementById('f-email').value || '—';
  const dispositivo= document.getElementById('f-dispositivo').value;
  const acessorios = document.getElementById('f-acessorios').value || '—';
  const problema   = document.getElementById('f-problema').value;
  const diagnostico= document.getElementById('f-diagnostico').value || '—';
  const servico    = document.getElementById('f-servico').value || '—';
  const valor      = document.getElementById('f-valor').value
    ? `R$ ${parseFloat(document.getElementById('f-valor').value).toFixed(2)}`
    : '—';
  const prazo      = document.getElementById('f-prazo').value || '—';
  const obs        = document.getElementById('f-obs').value || '—';

  const W = 210, pad = 18;
  let y = 0;

  // --- Cabeçalho ---
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, W, 36, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16); doc.setFont('helvetica','bold');
  doc.text('Click Tech - Ordem de Serviço', pad, 16);
  doc.setFontSize(9); doc.setFont('helvetica','normal');
  doc.text(`Nº ${num}   |   Data: ${data}`, pad, 27);
  y = 48;

  function section(title) {
    doc.setFillColor(239, 246, 255);
    doc.rect(pad, y, W - pad*2, 7, 'F');
    doc.setFontSize(8); doc.setFont('helvetica','bold');
    doc.setTextColor(37, 99, 235);
    doc.text(title.toUpperCase(), pad + 3, y + 5);
    y += 11;
    doc.setTextColor(30, 30, 46);
    doc.setFont('helvetica','normal');
  }

  function row(label, value, x2) {
    doc.setFontSize(8); doc.setFont('helvetica','bold'); doc.setTextColor(107,114,128);
    doc.text(label, pad, y);
    doc.setFont('helvetica','normal'); doc.setTextColor(26,26,46);
    const lines = doc.splitTextToSize(value, (x2 || W - pad*2 - 40));
    doc.text(lines, pad + 40, y);
    y += lines.length * 5 + 3;
  }

  function twoRows(l1, v1, l2, v2) {
    const half = (W - pad*2) / 2;
    doc.setFontSize(8); doc.setFont('helvetica','bold'); doc.setTextColor(107,114,128);
    doc.text(l1, pad, y);
    doc.setFont('helvetica','normal'); doc.setTextColor(26,26,46);
    doc.text(v1, pad + 28, y);
    doc.setFont('helvetica','bold'); doc.setTextColor(107,114,128);
    doc.text(l2, pad + half, y);
    doc.setFont('helvetica','normal'); doc.setTextColor(26,26,46);
    doc.text(v2, pad + half + 30, y);
    y += 8;
  }

  section('Cliente');
  twoRows('Nome:', nome, 'Telefone:', telefone);
  row('E-mail:', email);
  y += 2;

  section('Aparelho');
  twoRows('Dispositivo:', dispositivo, 'Acessórios:', acessorios);
  y += 2;

  section('Serviço');
  row('Problema:', problema);
  row('Diagnóstico:', diagnostico);
  row('Serviço:', servico);
  twoRows('Valor:', valor, 'Prazo:', prazo);
  y += 2;

  section('Observações');
  doc.setFontSize(7.5); doc.setTextColor(107,114,128);
  doc.text(
    'Não nos responsabilizamos por perda de dados. O equipamento pode apresentar outros defeitos não relatados.',
    pad, y, { maxWidth: W - pad*2 }
  );
  y += 8;
  if (obs !== '—') {
    doc.setFontSize(8); doc.setTextColor(26,26,46);
    const obsLines = doc.splitTextToSize(obs, W - pad*2);
    doc.text(obsLines, pad, y);
    y += obsLines.length * 5 + 4;
  }
  y += 6;

  if (y > 240) { doc.addPage(); y = 20; }
  doc.setDrawColor(200,200,200);
  doc.line(pad, y + 14, pad + 70, y + 14);
  doc.line(W - pad - 70, y + 14, W - pad, y + 14);
  doc.setFontSize(8); doc.setTextColor(107,114,128);
  doc.text('Assinatura do Cliente', pad, y + 20);
  doc.text('Assinatura do Técnico', W - pad - 70, y + 20);

  const pageH = doc.internal.pageSize.height;
  doc.setFillColor(37, 99, 235);
  doc.rect(0, pageH - 10, W, 10, 'F');
  doc.setFontSize(7); doc.setTextColor(255,255,255);
  doc.text(
    'Click Tech © ' + new Date().getFullYear() + '  |  Documento gerado automaticamente',
    pad, pageH - 3.5
  );

  doc.save(`OS-${num}-${nome.replace(/\s+/g,'-')}.pdf`);
  ordemCounter++;
}

// ========== RENDERIZAÇÃO: EM ANDAMENTO ==========

/**
 * Renderiza dinamicamente os cards do array "andamento".
 * Controla visibilidade, badge, contador e botão "Ver mais/menos".
 */
function renderAndamento() {
  const container  = document.getElementById('lista-andamento');
  const badge      = document.getElementById('badge-andamento');
  const contador   = document.getElementById('contador-andamento');
  const btnVerMais = document.getElementById('btn-ver-mais-andamento');

  if (!container) return;

  container.innerHTML = '';

  // Atualiza badge e texto de contador
  badge.textContent   = andamento.length;
  contador.textContent = andamento.length === 1
    ? '1 serviço em andamento'
    : `${andamento.length} serviços em andamento`;

  if (andamento.length === 0) {
    container.innerHTML = '<div class="os-empty" style="font-size:0.82rem;color:#94a3b8;padding:12px 0;">Nenhum serviço em andamento.</div>';
    btnVerMais.style.display = 'none';
    return;
  }

  const total   = andamento.length;
  const exibir  = Math.min(andamentoVisiveis, total);
  const temMais = total > andamentoVisiveis;

  // Renderiza os cards visíveis
  andamento.slice(0, exibir).forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'repair-card in-progress';

    // Linhas extras exibidas apenas quando existem dados
    const extraDiag    = s.diagnostico && s.diagnostico !== '—'
      ? `<div class="repair-extra">🔍 <strong>Diagnóstico:</strong> ${s.diagnostico}</div>` : '';
    const extraServico = s.servico && s.servico !== '—'
      ? `<div class="repair-extra">🛠 <strong>Serviço:</strong> ${s.servico}</div>` : '';

    card.innerHTML =  `
      <div class="repair-card-header">
        <span class="repair-name">${s.cliente}</span>
        ${s.valor && s.valor !== '—' ? `<span class="repair-price">${s.valor}</span>` : ''}
      </div>
      <div class="repair-device">${s.dispositivo}</div>
      <div class="repair-service">${s.problema}</div>
      ${extraDiag}
      ${extraServico}

      <!-- Menu de status -->
      <div class="status-menu" id="status-menu-${i}" style="display:none;">

        <!-- Pergunta "Foi pago?" -->
        <div class="pagamento-pergunta">
            <span>Foi pago?</span>
            <div style="display:flex; gap:6px; margin-top:4px;">
                <button id="btn-nao-${i}" onclick="togglePago(${i}, false)"
                style="padding:4px 14px; border-radius:6px; border:none; cursor:pointer; font-weight:600; background:#ef4444; color:#fff; font-size:0.8rem;">
                Não
                </button>
                <button id="btn-sim-${i}" onclick="togglePago(${i}, true)"
                style="padding:4px 14px; border-radius:6px; border:1.5px solid #d1d5db; cursor:pointer; font-weight:600; background:#fff; color:#374151; font-size:0.8rem;">
                Sim
                </button>
            </div>
        </div>

        <!-- Formas de pagamento (oculto até marcar Sim) -->
        <div class="pagamento-menu" id="pagamento-menu-${i}" style="display:none;">
          <div class="pagamento-titulo">Forma de pagamento:</div>
          <div class="pagamento-opcoes">
            <button class="btn-pag" data-forma="Dinheiro"   onclick="selecionarPagamento(${i}, 'Dinheiro')">💵 Dinheiro</button>
            <button class="btn-pag" data-forma="PIX"        onclick="selecionarPagamento(${i}, 'PIX')">📱 PIX</button>
            <button class="btn-pag" data-forma="Débito"     onclick="selecionarPagamento(${i}, 'Débito')">💳 Débito</button>
            <button class="btn-pag" data-forma="Crédito"    onclick="selecionarPagamento(${i}, 'Crédito')">💳 Crédito</button>
          </div>
          <div class="pagamento-erro" id="pagamento-erro-${i}" style="display:none; color:#ef4444; font-size:0.78rem; margin-top:4px;">
            ⚠️ Selecione uma forma de pagamento.
          </div>
        </div>

        <!-- Ações -->
        <div class="status-acoes">
          <button class="btn btn-green btn-sm" onclick="marcarConcluido(${i})">✅ Concluído</button>
          <button class="btn btn-outline btn-sm" onclick="marcarAguardando(${i})">⏳ Aguardando</button>
        </div>
      </div>

      <div class="btn-group" style="margin-top:8px;">
        <button class="btn-blue btn-sm" onclick="toggleStatusMenu(${i})">Atualizar Status</button>
        <button class="btn btn-red btn-sm" onclick="excluirAndamento(${i})">Excluir</button>
      </div>`;

    container.appendChild(card);
  });

  // Controla botão "Ver mais / Ver menos"
  if (temMais) {
    btnVerMais.style.display = 'block';
    btnVerMais.textContent   = '▼ Ver mais';
  } else if (total > 2) {
    btnVerMais.style.display = 'block';
    btnVerMais.textContent   = '▲ Ver menos';
  } else {
    btnVerMais.style.display = 'none';
  }
}

// ========== TOGGLE VER MAIS / VER MENOS ==========
function toggleVerMaisAndamento() {
  if (andamentoVisiveis >= andamento.length) {
    andamentoVisiveis = 2; // recolhe
  } else {
    andamentoVisiveis = andamento.length; // expande tudo
  }
  renderAndamento();
}

// ========== TOGGLE MENU DE STATUS ==========

// ========== TOGGLE MENU DE STATUS ==========
function toggleStatusMenu(index) {
  const menu = document.getElementById(`status-menu-${index}`);
  if (!menu) return;

  const estaAberto = menu.style.display === 'block';

  // Fecha todos os menus de status primeiro
  document.querySelectorAll('.status-menu').forEach(m => m.style.display = 'none');

  if (!estaAberto) {
    menu.style.display = 'block';
  }
}

// ========== TOGGLE MENU DE PAGAMENTO ==========
function togglePago(index, pago) {
  const btnSim = document.getElementById(`btn-sim-${index}`);
  const btnNao = document.getElementById(`btn-nao-${index}`);
  const menu   = document.getElementById(`pagamento-menu-${index}`);
  const erro   = document.getElementById(`pagamento-erro-${index}`);

  if (pago) {
    btnSim.style.background = '#22c55e';
    btnSim.style.color      = '#fff';
    btnSim.style.border     = 'none';
    btnNao.style.background = '#fff';
    btnNao.style.color      = '#374151';
    btnNao.style.border     = '1.5px solid #d1d5db';
    menu.style.display      = 'block';
  } else {
    btnNao.style.background = '#ef4444';
    btnNao.style.color      = '#fff';
    btnNao.style.border     = 'none';
    btnSim.style.background = '#fff';
    btnSim.style.color      = '#374151';
    btnSim.style.border     = '1.5px solid #d1d5db';
    menu.style.display      = 'none';
    document.querySelectorAll(`#pagamento-menu-${index} .btn-pag`)
      .forEach(b => b.classList.remove('selecionado'));
    if (erro) erro.style.display = 'none';
  }
}

// ========== SELECIONAR FORMA DE PAGAMENTO ==========
function selecionarPagamento(index, forma) {
  document.querySelectorAll(`#pagamento-menu-${index} .btn-pag`)
    .forEach(b => b.classList.remove('selecionado'));

  const btn = document.querySelector(
    `#pagamento-menu-${index} .btn-pag[data-forma="${forma}"]`
  );
  if (btn) btn.classList.add('selecionado');

  // Esconde erro ao selecionar
  const erro = document.getElementById(`pagamento-erro-${index}`);
  if (erro) erro.style.display = 'none';
}

// ========== MARCAR COMO CONCLUÍDO ==========
function marcarConcluido(index) {
  const btnSim  = document.getElementById(`btn-sim-${index}`);
  const menu    = document.getElementById(`pagamento-menu-${index}`);
  const erro    = document.getElementById(`pagamento-erro-${index}`);
  const foiPago = btnSim && btnSim.style.background === 'rgb(34, 197, 94)';

  if (!foiPago) {
    alert('⚠️ Marque "Foi pago?" como Sim antes de concluir.');
    return;
  }

  const selecionado = menu ? menu.querySelector('.btn-pag.selecionado') : null;
  if (!selecionado) {
    if (erro) erro.style.display = 'block';
    return;
  }

  const servico = andamento.splice(index, 1)[0];
  servico.dataConclusao  = new Date().toISOString().split('T')[0];
  servico.formaPagamento = selecionado.dataset.forma;

  concluidos.push(servico);
  renderAndamento();
  renderConcluidos();
  atualizarDashboard();
}

// ========== MARCAR COMO AGUARDANDO ==========
function marcarAguardando(index) {
  const menu = document.getElementById(`status-menu-${index}`);
  if (menu) menu.style.display = 'none';
}

// ========== EXCLUIR DE ANDAMENTO ==========
function excluirAndamento(index) {
  andamento.splice(index, 1);
  renderAndamento();
}

// ========== RENDERIZAÇÃO: CONCLUÍDOS ==========

/**
 * Renderiza dinamicamente os cards do array "concluidos".
 * Atualiza o badge de quantidade.
 */

function renderConcluidos() {
  const container  = document.getElementById('lista-concluidos');
  const badge      = document.getElementById('badge-concluidos');

  if (!container) return;

  container.innerHTML = '';
  badge.textContent   = concluidos.length;

  if (concluidos.length === 0) {
    container.innerHTML = '<div class="os-empty" style="font-size:0.82rem;color:#94a3b8;padding:12px 0;">Nenhum serviço concluído.</div>';
    const btn = document.getElementById('btn-ver-mais-concluidos');
    if (btn) btn.style.display = 'none';
    return;
  }

  const total   = concluidos.length;
  const exibir  = Math.min(concluidosVisiveis, total);
  const temMais = total > concluidosVisiveis;

  concluidos.slice(0, exibir).forEach((s) => {
    const card = document.createElement('div');
    card.className = 'repair-card done';
    card.innerHTML = `
      <div class="repair-card-header">
        <span class="repair-name">${s.cliente}</span>
        ${s.valor && s.valor !== '—' ? `<span class="repair-price">${s.valor}</span>` : ''}
      </div>
      <div class="repair-device">${s.dispositivo}</div>
      <div class="repair-service">${s.problema}</div>
      <div class="payment-badge">✅ Pagamento recebido</div>`;
    container.appendChild(card);
  });

  const btnVerMais = document.getElementById('btn-ver-mais-concluidos');
  if (!btnVerMais) return;

  if (temMais) {
    btnVerMais.style.display = 'block';
    btnVerMais.textContent   = '▼ Ver mais';
  } else if (total > 2) {
    btnVerMais.style.display = 'block';
    btnVerMais.textContent   = '▲ Ver menos';
  } else {
    btnVerMais.style.display = 'none';
  }
}

function toggleVerMaisConcluidos() {
  concluidosVisiveis = concluidosVisiveis >= concluidos.length ? 2 : concluidos.length;
  renderConcluidos();
}

// ========== INIT ==========
renderSolicitacoes();
renderAndamento();
renderConcluidos();

function filtrarPorData(lista, filtro) {
  if (filtro === 'todos') return lista;
 
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
 
  return lista.filter(s => {
    if (!s.dataConclusao) return false;
    const data = new Date(s.dataConclusao + 'T00:00:00');
 
    if (filtro === 'hoje') {
      return data.getTime() === hoje.getTime();
    }
    if (filtro === '7dias') {
      const limite = new Date(hoje);
      limite.setDate(hoje.getDate() - 6); // inclui hoje
      return data >= limite && data <= hoje;
    }
    if (filtro === 'mes') {
      return (
        data.getMonth()     === hoje.getMonth() &&
        data.getFullYear()  === hoje.getFullYear()
      );
    }
    return true;
  });
}

function calcularGanhos(lista) {
  return lista.reduce((acc, s) => {
    if (!s.valor || s.valor === '—') return acc;
    // Remove "R$ " e converte para número
    const num = parseFloat(s.valor.replace('R$', '').replace(',', '.').trim());
    return acc + (isNaN(num) ? 0 : num);
  }, 0);
}

function formatarValor(numero) {
  return 'R$ ' + numero.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function contarConcluidos(lista) {
  return lista.length;
}

function atualizarDashboard() {
  const filtrados = filtrarPorData(concluidos, filtroAtivo);
  const total     = contarConcluidos(filtrados);
  const ganhos    = calcularGanhos(filtrados);
 
  // ── KPI: serviços concluídos ──────────────────────────────────────
  const elContador = document.getElementById('dash-total-concluidos');
  const elSub      = document.getElementById('dash-sub-concluidos');
  if (elContador) {
        elContador.textContent = total;
    // Animação suave de fade
    elContador.classList.remove('kpi-updated');
    void elContador.offsetWidth; // reflow para reiniciar animação
    elContador.classList.add('kpi-updated');
  }
  if (elSub) {
    elSub.textContent = total === 1 ? '1 serviço realizado' : `${total} serviços realizados`;
  }
 
  // ── KPI: ganhos totais ────────────────────────────────────────────
  const elGanhos    = document.getElementById('dash-ganhos-valor');
  const elGanhosSub = document.getElementById('dash-ganhos-sub');
  if (elGanhos) {
    elGanhos.textContent = formatarValor(ganhos);
    elGanhos.classList.remove('kpi-updated');
    void elGanhos.offsetWidth;
    elGanhos.classList.add('kpi-updated');
  }
  if (elGanhosSub) {
    elGanhosSub.textContent = `Baseado em ${total} serviço${total !== 1 ? 's' : ''} concluído${total !== 1 ? 's' : ''}`;
  }
 
  // ── Tabela de histórico ───────────────────────────────────────────
  renderHistorico(filtrados);

    const statGanhos     = document.getElementById('stat-ganhos-valor');
    const statGanhosSub  = document.getElementById('stat-ganhos-sub');
    const statConcluidos = document.getElementById('stat-concluidos-valor');

    if (statGanhos)     statGanhos.textContent     = formatarValor(ganhos);
    if (statGanhosSub)  statGanhosSub.textContent  = `De ${total} reparos concluídos`;
    if (statConcluidos) statConcluidos.textContent = total;
}

function mudarFiltro(filtro, btn) {
  filtroAtivo = filtro;
 
  // Atualiza estado visual dos botões
  document.querySelectorAll('.dash-filtro-btn').forEach(b => b.classList.remove('ativo'));
  btn.classList.add('ativo');
 
  atualizarDashboard();
}

function aplicarFiltroCustom() {
  const inicio = document.getElementById('filtro-data-inicio').value;
  const fim    = document.getElementById('filtro-data-fim').value;

  if (!inicio || !fim) return;

  if (inicio > fim) {
    alert('A data inicial deve ser menor ou igual à data final.');
    return;
  }

  document.querySelectorAll('.dash-filtro-btn').forEach(b => {
    b.classList.remove('ativo');
    b.classList.remove('ativo-custom');
  });
  document.getElementById('btn-filtro-custom').classList.add('ativo-custom');

  const filtrados = filtrarPorIntervalo(concluidos, inicio, fim);
  const total     = contarConcluidos(filtrados);
  const ganhos    = calcularGanhos(filtrados);

  const elContador  = document.getElementById('dash-total-concluidos');
  const elSub       = document.getElementById('dash-sub-concluidos');
  const elGanhos    = document.getElementById('dash-ganhos-valor');
  const elGanhosSub = document.getElementById('dash-ganhos-sub');

  if (elContador)  elContador.textContent  = total;
  if (elSub)       elSub.textContent       = `${total} serviço${total !== 1 ? 's' : ''} realizado${total !== 1 ? 's' : ''}`;
  if (elGanhos)    elGanhos.textContent    = formatarValor(ganhos);
  if (elGanhosSub) elGanhosSub.textContent = `Baseado em ${total} serviço${total !== 1 ? 's' : ''} concluído${total !== 1 ? 's' : ''}`;

  renderHistorico(filtrados);
}

function filtrarPorIntervalo(lista, inicio, fim) {
  return lista.filter(s => {
    if (!s.dataConclusao) return false;
    return s.dataConclusao >= inicio && s.dataConclusao <= fim;
  });
}

function renderHistorico(lista) {
  const container = document.getElementById('dash-historico-lista');
  if (!container) return;
 
  container.innerHTML = '';
 
  if (lista.length === 0) {
    container.innerHTML = '<div class="dash-historico-vazio">Nenhum serviço no período selecionado.</div>';
    return;
  }
 
  // Mais recentes primeiro
  [...lista].reverse().forEach(s => {
    const row = document.createElement('div');
    row.className = 'payment-row';
 
    const dataFormatada = s.dataConclusao
      ? new Date(s.dataConclusao + 'T00:00:00').toLocaleDateString('pt-BR')
      : '—';
 
    row.innerHTML = `
      <div>
        <div class="payment-row-name">${s.cliente} — ${s.dispositivo}</div>
        <div class="payment-row-desc">${s.problema}</div>
        <div class="payment-row-date">${dataFormatada}</div>
      </div>
      <div class="payment-row-right">
        <div class="payment-row-amount">${s.valor && s.valor !== '—' ? '+' + s.valor : '—'}</div>
        <div class="payment-row-status">Recebido</div>
      </div>`;
    container.appendChild(row);
  });
}

function atualizarBadgeOrdens() {
  const total = newService.length;
  const b1    = document.getElementById('badge-ordens');
  const b2    = document.getElementById('badge-ordens-dropdown');

  [b1, b2].forEach(b => {
    if (!b) return;
    b.textContent   = total;
    b.style.display = total > 0 ? 'inline-block' : 'none';
  });
}

function toggleMobileMenu(btn) {
  const menu = document.getElementById('mobile-menu');
  menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

const user = document.querySelector(".nav-user");
const dropdown = document.querySelector(".user-dropdown");

let timeout;

// entra no perfil
    user.addEventListener("mouseenter", () => {
    clearTimeout(timeout);
    dropdown.classList.add("open");
    });

    // sai do perfil (com delay)
    user.addEventListener("mouseleave", () => {
    timeout = setTimeout(() => {
        dropdown.classList.remove("open");
    }, 150);
    });

document.querySelector(".nav-user")
.addEventListener("click", function (e) {

  const dropdown = this.querySelector(".user-dropdown");

  dropdown.classList.toggle("open");

  // ADICIONE ESTA LINHA:
  this.classList.toggle("open");

  e.stopPropagation();
});

document.addEventListener("click", function () {
  document
    .querySelector(".user-dropdown")
    .classList.remove("open");
});

function irParaAjuda(){
    window.location.href = "technical-ajuda.html"
}

// ===== ARRAY DE TÉCNICOS =====
let tecnicos = JSON.parse(localStorage.getItem("tecnicos")) || [];

