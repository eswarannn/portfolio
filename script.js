// ---------- Mobile nav ----------
const burgerBtn = document.getElementById('burgerBtn');
const navLinks = document.getElementById('navLinks');
burgerBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  burgerBtn.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burgerBtn.classList.remove('open');
  });
});

// ---------- Scroll progress bar + header shadow + scroll-to-top ----------
const progressBar = document.getElementById('progressBar');
const header = document.getElementById('siteHeader');
const toTopBtn = document.getElementById('toTop');

function onScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';

  header.classList.toggle('scrolled', scrollTop > 10);
  toTopBtn.classList.toggle('show', scrollTop > 500);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- Scroll spy for nav active link ----------
const navAnchors = document.querySelectorAll('[data-nav]');
const sections = Array.from(navAnchors).map(a => document.querySelector(a.getAttribute('href')));

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = '#' + entry.target.id;
    const link = document.querySelector(`.nav-links a[href="${id}"]`);
    if (!link) return;
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      link.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

sections.forEach(sec => { if (sec) spyObserver.observe(sec); });

// ---------- Reveal on scroll ----------
const revealEls = document.querySelectorAll('.reveal-up');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ---------- Language bar fill animation ----------
const langBars = document.querySelectorAll('.lang-row .bar span');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
langBars.forEach(el => barObserver.observe(el));

// ---------- Skill bar fill animation ----------
const skillBars = document.querySelectorAll('.skill-bar span');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
skillBars.forEach(el => skillObserver.observe(el));

// ---------- Animated stat counters ----------
const statNums = document.querySelectorAll('.stat-num');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10) || 0;
      let current = 0;
      const duration = 900;
      const startTime = performance.now();
      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        current = Math.round(eased * target);
        el.textContent = current;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => countObserver.observe(el));

// ---------- Reduced motion / pointer checks ----------
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(pointer:fine)').matches;

// ---------- Premium letter-stagger typewriter ----------
// Each phrase's letters fade + blur in with a stagger, hold, then fade + blur out
// in reverse stagger before the next phrase begins.
const typeTarget = document.getElementById('typeTarget');
const roles = [
  'scalable applications.',
  'clean database schemas.',
  'full-stack solutions.',
  'real working products.'
];

function wait(ms) { return new Promise(res => setTimeout(res, ms)); }

async function typeLoopPremium() {
  let roleIndex = 0;
  const letterInStagger = 28;   // ms between each letter animating in
  const letterOutStagger = 16;  // ms between each letter animating out (reverse order)
  const holdTime = 1500;        // ms the full phrase stays fully visible

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const phrase = roles[roleIndex];
    const chars = phrase.split('');

    // build spans
    typeTarget.innerHTML = '';
    const spans = chars.map(ch => {
      const span = document.createElement('span');
      span.className = 'type-letter';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      typeTarget.appendChild(span);
      return span;
    });

    if (prefersReducedMotion) {
      spans.forEach(s => s.classList.add('in'));
      await wait(holdTime);
    } else {
      // animate in, letter by letter
      for (let i = 0; i < spans.length; i++) {
        spans[i].classList.add('in');
        // eslint-disable-next-line no-await-in-loop
        await wait(letterInStagger);
      }
      await wait(holdTime);
      // animate out in reverse order
      for (let i = spans.length - 1; i >= 0; i--) {
        spans[i].classList.remove('in');
        spans[i].classList.add('out');
        // eslint-disable-next-line no-await-in-loop
        await wait(letterOutStagger);
      }
      await wait(220);
    }

    roleIndex = (roleIndex + 1) % roles.length;
  }
}
typeLoopPremium();

// ---------- Custom cursor ----------
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

if (isFinePointer && !prefersReducedMotion && cursorDot && cursorRing) {
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = document.querySelectorAll('a, button, .tilt, .skill-pill');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
  });

  document.addEventListener('mouseleave', () => {
    cursorDot.style.opacity = '0';
    cursorRing.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursorDot.style.opacity = '1';
    cursorRing.style.opacity = '1';
  });
} else if (cursorDot && cursorRing) {
  cursorDot.style.display = 'none';
  cursorRing.style.display = 'none';
}

// ---------- Hero spotlight glow (follows cursor) ----------
const heroSection = document.querySelector('.hero');
const heroSpotlight = document.getElementById('heroSpotlight');
if (heroSection && heroSpotlight && isFinePointer && !prefersReducedMotion) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    heroSpotlight.style.setProperty('--sx', x + '%');
    heroSpotlight.style.setProperty('--sy', y + '%');
    heroSpotlight.classList.add('active');
  });
  heroSection.addEventListener('mouseleave', () => {
    heroSpotlight.classList.remove('active');
  });
}

// ---------- Magnetic buttons ----------
if (isFinePointer && !prefersReducedMotion) {
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.28}px, ${y * 0.35}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0,0)';
    });
  });
}

// ---------- Generic tilt for glass cards / console ----------
if (isFinePointer && !prefersReducedMotion) {
  document.querySelectorAll('.tilt').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-2px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    });
  });
}
