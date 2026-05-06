// Shared site behaviors: cursor, reveals, page transitions, tweaks

(function () {
  // ---- Custom cursor ----
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (isFinePointer) {
    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'cursor';
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let rx = 0, ry = 0, x = 0, y = 0;
    document.addEventListener('mousemove', (e) => {
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    });
    function follow() {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(follow);
    }
    follow();

    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest('a, button, [data-cursor]');
      if (t) { dot.classList.add('hover'); ring.style.opacity = '0'; }
    });
    document.addEventListener('mouseout', (e) => {
      const t = e.target.closest('a, button, [data-cursor]');
      if (t) { dot.classList.remove('hover'); ring.style.opacity = '0.4'; }
    });
    document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '0.4'; });
  }

  // ---- Reveal on scroll ----
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => io.observe(el));

  // ---- Page transitions ----
  const veil = document.createElement('div');
  veil.className = 'page-veil';
  document.body.appendChild(veil);

  // Animate veil out on load
  requestAnimationFrame(() => {
    veil.style.transform = 'translateY(-100%)';
    veil.classList.add('out');
    setTimeout(() => { veil.style.transform = 'translateY(100%)'; veil.classList.remove('out'); }, 650);
  });

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href) return;
    if (a.target === '_blank') return;
    if (href.startsWith('#')) return;
    if (href.startsWith('mailto:') || href.startsWith('tel:')) return;
    if (/^https?:\/\//i.test(href)) return;
    if (a.hasAttribute('data-no-transition')) return;
    if (!/\.html?$/i.test(href) && !href.endsWith('/')) return;
    e.preventDefault();
    veil.classList.add('in');
    setTimeout(() => { window.location.href = href; }, 580);
  });

  // ---- Tweaks panel ----
  const TWEAK_KEY = 'mb_tweaks_v1';
  const defaults = { theme: 'warm', crimson: 'on' };
  let state;
  try { state = Object.assign({}, defaults, JSON.parse(localStorage.getItem(TWEAK_KEY) || '{}')); }
  catch (_) { state = Object.assign({}, defaults); }

  function applyTweaks() {
    document.body.classList.remove('theme-warm', 'theme-ink', 'theme-quiet');
    document.body.classList.add('theme-' + state.theme);
    document.body.classList.toggle('no-crimson', state.crimson === 'off');
    localStorage.setItem(TWEAK_KEY, JSON.stringify(state));
    document.querySelectorAll('.tweaks__seg').forEach(seg => {
      const key = seg.getAttribute('data-key');
      seg.querySelectorAll('button').forEach(b => {
        b.classList.toggle('on', b.getAttribute('data-val') === state[key]);
      });
    });
  }

  const t = document.createElement('div');
  t.className = 'tweaks';
  t.innerHTML = `
    <button class="tweaks__btn" data-toggle>✺ Tweaks</button>
    <div class="tweaks__panel">
      <div class="tweaks__row">
        <div class="lbl">Palette</div>
        <div class="tweaks__seg" data-key="theme">
          <button data-val="warm">Warm</button>
          <button data-val="ink">Ink</button>
          <button data-val="quiet">Quiet</button>
        </div>
      </div>
      <div class="tweaks__row">
        <div class="lbl">Crimson accent</div>
        <div class="tweaks__seg" data-key="crimson" style="grid-template-columns:1fr 1fr">
          <button data-val="on">On</button>
          <button data-val="off">Off</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(t);
  t.querySelector('[data-toggle]').addEventListener('click', () => t.classList.toggle('open'));
  t.querySelectorAll('.tweaks__seg').forEach(seg => {
    seg.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-val]');
      if (!b) return;
      state[seg.getAttribute('data-key')] = b.getAttribute('data-val');
      applyTweaks();
    });
  });
  applyTweaks();

  // ---- Reading stepper (case studies) ----
  const stepper = document.querySelector('.read-stepper');
  if (stepper) {
    const steps = [...stepper.querySelectorAll('.read-stepper__step')];
    const progress = stepper.querySelector('.read-stepper__progress');
    const targets = steps.map(s => document.getElementById(s.dataset.target)).filter(Boolean);

    function update() {
      const stepperBottom = stepper.getBoundingClientRect().bottom;
      const trigger = stepperBottom + 24;
      let activeIdx = 0;
      targets.forEach((t, i) => {
        if (t.getBoundingClientRect().top <= trigger) activeIdx = i;
      });
      steps.forEach((s, i) => {
        s.classList.toggle('is-active', i === activeIdx);
        s.classList.toggle('is-passed', i < activeIdx);
      });
      // Progress 0–100% across the article
      const article = document.querySelector('.case-grid .prose') || document.body;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = Math.max(0, Math.min(100, (window.scrollY / docH) * 100));
      if (progress) progress.style.setProperty('--progress', pct + '%');
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    steps.forEach(s => s.addEventListener('click', (e) => {
      e.preventDefault();
      const t = document.getElementById(s.dataset.target);
      if (t) {
        const offset = stepper.getBoundingClientRect().bottom + 12;
        const y = t.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }));
    update();
  }

  // ---- Mobile nav: close on link tap ----
  document.addEventListener('click', (e) => {
    const a = e.target.closest('.nav-links a');
    if (!a) return;
    const t = document.getElementById('nav-toggle');
    if (t && t.checked) t.checked = false;
  });
})();
