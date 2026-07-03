/**
 * Square Signs UI Functions (scraped behavior reference)
 * Vanilla JS implementations of key site interactions
 */

// ─── Promo Bar Rotation ───
export function initPromoBar(container, promos, intervalMs = 5000) {
  let index = 0;
  const render = () => {
    container.innerHTML = promos[index];
    index = (index + 1) % promos.length;
  };
  render();
  setInterval(render, intervalMs);

  container.querySelectorAll('[data-promo-prev]').forEach((btn) => {
    btn.addEventListener('click', () => {
      index = (index - 2 + promos.length) % promos.length;
      render();
    });
  });
  container.querySelectorAll('[data-promo-next]').forEach((btn) => {
    btn.addEventListener('click', render);
  });
}

// ─── Mega Menu ───
export function initMegaMenu() {
  const items = document.querySelectorAll('.nav-item.has-dropdown');
  items.forEach((item) => {
    let timeout;
    const trigger = item.querySelector('.nav-link--dropdown, .nav-link');

    const setOpen = (open) => {
      item.classList.toggle('open', open);
      if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    item.addEventListener('mouseenter', () => {
      clearTimeout(timeout);
      setOpen(true);
    });
    item.addEventListener('mouseleave', () => {
      timeout = setTimeout(() => setOpen(false), 150);
    });
  });
}

// ─── Mobile Menu Drawer ───
export function initMobileMenu(toggleBtn, menuEl, overlayEl) {
  const open = () => {
    menuEl.classList.add('open');
    overlayEl?.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    menuEl.classList.remove('open');
    overlayEl?.classList.remove('open');
    document.body.style.overflow = '';
  };
  toggleBtn.addEventListener('click', open);
  overlayEl?.addEventListener('click', close);
  menuEl.querySelector('[data-close-menu]')?.addEventListener('click', close);
}

// ─── Horizontal Carousel / Slider ───
export function initSlider(trackEl, prevBtn, nextBtn, slideWidth) {
  let offset = 0;
  const maxOffset = () => trackEl.scrollWidth - trackEl.parentElement.offsetWidth;

  const update = () => {
    trackEl.style.transform = `translateX(-${offset}px)`;
    prevBtn.disabled = offset <= 0;
    nextBtn.disabled = offset >= maxOffset();
  };

  prevBtn.addEventListener('click', () => {
    offset = Math.max(0, offset - slideWidth);
    update();
  });
  nextBtn.addEventListener('click', () => {
    offset = Math.min(maxOffset(), offset + slideWidth);
    update();
  });
  update();
}

// ─── Hero Image Carousel (fade) ───
export function initHeroCarousel(container, { intervalMs = 5000 } = {}) {
  const slides = Array.from(container.querySelectorAll('.hero-carousel__slide'));
  const dots = Array.from(container.querySelectorAll('.hero-carousel__dot'));
  if (slides.length === 0) return { destroy() {}, goTo() {} };

  const controller = new AbortController();
  const { signal } = controller;

  let current = slides.findIndex((slide) => slide.classList.contains('is-active'));
  if (current < 0) current = 0;
  let timer = null;

  const goTo = (index) => {
    slides[current]?.classList.remove('is-active');
    dots[current]?.classList.remove('is-active');
    current = (index + slides.length) % slides.length;
    slides[current]?.classList.add('is-active');
    dots[current]?.classList.add('is-active');
  };

  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  const start = () => {
    stop();
    if (slides.length > 1) timer = setInterval(next, intervalMs);
  };

  const stop = () => {
    if (timer) clearInterval(timer);
    timer = null;
  };

  const onPrev = (e) => {
    e.preventDefault();
    e.stopPropagation();
    stop();
    prev();
    start();
  };
  const onNext = (e) => {
    e.preventDefault();
    e.stopPropagation();
    stop();
    next();
    start();
  };

  const prevBtn = container.querySelector('[data-carousel-prev]');
  const nextBtn = container.querySelector('[data-carousel-next]');

  prevBtn?.addEventListener('click', onPrev, { signal });
  nextBtn?.addEventListener('click', onNext, { signal });
  container.addEventListener('mouseenter', stop, { signal });
  container.addEventListener('mouseleave', start, { signal });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => { stop(); goTo(index); start(); }, { signal });
  });

  goTo(current);
  start();

  return {
    destroy() {
      stop();
      controller.abort();
    },
    goTo,
  };
}

// ─── Auto-scrolling Reviews ───
export function initAutoScroll(trackEl, speedPxPerFrame = 0.5) {
  let paused = false;
  trackEl.addEventListener('mouseenter', () => { paused = true; });
  trackEl.addEventListener('mouseleave', () => { paused = false; });

  const tick = () => {
    if (!paused) {
      trackEl.scrollLeft += speedPxPerFrame;
      if (trackEl.scrollLeft >= trackEl.scrollWidth / 2) {
        trackEl.scrollLeft = 0;
      }
    }
    requestAnimationFrame(tick);
  };
  // Duplicate children for seamless loop
  trackEl.innerHTML += trackEl.innerHTML;
  requestAnimationFrame(tick);
}

// ─── Accordion ───
export function initAccordions(root = document) {
  root.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const isOpen = item.classList.contains('open');
      item.closest('.accordion')?.querySelectorAll('.accordion-item').forEach((el) => {
        el.classList.remove('open');
      });
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ─── Product Configurator: Live Price ───
export function createPriceCalculator(basePrice, modifiers) {
  const state = { quantity: 1, selections: {} };

  const calculate = () => {
    let total = basePrice;
    Object.entries(state.selections).forEach(([key, value]) => {
      const mod = modifiers[key]?.[value];
      if (mod) total += mod;
    });
    // Volume discount tiers (example from site pattern)
    if (state.quantity >= 10) total *= 0.9;
    else if (state.quantity >= 5) total *= 0.95;
    return Math.round(total * state.quantity * 100) / 100;
  };

  return {
    setSelection(key, value) {
      state.selections[key] = value;
      return calculate();
    },
    setQuantity(qty) {
      state.quantity = Math.max(1, qty);
      return calculate();
    },
    getState: () => ({ ...state }),
    calculate,
  };
}

// ─── Quantity Stepper ───
export function initQuantityStepper(container, onChange) {
  const input = container.querySelector('input');
  const dec = container.querySelector('[data-qty-decrease]');
  const inc = container.querySelector('[data-qty-increase]');

  dec.addEventListener('click', () => {
    const val = Math.max(1, parseInt(input.value, 10) - 1);
    input.value = val;
    onChange?.(val);
  });
  inc.addEventListener('click', () => {
    const val = parseInt(input.value, 10) + 1;
    input.value = val;
    onChange?.(val);
  });
  input.addEventListener('change', () => {
    const val = Math.max(1, parseInt(input.value, 10) || 1);
    input.value = val;
    onChange?.(val);
  });
}

// ─── Radio Pill Groups ───
export function initRadioPills(groupEl, onChange) {
  groupEl.querySelectorAll('.radio-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      groupEl.querySelectorAll('.radio-pill').forEach((p) => p.classList.remove('selected'));
      pill.classList.add('selected');
      onChange?.(pill.dataset.value, pill.dataset.group);
    });
  });
}

// ─── Config Tabs (Custom Size / Standard Size) ───
export function initConfigTabs(container) {
  const tabs = container.querySelectorAll('.config-tab');
  const panels = container.querySelectorAll('.config-panel');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.panel;
      tabs.forEach((t) => t.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      container.querySelector(`[data-panel-id="${target}"]`)?.classList.add('active');
    });
  });
}

// ─── Sticky Header on Scroll ───
export function initStickyHeader(_headerEl) {
  /* Header uses normal document flow and scrolls with page content. */
}

// ─── Cart Store ───
function buildCartKey(id, options = {}) {
  const opts = Object.keys(options)
    .sort()
    .map((key) => `${key}:${options[key]}`)
    .join('|');
  return opts ? `${id}::${opts}` : id;
}

export function createCartStore() {
  let items = JSON.parse(localStorage.getItem('cart') || '[]');
  const listeners = new Set();

  const persist = () => {
    localStorage.setItem('cart', JSON.stringify(items));
    notify();
  };

  const notify = () => listeners.forEach((fn) => fn(items));

  return {
    getItems: () => [...items],
    getCount: () => items.reduce((sum, i) => sum + (i.quantity || 1), 0),
    getSubtotal: () => items.reduce((sum, i) => sum + (i.lineTotal ?? i.price * i.quantity), 0),
    add(item) {
      const cartKey = item.cartKey || buildCartKey(item.id, item.options);
      const quantity = item.quantity || 1;
      const existing = items.find((i) => i.cartKey === cartKey);
      if (existing) {
        existing.quantity += quantity;
        existing.lineTotal = (existing.unitPrice ?? existing.price) * existing.quantity;
        existing.price = existing.lineTotal;
      } else {
        const unitPrice = item.unitPrice ?? (item.lineTotal ? item.lineTotal / quantity : item.price);
        const lineTotal = item.lineTotal ?? unitPrice * quantity;
        items.push({
          ...item,
          cartKey,
          quantity,
          unitPrice,
          lineTotal,
          price: lineTotal,
        });
      }
      persist();
    },
    updateQuantity(cartKey, quantity) {
      const item = items.find((i) => i.cartKey === cartKey);
      if (!item) return;
      if (quantity <= 0) {
        items = items.filter((i) => i.cartKey !== cartKey);
      } else {
        item.quantity = quantity;
        item.lineTotal = (item.unitPrice ?? item.price / item.quantity) * quantity;
        item.price = item.lineTotal;
      }
      persist();
    },
    remove(cartKey) {
      items = items.filter((i) => i.cartKey !== cartKey);
      persist();
    },
    clear() {
      items = [];
      localStorage.removeItem('cart');
      notify();
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}

export function formatCartPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

// ─── Toast Notifications ───
export function showToast(message, type = 'info', durationMs = 4000) {
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed; bottom: 24px; right: 24px; z-index: 400;
    padding: 12px 20px; border-radius: 10px; color: white;
    background: ${type === 'error' ? '#DC2626' : type === 'success' ? '#288D3D' : '#F97316'};
    animation: fadeIn 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, durationMs);
}

// ─── File Upload (Design Upload) ───
export function initFileUpload(dropZone, input, onFile, { multiple = false } = {}) {
  const handle = (file) => {
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      showToast('Please upload an image or PDF', 'error');
      return;
    }
    onFile?.(file);
  };

  const handleFiles = (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;
    if (multiple) {
      files.forEach(handle);
    } else {
      handle(files[0]);
    }
    input.value = '';
  };

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
  });
  input.addEventListener('change', () => handleFiles(input.files));
  dropZone.addEventListener('click', () => input.click());
}

// ─── Init All ───
export function initSquareSignsUI() {
  initMegaMenu();
  initAccordions();

  document.querySelectorAll('[data-slider]').forEach((el) => {
    const track = el.querySelector('.slider__track');
    const prev = el.querySelector('[data-slider-prev]');
    const next = el.querySelector('[data-slider-next]');
    if (track && prev && next) {
      initSlider(track, prev, next, 300);
    }
  });

  const reviews = document.querySelector('[data-reviews-track]');
  if (reviews) initAutoScroll(reviews);

  const promo = document.querySelector('[data-promo-bar]');
  if (promo?.dataset.promos) {
    initPromoBar(promo, JSON.parse(promo.dataset.promos));
  }
}
