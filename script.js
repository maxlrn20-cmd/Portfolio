/* =============================================================
   ML — PORTFOLIO SAÉ 1.04 · Script
   Mode sombre · Progress bar · Lightbox · Animations
   ============================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* --- 1. THEME TOGGLE (Mode sombre/clair) --- */
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('ml-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('ml-theme', next);
    });
  }

  /* --- 2. MENU MOBILE --- */
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --- 3. PROGRESS BAR DE LECTURE --- */
  const progressFill = document.querySelector('.progress-bar__fill');
  const updateProgress = () => {
    if (!progressFill) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressFill.style.width = `${Math.min(progress, 100)}%`;
  };

  /* --- 4. BARRES ANIMÉES (sélection & auto-éval) --- */
  const animatedBars = document.querySelectorAll('.selfeval-bar__fill, .schwartz-card__strength span');
  if ('IntersectionObserver' in window && animatedBars.length) {
    // Stocker les largeurs cibles et remettre à 0
    const targets = new Map();
    animatedBars.forEach(bar => {
      const w = bar.dataset.width || (bar.style.width.replace('%', '') || '0');
      targets.set(bar, w);
      bar.style.width = '0%';
    });

    const barObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          requestAnimationFrame(() => {
            target.style.width = targets.get(target) + '%';
          });
          barObs.unobserve(target);
        }
      });
    }, { threshold: 0.3 });

    animatedBars.forEach(bar => barObs.observe(bar));
  }

  /* --- 5. SCROLL-SPY + OMBRE HEADER --- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__list a[href^="#"]');
  const header = document.querySelector('.site-header');

  const setActive = () => {
    const scrollY = window.scrollY + 150;
    let currentId = '';
    sections.forEach(section => {
      if (section.offsetTop <= scrollY) currentId = section.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  const handleScroll = () => {
    if (header) {
      if (window.scrollY > 40) {
        header.style.boxShadow = '0 4px 24px rgba(11, 61, 145, 0.08)';
      } else {
        header.style.boxShadow = 'none';
      }
    }
    setActive();
    updateProgress();
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => { handleScroll(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });
  handleScroll();

  /* --- 6. RÉVÉLATION AU SCROLL --- */
  if ('IntersectionObserver' in window) {
    const revealTargets = document.querySelectorAll(
      '.axis-card, .mbti-letter, .schwartz-card, .maslow-level, .interest-card, ' +
      '.academic-card, .why-col, .trace-card, .selfeval-item, .xp-item, ' +
      '.gallery-item, .conclusion-block, .skill-block'
    );
    revealTargets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1)';
    });

    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, i * 50);
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(el => revealObs.observe(el));
  }

  /* --- 7. LIGHTBOX GALERIE --- */
  const galleryItems = document.querySelectorAll('.gallery-item img');
  if (galleryItems.length) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.innerHTML = `
      <button class="lightbox__close" aria-label="Fermer">×</button>
      <img class="lightbox__img" alt="">
    `;
    overlay.style.cssText = `
      position: fixed; inset: 0; z-index: 9999;
      background: rgba(5, 8, 16, 0.95);
      display: none; align-items: center; justify-content: center;
      padding: 40px; opacity: 0; transition: opacity 0.3s ease;
      backdrop-filter: blur(10px);
    `;
    const closeBtn = overlay.querySelector('.lightbox__close');
    closeBtn.style.cssText = `
      position: absolute; top: 24px; right: 24px;
      width: 48px; height: 48px; border-radius: 50%;
      background: rgba(255,255,255,0.12); color: white;
      font-size: 28px; line-height: 1; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.2s ease; border: 1px solid rgba(255,255,255,0.2);
    `;
    const lbImg = overlay.querySelector('.lightbox__img');
    lbImg.style.cssText = `
      max-width: 90vw; max-height: 85vh;
      border-radius: 8px; box-shadow: 0 24px 60px rgba(0,0,0,0.6);
    `;
    document.body.appendChild(overlay);

    const openLightbox = (src) => {
      lbImg.src = src;
      overlay.style.display = 'flex';
      requestAnimationFrame(() => { overlay.style.opacity = '1'; });
      document.body.style.overflow = 'hidden';
    };
    const closeLightbox = () => {
      overlay.style.opacity = '0';
      setTimeout(() => {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
      }, 300);
    };

    galleryItems.forEach(img => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => openLightbox(img.src));
    });
    closeBtn.addEventListener('click', closeLightbox);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.style.display === 'flex') closeLightbox();
    });
  }

  /* --- 8. PARALLAXE LÉGER SUR LE PORTRAIT HERO --- */
  const coverPortrait = document.querySelector('.cover__portrait');
  if (coverPortrait && window.matchMedia('(min-width: 1025px)').matches) {
    let rafId = null;
    window.addEventListener('scroll', () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < 900) {
          coverPortrait.style.transform = `translateY(${y * 0.05}px)`;
        }
        rafId = null;
      });
    }, { passive: true });
  }

});
