import { demoEvents, demoStart } from './demo.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

const checkSvg =
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

/* ---------------------------------------------------------------- nav */
function initNav() {
  const dropdown = document.querySelector('[data-dropdown]');
  const toggle = dropdown && dropdown.querySelector('[data-dropdown-toggle]');
  if (dropdown && toggle) {
    const open = () => { dropdown.classList.add('open'); toggle.setAttribute('aria-expanded', 'true'); };
    const close = () => { dropdown.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', (e) => { e.stopPropagation(); dropdown.classList.contains('open') ? close() : open(); });
    if (window.matchMedia('(hover: hover)').matches) {
      dropdown.addEventListener('mouseenter', open);
      dropdown.addEventListener('mouseleave', close);
    }
    toggle.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    dropdown.addEventListener('focusout', (e) => { if (!dropdown.contains(e.relatedTarget)) close(); });
    document.addEventListener('click', (e) => { if (!dropdown.contains(e.target)) close(); });
  }

  const navToggle = document.querySelector('[data-nav-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  if (navToggle && mobileMenu) {
    const setMenu = (open) => { navToggle.setAttribute('aria-expanded', String(open)); mobileMenu.hidden = !open; };
    navToggle.addEventListener('click', () => setMenu(mobileMenu.hidden));
    mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mobileMenu.hidden) setMenu(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 860 && !mobileMenu.hidden) setMenu(false); });
  }
}

/* ----------------------------------------------------- mission control */
function initDemo() {
  const demo = document.querySelector('[data-demo]');
  if (!demo) return;
  const msg = demo.querySelector('[data-dash-msg]');
  const feed = demo.querySelector('[data-dash-feed]');
  const clockEl = demo.querySelector('[data-dash-clock]');
  const ordersEl = demo.querySelector('[data-dash-orders]');
  const receivedEl = demo.querySelector('[data-dash-received]');
  const pendingEl = demo.querySelector('[data-dash-pending]');
  if (!msg || !feed || !clockEl || !ordersEl || !receivedEl || !pendingEl) return;

  if (reducedMotion) return; // keep the static fallback already in the HTML

  const CHIP = { ok: 'is-ok', warn: 'is-warn', muted: 'is-muted' };
  const fmt = (n) => (n == null ? '\u2014' : Number(n).toLocaleString('en-US'));
  const fmtTime = (m) => {
    const t = 12 * 60 + 41 + m;
    const h = Math.floor(t / 60) % 24;
    const mm = t % 60;
    return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  };

  let totals = { ...demoStart };
  let clock = 0;
  let visible = false;
  let tabVisible = !document.hidden;
  let running = false;

  const setTotals = () => {
    ordersEl.textContent = fmt(totals.orders);
    receivedEl.textContent = fmt(totals.received);
    pendingEl.textContent = fmt(totals.pending);
  };

  function animateTotals(target) {
    const from = { ...totals };
    const start = performance.now();
    const dur = 400;
    function frame(now) {
      const t = Math.min(1, (now - start) / dur);
      totals.orders = Math.round(from.orders + (target.orders - from.orders) * t);
      totals.received = Math.round(from.received + (target.received - from.received) * t);
      totals.pending = Math.round(from.pending + (target.pending - from.pending) * t);
      setTotals();
      if (t < 1) requestAnimationFrame(frame);
      else { totals = { ...target }; setTotals(); }
    }
    requestAnimationFrame(frame);
  }

  function bubble(text, cls, name) {
    const d = document.createElement('div');
    d.className = cls;
    d.innerHTML = (name ? `<span class="bubble-name">${esc(name)}</span>` : '') + esc(text);
    return d;
  }
  function typing() {
    const d = document.createElement('div');
    d.className = 'dash-typing';
    d.innerHTML = 'typing<span class="dots"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span>';
    return d;
  }
  function addRow(e) {
    const row = document.createElement('div');
    row.className = 'dash-row';
    row.innerHTML =
      `<span class="dash-time">${fmtTime(clock)}</span>` +
      `<span class="dash-entry">${esc(e.entry)}</span>` +
      `<span class="dash-amount">${fmt(e.amount)}</span>` +
      `<span class="dash-chip ${CHIP[e.type] || 'is-muted'}">${esc(e.status)}</span>`;
    feed.appendChild(row);
    while (feed.children.length > 5) feed.removeChild(feed.firstChild);
  }

  async function play(e) {
    msg.innerHTML = '';
    msg.appendChild(bubble(e.msg, 'bubble bubble-customer', e.name));
    await sleep(650);
    msg.appendChild(typing());
    await sleep(1000);
    msg.appendChild(bubble(e.reply, 'bubble bubble-assistant'));
    clock += e.minutes;
    clockEl.textContent = fmtTime(clock);
    addRow(e);
    animateTotals({
      orders: totals.orders + e.delta.orders,
      received: totals.received + e.delta.received,
      pending: totals.pending + e.delta.pending,
    });
    await sleep(2200);
  }

  function reset() {
    totals = { ...demoStart };
    clock = 0;
    setTotals();
    clockEl.textContent = fmtTime(0);
    feed.innerHTML = '';
    msg.innerHTML = '';
  }

  async function run() {
    if (running) return;
    running = true;
    reset();
    while (running) {
      for (const e of demoEvents) {
        while (!(visible && tabVisible)) {
          await sleep(400);
          if (!running) return;
        }
        await play(e);
        if (!running) return;
      }
      await sleep(1200);
    }
  }

  new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !running) run();
    },
    { threshold: 0.25 },
  ).observe(demo);

  document.addEventListener('visibilitychange', () => {
    tabVisible = !document.hidden;
    if (visible && tabVisible && !running) run();
  });
}

/* --------------------------------------------------------- contact form */
function initForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
  const status = form.querySelector('[data-form-status]');
  const submit = form.querySelector('button[type="submit"]');

  const setStatus = (text, ok) => {
    if (!status) return;
    status.textContent = text;
    status.className = 'form-status ' + (ok ? 'is-ok' : 'is-err');
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    if (submit) submit.disabled = true;
    setStatus('Sending\u2026', false);

    const data = Object.fromEntries(new FormData(form).entries());
    data._honey = '';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("Got it, thank you. We'll reply on WhatsApp within one working day.", true);
        form.reset();
      } else {
        setStatus("It didn't send. Please message us on WhatsApp instead.", false);
      }
    } catch {
      setStatus("It didn't send. Please message us on WhatsApp instead.", false);
    } finally {
      if (submit) submit.disabled = false;
    }
  });
}

initNav();
initDemo();
initForm();
