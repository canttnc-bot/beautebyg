document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');

  // Der Header ist sticky und belegt Platz im Fluss. Ohne diesen Abzug würde
  // der 100svh-Hero um die Headerhöhe über das Viewport hinausragen.
  if (header) {
    const setHeaderHeight = () => {
      document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
    };
    setHeaderHeight();
    window.addEventListener('resize', setHeaderHeight);
  }

  if (navToggle && header) {
    navToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('.main-nav a:not(.nav-dropdown-toggle)').forEach((link) => {
      link.addEventListener('click', () => {
        header.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('.nav-dropdown').forEach((dropdown) => {
    const toggle = dropdown.querySelector('.nav-dropdown-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = dropdown.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    dropdown.querySelectorAll('.nav-dropdown-menu a').forEach((link) => {
      link.addEventListener('click', () => {
        dropdown.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  });
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.nav-dropdown.open').forEach((dropdown) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('open');
        dropdown.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  const jahrEl = document.getElementById('jahr');
  if (jahrEl) {
    jahrEl.textContent = new Date().getFullYear();
  }

  const logo = document.querySelector('.logo');
  const navLinks = Array.from(document.querySelectorAll('.main-nav a.nav-link'));
  const navTargets = navLinks
    .map((link) => {
      // data-section erlaubt es, einen Nav-Link, der eigentlich auf eine
      // andere Seite zeigt (z.B. Wimpernschulung), trotzdem beim Scrollen
      // über einen Teaser-Bereich auf derselben Seite hervorzuheben.
      const hash = link.dataset.section || link.getAttribute('href').split('#')[1];
      return hash ? { link, el: document.getElementById(hash) } : null;
    })
    .filter((entry) => entry && entry.el);

  if (navTargets.length) {
    const updateActiveNav = () => {
      const triggerY = window.scrollY + (header ? header.offsetHeight : 0) + 40;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      let active = null;
      navTargets.forEach(({ link, el }) => {
        if (el.offsetTop <= triggerY) {
          active = link;
        }
      });
      if (atBottom) active = navTargets[navTargets.length - 1].link;
      navLinks.forEach((link) => link.classList.toggle('active', link === active));
      if (logo) logo.classList.toggle('active', !active);
    };
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    window.addEventListener('resize', updateActiveNav);
    updateActiveNav();
  }

  const decorIcons = Array.from(document.querySelectorAll('.decor-icon'));
  if (decorIcons.length) {
    const updateDecor = () => {
      decorIcons.forEach((icon) => {
        const speed = parseFloat(icon.dataset.speed) || 0.08;
        const rotate = parseFloat(icon.dataset.rotate) || 0;
        const y = window.scrollY * speed;
        icon.style.transform = `rotate(${rotate}deg) translateY(${y}px)`;
      });
    };
    window.addEventListener('scroll', updateDecor, { passive: true });
    updateDecor();
  }

  const bgWords = ['LashesBrows', 'BeautyGlow', 'WimpernStyle', 'AquaFacial', 'SkinReset', 'VolumeGlow', 'LashArt', 'BrowsBeauty'];
  const bgText = Array(6).fill(bgWords.join(' ')).join(' ');
  const bgTypoLayers = Array.from(document.querySelectorAll('.section')).map((section) => {
    const layer = document.createElement('div');
    layer.className = 'bg-typo';
    layer.setAttribute('aria-hidden', 'true');
    layer.textContent = bgText;
    section.prepend(layer);
    return layer;
  });
  if (bgTypoLayers.length) {
    const updateBgTypo = () => {
      bgTypoLayers.forEach((layer, i) => {
        const speed = i % 2 === 0 ? 0.04 : 0.06;
        layer.style.transform = `translateY(${window.scrollY * speed}px)`;
      });
    };
    window.addEventListener('scroll', updateBgTypo, { passive: true });
    updateBgTypo();
  }

  const infoPops = Array.from(document.querySelectorAll('.info-pop'));
  infoPops.forEach((details) => {
    details.addEventListener('toggle', () => {
      if (details.open) {
        infoPops.forEach((other) => {
          if (other !== details) other.open = false;
        });
      }
    });
  });

});
