import { createCartStore, formatCartPrice, showToast } from './design-system/functions.js';

const CART_STORE_KEY = '__primeCartStore';
let cartStore;

export function getCartStore() {
  if (typeof window !== 'undefined' && window[CART_STORE_KEY]) {
    return window[CART_STORE_KEY];
  }
  if (!cartStore) cartStore = createCartStore();
  if (typeof window !== 'undefined') window[CART_STORE_KEY] = cartStore;
  return cartStore;
}

export function clearCart() {
  const cart = getCartStore();
  cart.clear();
  updateBadge(cart);
  renderCartDrawer(cart);
}

function ensureCartDrawer() {
  if (document.getElementById('cart-drawer')) return;

  document.body.insertAdjacentHTML('beforeend', `
    <div class="cart-drawer" id="cart-drawer" aria-hidden="true">
      <div class="cart-drawer__overlay" data-cart-close tabindex="-1"></div>
      <aside class="cart-drawer__panel" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
        <header class="cart-drawer__header">
          <h2 class="cart-drawer__title" id="cart-drawer-title">Shopping Cart</h2>
          <button type="button" class="btn-icon cart-drawer__close" data-cart-close aria-label="Close cart">✕</button>
        </header>
        <div class="cart-drawer__body" id="cart-drawer-items"></div>
        <footer class="cart-drawer__footer">
          <div class="cart-drawer__subtotal">
            <span>Subtotal</span>
            <strong id="cart-drawer-subtotal">$0.00</strong>
          </div>
          <a href="/cart.html" class="btn btn-primary btn-full">View Cart &amp; Checkout</a>
          <button type="button" class="btn btn-ghost btn-full" data-cart-close>Continue Shopping</button>
        </footer>
      </aside>
    </div>
  `);
}

function updateBadge(cart) {
  const count = cart.getCount();
  document.querySelectorAll('.cart-count').forEach((badge) => {
    badge.textContent = count;
  });
}

function renderOptionsList(options = {}) {
  const entries = Object.entries(options);
  if (!entries.length) return '';
  return `<ul class="cart-item__options">${entries.map(([key, val]) => `<li>${key}: ${val}</li>`).join('')}</ul>`;
}

function renderCartDrawer(cart) {
  const container = document.getElementById('cart-drawer-items');
  const subtotalEl = document.getElementById('cart-drawer-subtotal');
  if (!container) return;

  const items = cart.getItems();
  if (items.length === 0) {
    container.innerHTML = `
      <div class="cart-drawer__empty">
        <p>Your cart is empty.</p>
        <a href="/business-cards.html" class="btn btn-outline">Browse Products</a>
      </div>
    `;
  } else {
    container.innerHTML = items.map((item) => `
      <article class="cart-item" data-cart-key="${item.cartKey}">
        <div class="cart-item__thumb" aria-hidden="true">${item.thumb || '📇'}</div>
        <div class="cart-item__details">
          <a href="${item.url || '#'}" class="cart-item__name">${item.name}</a>
          ${renderOptionsList(item.options)}
          <div class="cart-item__meta">
            <span>Qty: ${item.quantity}${item.unitLabel ? ` ${item.unitLabel}` : ''}</span>
            <span>${formatCartPrice(item.lineTotal ?? item.price)}</span>
          </div>
        </div>
        <button type="button" class="cart-item__remove" data-cart-remove="${item.cartKey}" aria-label="Remove ${item.name}">✕</button>
      </article>
    `).join('');
  }

  if (subtotalEl) subtotalEl.textContent = formatCartPrice(cart.getSubtotal());

  container.querySelectorAll('[data-cart-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cart.remove(btn.dataset.cartRemove);
      showToast('Item removed from cart', 'info');
    });
  });
}

export function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer) return;
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

export function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function bindCartDrawerEvents() {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer || drawer.dataset.eventsBound === 'true') return;
  drawer.dataset.eventsBound = 'true';

  drawer.addEventListener('click', (e) => {
    if (e.target.closest('[data-cart-close]')) {
      e.preventDefault();
      closeCartDrawer();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeCartDrawer();
    }
  });
}

export function initCart({ openOnAdd = true } = {}) {
  const cart = getCartStore();
  ensureCartDrawer();
  bindCartDrawerEvents();
  updateBadge(cart);

  cart.subscribe(() => {
    updateBadge(cart);
    renderCartDrawer(cart);
  });

  renderCartDrawer(cart);

  document.querySelectorAll('.cart-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  });

  return {
    cart,
    addItem(item, { openDrawer = openOnAdd } = {}) {
      cart.add(item);
      showToast(`${item.name} added to cart`, 'success');
      if (openDrawer) openCartDrawer();
    },
  };
}
