/* ==========================================================================
   LUMIÈRE SPA & BEAUTY — booking.js (agendamento.html)
   Wizard de agendamento em 6 etapas
   ========================================================================== */

const STEPS = [
  { num:1, label:'Serviço',      title:'Escolha o serviço',        sub:'Selecione o tratamento que pretende marcar.' },
  { num:2, label:'Profissional', title:'Escolha o profissional',   sub:'Selecione a especialista da sua preferência.' },
  { num:3, label:'Data',         title:'Escolha a data',           sub:'Selecione um dia disponível para o seu atendimento.' },
  { num:4, label:'Horário',      title:'Escolha o horário',        sub:'Estes são os horários disponíveis para o dia selecionado.' },
  { num:5, label:'Dados',        title:'Os seus dados',            sub:'Precisamos destas informações para confirmar a marcação.' },
  { num:6, label:'Resumo',       title:'Confirme o seu agendamento', sub:'Reveja os detalhes antes de confirmar.' },
];

const MESES = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const DOWS = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const ICON_CHECK_SM = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px;"><polyline points="20 6 9 17 4 12"/></svg>`;
const ICON_CHEV_L = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`;
const ICON_CHEV_R = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;

let currentStep = 1;
let selection = { servicoId:null, profissionalId:null, data:null, hora:null, nome:'', telefone:'', email:'', observacoes:'' };
let calendarView = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

function initBookingPage(){
  const params = new URLSearchParams(window.location.search);
  const servicoParam = params.get('servico');
  const profissionalParam = params.get('profissional');

  if(servicoParam && DB.find('services', servicoParam)) selection.servicoId = servicoParam;
  if(profissionalParam && DB.find('professionals', profissionalParam)) selection.profissionalId = profissionalParam;

  if(selection.servicoId && selection.profissionalId) currentStep = 3;
  else if(selection.servicoId) currentStep = 2;
  else currentStep = 1;

  document.getElementById('btn-voltar').addEventListener('click', () => goToStep(currentStep - 1));
  document.getElementById('btn-continuar').addEventListener('click', handleContinue);

  renderStepper();
  renderPanel();
}

function goToStep(n){
  if(n < 1) return;
  currentStep = n;
  renderStepper();
  renderPanel();
  const section = document.getElementById('booking-section');
  if(section) window.scrollTo({ top: section.offsetTop - 90, behavior:'smooth' });
}

function renderStepper(){
  document.getElementById('stepper-root').innerHTML = STEPS.map(s => `
    <div class="step-item ${s.num < currentStep ? 'done' : ''} ${s.num === currentStep ? 'active' : ''}">
      <div class="step-num">${s.num < currentStep ? ICON_CHECK_SM : s.num}</div>
      <div class="step-label">${s.label}</div>
    </div>`).join('');
}

function renderPanel(){
  const step = STEPS[currentStep - 1];
  document.getElementById('panel-title').textContent = step.title;
  document.getElementById('panel-sub').textContent = step.sub;

  if(currentStep === 1) renderServiceStep();
  if(currentStep === 2) renderProfessionalStep();
  if(currentStep === 3) renderCalendar();
  if(currentStep === 4) renderSlots();
  if(currentStep === 5) renderDadosForm();
  if(currentStep === 6) renderSummary();

  document.getElementById('btn-voltar').style.visibility = currentStep === 1 ? 'hidden' : 'visible';
  document.getElementById('btn-continuar').textContent = currentStep === 6 ? 'Confirmar agendamento' : 'Continuar';
}

/* ---------------- Etapa 1 — Serviço ---------------- */

function renderServiceStep(){
  const categorias = ['Spa','Cabelo','Unhas','Estética'];
  const services = DB.get('services');

  document.getElementById('panel-root').innerHTML = categorias.map(cat => {
    const items = services.filter(s => s.categoria === cat);
    return `
      <div style="margin-bottom:22px;">
        <div style="font-size:11px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--pink-dark); margin-bottom:10px;">${cat}</div>
        <div class="pick-grid" style="max-height:none; overflow:visible;">
          ${items.map(s => `
            <div class="pick-card ${selection.servicoId === s.id ? 'selected' : ''}" onclick="pickService('${s.id}')">
              <div>
                <div class="pc-title">${escapeHtml(s.nome)}</div>
                <div class="pc-meta">${s.duracao} minutos</div>
              </div>
              <div style="display:flex; align-items:center; gap:14px;">
                <div class="pc-price">${fmtKz(s.preco)}</div>
                <div class="pc-check">${selection.servicoId === s.id ? ICON_CHECK_SM : ''}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }).join('');
}

function pickService(id){
  selection.servicoId = id;
  if(selection.profissionalId){
    const svc = DB.find('services', id);
    const pro = DB.find('professionals', selection.profissionalId);
    if(pro && svc && pro.categoria !== svc.categoria) selection.profissionalId = null;
  }
  renderServiceStep();
}

/* ---------------- Etapa 2 — Profissional ---------------- */

function renderProfessionalStep(){
  let pros = DB.get('professionals');
  if(selection.servicoId){
    const svc = DB.find('services', selection.servicoId);
    const filtrados = pros.filter(p => p.categoria === svc.categoria);
    if(filtrados.length) pros = filtrados;
  }
  document.getElementById('panel-root').innerHTML = `
    <div class="pro-pick-grid">
      ${pros.map(p => `
        <div class="pro-pick-card ${selection.profissionalId === p.id ? 'selected' : ''}" onclick="pickProfessional('${p.id}')">
          ${selection.profissionalId === p.id ? `<div class="ppc-check">${ICON_CHECK_SM}</div>` : ''}
          <div class="ppc-avatar">${initials(p.nome)}</div>
          <div class="ppc-name">${escapeHtml(p.nome)}</div>
          <div class="ppc-spec">${escapeHtml(p.especialidade)}</div>
        </div>`).join('')}
    </div>`;
}

function pickProfessional(id){
  selection.profissionalId = id;
  renderProfessionalStep();
}

/* ---------------- Etapa 3 — Data ---------------- */

function renderCalendar(){
  const y = calendarView.getFullYear(), m = calendarView.getMonth();
  const firstDow = new Date(y, m, 1).getDay();
  const totalDays = new Date(y, m + 1, 0).getDate();
  const today = new Date(); today.setHours(0,0,0,0);
  const todayIso = isoDate(today);
  const maxDate = new Date(today); maxDate.setDate(maxDate.getDate() + 60);

  const now = new Date();
  const atCurrentMonth = (y === now.getFullYear() && m === now.getMonth());

  let cells = '';
  for(let i=0;i<firstDow;i++) cells += `<div class="cal-day empty"></div>`;
  for(let d=1; d<=totalDays; d++){
    const dateObj = new Date(y, m, d);
    const iso = isoDate(dateObj);
    const isPast = dateObj < today;
    const isSunday = dateObj.getDay() === 0;
    const isTooFar = dateObj > maxDate;
    const disabled = isPast || isSunday || isTooFar;
    const isSelected = selection.data === iso;
    const isToday = iso === todayIso;
    cells += `<div class="cal-day ${disabled?'disabled':''} ${isSelected?'selected':''} ${isToday?'today':''}" ${disabled?'':`onclick="pickDate('${iso}')"`}>${d}</div>`;
  }

  document.getElementById('panel-root').innerHTML = `
    <div class="calendar-head">
      <button type="button" onclick="changeMonth(-1)" ${atCurrentMonth ? 'disabled' : ''}>${ICON_CHEV_L}</button>
      <div class="cal-month">${MESES[m]} ${y}</div>
      <button type="button" onclick="changeMonth(1)">${ICON_CHEV_R}</button>
    </div>
    <div class="calendar-grid">
      ${DOWS.map(d => `<div class="cal-dow">${d}</div>`).join('')}
      ${cells}
    </div>
    <div class="calendar-legend">
      <span><span class="lg-dot lg-avail"></span> Selecionado</span>
      <span><span class="lg-dot lg-unavail"></span> Indisponível / Domingo</span>
    </div>`;
}

function changeMonth(delta){
  calendarView.setMonth(calendarView.getMonth() + delta);
  renderCalendar();
}

function pickDate(iso){
  selection.data = iso;
  selection.hora = null;
  renderCalendar();
}

/* ---------------- Etapa 4 — Horário ---------------- */

function renderSlots(){
  if(!selection.data || !selection.profissionalId){
    document.getElementById('panel-root').innerHTML = `<p class="text-gray">Volte à etapa anterior para escolher uma data.</p>`;
    return;
  }
  const ocupados = horariosOcupados(selection.profissionalId, selection.data);
  const isToday = selection.data === isoDate(new Date());
  const now = new Date();
  const nowHM = pad(now.getHours()) + ':' + pad(now.getMinutes());

  document.getElementById('panel-root').innerHTML = `
    <div class="slots-grid">
      ${TIME_SLOTS.map(h => {
        const pastToday = isToday && h <= nowHM;
        const disabled = ocupados.includes(h) || pastToday;
        const selected = selection.hora === h;
        return `<button type="button" class="slot-btn ${selected?'selected':''}" ${disabled?'disabled':''} onclick="pickSlot('${h}')">${h}</button>`;
      }).join('')}
    </div>`;
}

function pickSlot(hora){
  const ocupados = horariosOcupados(selection.profissionalId, selection.data);
  if(ocupados.includes(hora)){
    showToast('Este horário já está ocupado.', 'warn');
    renderSlots();
    return;
  }
  selection.hora = hora;
  renderSlots();
}

/* ---------------- Etapa 5 — Dados ---------------- */

function renderDadosForm(){
  const session = currentUser();
  if(session && !selection.nome){
    selection.nome = session.nome || '';
    selection.telefone = session.telefone || '';
    selection.email = session.email || '';
  }

  document.getElementById('panel-root').innerHTML = `
    <div class="field" id="field-bk-nome">
      <label for="bk-nome">Nome completo <span class="req">*</span></label>
      <input type="text" id="bk-nome" value="${escapeHtml(selection.nome)}" placeholder="O seu nome completo">
      <span class="error-msg">Introduza o seu nome completo.</span>
    </div>
    <div class="form-row">
      <div class="field" id="field-bk-telefone">
        <label for="bk-telefone">Telefone <span class="req">*</span></label>
        <input type="tel" id="bk-telefone" value="${escapeHtml(selection.telefone)}" placeholder="+244 9XX XXX XXX">
        <span class="error-msg">Introduza um telefone válido.</span>
      </div>
      <div class="field" id="field-bk-email">
        <label for="bk-email">E-mail <span class="req">*</span></label>
        <input type="email" id="bk-email" value="${escapeHtml(selection.email)}" placeholder="o.seu@email.com">
        <span class="error-msg">Introduza um e-mail válido.</span>
      </div>
    </div>
    <div class="field" id="field-bk-obs">
      <label for="bk-obs">Observações <span class="hint">(opcional)</span></label>
      <textarea id="bk-obs" placeholder="Alguma preferência ou informação adicional?">${escapeHtml(selection.observacoes)}</textarea>
    </div>`;
}

function validateDadosForm(){
  ['bk-nome','bk-telefone','bk-email'].forEach(id => document.getElementById('field-'+id).classList.remove('has-error'));

  const nome = document.getElementById('bk-nome').value.trim();
  const telefone = document.getElementById('bk-telefone').value.trim();
  const email = document.getElementById('bk-email').value.trim();
  const observacoes = document.getElementById('bk-obs').value.trim();

  let valid = true;
  if(nome.length < 3){ document.getElementById('field-bk-nome').classList.add('has-error'); valid = false; }
  if(telefone.length < 9){ document.getElementById('field-bk-telefone').classList.add('has-error'); valid = false; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ document.getElementById('field-bk-email').classList.add('has-error'); valid = false; }

  if(!valid){ showToast('Por favor corrija os campos assinalados.', 'error'); return false; }

  selection.nome = nome;
  selection.telefone = telefone;
  selection.email = email;
  selection.observacoes = observacoes;
  return true;
}

/* ---------------- Etapa 6 — Resumo ---------------- */

function renderSummary(){
  const svc = DB.find('services', selection.servicoId);
  const pro = DB.find('professionals', selection.profissionalId);

  document.getElementById('panel-root').innerHTML = `
    <div class="summary-box">
      <div class="summary-row"><span class="sr-label">Serviço</span><span class="sr-value">${escapeHtml(svc.nome)}</span></div>
      <div class="summary-row"><span class="sr-label">Profissional</span><span class="sr-value">${escapeHtml(pro.nome)}</span></div>
      <div class="summary-row"><span class="sr-label">Data</span><span class="sr-value">${fmtDateLong(selection.data)}</span></div>
      <div class="summary-row"><span class="sr-label">Horário</span><span class="sr-value">${selection.hora}</span></div>
      <div class="summary-row"><span class="sr-label">Duração</span><span class="sr-value">${svc.duracao} minutos</span></div>
      <div class="summary-row total"><span class="sr-label">Total</span><span class="sr-value">${fmtKz(svc.preco)}</span></div>
    </div>
    <div class="divider-pink"></div>
    <div class="info-grid">
      <div class="info-item"><span class="label">Nome</span><span class="value">${escapeHtml(selection.nome)}</span></div>
      <div class="info-item"><span class="label">Telefone</span><span class="value">${escapeHtml(selection.telefone)}</span></div>
      <div class="info-item"><span class="label">E-mail</span><span class="value">${escapeHtml(selection.email)}</span></div>
      <div class="info-item"><span class="label">Observações</span><span class="value">${selection.observacoes ? escapeHtml(selection.observacoes) : '—'}</span></div>
    </div>`;
}

/* ---------------- Navegação / Submissão ---------------- */

function handleContinue(){
  if(currentStep === 1 && !selection.servicoId){ showToast('Selecione um serviço para continuar.', 'error'); return; }
  if(currentStep === 2 && !selection.profissionalId){ showToast('Selecione um profissional para continuar.', 'error'); return; }
  if(currentStep === 3 && !selection.data){ showToast('Selecione uma data para continuar.', 'error'); return; }
  if(currentStep === 4 && !selection.hora){ showToast('Selecione um horário para continuar.', 'error'); return; }
  if(currentStep === 5 && !validateDadosForm()) return;

  if(currentStep < 6){ goToStep(currentStep + 1); }
  else { submitBooking(); }
}

function submitBooking(){
  const svc = DB.find('services', selection.servicoId);
  const ocupados = horariosOcupados(selection.profissionalId, selection.data);
  if(ocupados.includes(selection.hora)){
    showToast('Este horário já está ocupado.', 'warn');
    goToStep(4);
    return;
  }

  const session = currentUser();
  const codigo = 'LUM-' + calendarView.getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);

  const apt = DB.add('appointments', {
    id: uid('apt'),
    codigo,
    servicoId: selection.servicoId,
    profissionalId: selection.profissionalId,
    data: selection.data,
    hora: selection.hora,
    preco: svc.preco,
    duracao: svc.duracao,
    estado: 'pendente',
    nome: selection.nome,
    telefone: selection.telefone,
    email: selection.email,
    observacoes: selection.observacoes || '',
    clienteId: session ? session.id : null,
    createdAt: isoDate(new Date())
  });

  window.location.href = `confirmacao.html?id=${apt.id}`;
}
