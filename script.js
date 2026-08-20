// ==========================================================================
// SUHANI SHINDE — PORTFOLIO SCRIPT
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNav();
  initProgressBar();
  initNetworkCanvas();
  initHeroSwap();
  initScrollReveal();
  initCounters();
  initSmoothAnchors();
  initBubbles();
  initDolphin();
});

/* ---------------------------------------------------------------------- */
/* Custom cursor                                                          */
/* ---------------------------------------------------------------------- */
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring || window.matchMedia('(hover: none)').matches) return;

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = 'a, button, .project-row, .stat-card, .skills-box, .achievement-card, .contact-item';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) ring.classList.add('hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) ring.classList.remove('hover');
  });
}

/* ---------------------------------------------------------------------- */
/* Nav: scroll state + mobile menu + active link                         */
/* ---------------------------------------------------------------------- */
function initNav() {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  menuToggle?.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  mobileMenu?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

/* ---------------------------------------------------------------------- */
/* Scroll progress bar                                                    */
/* ---------------------------------------------------------------------- */
function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = scrolled + '%';
  }, { passive: true });
}

/* ---------------------------------------------------------------------- */
/* Smooth anchor scrolling for data-target links                         */
/* ---------------------------------------------------------------------- */
function initSmoothAnchors() {
  document.querySelectorAll('a[data-target]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('data-target');
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ---------------------------------------------------------------------- */
/* Hero canvas: animated retrieval network (signature visual)            */
/* Nodes = documents / embeddings / rerank / answer, pulses flow between */
/* ---------------------------------------------------------------------- */
function initNetworkCanvas() {
  const canvas = document.getElementById('network-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, nodes = [], links = [];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    w = canvas.width = canvas.offsetWidth * devicePixelRatio;
    h = canvas.height = canvas.offsetHeight * devicePixelRatio;
    buildGraph();
  }

  function buildGraph() {
    nodes = [];
    const count = window.innerWidth < 700 ? 22 : 42;
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        r: Math.random() * 1.6 + 1
      });
    }
  }

  function distance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const maxDist = w < 900 ? 140 : 190;

    // links
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = distance(nodes[i], nodes[j]);
        if (d < maxDist) {
          const opacity = (1 - d / maxDist) * 0.15;
          const hue = (i + j) % 2 === 0 ? '31, 230, 255' : '155, 92, 246';
          ctx.strokeStyle = `rgba(${hue}, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // nodes
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.fill();

      if (!reduceMotion) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
    });
  }

  function loop() {
    draw();
    if (!reduceMotion) requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();
  loop();
}

/* ---------------------------------------------------------------------- */
/* Hero rotating word                                                     */
/* ---------------------------------------------------------------------- */
function initHeroSwap() {
  const el = document.getElementById('hero-swap');
  if (!el) return;
  const words = ['remember', 'defend', 'decide', 'adapt', 'recommend'];
  let i = 0;
  setInterval(() => {
    i = (i + 1) % words.length;
    el.style.opacity = 0;
    setTimeout(() => {
      el.textContent = words[i];
      el.style.opacity = 1;
    }, 250);
  }, 2600);
  el.style.transition = 'opacity .25s ease';
}

/* ---------------------------------------------------------------------- */
/* Scroll reveal for cards / timeline / pipeline                         */
/* ---------------------------------------------------------------------- */
function initScrollReveal() {
  const targets = document.querySelectorAll('.project-row, .workshop-card, .pipeline-step, .timeline-item, .stat-card, .achievement-card, .skills-box');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  targets.forEach(t => observer.observe(t));
}

/* ---------------------------------------------------------------------- */
/* Animated stat counters                                                 */
/* ---------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 900;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

/* ---------------------------------------------------------------------- */
/* Ambient rising bubbles — quiet ocean motif across the whole page       */
/* ---------------------------------------------------------------------- */
function initBubbles() {
  const layer = document.getElementById('bubble-layer');
  if (!layer) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const count = window.innerWidth < 700 ? 10 : 18;
  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    const size = Math.random() * 20 + 6;
    b.style.width = size + 'px';
    b.style.height = size + 'px';
    b.style.left = Math.random() * 100 + 'vw';
    b.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
    const duration = Math.random() * 14 + 14;
    b.style.animationDuration = duration + 's';
    b.style.animationDelay = (Math.random() * duration) + 's';
    layer.appendChild(b);
  }
}

/* ---------------------------------------------------------------------- */
/* Dolphin mascot — click for a rotating friendly message                */
/* ---------------------------------------------------------------------- */
function initDolphin() {
  const dolphin = document.getElementById('dolphin-mascot');
  const bubble = document.getElementById('dolphin-bubble');
  if (!dolphin || !bubble) return;

  const messages = [
    "Hi, I'm Suhani's mascot — click around, there's a lot to see. 🫧",
    "Seven systems shipped end-to-end. This portfolio only shows the highlights.",
    "Two-time DIPEX winner — 2025 and 2026. Check the Recognition section.",
    "Curious how CogniSphere's retrieval pipeline works? It's in the Engine Room below.",
    "Scroll down — the Build Log shows how all of this actually came together."
  ];
  let i = 0;
  let hideTimer = null;

  dolphin.addEventListener('click', () => {
    bubble.textContent = messages[i % messages.length];
    i++;
    bubble.classList.add('show');
    dolphin.classList.remove('talking');
    void dolphin.offsetWidth;
    dolphin.classList.add('talking');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => bubble.classList.remove('show'), 4200);
  });
}
