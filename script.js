// ─── ANIMACIONES DE SCROLL ───
document.addEventListener('DOMContentLoaded', function() {
  // Observer para animaciones al entrar en pantalla
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observar elementos con clase reveal
  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });

  // Observar tarjetas de equipo
  document.querySelectorAll('.team-card').forEach((el, index) => {
    el.style.animation = `fadeUp 0.6s ${0.1 + index * 0.1}s ease both`;
  });

  // Observar tarjetas de servicios
  document.querySelectorAll('.service-card').forEach((el, index) => {
    el.style.animation = `fadeUp 0.6s ${0.2 + index * 0.1}s ease both`;
  });

  // Observar items de misión y visión
  document.querySelectorAll('.mv-item').forEach((el, index) => {
    el.style.animation = `fadeUp 0.6s ${0.3 + index * 0.15}s ease both`;
  });

  // Observar items de contacto
  document.querySelectorAll('.contact-item').forEach((el, index) => {
    el.style.animation = `fadeUp 0.6s ${0.1 + index * 0.1}s ease both`;
  });

  // Observar items de valores
  document.querySelectorAll('.value-item').forEach((el, index) => {
    el.style.animation = `fadeUp 0.6s ${0.1 + index * 0.1}s ease both`;
  });
});

// ─── EFECTO DE PARALLAX SUAVE EN HERO ───
window.addEventListener('scroll', function() {
  const hero = document.querySelector('.hero-content');
  if (hero) {
    const scrolled = window.pageYOffset;
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// ─── ANIMACIÓN DE NÚMEROS (CONTADORES) ───
function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    element.textContent = Math.floor(progress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// Activar contadores cuando se vea la sección
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
      entry.target.setAttribute('data-animated', 'true');
      const statElements = entry.target.querySelectorAll('.stat-num');
      statElements.forEach(el => {
        const finalValue = parseInt(el.textContent);
        animateValue(el, 0, finalValue, 1500);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  statsObserver.observe(heroStats);
}

// ─── EFECTO SUAVE EN NAVEGACIÓN ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ─── EFECTO DE HOVER EN ICONOS ───
document.querySelectorAll('.service-icon, .team-icon, .v-icon, .contact-item-icon').forEach(icon => {
  icon.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.15) rotate(5deg)';
    this.style.transition = 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)';
  });
  icon.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1) rotate(0deg)';
  });
});

// ─── MEJORA DE ACCESIBILIDAD Y ENFOQUE ───
document.querySelectorAll('button, a').forEach(element => {
  element.addEventListener('focus', function() {
    this.style.outline = '2px solid rgba(192, 24, 42, 0.5)';
    this.style.outlineOffset = '2px';
  });
  element.addEventListener('blur', function() {
    this.style.outline = 'none';
  });
});

// ─── DETECCIÓN DE NAVEGACIÓN ACTIVA ───
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';

  navLinks.forEach(link => {
    const sectionId = link.getAttribute('href');
    if (sectionId && sectionId !== '#') {
      const section = document.querySelector(sectionId);
      if (section && section.offsetTop <= window.scrollY + 100) {
        current = sectionId;
      }
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === current) {
      link.style.color = '#ff8a95';
    } else {
      link.style.color = 'rgba(255,255,255,0.75)';
    }
  });
});

// ─── EFECTO DE FADE PARA IMÁGENES ───
window.addEventListener('load', () => {
  document.querySelectorAll('img').forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.4s ease';
    img.addEventListener('load', function() {
      this.style.opacity = '1';
    });
    if (img.complete) {
      img.style.opacity = '1';
    }
  });
});

// ─── MEJORA DE CONTRASTE AL SCROLL ───
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(13, 31, 78, 0.98)';
    nav.style.backdropFilter = 'blur(10px)';
    nav.style.boxShadow = '0 8px 32px rgba(13,31,78,0.4)';
  } else {
    nav.style.background = 'var(--navy)';
    nav.style.backdropFilter = 'none';
    nav.style.boxShadow = '0 4px 20px rgba(13,31,78,0.3)';
  }
});

// ─── HERO SLIDER (TRANSICIÓN CADA 4 SEGUNDOS) ───
document.addEventListener('DOMContentLoaded', function() {
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 0) {
    let currentSlide = 0;

    function nextSlide() {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    }

    // Cambiar imagen cada 4 segundos
    setInterval(nextSlide, 4000);
  }
});
