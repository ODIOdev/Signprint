import {
  initSquareSignsUI,
  initMobileMenu,
  initStickyHeader,
  showToast,
} from './design-system/functions.js';
import { initCart } from './cart-ui.js';
import { initSearch } from './search-ui.js';

initSquareSignsUI();

const header = document.getElementById('site-header');
if (header) initStickyHeader(header);

const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileOverlay = document.getElementById('mobile-overlay');
if (menuToggle && mobileDrawer) {
  initMobileMenu(menuToggle, mobileDrawer, mobileOverlay);
}

const { addItem } = initCart();
initSearch();

const BASE_PRICE = 49.5;
const BASE_QTY = 50;

function initProductGallery() {
  const main = document.getElementById('product-gallery-main');
  const thumbs = document.querySelectorAll('[data-gallery-thumb]');
  if (!main || !thumbs.length) return;

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
      thumbs.forEach((t) => t.classList.remove('is-active'));
      thumb.classList.add('is-active');
      const slide = main.querySelector(`[data-gallery-slide="${index}"]`);
      main.querySelectorAll('[data-gallery-slide]').forEach((s) => {
        s.hidden = s !== slide;
      });
    });
  });
}

function initRadioPills() {
  document.querySelectorAll('.radio-pill-group').forEach((group) => {
    group.querySelectorAll('.radio-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        group.querySelectorAll('.radio-pill').forEach((p) => p.classList.remove('selected'));
        pill.classList.add('selected');
        updatePrice();
      });
    });
  });
}

function getSelectedModifier(groupName) {
  const group = document.querySelector(`[data-config-group="${groupName}"]`);
  const selected = group?.querySelector('.radio-pill.selected');
  if (!selected || selected.closest('[hidden]')) return 0;
  return parseFloat(selected.dataset.modifier || '0');
}

function getQuantity() {
  const input = document.getElementById('product-qty');
  return Math.max(BASE_QTY, parseInt(input?.value || String(BASE_QTY), 10) || BASE_QTY);
}

function getSelectedLabel(groupName) {
  const group = document.querySelector(`[data-config-group="${groupName}"]`);
  const pill = group?.querySelector('.radio-pill.selected');
  if (!pill || pill.closest('[hidden]')) return '';
  const clone = pill.cloneNode(true);
  clone.querySelectorAll('.radio-pill__hint, .price-modifier').forEach((el) => el.remove());
  return clone.textContent.replace(/\s*\+\$[\d.]+/g, '').trim();
}

function getUnitPrice() {
  const sidesMod = getSelectedModifier('sides');
  return (BASE_PRICE / BASE_QTY) + sidesMod;
}

function updateConfigSummary() {
  const summaryEl = document.getElementById('product-config-summary');
  if (!summaryEl) return;
  const qty = getQuantity();
  const size = getSelectedLabel('size') || '8.5 × 11″';
  const sides = getSelectedLabel('sides') || 'Single-Sided';
  summaryEl.textContent = `${qty} flyers · ${size} · ${sides}`;
}

function buildCartItem() {
  const quantity = getQuantity();
  const unitPrice = getUnitPrice();
  const lineTotal = unitPrice * quantity;
  const options = {
    Size: getSelectedLabel('size'),
    Orientation: getSelectedLabel('orientation'),
    'Paper Stock': getSelectedLabel('paper'),
    Sides: getSelectedLabel('sides'),
  };

  return {
    id: 'custom-flyers',
    name: 'Custom Flyer Printing',
    quantity,
    unitPrice,
    lineTotal,
    unitLabel: 'flyers',
    qtyStep: 50,
    options,
    url: '/flyers.html',
    thumb: '📄',
  };
}

function updatePrice() {
  const qty = getQuantity();
  const unitPrice = getUnitPrice();
  const total = unitPrice * qty;

  const totalEl = document.getElementById('product-price-total');
  const eachEl = document.getElementById('product-price-each');
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
  if (eachEl) eachEl.textContent = `$${unitPrice.toFixed(2)}`;
  updateConfigSummary();
}

function initQuantityStepper() {
  const input = document.getElementById('product-qty');
  const minus = document.querySelector('[data-qty-minus]');
  const plus = document.querySelector('[data-qty-plus]');
  if (!input) return;

  minus?.addEventListener('click', () => {
    input.value = String(Math.max(BASE_QTY, getQuantity() - 50));
    updatePrice();
  });
  plus?.addEventListener('click', () => {
    input.value = String(Math.min(5000, getQuantity() + 50));
    updatePrice();
  });
  input.addEventListener('change', () => {
    const val = Math.min(5000, Math.max(BASE_QTY, getQuantity()));
    input.value = String(Math.round(val / 50) * 50);
    updatePrice();
  });
}

function initProductTabs() {
  const tabs = document.querySelectorAll('[data-product-tab]');
  const panels = document.querySelectorAll('[data-product-panel]');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.productTab;
      tabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.productPanel !== id;
      });
    });
  });
}

function initReadMore() {
  const btn = document.getElementById('read-more-btn');
  const excerpt = document.getElementById('product-excerpt');
  if (!btn || !excerpt) return;

  btn.addEventListener('click', () => {
    const expanded = excerpt.classList.toggle('is-expanded');
    btn.textContent = expanded ? 'Read Less' : 'Read More';
  });
}

document.querySelectorAll('[data-add-cart]').forEach((btn) => {
  btn.addEventListener('click', () => addItem(buildCartItem()));
});

document.querySelectorAll('[data-upload-design]').forEach((btn) => {
  btn.addEventListener('click', () => {
    showToast('Upload your design file after adding to cart.', 'info');
  });
});

document.querySelectorAll('[data-design-online]').forEach((btn) => {
  btn.addEventListener('click', () => {
    showToast('Design tool coming soon — upload your artwork for now.', 'info');
  });
});

initProductGallery();
initRadioPills();
initQuantityStepper();
initProductTabs();
initReadMore();
updatePrice();
