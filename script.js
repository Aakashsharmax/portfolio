/* =========================================================
   AAKASH SHARMA — Portfolio Script
   Next-gen developer portfolio | 2026
   ========================================================= */
 
'use strict';
 
/* ─── UTILITIES ──────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const lerp = (a, b, t) => a + (b - a) * t;
const isMobile = () => window.innerWidth <= 768;
 
/* =========================================================
   1. LOADING SCREEN
   ========================================================= */
(function initLoader() {
  const loader   = $('#loader');
  const bar      = $('#loaderBar');
  const label    = $('#loaderPercent');
  if (!loader) return;
 
  let progress = 0;
  const target = { value: 0 };
 
  const interval = setInterval(() => {
    target.value = Math.min(target.value + Math.random() * 18 + 4, 95);
    progress = lerp(progress, target.value, 0.12);
    const pct = Math.floor(progress);
    if (bar)   bar.style.width = pct + '%';
    if (label) label.textContent = pct + '%';
  }, 80);
 
  window.addEventListener('load', () => {
    clearInterval(interval);
    if (bar)   bar.style.width   = '100%';
    if (label) label.textContent = '100%';
 
    setTimeout(() => {
      loader.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      loader.style.opacity    = '0';
      loader.style.transform  = 'scale(1.04)';
      setTimeout(() => {
        loader.style.display = 'none';
        initHeroAnimations();
      }, 700);
    }, 400);
  });
})();
 
/* =========================================================
   2. CUSTOM CURSOR
   ========================================================= */
(function initCursor() {
  if (isMobile()) return;
 
  const cursor   = $('#cursor');
  const follower = $('#cursorFollower');
  if (!cursor || !follower) return;
 
  let mx = 0, my = 0, fx = 0, fy = 0;
 
  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });
 
  (function animFollower() {
    fx = lerp(fx, mx, 0.14);
    fy = lerp(fy, my, 0.14);
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(animFollower);
  })();
 
  /* Hover effects */
  $$('a, button, .tilt-card, .filter-btn, .social-btn, .fab-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2)';
      cursor.style.opacity   = '0.5';
      follower.style.width   = '60px';
      follower.style.height  = '60px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      cursor.style.opacity   = '1';
      follower.style.width   = '36px';
      follower.style.height  = '36px';
    });
  });
 
  document.addEventListener('mouseleave', () => {
    cursor.classList.add('cursor--hidden');
    follower.classList.add('cursor-follower--hidden');
  });
  document.addEventListener('mouseenter', () => {
    cursor.classList.remove('cursor--hidden');
    follower.classList.remove('cursor-follower--hidden');
  });
})();
 
/* =========================================================
   3. NAVBAR — scroll behaviour + active link
   ========================================================= */
(function initNav() {
  const nav       = $('#navbar');
  const hamburger = $('#hamburger');
  const mobileNav = $('#mobileNav');
  const closeBtn  = $('#mobileNavClose');
 
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('nav--scrolled', window.scrollY > 40);
    }, { passive: true });
  }
 
  /* Mobile menu */
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.add('mobile-nav--open'));
  }
  if (closeBtn && mobileNav) {
    closeBtn.addEventListener('click', () => mobileNav.classList.remove('mobile-nav--open'));
  }
  $$('.mobile-nav__link').forEach(link => {
    link.addEventListener('click', () => mobileNav && mobileNav.classList.remove('mobile-nav--open'));
  });
 
  /* Active link highlight on scroll */
  const sections = $$('section[id]');
  const navLinks = $$('.nav__link');
 
  function setActive() {
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
      const top    = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + sec.id);
        });
      }
    });
  }
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();
})();
 
/* =========================================================
   4. THEME SWITCHER
   ========================================================= */
(function initTheme() {
  const btn  = $('#themeToggle');
  const icon = $('#themeIcon');
  const html = document.documentElement;
 
  const saved = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', saved);
  if (icon) icon.className = saved === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
 
  if (btn) {
    btn.addEventListener('click', () => {
      const isDark = html.getAttribute('data-theme') === 'dark';
      const next   = isDark ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      if (icon) icon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    });
  }
})();
 
/* =========================================================
   5. HERO — Typing animation
   ========================================================= */
(function initTyping() {
  const el = $('#heroTyped');
  if (!el) return;
 
  const phrases = [
    'scalable backends.',
    'elegant REST APIs.',
    'high-performance systems.',
    'clean Java code.',
    'Spring Boot apps.',
    'database solutions.',
  ];
 
  let phraseIndex = 0, charIndex = 0, deleting = false;
 
  function tick() {
    const current = phrases[phraseIndex];
 
    if (!deleting) {
      el.textContent = current.slice(0, ++charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(tick, deleting ? 45 : 85);
  }
  setTimeout(tick, 1200);
})();
 
/* =========================================================
   6. HERO — Particle background
   ========================================================= */
(function initParticles() {
  const container = $('#heroParticles');
  if (!container) return;
 
  const COLORS = ['#4f8ef7', '#a855f7', '#ec4899', '#22d3ee'];
  const COUNT  = isMobile() ? 18 : 38;
 
  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'hero__particle';
    const size = Math.random() * 4 + 1;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
      left: ${Math.random() * 100}%;
      bottom: ${Math.random() * 20}%;
      opacity: ${Math.random() * 0.6 + 0.1};
      animation-duration: ${Math.random() * 18 + 12}s;
      animation-delay: ${Math.random() * 10}s;
      box-shadow: 0 0 ${size * 3}px currentColor;
    `;
    container.appendChild(p);
  }
})();
 
/* =========================================================
   7. THREE.JS — Hero canvas (starfield)
   ========================================================= */
(function initHeroCanvas() {
  const canvas = $('#heroCanvas');
  if (!canvas || !window.THREE) return;
 
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
 
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;
 
  /* Star field geometry */
  const COUNT  = isMobile() ? 800 : 1800;
  const positions = new Float32Array(COUNT * 3);
  const colors    = new Float32Array(COUNT * 3);
  const palette   = [
    [0.31, 0.56, 0.97], // blue
    [0.66, 0.33, 0.97], // purple
    [0.93, 0.29, 0.60], // pink
    [0.13, 0.83, 0.93], // cyan
  ];
 
  for (let i = 0; i < COUNT; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 30;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    const c = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3]     = c[0];
    colors[i * 3 + 1] = c[1];
    colors[i * 3 + 2] = c[2];
  }
 
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));
 
  const mat = new THREE.PointsMaterial({
    size: 0.06,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true,
  });
 
  const stars = new THREE.Points(geo, mat);
  scene.add(stars);
 
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth  - 0.5) * 0.4;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
  }, { passive: true });
 
  let raf;
  function animate() {
    raf = requestAnimationFrame(animate);
    stars.rotation.y += 0.0006;
    stars.rotation.x += 0.0002;
    camera.position.x = lerp(camera.position.x, mouseX * 1.5, 0.02);
    camera.position.y = lerp(camera.position.y, -mouseY * 1.5, 0.02);
    renderer.render(scene, camera);
  }
  animate();
 
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();
 
/* =========================================================
   8. THREE.JS — Skills orb canvas
   ========================================================= */
(function initSkillsCanvas() {
  const canvas = $('#skillsCanvas');
  if (!canvas || !window.THREE) return;
 
  const W = canvas.parentElement.offsetWidth || 800;
  const H = 300;
  canvas.width  = W;
  canvas.height = H;
 
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W, H);
 
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
  camera.position.z = 8;
 
  const SKILLS = [
    { label: 'Java',           color: 0x4f8ef7, size: 0.75 },
    { label: 'Spring Boot',    color: 0x6cbe45, size: 0.65 },
    { label: 'MySQL',          color: 0x00758f, size: 0.60 },
    { label: 'JavaScript',     color: 0xf7df1e, size: 0.55 },
    { label: 'HTML5',          color: 0xe34c26, size: 0.55 },
    { label: 'CSS3',           color: 0x264de4, size: 0.50 },
    { label: 'Git',            color: 0xf05032, size: 0.50 },
    { label: 'GitHub',         color: 0xffffff, size: 0.50 },
    { label: 'DSA',            color: 0xa855f7, size: 0.60 },
    { label: 'REST APIs',      color: 0x22d3ee, size: 0.55 },
  ];
 
  const orbs = [];
  const phi   = Math.PI * (3 - Math.sqrt(5)); // golden angle
 
  SKILLS.forEach((skill, i) => {
    const geo = new THREE.SphereGeometry(skill.size, 32, 32);
    const mat = new THREE.MeshStandardMaterial({
      color: skill.color,
      roughness: 0.3,
      metalness: 0.4,
      emissive: skill.color,
      emissiveIntensity: 0.15,
    });
    const mesh = new THREE.Mesh(geo, mat);
 
    /* Fibonacci sphere distribution */
    const y   = 1 - (i / (SKILLS.length - 1)) * 2;
    const r   = Math.sqrt(1 - y * y);
    const th  = phi * i;
    const RAD = 5;
    mesh.position.set(
      Math.cos(th) * r * RAD,
      y * 2.2,
      Math.sin(th) * r * RAD * 0.4
    );
    mesh.userData = { basePos: mesh.position.clone(), label: skill.label, index: i };
    scene.add(mesh);
    orbs.push(mesh);
  });
 
  /* Lights */
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const pLight = new THREE.PointLight(0x4f8ef7, 3, 20);
  pLight.position.set(0, 4, 4);
  scene.add(pLight);
  const pLight2 = new THREE.PointLight(0xa855f7, 2, 20);
  pLight2.position.set(-4, -2, 3);
  scene.add(pLight2);
 
  /* Tooltip */
  const hint = $('.skills__orb-hint');
  const raycaster = new THREE.Raycaster();
  const mouse     = new THREE.Vector2();
 
  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x =  ((e.clientX - rect.left) / W) * 2 - 1;
    mouse.y = -((e.clientY - rect.top)  / H) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const hits = raycaster.intersectObjects(orbs);
    if (hits.length) {
      if (hint) hint.textContent = hits[0].object.userData.label;
      canvas.style.cursor = 'pointer';
    } else {
      if (hint) hint.textContent = 'Hover over the orbs';
      canvas.style.cursor = 'default';
    }
  });
 
  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.008;
    orbs.forEach((orb, i) => {
      orb.position.y = orb.userData.basePos.y + Math.sin(t + i * 0.7) * 0.15;
      orb.rotation.y += 0.012;
    });
    scene.rotation.y = Math.sin(t * 0.15) * 0.3;
    renderer.render(scene, camera);
  }
  animate();
 
  window.addEventListener('resize', () => {
    const nW = canvas.parentElement.offsetWidth || 800;
    camera.aspect = nW / H;
    camera.updateProjectionMatrix();
    renderer.setSize(nW, H);
  });
})();
 
/* =========================================================
   9. HERO — reveal animations (runs after loader)
   ========================================================= */
function initHeroAnimations() {
  const items = $$('.reveal-up');
  items.forEach((el, i) => {
    const delay = parseFloat(el.dataset.delay || 0) * 1000;
    setTimeout(() => el.classList.add('animated'), delay + 100);
  });
}
 
/* =========================================================
   10. SCROLL REVEAL (Intersection Observer)
   ========================================================= */
(function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
 
  $$('.scroll-reveal').forEach(el => observer.observe(el));
})();
 
/* =========================================================
   11. ANIMATED COUNTERS
   ========================================================= */
(function initCounters() {
  const counterEls = $$('[data-target]');
  if (!counterEls.length) return;
 
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const dur    = 1800;
      const start  = performance.now();
 
      function update(now) {
        const elapsed = now - start;
        const progress = clamp(elapsed / dur, 0, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
      }
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
 
  counterEls.forEach(el => observer.observe(el));
})();
 
/* =========================================================
   12. SKILL BAR ANIMATIONS
   ========================================================= */
(function initSkillBars() {
  const fills = $$('.skill-item__fill');
  if (!fills.length) return;
 
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const fill  = entry.target;
      const width = fill.dataset.width || 70;
      setTimeout(() => { fill.style.width = width + '%'; }, 200);
      observer.unobserve(fill);
    });
  }, { threshold: 0.4 });
 
  fills.forEach(fill => observer.observe(fill));
})();
 
/* =========================================================
   13. PROJECT FILTER
   ========================================================= */
(function initProjectFilter() {
  const btns  = $$('.filter-btn');
  const cards = $$('.project-card');
  if (!btns.length) return;
 
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
 
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        if (match) {
          card.style.opacity    = '0';
          card.style.transform  = 'scale(0.94)';
          card.classList.remove('hidden');
          setTimeout(() => {
            card.style.opacity   = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => card.classList.add('hidden'), 300);
        }
      });
    });
  });
})();
 
/* =========================================================
   14. TILT CARDS (3D mouse-follow)
   ========================================================= */
(function initTiltCards() {
  if (isMobile()) return;
 
  $$('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-6px)`;
      const glow = card.querySelector('.project-card__glow');
      if (glow) {
        glow.style.background = `radial-gradient(ellipse 60% 50% at ${(x+0.5)*100}% ${(y+0.5)*100}%, rgba(79,142,247,0.18), transparent 70%)`;
      }
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();
 
/* =========================================================
   15. MAGNETIC BUTTONS
   ========================================================= */
(function initMagneticBtns() {
  if (isMobile()) return;
 
  $$('.btn--magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width  / 2) * 0.25;
      const y = (e.clientY - rect.top  - rect.height / 2) * 0.25;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();
 
/* =========================================================
   16. SMOOTH SCROLL (Lenis-style, native fallback)
   ========================================================= */
(function initSmoothScroll() {
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id  = link.getAttribute('href');
      if (id === '#') return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
 
/* =========================================================
   17. PARALLAX — hero section
   ========================================================= */
(function initParallax() {
  const hero  = $('.hero');
  const glow  = $('.hero__glow');
  if (!hero || !glow) return;
 
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > window.innerHeight) return;
    glow.style.transform = `translateX(-50%) translateY(${scrollY * 0.3}px)`;
  }, { passive: true });
})();
 
/* =========================================================
   18. BACK TO TOP
   ========================================================= */
(function initBackToTop() {
  const btn = $('#backToTop');
  if (!btn) return;
 
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
 
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
 
/* =========================================================
   19. FLOATING ACTION BUTTON (FAB)
   ========================================================= */
(function initFAB() {
  const fabMain = $('#fabMain');
  const fabMenu = $('#fabMenu');
  const fabIcon = $('#fabIcon');
  if (!fabMain || !fabMenu) return;
 
  let open = false;
  fabMain.addEventListener('click', () => {
    open = !open;
    fabMenu.classList.toggle('fab-menu--open', open);
    fabMain.classList.toggle('fab-main--active', open);
    if (fabIcon) fabIcon.className = open ? 'fas fa-times' : 'fas fa-bolt';
  });
 
  // Close on outside click
  document.addEventListener('click', e => {
    if (open && !$('#fabContainer').contains(e.target)) {
      open = false;
      fabMenu.classList.remove('fab-menu--open');
      fabMain.classList.remove('fab-main--active');
      if (fabIcon) fabIcon.className = 'fas fa-bolt';
    }
  });
})();
 
/* =========================================================
   20. CONTACT FORM
   ========================================================= */
(function initContactForm() {
  const form    = $('#contactForm');
  const btnText = $('#formBtnText');
  const btnIcon = $('#formBtnIcon');
  const success = $('#formSuccess');
  if (!form) return;
 
  form.addEventListener('submit', async e => {
    e.preventDefault();
 
    const name    = $('#contactName').value.trim();
    const email   = $('#contactEmail').value.trim();
    const message = $('#contactMessage').value.trim();
 
    if (!name || !email || !message) {
      shakeForm(form);
      return;
    }
 
    /* Simulate send */
    if (btnText) btnText.textContent = 'Sending...';
    if (btnIcon) btnIcon.className   = 'fas fa-spinner fa-spin';
    form.querySelector('button[type="submit"]').disabled = true;
 
    await new Promise(r => setTimeout(r, 1400));
 
    if (btnText) btnText.textContent = 'Sent!';
    if (btnIcon) btnIcon.className   = 'fas fa-check';
    if (success) success.style.display = 'flex';
 
    setTimeout(() => {
      form.reset();
      if (btnText) btnText.textContent = 'Send Message';
      if (btnIcon) btnIcon.className   = 'fas fa-paper-plane';
      form.querySelector('button[type="submit"]').disabled = false;
      if (success) success.style.display = 'none';
    }, 3500);
  });
 
  function shakeForm(el) {
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = 'shake 0.4s ease';
  }
})();
 
/* =========================================================
   21. GSAP-powered section animations (if GSAP loaded)
   ========================================================= */
(function initGSAP() {
  if (!window.gsap || !window.ScrollTrigger) return;
 
  gsap.registerPlugin(ScrollTrigger);
 
  /* Section headers stagger */
  gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header.children, {
      scrollTrigger: { trigger: header, start: 'top 85%' },
      opacity: 0,
      y: 30,
      duration: 0.7,
      stagger: 0.15,
      ease: 'power3.out',
    });
  });
 
  /* Timeline items */
  gsap.utils.toArray('.timeline__item').forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: { trigger: item, start: 'top 88%' },
      opacity: 0,
      x: i % 2 === 0 ? -40 : 40,
      duration: 0.7,
      delay: i * 0.1,
      ease: 'power3.out',
    });
  });
 
  /* Experience items */
  gsap.utils.toArray('.exp-item__card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 88%' },
      opacity: 0,
      x: 50,
      duration: 0.6,
      delay: i * 0.12,
      ease: 'power3.out',
    });
  });
 
  /* Project cards */
  ScrollTrigger.batch('.project-card:not(.hidden)', {
    start: 'top 90%',
    onEnter: batch => gsap.from(batch, {
      opacity: 0,
      y: 40,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
    }),
  });
 
  /* Achievement cards */
  ScrollTrigger.batch('.ach-card', {
    start: 'top 90%',
    onEnter: batch => gsap.from(batch, {
      opacity: 0,
      scale: 0.92,
      duration: 0.5,
      stagger: 0.1,
      ease: 'back.out(1.4)',
    }),
  });
 
  /* Cert cards */
  ScrollTrigger.batch('.cert-card', {
    start: 'top 90%',
    onEnter: batch => gsap.from(batch, {
      opacity: 0,
      y: 30,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power3.out',
    }),
  });
 
  /* Profile cards */
  ScrollTrigger.batch('.profile-card', {
    start: 'top 92%',
    onEnter: batch => gsap.from(batch, {
      opacity: 0,
      y: 20,
      duration: 0.45,
      stagger: 0.07,
      ease: 'power2.out',
    }),
  });
 
  /* Stat cards */
  ScrollTrigger.batch('.stat-card', {
    start: 'top 90%',
    onEnter: batch => gsap.from(batch, {
      opacity: 0,
      scale: 0.88,
      duration: 0.55,
      stagger: 0.12,
      ease: 'back.out(1.5)',
    }),
  });
})();
 
/* =========================================================
   22. NEON GLOW — Skills category hover
   ========================================================= */
(function initSkillGlow() {
  $$('.skills__category').forEach(cat => {
    cat.addEventListener('mouseenter', () => {
      cat.style.boxShadow = '0 0 36px rgba(79,142,247,0.18)';
    });
    cat.addEventListener('mouseleave', () => {
      cat.style.boxShadow = '';
    });
  });
})();
 
/* =========================================================
   23. TECH PILL marquee pause on hover
   ========================================================= */
(function initMarquee() {
  const track = $('.skills__marquee-track');
  const wrap  = $('.skills__marquee');
  if (!track || !wrap) return;
 
  wrap.addEventListener('mouseenter', () => {
    track.style.animationPlayState = 'paused';
  });
  wrap.addEventListener('mouseleave', () => {
    track.style.animationPlayState = 'running';
  });
})();
 
/* =========================================================
   24. ACTIVE SECTION — Timeline dots pulse
   ========================================================= */
(function initTimelinePulse() {
  const activeDot = $('.timeline__dot--active');
  if (!activeDot) return;
 
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      activeDot.style.transform = e.isIntersecting ? 'scale(1.3)' : 'scale(1)';
    });
  }, { threshold: 0.5 });
  observer.observe(activeDot);
})();
 
/* =========================================================
   25. GITHUB STATS — Dynamic fallback
   ========================================================= */
(function initGitHub() {
  const imgs = $$('.github__stats-img');
  let failCount = 0;
  imgs.forEach(img => {
    img.addEventListener('error', () => {
      failCount++;
      img.style.display = 'none';
      if (failCount === imgs.length) {
        const fallback = $('#githubFallback');
        if (fallback) fallback.style.display = 'block';
      }
    });
  });
})();
 
/* =========================================================
   26. ABOUT SECTION — Mouse parallax on stats
   ========================================================= */
(function initAboutParallax() {
  if (isMobile()) return;
  const stats = $('.about__stats');
  if (!stats) return;
 
  stats.addEventListener('mousemove', e => {
    const rect = stats.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width  / 2) / rect.width;
    const y = (e.clientY - rect.top  - rect.height / 2) / rect.height;
    $$('.stat-card', stats).forEach((card, i) => {
      const factor = (i % 2 === 0 ? 1 : -1) * 6;
      card.style.transform = `translate(${x * factor}px, ${y * factor}px) translateY(-4px)`;
    });
  });
  stats.addEventListener('mouseleave', () => {
    $$('.stat-card', stats).forEach(card => card.style.transform = '');
  });
})();
 
/* =========================================================
   27. SHAKE ANIMATION — CSS injection
   ========================================================= */
(function injectKeyframes() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20%      { transform: translateX(-8px); }
      40%      { transform: translateX(8px); }
      60%      { transform: translateX(-5px); }
      80%      { transform: translateX(5px); }
    }
    @keyframes fadeInUp {
      from { opacity:0; transform:translateY(20px); }
      to   { opacity:1; transform:translateY(0); }
    }
    .reveal-up.animated {
      animation: fadeInUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards;
    }
    .reveal-up {
      opacity: 0;
    }
  `;
  document.head.appendChild(style);
})();
 
/* =========================================================
   28. PERFORMANCE — lazy-load GitHub images
   ========================================================= */
(function lazyLoadImgs() {
  if (!('IntersectionObserver' in window)) return;
  const imgs = $$('img[src]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const img = e.target;
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        img.onload = () => { img.style.opacity = '1'; };
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });
  imgs.forEach(img => observer.observe(img));
})();
 
/* =========================================================
   29. ACCESSIBILITY — Focus trap in mobile nav
   ========================================================= */
(function initA11y() {
  const mobileNav = $('#mobileNav');
  if (!mobileNav) return;
 
  const focusables = () => $$('a, button', mobileNav).filter(el => !el.hidden);
  
  mobileNav.addEventListener('keydown', e => {
    if (!mobileNav.classList.contains('mobile-nav--open')) return;
    if (e.key !== 'Tab') return;
 
    const items = focusables();
    const first = items[0];
    const last  = items[items.length - 1];
 
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
    }
  });
 
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileNav.classList.contains('mobile-nav--open')) {
      mobileNav.classList.remove('mobile-nav--open');
      $('#hamburger') && $('#hamburger').focus();
    }
  });
})();
 
/* =========================================================
   30. INIT on DOMContentLoaded
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  /* Ensure reveal-up starts hidden */
  $$('.reveal-up').forEach(el => { el.style.opacity = '0'; });
 
  /* Register service worker (PWA) */
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
 
  /* Prefers-reduced-motion check */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('*').forEach(el => {
      el.style.animationDuration      = '0.01ms';
      el.style.animationIterationCount = '1';
      el.style.transitionDuration     = '0.01ms';
    });
  }
});
 
/* =========================================================
   31. WINDOW — resize handler (debounced)
   ========================================================= */
(function initResize() {
  let timeout;
  window.addEventListener('resize', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      /* Re-trigger skill bars if needed */
      $$('.skill-item__fill').forEach(fill => {
        if (fill.style.width === '0px' || !fill.style.width) {
          const w = fill.dataset.width || 70;
          fill.style.width = w + '%';
        }
      });
    }, 250);
  });
})();
 
