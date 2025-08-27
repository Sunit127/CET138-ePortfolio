/* ==========================================================================
   main.js — CET138 Portfolio
   Implements:
   - Client-side navigation (hash routing + focus management + title updates)
   - Theme toggle with persistence and ARIA
   - Navbar scroll effect
   - Back-to-top visibility
   - Contact form validation
   - Resume modal trigger (handled by data attributes)
   - Interactive JS demos (click/greet/counter)
   - Reveal-on-scroll animations
   ========================================================================== */

// ---------- UTIL ----------
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

// ---------- NAVIGATION ----------
function showPage(pageId) {
  const pages = $$('.page-content');
  pages.forEach(page => {
    const isActive = page.id === `${pageId}-page`;
    page.classList.toggle('active', isActive);
    page.setAttribute('aria-hidden', isActive ? 'false' : 'true');
  });

  const active = document.getElementById(`${pageId}-page`);
  if (active) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => active.focus(), 0);
  }

  $$('.nav-link').forEach(link => {
    const isActive = link.getAttribute('onclick') === `showPage('${pageId}')`;
    link.classList.toggle('active', isActive);
    link.setAttribute('aria-current', isActive ? 'page' : 'false');
  });

  if (location.hash !== `#${pageId}`) {
    history.replaceState(null, '', `#${pageId}`);
  }

  const pageTitles = {
    home: 'Sunit Sah - CET138 Full Stack Development',
    assignment: 'Assignment - Sunit Sah Portfolio',
    about: 'About - Sunit Sah Portfolio',
    contact: 'Contact - Sunit Sah Portfolio'
  };
  document.title = pageTitles[pageId] || 'Sunit Sah Portfolio';
}

function handleHashRoute() {
  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById(`${hash}-page`)) {
    showPage(hash);
  } else {
    showPage('home');
  }
}

// ---------- THEME TOGGLE ----------
const themeToggle = $('#themeToggle');
const themeIcon = $('#themeIcon');

function applySavedThemeOnLoad() {
  const saved = localStorage.getItem('theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  if (saved === 'light' || (!saved && prefersLight)) {
    document.body.classList.add('light');
    themeIcon.classList.remove('bi-brightness-high');
    themeIcon.classList.add('bi-moon-stars');
    themeToggle?.setAttribute('aria-pressed', 'true');
  }
}

function initThemeToggle() {
  if (!themeToggle) return;
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const light = document.body.classList.contains('light');
    localStorage.setItem('theme', light ? 'light' : 'dark');
    themeToggle.setAttribute('aria-pressed', String(light));
    themeIcon.classList.toggle('bi-brightness-high', !light);
    themeIcon.classList.toggle('bi-moon-stars', light);
  });
}

// ---------- NAVBAR SCROLL EFFECT ----------
function initNavbarScroll() {
  const navbar = $('#mainNav');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });
}

// ---------- BACK TO TOP ----------
function initBackToTop() {
  const toTop = $('#toTop');
  if (!toTop) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) toTop.classList.add('show');
    else toTop.classList.remove('show');
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ---------- CONTACT FORM ----------
function initContactForm() {
  const form = $('#contactForm2');
  if (!form) return;
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (this.checkValidity()) {
      alert('Thank you for your message! I will get back to you soon.');
      this.reset();
      this.classList.remove('was-validated');
    } else {
      this.classList.add('was-validated');
    }
  });
}

// ---------- JS EXAMPLES ----------
function initJavaScriptExamples() {
  // Button click
  const demoButton = $('#demoButton');
  const demoText = $('#demoText');
  if (demoButton && demoText) {
    demoButton.addEventListener('click', function () {
      demoText.textContent = 'Button was clicked! JavaScript is working.';
      demoText.style.color = '#ffcc00';
      this.setAttribute('aria-expanded', 'true');
    });
  }

  // Greeting
  const greetButton = $('#greetButton');
  const nameInput = $('#nameInput');
  const greeting = $('#greeting');
  if (greetButton && nameInput && greeting) {
    greetButton.addEventListener('click', function () {
      const name = nameInput.value.trim();
      greeting.textContent = name ? `Hello, ${name}! Nice to meet you.` : 'Please enter your name first.';
      greeting.style.color = name ? '#2575fc' : '#ff512f';
    });
  }

  // Counter
  const incrementBtn = $('#incrementBtn');
  const decrementBtn = $('#decrementBtn');
  const resetBtn = $('#resetBtn');
  const counter = $('#counter');
  if (incrementBtn && decrementBtn && resetBtn && counter) {
    let count = 0;
    const updateCounter = () => {
      counter.textContent = String(count);
      if (count > 0) counter.style.color = '#28a745';
      else if (count < 0) counter.style.color = '#dc3545';
      else counter.style.color = '#6c757d';
    };
    incrementBtn.addEventListener('click', () => { count++; updateCounter(); });
    decrementBtn.addEventListener('click', () => { count--; updateCounter(); });
    resetBtn.addEventListener('click', () => { count = 0; updateCounter(); });
    updateCounter();
  }
}

// ---------- REVEAL ON SCROLL ----------
function initRevealOnScroll() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window) || els.length === 0) {
    // Fallback: show all
    els.forEach(el => el.classList.add('show'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => io.observe(el));
}

// ---------- INIT ----------
window.addEventListener('DOMContentLoaded', () => {
  applySavedThemeOnLoad();
  handleHashRoute();
  initThemeToggle();
  initNavbarScroll();
  initBackToTop();
  initContactForm();
  initJavaScriptExamples();
  initRevealOnScroll();
});
window.addEventListener('hashchange', handleHashRoute);

// Expose showPage for inline onclick handlers in HTML (kept minimal)
window.showPage = showPage;
