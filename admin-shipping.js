import { renderCarrierLabelHtml, buildLabelPrintDocument } from './admin-shipping-labels.js';

const STUDIO_ADDRESS = {
  name: 'PRIME Studio',
  line1: '84-02 Roosevelt Ave',
  city: 'Jackson Heights',
  state: 'NY',
  zip: '11372',
};

const CARRIER_META = {
  UPS: { label: 'UPS', color: '#351C15', accent: '#FFB500', logo: '/assets/carriers/ups.svg', logoH: 28 },
  FedEx: { label: 'FedEx', color: '#4D148C', accent: '#FF6600', logo: '/assets/carriers/fedex.svg', logoH: 18 },
  USPS: { label: 'USPS', color: '#333366', accent: '#004B87', logo: '/assets/carriers/usps.svg', logoH: 14 },
  DHL: { label: 'DHL', color: '#D40511', accent: '#FFCC00', logo: '/assets/carriers/dhl.svg', logoH: 16 },
};

const CARRIER_ORDER = ['UPS', 'FedEx', 'USPS', 'DHL'];

const CARRIER_SERVICES = {
  UPS: [
    { id: 'ups-ground', service: 'Ground', eta: '3–5 business days', base: 11.2, speed: 4 },
    { id: 'ups-3day', service: '3 Day Select', eta: '3 business days', base: 18.5, speed: 3 },
    { id: 'ups-2day', service: '2nd Day Air', eta: '2 business days', base: 26.4, speed: 2 },
    { id: 'ups-next', service: 'Next Day Air', eta: '1 business day', base: 44.9, speed: 1 },
  ],
  FedEx: [
    { id: 'fedex-ground', service: 'Ground', eta: '3–5 business days', base: 10.8, speed: 4 },
    { id: 'fedex-express', service: 'Express Saver', eta: '3 business days', base: 19.2, speed: 3 },
    { id: 'fedex-2day', service: '2Day', eta: '2 business days', base: 27.6, speed: 2 },
    { id: 'fedex-overnight', service: 'Priority Overnight', eta: '1 business day', base: 46.5, speed: 1 },
  ],
  USPS: [
    { id: 'usps-ground', service: 'Ground Advantage', eta: '2–5 business days', base: 8.4, speed: 4 },
    { id: 'usps-priority', service: 'Priority Mail', eta: '1–3 business days', base: 12.6, speed: 2 },
    { id: 'usps-express', service: 'Priority Mail Express', eta: '1–2 business days', base: 32.8, speed: 1 },
  ],
  DHL: [
    { id: 'dhl-economy', service: 'Economy Select', eta: '4–6 business days', base: 14.5, speed: 5 },
    { id: 'dhl-express', service: 'Express Worldwide', eta: '2–3 business days', base: 29.9, speed: 2 },
    { id: 'dhl-express12', service: 'Express 12:00', eta: 'Next day by noon', base: 52.0, speed: 1 },
  ],
};

const SIM_PRESETS = [
  {
    id: 'cards',
    label: 'Business cards',
    weight: 1,
    length: 10,
    width: 8,
    height: 2,
    zip: '11105',
    city: 'Astoria',
    state: 'NY',
    line1: '142 Steinway St',
    name: 'Neon Ice Cream',
  },
  {
    id: 'flyers',
    label: 'Flyer box',
    weight: 3,
    length: 12,
    width: 9,
    height: 4,
    zip: '11372',
    city: 'Jackson Heights',
    state: 'NY',
    line1: '84-02 Roosevelt Ave',
    name: 'Fat Taco',
  },
  {
    id: 'sign',
    label: 'Sign package',
    weight: 12,
    length: 24,
    width: 18,
    height: 6,
    zip: '10001',
    city: 'New York',
    state: 'NY',
    line1: '350 5th Ave',
    name: 'Retail Client',
  },
  {
    id: 'vinyl',
    label: 'Vinyl roll',
    weight: 8,
    length: 36,
    width: 6,
    height: 6,
    zip: '11201',
    city: 'Brooklyn',
    state: 'NY',
    line1: '45 Main St',
    name: 'Garage Auto Repair',
  },
];

function dimWeight(length, width, height) {
  return (length * width * height) / 139;
}

function hashZip(zip) {
  const digits = String(zip || '').replace(/\D/g, '');
  if (!digits) return 1;
  return digits.split('').reduce((sum, d) => sum + Number(d), 0) / digits.length;
}

export function getShippingZone(zipTo) {
  const digits = String(zipTo || '').replace(/\D/g, '');
  if (digits.length < 5) return null;
  return Math.min(8, Math.max(2, Math.round(hashZip(zipTo) * 4 + 3)));
}

export function getPackageSummary({ weightLbs, lengthIn, widthIn, heightIn }) {
  const actualWeight = Math.max(0.1, Number(weightLbs) || 1);
  const length = Math.max(1, Number(lengthIn) || 12);
  const width = Math.max(1, Number(widthIn) || 10);
  const height = Math.max(1, Number(heightIn) || 4);
  const dimensional = dimWeight(length, width, height);
  const billableWeight = Math.max(actualWeight, dimensional);

  return {
    actualWeight,
    dimensional,
    billableWeight,
    usesDimWeight: dimensional > actualWeight,
    cubicFt: Math.round((length * width * height) / 1728 * 100) / 100,
  };
}

export function calculateShippingRates({ weightLbs, lengthIn, widthIn, heightIn, zipTo }) {
  const summary = getPackageSummary({ weightLbs, lengthIn, widthIn, heightIn });
  const zoneFactor = 0.92 + hashZip(zipTo) * 0.06;

  const rates = [];

  Object.entries(CARRIER_SERVICES).forEach(([carrier, services]) => {
    services.forEach((svc) => {
      const sizeFactor = 1 + (summary.billableWeight - 1) * 0.18;
      const speedPremium = svc.speed === 1 ? 1.08 : svc.speed === 2 ? 1.03 : 1;
      const price = Math.round(svc.base * sizeFactor * zoneFactor * speedPremium * 100) / 100;
      rates.push({
        id: svc.id,
        carrier,
        service: svc.service,
        eta: svc.eta,
        price,
        speed: svc.speed,
        meta: CARRIER_META[carrier],
      });
    });
  });

  return rates.sort((a, b) => a.price - b.price);
}

export function generateTrackingNumber(carrier) {
  const rand = () => Math.random().toString(36).slice(2, 6).toUpperCase();
  const num = () => String(Math.floor(Math.random() * 9000000000) + 1000000000);

  switch (carrier) {
    case 'UPS':
      return `1Z${rand()}${num().slice(0, 10)}`;
    case 'FedEx':
      return num();
    case 'USPS':
      return `9400${num()}${Math.floor(Math.random() * 90 + 10)}`;
    case 'DHL':
      return `${num().slice(0, 10)}`;
    default:
      return `TRK${num()}`;
  }
}

export function getStudioAddress() {
  return { ...STUDIO_ADDRESS };
}

export function formatAddressBlock(addr) {
  if (!addr) return '';
  const line2 = [addr.city, addr.state, addr.zip].filter(Boolean).join(', ');
  return `${addr.name ? `${addr.name}\n` : ''}${addr.line1}${line2 ? `\n${line2}` : ''}`;
}

export function parseAddressString(str) {
  const parts = String(str || '').split(',').map((p) => p.trim());
  if (parts.length < 2) {
    return { name: '', line1: str || '', city: '', state: '', zip: '' };
  }
  const line1 = parts[0];
  const last = parts[parts.length - 1];
  const zipMatch = last.match(/(\d{5}(-\d{4})?)/);
  const zip = zipMatch ? zipMatch[1] : '';
  const statePart = zip ? last.replace(zip, '').trim() : last;
  const city = parts.length > 2 ? parts[parts.length - 2] : statePart;
  const state = parts.length > 2 ? statePart : '';
  return { name: '', line1, city, state, zip };
}

let selectedRateId = null;
let computedRates = [];
let activeCarriers = new Set(CARRIER_ORDER);
let isSimulating = false;
let onRatesChange = null;
let labelStoreActions = null;

export function setShippingRefreshCallback(fn) {
  onRatesChange = fn;
}

export function setLabelStoreActions(actions) {
  labelStoreActions = actions;
}

function parseShipToAddress() {
  const name = document.getElementById('ship-to-name')?.value.trim() || '';
  const line1 = document.getElementById('ship-to-line1')?.value.trim() || '';
  const city = document.getElementById('ship-to-city')?.value.trim() || '';
  const state = document.getElementById('ship-to-state')?.value.trim() || '';
  const zip = document.getElementById('ship-to-zip')?.value.trim() || '';
  return { name, line1, city, state, zip, cityLine: [city, state, zip].filter(Boolean).join(', ') };
}

function getLabelHelpers() {
  return {
    CARRIER_META,
    getStudioAddress,
    parseShipToAddress,
    getPackageSummary,
    getShippingZone,
    getPackageInputs,
  };
}

function buildPreviewShipment(rate) {
  return {
    orderId: document.getElementById('ship-order-select')?.value || 'PREVIEW',
    address: buildShipToAddress(),
    tracking: generateTrackingNumber(rate.carrier),
    rate: rate.price,
    carrier: rate.carrier,
    service: rate.service,
    shipDate: new Date().toISOString().slice(0, 10),
    weightLbs: Number(document.getElementById('ship-weight')?.value) || 1,
  };
}

function showLabelPreviewForRate(rate, { save = false } = {}) {
  if (!rate) return;
  const shipment = save ? createLabelFromRate(rate) : buildPreviewShipment(rate);
  if (!shipment) return;
  showLabelPrintModal(shipment, rate);
}

function buildShipToAddress() {
  const toName = document.getElementById('ship-to-name')?.value.trim();
  const toLine1 = document.getElementById('ship-to-line1')?.value.trim();
  const toCity = document.getElementById('ship-to-city')?.value.trim();
  const toState = document.getElementById('ship-to-state')?.value.trim();
  const toZip = document.getElementById('ship-to-zip')?.value.trim();
  return [toName, toLine1, `${toCity}, ${toState} ${toZip}`].filter(Boolean).join(', ');
}

function closeLabelPrintModal() {
  const modal = document.getElementById('ship-label-modal');
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  document.getElementById('ship-label-modal-content').innerHTML = '';
  document.body.classList.remove('ship-label-modal-open');
}

function getLabelTrackingSlug(root) {
  const trackingEl = root.querySelector(
    '.slabel-ups__tracking-num, .slabel-usps__tracking, .slabel-fedex__grid strong, .slabel-dhl__waybill strong',
  );
  const tracking = trackingEl?.textContent?.trim() || 'label';
  return tracking.replace(/[^\w-]+/g, '-').slice(0, 48);
}

function showShippingToast(message) {
  const toast = document.createElement('div');
  toast.className = 'ship-label-toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('is-visible'));
  setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => toast.remove(), 300);
  }, 5000);
}

function downloadLabelForPrint(labelRoot) {
  const labelHtml = labelRoot.closest('.slabel')?.outerHTML || labelRoot.outerHTML;
  const docHtml = buildLabelPrintDocument(labelHtml, { origin: window.location.origin });
  const slug = getLabelTrackingSlug(labelRoot);
  const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `shipping-label-${slug}.html`;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showShippingToast('Label saved — open the downloaded file in Chrome or Safari to print.');
}

function printLabelContent() {
  const printArea = document.getElementById('ship-label-print-area');
  if (!printArea) return;
  downloadLabelForPrint(printArea);
}

export function showLabelPrintModal(shipment, rate) {
  const modal = document.getElementById('ship-label-modal');
  const content = document.getElementById('ship-label-modal-content');
  if (!modal || !content) return;

  const meta = CARRIER_META[rate.carrier];
  const pkg = getPackageSummary(getPackageInputs());
  const zone = getShippingZone(getPackageInputs().zipTo);
  const price = Number(shipment.rate || rate.price).toFixed(2);

  content.innerHTML = `
    <header class="ship-label-modal__header">
      <div class="ship-label-modal__header-brand">
        <img class="ship-label-modal__carrier-logo" src="${meta.logo}" alt="${meta.label}" style="height:${meta.logoH + 8}px" />
        <div>
          <p class="ship-label-modal__kicker">${meta.label} shipping label</p>
          <h2 class="ship-label-modal__title" id="ship-label-modal-title">${rate.service}</h2>
        </div>
      </div>
      <button type="button" class="btn-icon ship-label-modal__close" data-close-label-modal aria-label="Close">✕</button>
    </header>
    <div class="ship-label-modal__price">
      <span class="ship-label-modal__price-label">Label postage</span>
      <strong class="ship-label-modal__price-value">$${price}</strong>
      <span class="ship-label-modal__price-meta">${rate.eta} · ${pkg.billableWeight.toFixed(1)} lb ·${zone ? ` Zone ${zone}` : ''}</span>
    </div>
    <div class="ship-label-modal__body">
      ${renderCarrierLabelHtml(shipment, rate, getLabelHelpers())}
    </div>
    <footer class="ship-label-modal__footer">
      <button type="button" class="btn btn-primary" data-print-label>Print label</button>
      <button type="button" class="btn btn-outline" data-close-label-modal>Close</button>
      <p class="ship-label-modal__print-hint">Downloads a print-ready 4×6 label — open the file in your browser to print.</p>
    </footer>
  `;

  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('ship-label-modal-open');

  content.querySelector('[data-print-label]')?.addEventListener('click', printLabelContent);
  content.querySelectorAll('[data-close-label-modal]').forEach((btn) => {
    btn.addEventListener('click', closeLabelPrintModal);
  });
  modal.querySelector('.ship-label-modal__backdrop')?.addEventListener('click', closeLabelPrintModal);
}

function createLabelFromRate(rate) {
  if (!rate) return null;

  const address = buildShipToAddress();
  const orderId = document.getElementById('ship-order-select')?.value;
  const tracking = generateTrackingNumber(rate.carrier);
  const today = new Date().toISOString().slice(0, 10);
  const weightLbs = Number(document.getElementById('ship-weight')?.value) || 1;

  if (orderId && labelStoreActions) {
    const order = labelStoreActions.getOrders().find((o) => o.id === orderId);
    const shipment = labelStoreActions.addShipment({
      orderId,
      clientId: order?.clientId || '',
      carrier: rate.carrier,
      service: rate.service,
      rate: rate.price,
      tracking,
      status: 'label-created',
      shipDate: today,
      address,
      weightLbs,
    });

    if (order && order.status === 'ready') {
      labelStoreActions.updateOrder(orderId, { status: 'shipped' });
    }

    labelStoreActions.onSaved?.();
    return shipment;
  }

  return {
    orderId: orderId || 'DEMO-LABEL',
    address,
    tracking,
    rate: rate.price,
    carrier: rate.carrier,
    service: rate.service,
    shipDate: today,
    weightLbs,
  };
}

function promptLabelPrint(rate) {
  showLabelPreviewForRate(rate, { save: true });
}

function getPackageInputs() {
  return {
    weightLbs: document.getElementById('ship-weight')?.value,
    lengthIn: document.getElementById('ship-length')?.value,
    widthIn: document.getElementById('ship-width')?.value,
    heightIn: document.getElementById('ship-height')?.value,
    zipTo: document.getElementById('ship-to-zip')?.value,
  };
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function carrierLogoHtml(carrier, className = 'ship-rate-card__logo') {
  const meta = CARRIER_META[carrier];
  if (!meta?.logo) return meta.label;
  return `<img class="${className}" src="${meta.logo}" alt="${meta.label}" style="height:${meta.logoH}px" loading="lazy" />`;
}

function getSortedRates(sortBy = 'price') {
  const filtered = computedRates.filter((r) => activeCarriers.has(r.carrier));
  return [...filtered].sort((a, b) => {
    if (sortBy === 'speed') return a.speed - b.speed || a.price - b.price;
    return a.price - b.price || a.speed - b.speed;
  });
}

function renderSimToolbar(sortBy) {
  const toolbar = document.getElementById('ship-sim-toolbar');
  if (!toolbar) return;

  if (!computedRates.length) {
    toolbar.hidden = true;
    toolbar.innerHTML = '';
    return;
  }

  const sorted = getSortedRates(sortBy);
  if (!sorted.length) {
    toolbar.hidden = true;
    return;
  }

  const cheapest = sorted[0];
  const fastest = [...sorted].sort((a, b) => a.speed - b.speed || a.price - b.price)[0];
  const priciest = sorted[sorted.length - 1];
  const savings = priciest.price - cheapest.price;
  const inputs = getPackageInputs();
  const summary = getPackageSummary(inputs);
  const zone = getShippingZone(inputs.zipTo);

  toolbar.hidden = false;
  toolbar.innerHTML = `
    <div class="ship-sim-toolbar__summary">
      <div class="ship-sim-highlight">
        <span class="ship-sim-highlight__label">Best price</span>
        <strong class="ship-sim-highlight__value">$${cheapest.price.toFixed(2)}</strong>
        <span class="ship-sim-highlight__meta">${cheapest.carrier} · ${cheapest.service}</span>
      </div>
      <div class="ship-sim-highlight">
        <span class="ship-sim-highlight__label">Fastest</span>
        <strong class="ship-sim-highlight__value">$${fastest.price.toFixed(2)}</strong>
        <span class="ship-sim-highlight__meta">${fastest.carrier} · ${fastest.eta}</span>
      </div>
      <div class="ship-sim-highlight">
        <span class="ship-sim-highlight__label">Potential savings</span>
        <strong class="ship-sim-highlight__value">$${savings.toFixed(2)}</strong>
        <span class="ship-sim-highlight__meta">vs highest quoted rate</span>
      </div>
      <div class="ship-sim-highlight ship-sim-highlight--muted">
        <span class="ship-sim-highlight__label">Billable weight</span>
        <strong class="ship-sim-highlight__value">${summary.billableWeight.toFixed(1)} lb</strong>
        <span class="ship-sim-highlight__meta">${zone ? `Zone ${zone}` : 'Enter ZIP'}${summary.usesDimWeight ? ' · dimensional' : ''}</span>
      </div>
    </div>
    <div class="ship-sim-toolbar__filters" role="group" aria-label="Filter carriers">
      <button type="button" class="ship-carrier-filter${activeCarriers.size === CARRIER_ORDER.length ? ' is-active' : ''}" data-carrier-filter="all">All carriers</button>
      ${CARRIER_ORDER.map((carrier) => `
        <button
          type="button"
          class="ship-carrier-filter ship-carrier-filter--${carrier.toLowerCase()}${activeCarriers.has(carrier) && activeCarriers.size < CARRIER_ORDER.length ? ' is-active' : ''}"
          data-carrier-filter="${carrier}"
          aria-pressed="${activeCarriers.has(carrier)}"
        >${CARRIER_META[carrier].label}</button>
      `).join('')}
    </div>
  `;
}

function setRatesListMode(mode) {
  const listEl = document.getElementById('ship-rates-list');
  if (!listEl) return;
  listEl.classList.toggle('is-rates-mode', mode === 'rates');
  listEl.classList.toggle('is-simulator-mode', mode === 'simulator');
}

function renderRatesEmpty() {
  const listEl = document.getElementById('ship-rates-list');
  const summaryEl = document.getElementById('ship-rates-summary');
  const toolbar = document.getElementById('ship-sim-toolbar');
  if (!listEl) return;

  if (toolbar) {
    toolbar.hidden = true;
    toolbar.innerHTML = '';
  }

  if (summaryEl) summaryEl.textContent = 'No rates loaded';

  setRatesListMode('simulator');

  listEl.innerHTML = `
    <div class="ship-rates-empty">
      <p class="ship-rates-empty__title">Carrier rates will appear here</p>
      <p class="ship-rates-empty__text">Enter shipment details and click <strong>Get rates</strong> to generate quotes. Select a rate, then use <strong>Create label</strong> to preview and print.</p>
    </div>
  `;

  const createBtn = document.getElementById('ship-create-label-btn');
  if (createBtn) createBtn.disabled = true;
}

function renderShipConfigExtras() {
  const simEl = document.getElementById('ship-simulator');
  if (!simEl) return;

  const inputs = getPackageInputs();
  const pkg = getPackageSummary(inputs);
  const zone = getShippingZone(inputs.zipTo);

  simEl.innerHTML = `
    <div class="ship-simulator">
      <div class="ship-simulator__presets">
        <div class="ship-simulator__preset-list">
          ${SIM_PRESETS.map((preset) => `
            <button type="button" class="ship-simulator__preset" data-sim-preset="${preset.id}">${preset.label}</button>
          `).join('')}
        </div>
      </div>

      <div class="ship-simulator__stats">
        <article class="ship-sim-stat">
          <span class="ship-sim-stat__label">Billable</span>
          <strong class="ship-sim-stat__value">${pkg.billableWeight.toFixed(1)} lb</strong>
        </article>
        <article class="ship-sim-stat">
          <span class="ship-sim-stat__label">Size</span>
          <strong class="ship-sim-stat__value">${inputs.lengthIn || 12}×${inputs.widthIn || 10}×${inputs.heightIn || 4}</strong>
        </article>
        <article class="ship-sim-stat">
          <span class="ship-sim-stat__label">Zone</span>
          <strong class="ship-sim-stat__value">${zone ? zone : '—'}</strong>
        </article>
        <article class="ship-sim-stat">
          <span class="ship-sim-stat__label">Quotes</span>
          <strong class="ship-sim-stat__value">${Object.values(CARRIER_SERVICES).reduce((n, s) => n + s.length, 0)}</strong>
        </article>
      </div>
    </div>
  `;
}

function renderShippingViews() {
  renderShipConfigExtras();
  if (!computedRates.length && !isSimulating) {
    renderRatesEmpty();
  }
}

function renderRatesList(sortBy = 'price') {
  const listEl = document.getElementById('ship-rates-list');
  const summaryEl = document.getElementById('ship-rates-summary');
  if (!listEl) return;

  if (!computedRates.length) {
    renderShippingViews();
    return;
  }

  renderSimToolbar(sortBy);

  const sorted = getSortedRates(sortBy);
  const cheapest = sorted[0]?.price;
  const maxPrice = sorted[sorted.length - 1]?.price || 1;
  const minSpeed = sorted.reduce((min, rate) => Math.min(min, rate.speed), 99);
  const fastestRateId = sorted.filter((rate) => rate.speed === minSpeed).sort((a, b) => a.price - b.price)[0]?.id;

  if (summaryEl) {
    summaryEl.textContent = sorted.length
      ? `${sorted.length} rates · from $${cheapest.toFixed(2)}`
      : 'No rates match filters';
  }

  if (!sorted.length) {
    setRatesListMode('simulator');
    listEl.innerHTML = `
      <div class="ship-rates-empty">
        <p class="ship-rates-empty__title">No rates for selected carriers</p>
        <p class="ship-rates-empty__text">Enable at least one carrier filter above to view quotes.</p>
      </div>
    `;
    return;
  }

  setRatesListMode('rates');

  listEl.innerHTML = sorted.map((rate) => {
    const isSelected = rate.id === selectedRateId;
    const isBest = rate.price === cheapest;
    const isFastest = rate.id === fastestRateId;
    const barWidth = Math.max(12, Math.round((1 - (rate.price - cheapest) / (maxPrice - cheapest || 1)) * 100));

    return `
      <button
        type="button"
        class="ship-rate-card${isSelected ? ' is-selected' : ''}"
        data-rate-id="${rate.id}"
        aria-pressed="${isSelected}"
      >
        <span class="ship-rate-card__carrier ship-rate-card__carrier--${rate.carrier.toLowerCase()}">
          ${carrierLogoHtml(rate.carrier)}
        </span>
        <span class="ship-rate-card__body">
          <span class="ship-rate-card__top">
            <strong class="ship-rate-card__service">${rate.service}</strong>
            ${isBest ? '<span class="ship-rate-card__tag">Best price</span>' : ''}
            ${isFastest && !isBest ? '<span class="ship-rate-card__tag ship-rate-card__tag--speed">Fastest</span>' : ''}
          </span>
          <span class="ship-rate-card__eta">${rate.eta}</span>
          <span class="ship-rate-card__bar" aria-hidden="true">
            <span class="ship-rate-card__bar-fill" style="width:${barWidth}%;--carrier-color:${rate.meta.color}"></span>
          </span>
        </span>
        <span class="ship-rate-card__price-col">
          <span class="ship-rate-card__price">$${rate.price.toFixed(2)}</span>
          <span class="ship-rate-card__per-lb">$${(rate.price / getPackageSummary(getPackageInputs()).billableWeight).toFixed(2)}/lb</span>
        </span>
      </button>
    `;
  }).join('');

  const createBtn = document.getElementById('ship-create-label-btn');
  if (createBtn) {
    createBtn.disabled = !selectedRateId || !sorted.some((r) => r.id === selectedRateId);
  }
}

function showRatesLoading(carrier = null) {
  const btn = document.getElementById('ship-get-rates-btn');
  const listEl = document.getElementById('ship-rates-list');
  const summaryEl = document.getElementById('ship-rates-summary');

  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Simulating…';
  }

  if (summaryEl) summaryEl.textContent = carrier ? `Fetching ${carrier}…` : 'Running simulation…';

  setRatesListMode('simulator');

  if (listEl) {
    listEl.innerHTML = `
      <div class="ship-rates-loading">
        <span class="ship-rates-loading__spinner"></span>
        <p class="ship-rates-loading__title">${carrier ? `Querying ${carrier}` : 'Starting rate simulation'}</p>
        <p class="ship-rates-loading__text">Pulling service levels and zone-adjusted pricing…</p>
        <ul class="ship-rates-loading__carriers" aria-live="polite">
          ${CARRIER_ORDER.map((name) => `
            <li class="ship-rates-loading__carrier${computedRates.some((r) => r.carrier === name) ? ' is-done' : name === carrier ? ' is-active' : ''}">
              ${carrierLogoHtml(name, 'ship-rates-loading__logo')}
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  }
}

function finishRatesLoading() {
  const btn = document.getElementById('ship-get-rates-btn');
  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Get rates';
  }
  isSimulating = false;
  renderShipConfigExtras();
}

function applyPreset(presetId) {
  const preset = SIM_PRESETS.find((p) => p.id === presetId);
  if (!preset) return;

  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.value = value;
  };

  set('ship-weight', preset.weight);
  set('ship-length', preset.length);
  set('ship-width', preset.width);
  set('ship-height', preset.height);
  set('ship-to-zip', preset.zip);
  set('ship-to-city', preset.city);
  set('ship-to-state', preset.state);
  set('ship-to-line1', preset.line1);
  set('ship-to-name', preset.name);
}

export function runRateShop() {
  const zip = document.getElementById('ship-to-zip')?.value?.trim();
  if (!zip || zip.length < 5) {
    return Promise.resolve({ error: 'Enter a valid ship-to ZIP code.' });
  }

  if (isSimulating) return Promise.resolve({ error: 'Simulation already running.' });

  isSimulating = true;
  selectedRateId = null;
  computedRates = [];
  activeCarriers = new Set(CARRIER_ORDER);

  const allRates = calculateShippingRates(getPackageInputs());
  const ratesByCarrier = Object.fromEntries(
    CARRIER_ORDER.map((carrier) => [carrier, allRates.filter((r) => r.carrier === carrier)]),
  );

  return new Promise((resolve) => {
    (async () => {
      showRatesLoading();

      for (const carrier of CARRIER_ORDER) {
        showRatesLoading(carrier);
        await delay(450 + Math.random() * 250);
        computedRates.push(...ratesByCarrier[carrier]);
      }

      selectedRateId = getSortedRates('price')[0]?.id || null;
      finishRatesLoading();
      renderRatesList(document.getElementById('ship-rate-sort')?.value || 'price');
      resolve({ rates: computedRates, rate: getSelectedRate() });
    })();
  });
}

export function getSelectedRate() {
  return computedRates.find((r) => r.id === selectedRateId) || null;
}

export function showLabelPreview(shipment, rate) {
  const panel = document.getElementById('ship-label-preview');
  if (!panel) return;

  panel.hidden = false;
  panel.innerHTML = `
    <div class="ship-label">
      <header class="ship-label__header">
        <div>
          <p class="ship-label__kicker">Label created</p>
          <h3 class="ship-label__title">${rate.carrier} · ${rate.service}</h3>
        </div>
        <button type="button" class="btn-icon ship-label__close" data-close-label aria-label="Close label preview">✕</button>
      </header>
      <div class="ship-label__grid">
        <div class="ship-label__block">
          <span class="ship-label__label">From</span>
          <p>${formatAddressBlock(getStudioAddress()).replace(/\n/g, '<br />')}</p>
        </div>
        <div class="ship-label__block">
          <span class="ship-label__label">To</span>
          <p>${shipment.address.replace(/,\s*/g, '<br />')}</p>
        </div>
      </div>
      <div class="ship-label__barcode" aria-hidden="true">
        ${'|'.repeat(48).split('').map((_, i) => `<span style="height:${20 + (i % 5) * 8}px"></span>`).join('')}
      </div>
      <div class="ship-label__meta">
        <div>
          <span class="ship-label__label">Tracking</span>
          <code class="ship-label__tracking">${shipment.tracking}</code>
        </div>
        <div>
          <span class="ship-label__label">Cost</span>
          <strong>$${Number(shipment.rate || rate.price).toFixed(2)}</strong>
        </div>
        <div>
          <span class="ship-label__label">Order</span>
          <strong>${shipment.orderId}</strong>
        </div>
      </div>
      <div class="ship-label__actions">
        <button type="button" class="btn btn-outline" data-close-label>Done</button>
      </div>
    </div>
  `;

  panel.querySelectorAll('[data-close-label]').forEach((btn) => {
    btn.addEventListener('click', () => {
      panel.hidden = true;
      panel.innerHTML = '';
    });
  });
}

export function initShippingUI({
  getOrders,
  getClientById,
  addShipment,
  updateOrder,
  onShipmentCreated,
}) {
  const orderSelect = document.getElementById('ship-order-select');
  const sortSelect = document.getElementById('ship-rate-sort');

  function fillOrderSelect() {
    if (!orderSelect) return;
    const orders = getOrders().filter((o) => !['completed'].includes(o.status));
    orderSelect.innerHTML = `<option value="" disabled selected>Select order to ship</option>${orders.map((o) => {
      const client = getClientById(o.clientId);
      return `<option value="${o.id}">${o.id} · ${o.product}${client ? ` — ${client.company}` : ''}</option>`;
    }).join('')}`;
  }

  function fillFromOrder(orderId) {
    const order = getOrders().find((o) => o.id === orderId);
    if (!order) return;
    const client = getClientById(order.clientId);
    const toName = document.getElementById('ship-to-name');
    const toLine1 = document.getElementById('ship-to-line1');
    const toCity = document.getElementById('ship-to-city');
    const toState = document.getElementById('ship-to-state');
    const toZip = document.getElementById('ship-to-zip');

    if (client && toName) toName.value = client.company;
    if (toLine1 && !toLine1.value) toLine1.placeholder = 'Street address';

    const existingShip = order.product?.toLowerCase().includes('card') ? 1 : order.product?.toLowerCase().includes('flyer') ? 3 : 5;
    const weightEl = document.getElementById('ship-weight');
    if (weightEl && Number(weightEl.value) <= 1) weightEl.value = existingShip;

    if (order.notes?.match(/\d{5}/)) {
      const zip = order.notes.match(/\d{5}/)[0];
      if (toZip) toZip.value = zip;
    } else if (toZip && !toZip.value) {
      toZip.value = '11105';
    }
    if (toCity && !toCity.value) toCity.value = 'Astoria';
    if (toState && !toState.value) toState.value = 'NY';
    if (toLine1 && !toLine1.value) toLine1.value = '142 Steinway St';
  }

  function refreshShipConfig() {
    renderShipConfigExtras();
    if (!computedRates.length && !isSimulating) {
      renderRatesEmpty();
    }
  }

  fillOrderSelect();
  renderShippingViews();

  orderSelect?.addEventListener('change', () => {
    if (orderSelect.value) fillFromOrder(orderSelect.value);
    computedRates = [];
    selectedRateId = null;
    renderShippingViews();
  });

  sortSelect?.addEventListener('change', () => {
    renderRatesList(sortSelect.value);
  });

  ['ship-weight', 'ship-length', 'ship-width', 'ship-height', 'ship-to-zip'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', () => {
      refreshShipConfig();
    });
  });

  document.querySelector('.ship-config')?.addEventListener('click', (event) => {
    const presetBtn = event.target.closest('[data-sim-preset]');
    if (!presetBtn) return;
    applyPreset(presetBtn.dataset.simPreset);
    refreshShipConfig();
  });

  document.getElementById('ship-rates-list')?.addEventListener('click', (event) => {
    const card = event.target.closest('[data-rate-id]');
    if (!card) return;
    selectedRateId = card.dataset.rateId;
    renderRatesList(sortSelect?.value || 'price');
    showLabelPreviewForRate(getSelectedRate(), { save: false });
  });

  document.getElementById('ship-sim-toolbar')?.addEventListener('click', (event) => {
    const filterBtn = event.target.closest('[data-carrier-filter]');
    if (!filterBtn) return;

    const filter = filterBtn.dataset.carrierFilter;
    if (filter === 'all') {
      activeCarriers = new Set(CARRIER_ORDER);
    } else if (activeCarriers.size === CARRIER_ORDER.length) {
      activeCarriers = new Set([filter]);
    } else if (activeCarriers.has(filter) && activeCarriers.size > 1) {
      activeCarriers.delete(filter);
    } else if (!activeCarriers.has(filter)) {
      activeCarriers.add(filter);
    } else {
      activeCarriers = new Set(CARRIER_ORDER);
    }

    if (!getSortedRates(sortSelect?.value || 'price').some((r) => r.id === selectedRateId)) {
      selectedRateId = getSortedRates(sortSelect?.value || 'price')[0]?.id || null;
    }

    renderRatesList(sortSelect?.value || 'price');
  });

  document.getElementById('ship-get-rates-btn')?.addEventListener('click', async () => {
    const result = await runRateShop();
    if (result?.error) {
      onShipmentCreated?.({ type: 'error', message: result.error });
    }
  });

  document.getElementById('ship-create-label-btn')?.addEventListener('click', () => {
    const rate = getSelectedRate();
    if (!rate) return;
    showLabelPreviewForRate(rate, { save: true });
    onShipmentCreated?.({ type: 'success', message: 'Shipping label ready to print' });
  });

  setLabelStoreActions({
    getOrders,
    addShipment,
    updateOrder,
    onSaved: () => onRatesChange?.(),
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !document.getElementById('ship-label-modal')?.hidden) {
      closeLabelPrintModal();
    }
  });

  return { refreshOrderSelect: fillOrderSelect };
}
