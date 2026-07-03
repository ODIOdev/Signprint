const SEARCH_INDEX = [
  { title: 'Business Cards', category: 'Printing', href: '/business-cards.html', keywords: ['business card', 'cards', 'cardstock'] },
  { title: 'Flyers', category: 'Printing', href: '/flyers.html', keywords: ['flyer', 'brochure', 'promotional', 'handout'] },
  { title: 'Posters', category: 'Printing', href: '/posters.html', keywords: ['poster', 'large format', 'print'] },
  { title: 'Get a Quote', category: 'Order', href: '/services.html#quote-form', keywords: ['quote', 'estimate', 'pricing', 'order', 'start'] },
  { title: 'Services', category: 'Pages', href: '/services.html', keywords: ['services', 'signage', 'printing', 'wraps'] },
  { title: 'Contact Us', category: 'Pages', href: '/contact.html', keywords: ['contact', 'support', 'help', 'email', 'phone'] },
  { title: 'Shopping Cart', category: 'Pages', href: '/cart.html', keywords: ['cart', 'checkout', 'bag'] },
  { title: 'Signs', category: 'Signs & Banners', href: '/services.html#sign-fabrication', keywords: ['sign', 'storefront', 'marquee', 'neon'] },
  { title: 'Awnings', category: 'Signs & Banners', href: '/services.html#sign-fabrication', keywords: ['awning', 'canopy'] },
  { title: 'Window Wrap', category: 'Signs & Banners', href: '/services.html#sign-fabrication', keywords: ['window', 'wrap', 'decal'] },
  { title: 'Aluminum Signs', category: 'Signs & Banners', href: '/services.html#sign-fabrication', keywords: ['aluminum', 'metal', 'durable'] },
  { title: 'Vinyl Banners', category: 'Vinyl', href: '/services.html#large-format-printing', keywords: ['vinyl', 'banner', 'outdoor'] },
  { title: 'Vinyl Lettering', category: 'Vinyl', href: '/services.html#large-format-printing', keywords: ['lettering', 'text', 'cut vinyl'] },
  { title: 'Window Decals', category: 'Vinyl', href: '/services.html#large-format-printing', keywords: ['window decal', 'sticker'] },
  { title: 'Wall Decals', category: 'Vinyl', href: '/services.html#large-format-printing', keywords: ['wall', 'decal', 'interior'] },
  { title: 'Vehicle Lettering', category: 'Vinyl', href: '/services.html#vehicle-wraps', keywords: ['vehicle', 'lettering', 'fleet'] },
  { title: 'Brochures', category: 'Printing', href: '/services.html#digital-printing', keywords: ['brochure', 'tri-fold', 'marketing'] },
  { title: 'Postcards', category: 'Printing', href: '/services.html#digital-printing', keywords: ['postcard', 'mailer', 'direct mail'] },
  { title: 'Letterhead', category: 'Printing', href: '/services.html#digital-printing', keywords: ['letterhead', 'stationery'] },
  { title: 'Full Vehicle Wrap', category: 'Vehicle Wraps', href: '/services.html#vehicle-wraps', keywords: ['wrap', 'full wrap', 'car', 'truck'] },
  { title: 'Partial Wrap', category: 'Vehicle Wraps', href: '/services.html#vehicle-wraps', keywords: ['partial wrap', 'graphics'] },
  { title: 'Fleet Graphics', category: 'Vehicle Wraps', href: '/services.html#vehicle-wraps', keywords: ['fleet', 'commercial', 'van'] },
  { title: 'Event Signage', category: 'Signs & Banners', href: '/services.html#event-signage', keywords: ['event', 'trade show', 'booth'] },
  { title: 'Architectural Signage', category: 'Signs & Banners', href: '/services.html#architectural-signage', keywords: ['architectural', 'building', 'wayfinding'] },
];

const POPULAR_SEARCHES = [
  SEARCH_INDEX[0],
  SEARCH_INDEX[1],
  SEARCH_INDEX[2],
  SEARCH_INDEX[3],
];

function normalizeQuery(value) {
  return value.trim().toLowerCase();
}

function matchesQuery(item, query) {
  if (!query) return true;
  const haystack = [
    item.title,
    item.category,
    ...(item.keywords || []),
  ].join(' ').toLowerCase();
  return query.split(/\s+/).every((term) => haystack.includes(term));
}

function filterSearchResults(query) {
  const normalized = normalizeQuery(query);
  if (!normalized) return POPULAR_SEARCHES;
  return SEARCH_INDEX.filter((item) => matchesQuery(item, normalized)).slice(0, 8);
}

function ensureSearchModal() {
  if (document.getElementById('site-search')) return;

  document.body.insertAdjacentHTML('beforeend', `
    <div class="site-search" id="site-search" aria-hidden="true">
      <div class="site-search__overlay" data-search-close tabindex="-1"></div>
      <div class="site-search__panel" role="dialog" aria-modal="true" aria-label="Site search">
        <header class="site-search__header">
          <label class="site-search__field" for="site-search-input">
            <span class="site-search__icon" aria-hidden="true">🔍</span>
            <input
              type="search"
              id="site-search-input"
              class="site-search__input"
              placeholder="Search products, services, and pages…"
              autocomplete="off"
              spellcheck="false"
            />
          </label>
          <button type="button" class="btn-icon site-search__close" data-search-close aria-label="Close search">✕</button>
        </header>
        <div class="site-search__body">
          <p class="site-search__hint" id="site-search-hint">Popular searches</p>
          <ul class="site-search__results" id="site-search-results" role="listbox" aria-label="Search results"></ul>
          <p class="site-search__empty" id="site-search-empty" hidden>No results found. Try “flyers”, “signs”, or “quote”.</p>
        </div>
      </div>
    </div>
  `);
}

function renderSearchResults(query) {
  const resultsEl = document.getElementById('site-search-results');
  const hintEl = document.getElementById('site-search-hint');
  const emptyEl = document.getElementById('site-search-empty');
  if (!resultsEl || !hintEl || !emptyEl) return;

  const results = filterSearchResults(query);
  const hasQuery = normalizeQuery(query).length > 0;

  hintEl.textContent = hasQuery ? 'Results' : 'Popular searches';
  emptyEl.hidden = results.length > 0;
  resultsEl.hidden = results.length === 0;

  resultsEl.innerHTML = results.map((item, index) => `
    <li>
      <a
        href="${item.href}"
        class="site-search__result${index === 0 ? ' is-active' : ''}"
        role="option"
        data-search-result
      >
        <span class="site-search__result-title">${item.title}</span>
        <span class="site-search__result-category">${item.category}</span>
      </a>
    </li>
  `).join('');
}

function getActiveResult() {
  return document.querySelector('[data-search-result].is-active');
}

function setActiveResult(next) {
  const results = [...document.querySelectorAll('[data-search-result]')];
  if (!results.length) return;

  const currentIndex = results.findIndex((el) => el.classList.contains('is-active'));
  let index = currentIndex;

  if (next === 'first') index = 0;
  else if (next === 'last') index = results.length - 1;
  else if (typeof next === 'number') index = next;
  else if (next === 'next') index = Math.min(results.length - 1, currentIndex + 1);
  else if (next === 'prev') index = Math.max(0, currentIndex - 1);

  results.forEach((el, i) => el.classList.toggle('is-active', i === index));
  results[index]?.scrollIntoView({ block: 'nearest' });
}

function openSearchModal() {
  const modal = document.getElementById('site-search');
  const input = document.getElementById('site-search-input');
  if (!modal || !input) return;

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  input.value = '';
  renderSearchResults('');
  requestAnimationFrame(() => input.focus());
}

function closeSearchModal() {
  const modal = document.getElementById('site-search');
  if (!modal) return;

  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function bindSearchModalEvents() {
  const modal = document.getElementById('site-search');
  const input = document.getElementById('site-search-input');
  if (!modal || !input) return;

  modal.querySelectorAll('[data-search-close]').forEach((el) => {
    el.addEventListener('click', closeSearchModal);
  });

  input.addEventListener('input', () => {
    renderSearchResults(input.value);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveResult('next');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveResult('prev');
    } else if (event.key === 'Enter') {
      event.preventDefault();
      getActiveResult()?.click();
    } else if (event.key === 'Escape') {
      closeSearchModal();
    }
  });

  modal.addEventListener('mousemove', (event) => {
    const result = event.target.closest('[data-search-result]');
    if (!result) return;
    document.querySelectorAll('[data-search-result]').forEach((el) => {
      el.classList.toggle('is-active', el === result);
    });
  });

  modal.querySelector('.site-search__body')?.addEventListener('click', (event) => {
    if (event.target.closest('[data-search-result]')) {
      closeSearchModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeSearchModal();
    }

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (modal.classList.contains('is-open')) closeSearchModal();
      else openSearchModal();
    }
  });
}

export function initSearch() {
  ensureSearchModal();
  bindSearchModalEvents();

  document.querySelectorAll('[data-search-open]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      openSearchModal();
    });
  });
}
