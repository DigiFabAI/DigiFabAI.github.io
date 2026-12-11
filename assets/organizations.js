/* Script for the For Organizations page: the original single-page script, unchanged. */
function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const location = form.location.value.trim();
  const message = form.message.value.trim();

  const subject = encodeURIComponent("Contact – " + (name || "DigiFab AI visitor"));
  const bodyLines = [
    "Name: " + name,
    "Email: " + email,
    "Location: " + location,
    "",
    "Message:",
    message
  ];
  const body = encodeURIComponent(bodyLines.join("\\n"));

  window.location.href = "mailto:berkunis@digifab.ai?subject=" + subject + "&body=" + body;
}

function revealContact() {
  const contactButtons = document.getElementById('contactButtons');
  const revealBtn = document.getElementById('revealBtn');
  contactButtons.classList.add('show');
  revealBtn.style.display = 'none';
}

lucide.createIcons();

function toggleMobileMenu() {
  const mobileNav = document.getElementById('mobileNav');
  mobileNav.classList.toggle('open');
}

function closeMobileMenu() {
  const mobileNav = document.getElementById('mobileNav');
  mobileNav.classList.remove('open');
}

// Scroll-reveal with Intersection Observer
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-children').forEach(el => {
  revealObserver.observe(el);
});

// --- 1. Hero Canvas: Neural Network Particle Animation ---
(function() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  const isMobile = window.innerWidth < 768;
  const PARTICLE_COUNT = isMobile ? 20 : 50;
  const CONNECT_DIST = isMobile ? 100 : 140;
  let particles = [];
  let animId;

  function resize() {
    const hero = canvas.closest('.hero');
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }

  function createParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        r: Math.random() * 2 + 1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECT_DIST) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = 'rgba(7, 210, 39, ' + (1 - dist / CONNECT_DIST) * 0.25 + ')';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    // Draw particles
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(7, 210, 39, 0.5)';
      ctx.fill();
      // Move
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });
    animId = requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  let resizeTimer;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() { resize(); createParticles(); }, 200);
  });
})();

// --- 2. Animated Stat Counters ---
(function() {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.stat-number[data-target]').forEach(el => {
        if (el.dataset.counted) return;
        el.dataset.counted = 'true';
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const duration = 2000;
        const start = performance.now();
        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          el.textContent = current.toLocaleString() + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
      });
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.courses-stats').forEach(el => counterObserver.observe(el));
})();

// --- 3. Hero Text Swap Animation ---
(function() {
  const el = document.getElementById('typedText');
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const phrases = ['Agentic Workflows.', 'RAG Pipelines.', 'AI Strategy.', 'Production AI.'];
  let idx = 0;

  setInterval(function() {
    el.classList.add('fade-out');
    setTimeout(function() {
      idx = (idx + 1) % phrases.length;
      el.textContent = phrases[idx];
      el.classList.remove('fade-out');
    }, 400);
  }, 2500);
})();

// --- 4. Chatbot Demo Animation ---
(function() {
  const container = document.getElementById('chatbotMessages');
  if (!container) return;
  let started = false;

  const chatObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        const items = container.querySelectorAll('[data-delay]');
        items.forEach(item => {
          const delay = parseInt(item.dataset.delay);
          setTimeout(() => {
            item.classList.add('visible');
            // Hide typing indicator when AI message appears
            if (item.classList.contains('ai')) {
              const prev = item.previousElementSibling;
              if (prev && prev.classList.contains('chat-typing')) {
                prev.classList.remove('visible');
              }
            }
          }, delay);
        });
      }
    });
  }, { threshold: 0.3 });

  chatObserver.observe(container);
})();

// --- 5. Case Study Accordion ---
function toggleCaseStudy(card) {
  card.classList.toggle('expanded');
}

// --- 6. Case Study Metric Circles ---
(function() {
  const metricObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.case-study-card').forEach(el => metricObserver.observe(el));
})();

// --- 7. Demo Carousel ---
(function() {
  const inner = document.getElementById('demoInner');
  const dotsContainer = document.getElementById('demoDots');
  const label = document.getElementById('demoLabel');
  const prevBtn = document.getElementById('demoPrev');
  const nextBtn = document.getElementById('demoNext');
  if (!inner) return;
  const slides = inner.querySelectorAll('.demo-slide');
  const total = slides.length;
  let current = 0;
  let autoTimer;

  // Create dots
  slides.forEach(function(_, i) {
    var dot = document.createElement('button');
    dot.className = 'demo-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', function() { goTo(i); resetAuto(); });
    dotsContainer.appendChild(dot);
  });
  var dots = dotsContainer.querySelectorAll('.demo-dot');

  function goTo(idx) {
    current = ((idx % total) + total) % total;
    inner.style.transform = 'translateX(-' + (current * 100) + '%)';
    dots.forEach(function(d, i) { d.classList.toggle('active', i === current); });
    label.style.opacity = '0';
    setTimeout(function() {
      label.textContent = slides[current].dataset.industry;
      label.style.opacity = '1';
    }, 200);
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  prevBtn.addEventListener('click', function() { prev(); resetAuto(); });
  nextBtn.addEventListener('click', function() { next(); resetAuto(); });

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(next, 5000);
  }

  // Auto-scroll every 5s
  autoTimer = setInterval(next, 5000);

  // Pause on hover
  inner.parentElement.addEventListener('mouseenter', function() { clearInterval(autoTimer); });
  inner.parentElement.addEventListener('mouseleave', function() { autoTimer = setInterval(next, 5000); });
})();

// --- 8. Terminal Demo Animation ---
(function() {
  const terminal = document.getElementById('demoTerminal');
  if (!terminal) return;
  let started = false;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        terminal.querySelectorAll('.line[data-delay]').forEach(line => {
          setTimeout(() => line.classList.add('visible'), parseInt(line.dataset.delay));
        });
      }
    });
  }, { threshold: 0.3 });
  obs.observe(terminal);
})();

// --- 9. Dashboard Demo Animation ---
(function() {
  const dash = document.getElementById('demoDashboard');
  if (!dash) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { dash.classList.add('revealed'); }
    });
  }, { threshold: 0.3 });
  obs.observe(dash);
})();

// --- 10. Workflow Demo Animation ---
(function() {
  const wf = document.getElementById('demoWorkflow');
  if (!wf) return;
  let started = false;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        wf.querySelectorAll('[data-delay]').forEach(el => {
          setTimeout(() => el.classList.add('active'), parseInt(el.dataset.delay));
        });
      }
    });
  }, { threshold: 0.3 });
  obs.observe(wf);
})();

// --- 11. Alert Demo Animation ---
(function() {
  const alert = document.getElementById('demoAlert');
  if (!alert) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { alert.classList.add('revealed'); }
    });
  }, { threshold: 0.3 });
  obs.observe(alert);
})();

// --- 12. Mouse-Follow Glow (Hero) ---
(function() {
  const hero = document.querySelector('.hero');
  const glow = document.getElementById('heroGlow');
  if (!hero || !glow || 'ontouchstart' in window) return;

  hero.addEventListener('mousemove', function(e) {
    const rect = hero.getBoundingClientRect();
    glow.style.left = (e.clientX - rect.left) + 'px';
    glow.style.top = (e.clientY - rect.top) + 'px';
  });
})();
  
