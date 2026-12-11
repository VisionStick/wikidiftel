/* DIFTEL SJ · Asistente de Telemática
   Chatbot de consultas frecuentes, 100% local (sin servidores ni IA externa):
   busca la respuesta en window.DIFTEL_FAQ y ofrece abrir un mensaje directo a Instagram.
   Requiere: assets/faq-data.js cargado antes que este script. */
(() => {
  'use strict';
  if (window.DIFTEL_CHAT) return;

  const INSTAGRAM_DM = 'https://ig.me/m/diftelusm';
  const INSTAGRAM_USER = '@diftelusm';

  const data = window.DIFTEL_FAQ;
  if (!data || !Array.isArray(data.items)) return;

  const scriptUrl = document.currentScript?.src || '';
  const base = scriptUrl ? scriptUrl.replace(/assets\/chatbot\.js.*$/i, '') : './';
  const faqUrl = base + 'faq/';

  // ---- Estilos: se cargan junto al widget para no tocar cada <head>. ----
  if (!document.querySelector('link[data-diftel-chat]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = base + 'assets/chatbot.css';
    link.dataset.diftelChat = '1';
    document.head.appendChild(link);
  }

  // ---- Utilidades ----
  const norm = (s) => String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const STOP = new Set(['que', 'como', 'cual', 'cuales', 'cuanto', 'cuanta', 'cuantos', 'cuantas', 'donde', 'cuando', 'porque', 'para', 'con', 'sin', 'los', 'las', 'una', 'unos', 'unas', 'del', 'esta', 'este', 'esto', 'son', 'hay', 'mas', 'muy', 'me', 'mi', 'se', 'su', 'sus', 'de', 'la', 'el', 'en', 'y', 'o', 'a', 'es', 'al', 'lo', 'si', 'no', 'te', 'tu', 'puedo', 'ser', 'tiene', 'sobre', 'un', 'nos', 'les', 'le', 'ya', 'aqui', 'usted', 'ustedes']);

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tokens = (s) => norm(s).split(' ').filter((t) => t.length >= 2 && !STOP.has(t));

  // ---- Buscador local: puntaje por coincidencia de palabras clave ----
  function search(query) {
    const qs = tokens(query);
    if (!qs.length) return null;
    let best = null;
    for (const item of data.items) {
      const tags = (item.keywords || []).map(norm);
      const qNorm = norm(item.q);
      const aNorm = norm(item.a);
      let score = 0;
      for (const t of qs) {
        if (tags.some((tag) => tag.includes(t))) score += 3;
        else if (qNorm.includes(t)) score += 1.5;
        else if (aNorm.includes(t)) score += 0.5;
      }
      if (score > 0 && (!best || score > best.score)) best = { item, score };
    }
    return best && (best.score >= 2 || (best.score >= 1.5 && qs.length <= 2)) ? best.item : null;
  }

  // ---- Estado de la conversación (para el resumen que se copia) ----
  const history = [];
  const logHistory = (role, text) => { history.push({ role, text }); if (history.length > 12) history.splice(0, history.length - 12); };

  let panel, log, input, fab;
  let lastFocused = null;

  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  const iconSpark = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M17.7 6.3l-2.5 2.5M8.8 15.2l-2.5 2.5"/></svg>';
  const iconChat = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/><circle cx="9" cy="12" r=".6" fill="currentColor"/><circle cx="12.5" cy="12" r=".6" fill="currentColor"/><circle cx="16" cy="12" r=".6" fill="currentColor"/></svg>';
  const iconIg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none"/></svg>';
  const iconSend = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12 20 5l-4 15-4-6-8-2Z"/></svg>';
  const iconX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  function addMessage(role, html, opts = {}) {
    const node = el('div', 'dtl-chat-msg dtl-chat-msg--' + role, html);
    log.appendChild(node);
    if (!opts.noScroll) log.scrollTop = log.scrollHeight;
    return node;
  }

  function dmButton(label) {
    const wrap = el('div', 'dtl-chat-actions');
    const a = el('a', 'dtl-chat-dm', iconIg + '<span>' + esc(label || 'Mensaje directo a Instagram') + '</span>');
    a.href = INSTAGRAM_DM;
    a.target = '_blank';
    a.rel = 'noopener';
    a.addEventListener('click', () => copySummary(a));
    wrap.appendChild(a);
    return wrap;
  }

  async function copySummary(anchor) {
    const lines = ['Consulta sobre Ingeniería Civil Telemática USM (desde diftel.cl):'];
    history.slice(-4).forEach((m) => lines.push((m.role === 'user' ? 'Yo: ' : 'Asistente: ') + m.text));
    const text = lines.join('\n').slice(0, 1500);
    try {
      await navigator.clipboard.writeText(text);
      if (anchor && !anchor.parentElement.querySelector('.dtl-chat-copied')) {
        anchor.parentElement.appendChild(el('span', 'dtl-chat-copied', 'Copiado ✓'));
      }
    } catch (e) { /* si el navegador bloquea el portapapeles, igual se abre el DM */ }
  }

  function answerFor(item) {
    const html = String(item.a).split('\n').map((p) => '<p>' + esc(p) + '</p>').join('');
    if (item.action === 'instagram' || /instagram|contacto|dm|mensaje/.test(norm(item.q))) {
      return { html, withDm: true };
    }
    return { html, withDm: false };
  }

  function suggest(questions) {
    const wrap = el('div', 'dtl-chat-suggestions');
    questions.forEach((item) => {
      const chip = el('button', 'dtl-chat-chip', esc(item.q));
      chip.type = 'button';
      chip.addEventListener('click', () => ask(item.q));
      wrap.appendChild(chip);
    });
    return wrap;
  }

  function respond(query) {
    logHistory('user', query);
    addMessage('user', '<p>' + esc(query) + '</p>');

    const typing = addMessage('bot', '<span class="dtl-chat-typing"><i></i><i></i><i></i></span>', { noScroll: false });
    window.setTimeout(() => {
      typing.remove();
      const found = search(query);
      if (found) {
        const out = answerFor(found);
        logHistory('bot', found.a);
        addMessage('bot', out.html);
        if (out.withDm) log.appendChild(dmButton('Abrir DM ' + INSTAGRAM_USER));
        if (!out.withDm) {
          const more = el('div', 'dtl-chat-actions');
          const b = el('button', 'dtl-chat-chip', 'Escribir por Instagram');
          b.type = 'button';
          b.addEventListener('click', () => ask('¿Cómo contacto a la carrera?'));
          more.appendChild(b);
          const f = el('a', 'dtl-chat-chip', 'Ver FAQ completo');
          f.href = faqUrl;
          more.appendChild(f);
          log.appendChild(more);
        }
      } else {
        logHistory('bot', 'No encontré una respuesta directa.');
        addMessage('bot', '<p>No tengo una respuesta cargada para eso. Prueba con otra palabra o escríbenos por Instagram: te respondemos ahí.</p>');
        log.appendChild(dmButton());
      }
    }, 260);
  }

  function ask(query) {
    open();
    input.value = '';
    respond(String(query || '').trim());
  }

  function build() {
    fab = el('button', 'dtl-chat-fab', iconSpark + '<span class="dtl-chat-fab-label">Pregunta por Telemática</span>');
    fab.type = 'button';
    fab.setAttribute('aria-haspopup', 'dialog');
    fab.setAttribute('aria-expanded', 'false');
    fab.addEventListener('click', () => toggle());

    panel = el('section', 'dtl-chat-panel');
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Asistente de Telemática');
    panel.innerHTML = `
      <header class="dtl-chat-head">
        <span class="dtl-chat-head-icon" aria-hidden="true">${iconChat}</span>
        <span class="dtl-chat-head-text"><strong>Asistente de Telemática</strong><span>Consultas frecuentes de la carrera</span></span>
        <button class="dtl-chat-close" type="button" aria-label="Cerrar asistente">${iconX}</button>
      </header>
      <div class="dtl-chat-log" role="log" aria-live="polite"></div>
      <form class="dtl-chat-form">
        <textarea class="dtl-chat-input" rows="1" placeholder="Escribe tu pregunta…" aria-label="Tu pregunta" maxlength="280"></textarea>
        <button class="dtl-chat-send" type="submit" aria-label="Enviar pregunta">${iconSend}</button>
      </form>
      <div class="dtl-chat-foot">
        <span>Consultas anónimas · sin registro</span>
        <a href="${faqUrl}">Ver FAQ completo</a>
      </div>`;

    log = panel.querySelector('.dtl-chat-log');
    input = panel.querySelector('.dtl-chat-input');
    panel.querySelector('.dtl-chat-close').addEventListener('click', () => close());
    panel.querySelector('.dtl-chat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const value = input.value.trim();
      if (value) respond(value);
      input.value = '';
      input.style.height = 'auto';
    });
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 110) + 'px';
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        panel.querySelector('.dtl-chat-form').requestSubmit();
      }
    });

    document.body.append(fab, panel);

    addMessage('bot', `<p>¡Hola! Soy el asistente de Ingeniería Civil Telemática. Tengo respuestas sobre admisión, malla, campus, titulación y datos de la carrera.</p><p>Si no está lo que buscas, escríbenos por Instagram: es nuestro canal de contacto.</p>`);
    const top = ['¿Qué es Ingeniería Civil Telemática?', '¿Cuánto dura la carrera?', '¿Qué necesito para postular por PAES?']
      .map((q) => data.items.find((i) => i.q === q))
      .filter(Boolean);
    log.appendChild(suggest(top));
  }

  function open() {
    if (!panel.hidden) return;
    lastFocused = document.activeElement;
    panel.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
    log.scrollTop = log.scrollHeight;
    window.setTimeout(() => input.focus(), 60);
  }

  function close() {
    if (panel.hidden) return;
    panel.hidden = true;
    fab.setAttribute('aria-expanded', 'false');
    fab.focus({ preventScroll: true });
  }

  function toggle() { panel.hidden ? open() : close(); }

  function boot() {
    if (document.body) build();
    else document.addEventListener('DOMContentLoaded', build, { once: true });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  boot();

  window.DIFTEL_CHAT = { open, close, toggle, ask };
})();
