/* ==========================================================================
   LUMIÈRE SPA & BEAUTY — appointments.js
   confirmacao.html · agendamentos.html · agendamento-detalhes.html
   ========================================================================== */

/* ---------------- Confirmação ---------------- */

function initConfirmationPage(){
  const id = new URLSearchParams(window.location.search).get('id');
  const apt = id ? DB.find('appointments', id) : null;
  const wrap = document.getElementById('confirm-wrap');

  if(!apt){
    wrap.innerHTML = `
      <div class="empty-state">
        ${ICONS.info}
        <h3>Agendamento não encontrado</h3>
        <p>O agendamento que procura pode ter sido removido ou o endereço está incorreto.</p>
        <a href="agendamento.html" class="btn btn-primary">Marcar novo agendamento</a>
      </div>`;
    return;
  }

  const svc = DB.find('services', apt.servicoId);
  const pro = DB.find('professionals', apt.profissionalId);
  const session = currentUser();

  wrap.innerHTML = `
    <div class="confirm-icon">${ICONS.check}</div>
    <h1>Agendamento confirmado!</h1>
    <p class="confirm-msg">O seu momento de cuidado está reservado.</p>
    <div class="confirm-code">${apt.codigo}</div>

    <div class="summary-box" style="text-align:left;">
      <div class="summary-row"><span class="sr-label">Serviço</span><span class="sr-value">${escapeHtml(svc.nome)}</span></div>
      <div class="summary-row"><span class="sr-label">Profissional</span><span class="sr-value">${escapeHtml(pro.nome)}</span></div>
      <div class="summary-row"><span class="sr-label">Data</span><span class="sr-value">${fmtDateLong(apt.data)}</span></div>
      <div class="summary-row"><span class="sr-label">Horário</span><span class="sr-value">${apt.hora}</span></div>
      <div class="summary-row total"><span class="sr-label">Valor</span><span class="sr-value">${fmtKz(apt.preco)}</span></div>
    </div>

    ${!session ? `
    <div style="text-align:left; margin-top:28px; padding:16px 18px; background: var(--cream); border-radius: var(--radius); display:flex; align-items:center; justify-content:space-between; gap:12px; font-size:12.5px; color: var(--text-soft);">
      <span>Crie uma conta para acompanhar este e outros agendamentos facilmente.</span>
      <a href="registo.html" style="color:var(--pink-dark); font-weight:700; flex-shrink:0;">Criar conta</a>
    </div>` : ''}

    <div class="confirm-actions">
      <a href="agendamentos.html" class="btn btn-primary">Ver meus agendamentos</a>
      <a href="index.html" class="btn btn-outline">Voltar ao início</a>
    </div>`;
}

/* ---------------- Meus agendamentos ---------------- */

let apptFilter = 'todos';

function getMyAppointments(){
  const session = currentUser();
  if(!session) return [];
  return DB.get('appointments').filter(a =>
    a.clienteId === session.id || (a.email && a.email.toLowerCase() === session.email.toLowerCase())
  );
}

function initAppointmentsPage(){
  const session = currentUser();
  const guestWrap = document.getElementById('appt-guest');
  const contentWrap = document.getElementById('appt-content');

  if(!session){
    guestWrap.style.display = 'block';
    contentWrap.style.display = 'none';
    return;
  }
  guestWrap.style.display = 'none';
  contentWrap.style.display = 'block';

  document.querySelectorAll('.appt-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.appt-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      apptFilter = btn.dataset.filter;
      renderAppointmentsList();
    });
  });

  renderAppointmentsList();
}

function renderAppointmentsList(){
  let list = getMyAppointments();
  if(apptFilter !== 'todos') list = list.filter(a => a.estado === apptFilter);
  list = list.sort((a,b) => new Date(b.data+'T'+b.hora) - new Date(a.data+'T'+a.hora));

  const grid = document.getElementById('appt-grid');
  const empty = document.getElementById('appt-empty');

  if(list.length === 0){
    grid.innerHTML = '';
    grid.style.display = 'none';
    empty.style.display = 'block';
    return;
  }
  grid.style.display = 'grid';
  empty.style.display = 'none';

  grid.innerHTML = list.map(a => {
    const svc = DB.find('services', a.servicoId);
    const pro = DB.find('professionals', a.profissionalId);
    const est = estadoInfo(a.estado);
    const canCancel = ['pendente','confirmado'].includes(a.estado);
    return `
    <div class="appt-card">
      <div class="ac-top">
        <div>
          <div class="ac-code">${a.codigo}</div>
          <div class="ac-service">${escapeHtml(svc ? svc.nome : '—')}</div>
        </div>
        <span class="badge ${est.badge}"><span class="dot"></span>${est.label}</span>
      </div>
      <div class="ac-meta-row">${ICONS.user}<span>${escapeHtml(pro ? pro.nome : '—')}</span></div>
      <div class="ac-meta-row">${ICONS.calendar}<span>${fmtDateShort(a.data)}</span></div>
      <div class="ac-meta-row">${ICONS.clock}<span>${a.hora} · ${a.duracao} minutos</span></div>
      <div class="ac-footer">
        <div class="ac-price">${fmtKz(a.preco)}</div>
        <div class="ac-actions">
          <a href="agendamento-detalhes.html?id=${a.id}" class="btn btn-outline btn-sm">Ver detalhes</a>
          ${canCancel ? `<button type="button" class="btn btn-danger btn-sm" onclick="cancelAppointment('${a.id}')">Cancelar</button>` : ''}
        </div>
      </div>
    </div>`;
  }).join('');
}

function cancelAppointment(id, redirectAfter){
  confirmDialog({
    title:'Cancelar agendamento',
    message:'Tem a certeza que deseja cancelar este agendamento?',
    cancelLabel:'Voltar',
    confirmLabel:'Confirmar cancelamento',
    onConfirm: () => {
      DB.update('appointments', id, { estado:'cancelado' });
      showToast('Agendamento cancelado.', 'success');
      if(redirectAfter) { renderAppointmentDetails(id); }
      else if(document.getElementById('appt-grid')) { renderAppointmentsList(); }
    }
  });
}

/* ---------------- Detalhes do agendamento ---------------- */

const TIMELINE_STEPS = [
  { key:'realizado',   label:'Agendamento realizado',  icon:'calendar' },
  { key:'confirmado',  label:'Agendamento confirmado', icon:'checkCircle' },
  { key:'reservado',   label:'Horário reservado',      icon:'clock' },
  { key:'atendimento', label:'Atendimento',            icon:'sparkle' },
];

function initAppointmentDetailsPage(){
  const id = new URLSearchParams(window.location.search).get('id');
  renderAppointmentDetails(id);
}

function renderAppointmentDetails(id){
  const wrap = document.getElementById('detail-wrap');
  const apt = id ? DB.find('appointments', id) : null;

  if(!apt){
    wrap.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        ${ICONS.info}
        <h3>Agendamento não encontrado</h3>
        <p>O agendamento que procura pode ter sido removido ou o endereço está incorreto.</p>
        <a href="agendamentos.html" class="btn btn-primary">Ver meus agendamentos</a>
      </div>`;
    return;
  }

  const svc = DB.find('services', apt.servicoId);
  const pro = DB.find('professionals', apt.profissionalId);
  const est = estadoInfo(apt.estado);
  const canCancel = ['pendente','confirmado'].includes(apt.estado);

  document.getElementById('crumb-codigo').textContent = apt.codigo;

  let stepIndex;
  if(apt.estado === 'pendente') stepIndex = 0;
  else if(apt.estado === 'confirmado') stepIndex = 2;
  else if(apt.estado === 'concluido') stepIndex = 3;
  else stepIndex = -1;

  wrap.innerHTML = `
    <div>
      <div class="card" style="background:#fff; border:1px solid var(--line); border-radius: var(--radius-lg); padding:28px 26px;">
        <div style="display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:22px;">
          <div>
            <div class="ac-code">${apt.codigo}</div>
            <h2 style="font-size:24px; margin-top:4px;">${escapeHtml(svc ? svc.nome : '—')}</h2>
          </div>
          <span class="badge ${est.badge}"><span class="dot"></span>${est.label}</span>
        </div>

        <div class="info-grid" style="margin-bottom:24px;">
          <div class="info-item"><span class="label">Profissional</span><span class="value">${escapeHtml(pro ? pro.nome : '—')}</span></div>
          <div class="info-item"><span class="label">Preço</span><span class="value">${fmtKz(apt.preco)}</span></div>
          <div class="info-item"><span class="label">Data</span><span class="value">${fmtDateLong(apt.data)}</span></div>
          <div class="info-item"><span class="label">Horário</span><span class="value">${apt.hora}</span></div>
          <div class="info-item"><span class="label">Duração</span><span class="value">${apt.duracao} minutos</span></div>
          <div class="info-item"><span class="label">Código</span><span class="value">${apt.codigo}</span></div>
        </div>

        <div class="divider-pink"></div>

        <h3 style="font-size:15px; margin-bottom:12px;">Dados do cliente</h3>
        <div class="info-grid">
          <div class="info-item"><span class="label">Nome</span><span class="value">${escapeHtml(apt.nome)}</span></div>
          <div class="info-item"><span class="label">Telefone</span><span class="value">${escapeHtml(apt.telefone)}</span></div>
          <div class="info-item"><span class="label">E-mail</span><span class="value">${escapeHtml(apt.email || '—')}</span></div>
          <div class="info-item"><span class="label">Observações</span><span class="value">${apt.observacoes ? escapeHtml(apt.observacoes) : '—'}</span></div>
        </div>

        ${canCancel ? `
        <div class="divider-pink"></div>
        <button type="button" class="btn btn-danger btn-block" onclick="cancelAppointment('${apt.id}', true)">Cancelar agendamento</button>` : ''}
      </div>
    </div>

    <div class="card" style="background:#fff; border:1px solid var(--line); border-radius: var(--radius-lg); padding:28px 26px;">
      <h3 style="font-size:15px; margin-bottom:22px;">Estado do agendamento</h3>
      ${apt.estado === 'cancelado' ? `
        <div class="at-step cancelled">
          <div class="at-dot">${ICONS.close}</div>
          <div class="at-content"><strong>Agendamento cancelado</strong><span>Este agendamento foi cancelado e o horário libertado.</span></div>
        </div>` : `
        <div class="appt-timeline">
          ${TIMELINE_STEPS.map((s, i) => `
            <div class="at-step ${i < stepIndex ? 'done' : ''} ${i === stepIndex ? 'current' : ''}">
              <div class="at-dot">${i <= stepIndex ? ICONS.check : ICONS[s.icon]}</div>
              <div class="at-line"></div>
              <div class="at-content"><strong>${s.label}</strong><span>${i === stepIndex ? 'Estado atual' : (i < stepIndex ? 'Concluído' : 'Por realizar')}</span></div>
            </div>`).join('')}
        </div>`}
    </div>`;
}
