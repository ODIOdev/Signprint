import {
  initSquareSignsUI,
  initMobileMenu,
  initStickyHeader,
  formatCartPrice,
  showToast,
} from './design-system/functions.js';
import { initCart, getCartStore, clearCart } from './cart-ui.js';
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

initCart({ openOnAdd: false });
initSearch();

const cart = getCartStore();
const itemsEl = document.getElementById('cart-page-items');
const subtotalEl = document.getElementById('cart-page-subtotal');
const emptyEl = document.getElementById('cart-page-empty');
const layoutEl = document.getElementById('cart-page-layout');

function renderOptionsList(options = {}) {
  const entries = Object.entries(options);
  if (!entries.length) return '';
  return `<ul class="cart-item__options">${entries.map(([key, val]) => `<li>${key}: ${val}</li>`).join('')}</ul>`;
}

function renderCartPage() {
  const items = cart.getItems();

  if (items.length === 0) {
    if (itemsEl) itemsEl.innerHTML = '';
    if (subtotalEl) subtotalEl.textContent = formatCartPrice(0);
    if (layoutEl) layoutEl.hidden = true;
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  if (layoutEl) layoutEl.hidden = false;
  if (emptyEl) emptyEl.hidden = true;

  if (itemsEl) {
    itemsEl.innerHTML = items.map((item) => `
      <article class="cart-page-item" data-cart-key="${item.cartKey}">
        <div class="cart-page-item__thumb">${item.thumb || '📇'}</div>
        <div class="cart-page-item__info">
          <a href="${item.url || '#'}" class="cart-page-item__name">${item.name}</a>
          ${renderOptionsList(item.options)}
        </div>
        <div class="cart-page-item__qty">
          <label class="visually-hidden" for="qty-${item.cartKey}">Quantity</label>
          <input type="number" id="qty-${item.cartKey}" class="cart-page-item__qty-input" value="${item.quantity}" min="1" step="${item.qtyStep || 1}" data-cart-qty="${item.cartKey}" />
        </div>
        <div class="cart-page-item__price">${formatCartPrice(item.lineTotal ?? item.price)}</div>
        <button type="button" class="cart-page-item__remove" data-cart-remove="${item.cartKey}" aria-label="Remove">Remove</button>
      </article>
    `).join('');

    itemsEl.querySelectorAll('[data-cart-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cart.remove(btn.dataset.cartRemove);
        showToast('Item removed', 'info');
      });
    });

    itemsEl.querySelectorAll('[data-cart-qty]').forEach((input) => {
      input.addEventListener('change', () => {
        const qty = Math.max(1, parseInt(input.value, 10) || 1);
        input.value = qty;
        cart.updateQuantity(input.dataset.cartQty, qty);
      });
    });
  }

  if (subtotalEl) subtotalEl.textContent = formatCartPrice(cart.getSubtotal());
}

document.getElementById('cart-checkout-btn')?.addEventListener('click', () => {
  if (cart.getItems().length === 0) {
    showToast('Your cart is empty', 'error');
    return;
  }
  showToast('Checkout coming soon — your cart has been saved.', 'success');
});

document.getElementById('cart-clear-btn')?.addEventListener('click', () => {
  if (cart.getItems().length === 0) return;
  clearCart();
  renderCartPage();
  showToast('Cart cleared', 'info');
});

cart.subscribe(renderCartPage);
renderCartPage();
