(function () {
  const siteHeader = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const mainMenu = document.querySelector('#mainMenu');
  const langButtons = document.querySelectorAll('.lang-btn');

  history.scrollRestoration = 'manual';
  if (location.hash === '#home') {
    history.replaceState(null, '', location.pathname + location.search);
  }

  function closeMenu() {
    siteHeader?.classList.remove('menu-open');
    document.body.classList.remove('menu-active');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open menu');
    if (mainMenu) mainMenu.setAttribute('aria-hidden', window.innerWidth <= 620 ? 'true' : 'false');
  }

  function toggleMenu() {
    const isOpen = siteHeader?.classList.toggle('menu-open');
    document.body.classList.toggle('menu-active', Boolean(isOpen));
    menuToggle?.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    menuToggle?.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    if (mainMenu) mainMenu.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
  }

  function applyTranslations(lang) {
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      const value = translations[lang]?.[key];
      if (value) element.textContent = value;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
      const key = element.dataset.i18nPlaceholder;
      const value = translations[lang]?.[key];
      if (value) element.placeholder = value;
    });
  }

  function setLanguage(lang) {
    const next = translations[lang] ? lang : 'en';
    localStorage.setItem('riacaya-lang', next);
    document.documentElement.lang = next;
    langButtons.forEach((button) => button.classList.toggle('active', button.dataset.lang === next));
    applyTranslations(next);
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: next } }));
  }

  langButtons.forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });

  menuToggle?.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  document.addEventListener('click', (event) => {
    if (siteHeader && !siteHeader.contains(event.target)) closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 620) {
      closeMenu();
      mainMenu?.removeAttribute('aria-hidden');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  if (mainMenu) mainMenu.setAttribute('aria-hidden', window.innerWidth <= 620 ? 'true' : 'false');
  setLanguage(localStorage.getItem('riacaya-lang') || 'en');

  // Quick WhatsApp chat (Contact)
  const quickChatBtn = document.getElementById('quickChatBtn');
  const quickChatMsg = document.getElementById('quickChatMsg');
  if (quickChatBtn && quickChatMsg) {
    quickChatBtn.addEventListener('click', () => {
      const text = quickChatMsg.value.trim() || 'Hello RiaCaya, I would like to discuss a land/property opportunity.';
      window.open(`https://wa.me/6282338013610?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });
  }
})();
