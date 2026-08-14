/* ==========================================================================
   LUMIÈRE SPA & BEAUTY — app.js
   Header / Footer / Menu mobile / Toasts / Confirm dialog
   ========================================================================== */

const ICON_ARROW_LEFT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`;
const ICON_ARROW_RIGHT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
const ICON_MENU = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`;
const ICON_CLOSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
const ICON_CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
const ICON_ALERT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
const ICON_USER = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
const ICON_CALENDAR = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;
const ICON_CLOCK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
const ICON_CHECK_CIRCLE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
const ICON_SPARKLE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8L4 11l6.1 2.2L12 19l1.9-5.8L20 11l-6.1-2.2Z"/></svg>`;
const ICON_INFO = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;

const ICONS = {
  user: ICON_USER, calendar: ICON_CALENDAR, clock: ICON_CLOCK, check: ICON_CHECK,
  checkCircle: ICON_CHECK_CIRCLE, close: ICON_CLOSE, info: ICON_INFO, sparkle: ICON_SPARKLE
};

const NAV_ITEMS = [
  { href:'index.html#inicio', label:'Início', page:'home' },
  { href:'servicos.html', label:'Serviços', page:'servicos' },
  { href:'index.html#sobre', label:'Sobre nós', page:'sobre' },
  { href:'profissionais.html', label:'Profissionais', page:'profissionais' },
  { href:'agendamento.html', label:'Agendamento', page:'agendamento' },
  { href:'index.html#contactos', label:'Contactos', page:'contactos' },
];

function escapeHtml(str){
  if(str === null || str === undefined) return '';
  return String(str).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

/* ---------------- Header / Footer ---------------- */

function renderHeader(activePage){
  const session = currentUser();

  const navHtml = NAV_ITEMS.map(item => `<a href="${item.href}" class="${item.page === activePage ? 'active' : ''}">${item.label}</a>`).join('');

  const userAreaDesktop = session
    ? `<a href="perfil.html" class="header-user-chip">
         <span class="avatar-sm">${initials(session.nome)}</span>
         <span>${escapeHtml(session.nome.split(' ')[0])}</span>
       </a>`
    : `<a href="login.html" class="btn btn-outline btn-sm desktop-only">Entrar</a>`;

  document.getElementById('header-root').innerHTML = `
    <header class="site-header" id="site-header">
      <div class="header-inner">
        <a href="index.html#inicio" class="brand">
          <span class="brand-mark">${ICON_SPARKLE}</span>
          <span class="brand-text">LUMIÈRE<small>SPA &amp; BEAUTY</small></span>
        </a>

        <nav class="main-nav" aria-label="Navegação principal">${navHtml}</nav>

        <div class="header-actions">
          <a href="https://david868224.github.io/David/" class="portfolio-back desktop-only">
            ${ICON_ARROW_LEFT}<span>Voltar ao Portfólio</span>
          </a>
          ${userAreaDesktop}
          <a href="agendamento.html" class="btn btn-primary btn-sm desktop-only">Agendar agora</a>
          <button class="hamburger-btn" id="hamburger-btn" aria-label="Abrir menu">${ICON_MENU}</button>
        </div>
      </div>
    </header>

    <div class="mobile-nav-overlay" id="mobile-nav-overlay">
      <div class="mobile-nav-panel">
        <div class="mn-top">
          <span class="brand-text">LUMIÈRE<small>SPA &amp; BEAUTY</small></span>
          <button class="mn-close" id="mn-close" aria-label="Fechar menu">${ICON_CLOSE}</button>
        </div>
        <nav aria-label="Navegação mobile">${navHtml}
          ${session ? `<a href="perfil.html">Meu perfil</a><a href="agendamentos.html">Meus agendamentos</a>` : `<a href="login.html">Entrar</a>`}
        </nav>
        <a href="agendamento.html" class="btn btn-primary btn-block">Agendar agora</a>
        <a href="https://david868224.github.io/David/" class="portfolio-back">
          ${ICON_ARROW_LEFT}<span>Voltar ao Portfólio</span>
        </a>
      </div>
    </div>`;
}

function renderFooter(){
  document.getElementById('footer-root').innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <span class="brand-text">LUMIÈRE<small>SPA &amp; BEAUTY</small></span>
            <p>O seu momento de cuidado começa aqui.</p>
            <div class="footer-social">
              <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
              <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
              <a href="#" aria-label="TikTok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg></a>
              <a href="#" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></a>
            </div>
          </div>

          <div class="footer-col">
            <h4>Navegação</h4>
            <ul>
              <li><a href="index.html#inicio">Início</a></li>
              <li><a href="servicos.html">Serviços</a></li>
              <li><a href="profissionais.html">Profissionais</a></li>
              <li><a href="agendamento.html">Agendamento</a></li>
              <li><a href="agendamentos.html">Meus agendamentos</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Contactos</h4>
            <address>
              +244 900 000 000<br>
              contacto@lumiere.ao<br>
              Luanda, Angola
            </address>
          </div>

          <div class="footer-col">
            <h4>Horário</h4>
            <address>
              Segunda — Sábado<br>
              09:00 — 20:00
            </address>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© <span id="footer-year"></span> Lumière Spa &amp; Beauty. Projeto de portfólio front-end — dados fictícios.</span>
          <a href="https://david868224.github.io/David/" class="footer-portfolio-back">
            ${ICON_ARROW_LEFT} Voltar ao Portfólio
          </a>
        </div>
      </div>
    </footer>`;
  document.getElementById('footer-year').textContent = new Date().getFullYear();
}

function initMobileMenu(){
  const overlay = document.getElementById('mobile-nav-overlay');
  const openBtn = document.getElementById('hamburger-btn');
  const closeBtn = document.getElementById('mn-close');
  if(!overlay || !openBtn) return;
  openBtn.addEventListener('click', () => overlay.classList.add('open'));
  closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', (e) => { if(e.target === overlay) overlay.classList.remove('open'); });
  overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', () => overlay.classList.remove('open')));
}

function initHeaderScroll(){
  const header = document.getElementById('site-header');
  if(!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();
}

function initShell(activePage){
  renderHeader(activePage);
  renderFooter();
  initMobileMenu();
  initHeaderScroll();
  initRevealAnimations();
}

/* ---------------- Scroll reveal ---------------- */

function initRevealAnimations(){
  const items = document.querySelectorAll('.reveal');
  if(!items.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => observer.observe(el));
}

/* ---------------- Toasts ---------------- */

function ensureToastStack(){
  let stack = document.querySelector('.toast-stack');
  if(!stack){
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    document.body.appendChild(stack);
  }
  return stack;
}

function showToast(message, type){
  type = type || 'success';
  const stack = ensureToastStack();
  const icon = type === 'error' ? ICON_ALERT : (type === 'warn' ? ICON_ALERT : ICON_CHECK);
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `${icon}<span>${escapeHtml(message)}</span>`;
  stack.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 220);
  }, 3800);
}

/* ---------------- Confirm dialog ---------------- */

function confirmDialog({ title, message, confirmLabel, cancelLabel, onConfirm }){
  let overlay = document.getElementById('confirm-overlay');
  if(overlay) overlay.remove();

  overlay = document.createElement('div');
  overlay.id = 'confirm-overlay';
  overlay.className = 'modal-overlay open';
  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-icon">${ICON_ALERT}</div>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(message)}</p>
      <div class="modal-actions">
        <button type="button" class="btn btn-outline" id="confirm-cancel-btn">${escapeHtml(cancelLabel || 'Cancelar')}</button>
        <button type="button" class="btn btn-danger-solid" id="confirm-ok-btn">${escapeHtml(confirmLabel || 'Confirmar')}</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  const close = () => overlay.remove();
  overlay.addEventListener('click', (e) => { if(e.target === overlay) close(); });
  document.getElementById('confirm-cancel-btn').addEventListener('click', close);
  document.getElementById('confirm-ok-btn').addEventListener('click', () => { close(); onConfirm(); });
}
