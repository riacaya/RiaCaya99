(function () {
  const prefix = (document.currentScript?.getAttribute('src') || '').includes('../') ? '../' : '';
  const path = location.pathname.replace(/\\/g, '/');
  const current = (() => {
    if (path.includes('/sell/')) return 'sell';
    if (path.endsWith('/pages/services.html')) return 'services';
    if (path.endsWith('/pages/process.html')) return 'process';
    if (path.endsWith('/pages/contact.html')) return 'contact';
    if (path.endsWith('/pages/about.html')) return 'about';
    return 'home';
  })();

  const nav = [
    { id: 'home', href: `${prefix}index.html`, home: true },
    { id: 'sell', href: `${prefix}sell/index.html`, key: 'nav.sell', label: 'Sell', sub: 'menu.sell.sub', subLabel: 'Property listings and offers', icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M20.59 13.41 11 3H4v7l9.59 9.59a2 2 0 0 0 2.82 0l4.18-4.18a2 2 0 0 0 0-2.82ZM7.5 7.5h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { id: 'services', href: `${prefix}pages/services.html`, key: 'nav.services', label: 'Services', sub: 'menu.services.sub', subLabel: 'Land sourcing and facilitation', icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 20h16M6 20V8l7-4v16M18 20v-8l-5-3M9 11h1M9 15h1M15 14h1M15 17h1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { id: 'process', href: `${prefix}pages/process.html`, key: 'nav.process', label: 'Process', sub: 'menu.process.sub', subLabel: 'How the work flows', icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M6 5h12M6 12h12M6 19h12M4 5h.01M4 12h.01M4 19h.01" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { id: 'contact', href: `${prefix}pages/contact.html`, key: 'nav.contact', label: 'Contact', sub: 'menu.contact.sub', subLabel: 'Discuss your land requirement', icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M21 15.5v3a2 2 0 0 1-2.2 2 18.7 18.7 0 0 1-8.1-2.9 18.3 18.3 0 0 1-5.6-5.6 18.7 18.7 0 0 1-2.9-8.1A2 2 0 0 1 4.2 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.5 2.1L8 9.6a15 15 0 0 0 6.4 6.4l1.3-1.3a2 2 0 0 1 2.1-.5c.8.3 1.6.5 2.5.6A2 2 0 0 1 21 15.5Z" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { id: 'about', href: `${prefix}pages/about.html`, key: 'nav.about', label: 'About', sub: 'menu.about.sub', subLabel: 'Vision and investment focus', icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 17v-6m0-4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' }
  ];

  const navHtml = nav.map(item => {
    const active = item.id === current ? ' active' : '';
    if (item.home) {
      return `
        <a class="tab-btn home-tab${active}" href="${item.href}" aria-label="Home">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 10.8 12 4l8 6.8V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-9.2Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span class="sr-only">Home</span>
        </a>`;
    }
    return `
        <a class="tab-btn${active}" href="${item.href}">
          <span class="menu-copy">
            <span class="menu-title" data-i18n="${item.key}">${item.label}</span>
            <span class="menu-sub" data-i18n="${item.sub}">${item.subLabel}</span>
          </span>
          <span class="menu-item-icon" aria-hidden="true">${item.icon}</span>
        </a>`;
  }).join('');

  const header = `
  <header class="site-header">
    <div class="container topbar">
      <a href="${prefix}index.html" class="brand" aria-label="RiaCaya Home">
        <div class="logo">
          <img src="${prefix}assets/icons/rc99.png" alt="RiaCaya logo">
        </div>
        <div class="brand-text">
          <strong>RiaCaya</strong>
          <span>Realization Dreams</span>
        </div>
      </a>

      <nav class="tabs" id="mainMenu" aria-label="Main tabs">${navHtml}
      </nav>

      <div class="header-actions">
        <div class="language-switch" aria-label="Language switch">
          <button class="lang-btn active" type="button" data-lang="en">EN</button>
          <button class="lang-btn" type="button" data-lang="id">ID</button>
        </div>
        <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mainMenu">
          <svg class="menu-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
          <svg class="back-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 18 9 12l6-6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="container footer-inner">
      <span data-i18n="footer.copy">RiaCaya - Realization Dreams</span>
    </div>
  </footer>`;

  const whatsapp = `
  <a class="whatsapp" href="https://wa.me/6282338013610" target="_blank" rel="noopener" aria-label="Chat WhatsApp">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.4-4.2a8.5 8.5 0 1 1 15.6-4.5Z" stroke="currentColor" stroke-width="1.8"/><path d="M8.8 8.7c.2-.5.4-.6.8-.6h.6c.2 0 .5.1.6.5l.6 1.4c.1.3.1.5-.1.8l-.4.5c.6 1.1 1.4 1.9 2.5 2.5l.5-.4c.3-.2.5-.2.8-.1l1.4.6c.4.2.5.4.5.7v.5c0 .5-.2.8-.7 1a4 4 0 0 1-2.4 0c-2.4-.8-4.5-2.9-5.3-5.3a4 4 0 0 1 .1-2.1Z" fill="currentColor"/></svg>
  </a>`;

  const mount = (name, html) => {
    const el = document.querySelector(`[data-component="${name}"]`);
    if (el) el.outerHTML = html;
  };

  mount('header', header);
  mount('footer', footer);
  mount('whatsapp', whatsapp);
})();
