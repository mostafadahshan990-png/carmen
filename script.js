/* ===================================================== */
/* Cabinet de Avocat Carmen Ionescu - Main Script        */
/* EDIT: WhatsApp number in international format (no +)  */
/* Example: Romania -> '40700000000', Egypt -> '2015...' */
/* ===================================================== */
const WHATSAPP_NUMBER = '40700000000'; // <-- EDIT THIS

// Dynamic year
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Mobile menu ---------- */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = menuToggle.querySelector('i');

menuToggle.addEventListener('click', () => {
  const opened = mobileMenu.classList.toggle('open');
  menuIcon.className = opened ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuIcon.className = 'fa-solid fa-bars';
  });
});

/* ---------- Header shadow + scroll spy ---------- */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
});

const navLinks = document.querySelectorAll('.nav-link');
const spyObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

['home', 'about', 'services', 'process', 'reviews', 'faq'].forEach(id => {
  const el = document.getElementById(id);
  if (el) spyObserver.observe(el);
});

/* ---------- Animated counters ---------- */
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.count;
    const duration = 1500;
    const start = performance.now();

    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

/* ---------- Practice area buttons -> pre-select in form ---------- */
const serviceSelect = document.getElementById('cfService');

document.querySelectorAll('.service-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const service = btn.dataset.service;
    if (serviceSelect && service) {
      serviceSelect.value = service;
    }
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });

    // Highlight the form briefly
    if (window.gsap) {
      gsap.fromTo('#contactForm', { scale: 0.985 }, { scale: 1, duration: 0.5, ease: 'power2.out', delay: 0.55 });
    }
  });
});

/* ---------- FAQ accordion ---------- */
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q');
  const answer = item.querySelector('.faq-a');

  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item.open').forEach(other => {
      other.classList.remove('open');
      other.querySelector('.faq-a').style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

/* ---------- Testimonials Swiper ---------- */
if (window.Swiper) {
  new Swiper('.testimonialSwiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: { delay: 4500, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true }
  });
}

/* ---------- Contact form -> WhatsApp + success message ---------- */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('cfName').value.trim();
  const contact = document.getElementById('cfContact').value.trim();
  const service = serviceSelect.value;
  const message = document.getElementById('cfMessage').value.trim();
  const success = document.getElementById('formSuccess');

  if (!name || !contact) {
    success.hidden = false;
    success.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Vă rugăm completați numele și telefonul/e-mailul.';
    success.style.background = '#fef2f2';
    success.style.borderColor = '#fca5a5';
    success.style.color = '#991b1b';
    return;
  }

  // Reset success style (in case of previous error)
  success.style.background = '';
  success.style.borderColor = '';
  success.style.color = '';
  success.hidden = false;

  const text = `Bună ziua, sunt ${name}.\n` +
    `Doresc o consultație în domeniul: ${service}.\n` +
    `Contact: ${contact}\n` +
    (message ? `Detalii caz: ${message}` : '');

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  e.target.reset();
});

/* ---------- GSAP scroll animations ---------- */
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.from(el, {
      y: 45,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });
}