(async function () {
  const grid = document.getElementById('sellGrid');
  const detail = document.getElementById('propertyDetail');
  const filters = document.getElementById('sellFilters');
  const empty = document.getElementById('sellEmpty');
  if (!grid && !detail) return;

  const lang = () => localStorage.getItem('riacaya-lang') || 'en';
  const t = (key, fallback='') => (window.translations?.[lang()]?.[key]) || fallback || key;
  // translations is a const in i18n.js, not on window; expose fallback
  const getT = (key, fallback='') => {
    try { return translations[lang()]?.[key] || fallback; } catch { return fallback; }
  };

  async function load() {
    try {
      const res = await fetch('properties.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to load properties.json');
      return await res.json();
    } catch (err) {
      if (Array.isArray(window.RIACAYA_PROPERTIES)) return window.RIACAYA_PROPERTIES;
      throw err;
    }
  }

  function statusLabel(s) {
    const map = { Available: getT('sell.status.available','Available'), Negotiation: getT('sell.status.negotiation','Negotiation'), Sold: getT('sell.status.sold','Sold') };
    return map[s] || s;
  }

  function card(p) {
    const img = p.cover || (p.images && p.images[0]) || '';
    const wa = `https://wa.me/${p.inquiryWa || '6282338013610'}?text=${encodeURIComponent(`Hello RiaCaya, I'm interested in ${p.title} (${p.id}).`)}`;
    return `<article class="property">
      <a class="property-card-link" href="property.html?id=${encodeURIComponent(p.id)}">
        <div class="property-img" style="background-image:url('${img}')"></div>
      </a>
      <div class="property-body">
        <span class="badge">${p.category}</span>
        <h3><a href="property.html?id=${encodeURIComponent(p.id)}">${p.title}</a></h3>
        <p class="meta">${p.location} · ${p.area.toLocaleString()} ${p.unit}</p>
        <p>${p.description}</p>
        <span class="status">${statusLabel(p.status)}</span>
        <div class="actions">
          <a class="btn btn-outline" href="property.html?id=${encodeURIComponent(p.id)}">${getT('sell.cta.detail','View Details')}</a>
          <a class="btn btn-primary" href="${wa}" target="_blank" rel="noopener">${getT('sell.cta.inquiry','Inquire via WhatsApp')}</a>
        </div>
      </div>
    </article>`;
  }

  function renderGrid(items, filter='all') {
    const filtered = filter === 'all' ? items : items.filter(p => p.category === filter);
    grid.innerHTML = filtered.map(card).join('');
    if (empty) empty.hidden = filtered.length !== 0;
  }

  function renderDetail(items) {
    const id = new URLSearchParams(location.search).get('id');
    const p = items.find(x => x.id === id) || items[0];
    if (!p) { detail.innerHTML = '<p>Property not found.</p>'; return; }
    document.title = `${p.title} - RiaCaya`;
    const title = document.getElementById('detailTitle');
    if (title) title.textContent = p.title;
    const wa = `https://wa.me/${p.inquiryWa || '6282338013610'}?text=${encodeURIComponent(`Hello RiaCaya, I'm interested in ${p.title} (${p.id}). Please share details.`)}`;
    const imgs = (p.images && p.images.length ? p.images : [p.cover]).filter(Boolean);
    const map = `https://www.google.com/maps?q=${encodeURIComponent(p.mapQuery || p.location)}&output=embed`;
    detail.innerHTML = `
      <div class="detail-gallery">
        ${imgs.map(src => `<img src="${src}" alt="${p.title}" loading="lazy">`).join('')}
      </div>
      <div class="detail-info">
        <span class="badge">${p.category}</span>
        <h3>${p.title}</h3>
        <p class="detail-desc">${p.description}</p>
        <ul class="spec-list">
          <li><span>${getT('sell.detail.location','Location')}</span><strong>${p.location}</strong></li>
          <li><span>${getT('sell.detail.area','Area')}</span><strong>${p.area.toLocaleString()} ${p.unit}</strong></li>
          <li><span>${getT('sell.detail.price','Price')}</span><strong>${p.price}</strong></li>
          <li><span>${getT('sell.detail.status','Status')}</span><strong>${statusLabel(p.status)}</strong></li>
          <li><span>${getT('sell.detail.category','Category')}</span><strong>${p.category}</strong></li>
        </ul>
        <div class="detail-actions">
          <a class="btn btn-primary" href="${wa}" target="_blank" rel="noopener">${getT('sell.cta.inquiry','Inquire via WhatsApp')}</a>
          <a class="btn btn-outline" href="index.html">${getT('sell.detail.back','Back to listings')}</a>
        </div>
        <iframe class="map-embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${map}" title="Map"></iframe>
      </div>`;
  }

  try {
    const items = await load();
    if (grid) {
      renderGrid(items, 'all');
      filters?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-filter]');
        if (!btn) return;
        filters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderGrid(items, btn.dataset.filter);
      });
      window.addEventListener('storage', (e) => { if (e.key === 'riacaya-lang') renderGrid(items, filters?.querySelector('.active')?.dataset.filter || 'all'); });
      // also re-render on lang button click
      document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => setTimeout(() => renderGrid(items, filters?.querySelector('.active')?.dataset.filter || 'all'), 0)));
    }
    if (detail) {
      renderDetail(items);
      document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => setTimeout(() => renderDetail(items), 0)));
    }
  } catch (err) {
    console.error(err);
    if (grid) grid.innerHTML = '<p class="sell-empty">Unable to load listings.</p>';
    if (detail) detail.innerHTML = '<p class="sell-empty">Unable to load property.</p>';
  }
})();
