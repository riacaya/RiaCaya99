const pages = document.querySelectorAll('[data-page]');
    const tabLinks = document.querySelectorAll('[data-tab-link]');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const langButtons = document.querySelectorAll('.lang-btn');
    const siteHeader = document.querySelector('.site-header');
    const menuToggle = document.querySelector('.menu-toggle');
    const mainMenu = document.querySelector('#mainMenu');
    let currentLang = 'en';
    history.scrollRestoration = 'manual';
    if (location.hash === '#home') {
      history.replaceState(null, '', location.pathname + location.search);
    }

    let activePage = 'home';

    function showPage(pageName, pushHash = true) {
      if (!pages.length) return;
      const requested = (pageName || 'home').replace(/^#/, '');
      const selected = document.querySelector(`[data-page="${requested}"]`) ? requested : (requested === 'home' ? 'home' : activePage);

      closeMenu();
      activePage = selected;
      document.body.classList.toggle('is-home', selected === 'home');
      pages.forEach(page => page.classList.toggle('active', page.dataset.page === selected));
      tabButtons.forEach(button => button.classList.toggle('active', button.dataset.tabLink === selected));

      if (pushHash) {
        history.replaceState(null, '', `#${selected}`);
      }

      window.scrollTo({ top: 0, behavior: pushHash ? 'smooth' : 'auto' });
    }

    function closeMenu() {
      siteHeader?.classList.remove('menu-open');
      document.body.classList.remove('menu-active');
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', 'Open menu');
      mainMenu?.setAttribute('aria-hidden', window.innerWidth <= 620 ? 'true' : 'false');
    }

    function toggleMenu() {
      const isOpen = siteHeader?.classList.toggle('menu-open');
      document.body.classList.toggle('menu-active', Boolean(isOpen));
      menuToggle?.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuToggle?.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      mainMenu?.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    }

    function setLanguage(lang) {
      currentLang = translations[lang] ? lang : 'en';
      localStorage.setItem('riacaya-lang', currentLang);
      document.documentElement.lang = currentLang;
      langButtons.forEach(button => button.classList.toggle('active', button.dataset.lang === currentLang));

      document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        if (translations[currentLang][key]) {
          element.textContent = translations[currentLang][key];
        }
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        if (translations[currentLang][key]) {
          element.placeholder = translations[currentLang][key];
        }
      });
    }

    tabLinks.forEach(link => {
      link.addEventListener('click', event => {
        const target = link.dataset.tabLink;
        if (target && document.querySelector(`[data-page="${target}"]`)) {
          event.preventDefault();
          event.stopPropagation();
          showPage(target);
        }
      });
    });

    langButtons.forEach(button => {
      button.addEventListener('click', () => setLanguage(button.dataset.lang));
    });

    menuToggle?.addEventListener('click', event => {
      event.stopPropagation();
      toggleMenu();
    });

    document.addEventListener('click', event => {
      if (!siteHeader?.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 620) {
        closeMenu();
        mainMenu?.removeAttribute('aria-hidden');
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });

    const isSpa = pages.length > 1;
    if (isSpa) {
      window.addEventListener('hashchange', () => {
        const target = location.hash.replace('#', '') || 'home';
        if (target !== activePage) showPage(target, false);
      });
    }

    mainMenu?.setAttribute('aria-hidden', window.innerWidth <= 620 ? 'true' : 'false');
    setLanguage(localStorage.getItem('riacaya-lang') || 'en');
    if (isSpa) {
      showPage(location.hash.replace('#', '') || 'home', false);
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 80);
    }


// Quick WhatsApp chat (Contact)
(() => {
  const btn = document.getElementById('quickChatBtn');
  const msg = document.getElementById('quickChatMsg');
  if (!btn || !msg) return;
  btn.addEventListener('click', () => {
    const text = msg.value.trim() || 'Hello RiaCaya, I would like to discuss a land/property opportunity.';
    window.open(`https://wa.me/6282338013610?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
})();
