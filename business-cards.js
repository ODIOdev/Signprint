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

const BASE_PRICE = 33;
const BASE_QTY = 100;
const CUSTOM_SIZE_MODIFIER = 0.15;
const CUSTOM_SIZE_MIN = 1.5;
const CUSTOM_SIZE_MAX = 4;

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

function isCustomSizeMode() {
  return document.querySelector('.size-mode-tab.selected')?.dataset.sizeMode === 'custom';
}

function initSizeModeTabs() {
  const tabs = document.querySelectorAll('.size-mode-tab');
  const panels = document.querySelectorAll('[data-size-panel]');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.sizeMode;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('selected', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.sizePanel !== mode;
      });
      updatePrice();
    });
  });

  document.getElementById('custom-width')?.addEventListener('input', updatePrice);
  document.getElementById('custom-height')?.addEventListener('input', updatePrice);
}

function clampCustomDimension(value) {
  const num = parseFloat(value);
  if (Number.isNaN(num)) return CUSTOM_SIZE_MIN;
  return Math.min(CUSTOM_SIZE_MAX, Math.max(CUSTOM_SIZE_MIN, num));
}

function getCustomDimensions() {
  const widthInput = document.getElementById('custom-width');
  const heightInput = document.getElementById('custom-height');
  const width = clampCustomDimension(widthInput?.value);
  const height = clampCustomDimension(heightInput?.value);
  if (widthInput) widthInput.value = String(width);
  if (heightInput) heightInput.value = String(height);
  return { width, height };
}

function validateCustomSize() {
  if (!isCustomSizeMode()) return true;
  const { width, height } = getCustomDimensions();
  if (width < CUSTOM_SIZE_MIN || width > CUSTOM_SIZE_MAX || height < CUSTOM_SIZE_MIN || height > CUSTOM_SIZE_MAX) {
    showToast(`Custom size must be between ${CUSTOM_SIZE_MIN}″ and ${CUSTOM_SIZE_MAX}″ per side.`, 'error');
    return false;
  }
  return true;
}

function getSelectedModifier(groupName) {
  const group = document.querySelector(`[data-config-group="${groupName}"]`);
  const selected = group?.querySelector('.radio-pill.selected');
  if (!selected || selected.closest('[hidden]')) return 0;
  return parseFloat(selected.dataset.modifier || '0');
}

function getQuantity() {
  const input = document.getElementById('product-qty');
  return Math.max(100, parseInt(input?.value || String(BASE_QTY), 10) || BASE_QTY);
}

function getSelectedLabel(groupName) {
  const group = document.querySelector(`[data-config-group="${groupName}"]`);
  const pill = group?.querySelector('.radio-pill.selected');
  if (!pill || pill.closest('[hidden]')) return '';
  const clone = pill.cloneNode(true);
  clone.querySelectorAll('.radio-pill__hint, .price-modifier').forEach((el) => el.remove());
  return clone.textContent.replace(/\s*\+\$[\d.]+/g, '').trim();
}

function getSizeLabel() {
  if (isCustomSizeMode()) {
    const { width, height } = getCustomDimensions();
    return `${width} × ${height}″ Custom`;
  }
  return getSelectedLabel('size') || '3.5 × 2″';
}

function getSizeModifier() {
  if (isCustomSizeMode()) return CUSTOM_SIZE_MODIFIER;
  return getSelectedModifier('size');
}

function getUnitPrice() {
  const shapeMod = getSelectedModifier('shape');
  const sidesMod = getSelectedModifier('sides');
  const thicknessMod = getSelectedModifier('thickness');
  const sizeMod = getSizeModifier();
  return (BASE_PRICE / BASE_QTY) + shapeMod + sidesMod + thicknessMod + sizeMod;
}

function updateConfigSummary() {
  const summaryEl = document.getElementById('product-config-summary');
  if (!summaryEl) return;
  const qty = getQuantity();
  const size = getSizeLabel();
  const sides = getSelectedLabel('sides') || 'Single-Sided';
  summaryEl.textContent = `${qty} cards · ${size} · ${sides}`;
}

function buildCartItem() {
  const quantity = getQuantity();
  const unitPrice = getUnitPrice();
  const lineTotal = unitPrice * quantity;
  const options = {
    Size: getSizeLabel(),
    Orientation: getSelectedLabel('orientation'),
    Thickness: getSelectedLabel('thickness'),
    Color: getSelectedLabel('color'),
    Shape: getSelectedLabel('shape'),
    Sides: getSelectedLabel('sides'),
  };

  return {
    id: 'standard-business-cards',
    name: 'Standard Business Cards',
    quantity,
    unitPrice,
    lineTotal,
    unitLabel: 'cards',
    qtyStep: 100,
    options,
    url: '/business-cards.html',
    thumb: '📇',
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
    input.value = String(Math.max(100, getQuantity() - 100));
    updatePrice();
  });
  plus?.addEventListener('click', () => {
    input.value = String(getQuantity() + 100);
    updatePrice();
  });
  input.addEventListener('change', () => {
    input.value = String(Math.max(100, getQuantity()));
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
  btn.addEventListener('click', () => {
    if (!validateCustomSize()) return;
    addItem(buildCartItem());
  });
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
initSizeModeTabs();
initQuantityStepper();
initProductTabs();
initReadMore();
updatePrice();
