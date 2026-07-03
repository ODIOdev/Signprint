import { formatCartPrice, showToast } from './design-system/functions.js';
import {
  subscribeAdmin,
  getClients,
  getClientById,
  addClient,
  deleteClient,
  getOrders,
  addOrder,
  updateOrder,
  deleteOrder,
  getShipments,
  addShipment,
  updateShipment,
  deleteShipment,
  getMessages,
  getMessageById,
  markMessageRead,
  deleteMessage,
  getUnreadMessageCount,
  getChannels,
  getChannel,
  setChannelConnected,
  updateChannel,
  getDashboardStats,
  getDashboardBreakdown,
  ORDER_STATUSES,
  SHIP_STATUSES,
} from './admin-store.js';
import { initShippingUI, setShippingRefreshCallback } from './admin-shipping.js';

const STATUS_LABELS = {
  pending: 'Pending',
  'in-production': 'In production',
  ready: 'Ready',
  shipped: 'Shipped',
  completed: 'Completed',
  'label-created': 'Label created',
  'in-transit': 'In transit',
  delivered: 'Delivered',
};

function labelStatus(status) {
  return STATUS_LABELS[status] || status;
}

const SHIP_CARRIER_LOGOS = {
  UPS: { src: '/assets/carriers/ups.svg', height: 22 },
  FedEx: { src: '/assets/carriers/fedex.svg', height: 14 },
  USPS: { src: '/assets/carriers/usps.svg', height: 11 },
  DHL: { src: '/assets/carriers/dhl.svg', height: 13 },
};

function renderShipCarrierCell(ship) {
  const slug = String(ship.carrier).toLowerCase().replace(/\s+/g, '');
  const logo = SHIP_CARRIER_LOGOS[ship.carrier];

  const brand = logo
    ? `<span class="ship-table-carrier ship-table-carrier--${slug}"><img class="ship-table-carrier__logo" src="${logo.src}" alt="${ship.carrier}" width="32" height="${logo.height}" style="height:${logo.height}px" loading="lazy" /></span>`
    : `<span class="ship-table-carrier ship-table-carrier--${slug}">${ship.carrier}</span>`;

  return `${brand}${ship.service ? `<span class="admin-table__meta">${ship.service}</span>` : ''}`;
}

function clientName(clientId) {
  const client = getClientById(clientId);
  return client ? `${client.company} (${client.name})` : 'Unknown';
}

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(`${value}T12:00:00`);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function statusBadge(status) {
  return `<span class="admin-badge admin-badge--${status.replace(/\s+/g, '-')}">${labelStatus(status)}</span>`;
}

function populateSelect(select, options, { includeBlank = false, blankLabel = 'Select…' } = {}) {
  if (!select) return;
  select.innerHTML = includeBlank ? `<option value="" disabled selected>${blankLabel}</option>` : '';
  options.forEach(({ value, label }) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    select.appendChild(option);
  });
}

const ORDER_STATUS_COLORS = {
  pending: '#F59E0B',
  'in-production': '#3B82F6',
  ready: '#10B981',
  shipped: '#6366F1',
  completed: '#94A3B8',
};

const SHIP_STATUS_COLORS = {
  pending: '#F59E0B',
  'label-created': '#F97316',
  'in-transit': '#6366F1',
  delivered: '#10B981',
};

function hexToRgba(hex, alpha) {
  const normalized = hex.replace('#', '');
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function buildConicGradient(segments) {
  const total = segments.reduce((sum, seg) => sum + seg.value, 0);
  if (!total) return 'conic-gradient(rgba(229, 231, 235, 0.45) 0deg 360deg)';

  let acc = 0;
  const stops = segments
    .filter((seg) => seg.value > 0)
    .map((seg) => {
      const start = (acc / total) * 360;
      acc += seg.value;
      const end = (acc / total) * 360;
      return `${hexToRgba(seg.color, 0.62)} ${start}deg ${end}deg`;
    });

  return `conic-gradient(${stops.join(', ')})`;
}

function renderDonutCard({ id, title, subtitle, segments, total, centerLabel }) {
  const el = document.getElementById(id);
  if (!el) return;

  el.innerHTML = `
    <header class="dash-card__head dash-card__head--compact">
      <div>
        <h2 class="dash-card__title">${title}</h2>
        <p class="dash-card__sub">${subtitle}</p>
      </div>
    </header>
    <div class="dash-donut-wrap">
      <div class="dash-donut" style="background:${buildConicGradient(segments)}">
        <div class="dash-donut__center">
          <strong class="dash-donut__value">${total}</strong>
          <span class="dash-donut__label">${centerLabel}</span>
        </div>
      </div>
      <ul class="dash-legend">
        ${segments.map((seg) => `
          <li class="dash-legend__item" style="--seg-color:${seg.color}">
            <span class="dash-legend__dot"></span>
            <span class="dash-legend__text">${seg.label}</span>
            <strong class="dash-legend__val">${seg.value}</strong>
          </li>
        `).join('')}
      </ul>
    </div>
  `;
}

function renderPipeline(orderByStatus) {
  const el = document.getElementById('dash-pipeline');
  if (!el) return;

  const counts = ORDER_STATUSES.map((status) => orderByStatus[status] || 0);
  const total = counts.reduce((sum, n) => sum + n, 0);
  const inFlow = counts.slice(0, 4).reduce((sum, n) => sum + n, 0);
  const readyCount = orderByStatus.ready || 0;
  const productionCount = orderByStatus['in-production'] || 0;

  let insight = `${total} job${total === 1 ? '' : 's'} tracked across all stages`;
  if (readyCount > 0) {
    insight = `${readyCount} ready — schedule pickup or create shipping labels`;
  } else if (productionCount > 0) {
    insight = `${productionCount} on the shop floor right now`;
  } else if (counts[0] > 0) {
    insight = `${counts[0]} awaiting production start`;
  }

  const nodes = ORDER_STATUSES.map((status, index) => {
    const count = counts[index];
    const isActive = count > 0;
    const connector = index < ORDER_STATUSES.length - 1
      ? `<div class="dash-pipeline__connector${count > 0 || counts[index + 1] > 0 ? ' is-live' : ''}" aria-hidden="true"><span></span></div>`
      : '';

    return `
      <div class="dash-pipeline__node${isActive ? ' is-active' : ''}" style="--step-color:${ORDER_STATUS_COLORS[status]}">
        <div class="dash-pipeline__ring" aria-hidden="true">
          <strong class="dash-pipeline__count">${count}</strong>
        </div>
        <span class="dash-pipeline__label">${labelStatus(status)}</span>
      </div>
      ${connector}
    `;
  }).join('');

  el.innerHTML = `
    <header class="dash-card__head dash-card__head--compact dash-pipeline__head">
      <div>
        <h2 class="dash-card__title">Production pipeline</h2>
        <p class="dash-card__sub">Order flow from quote to completion</p>
      </div>
      <div class="dash-pipeline__stat">
        <strong>${inFlow}</strong>
        <span>in progress</span>
      </div>
    </header>
    <div class="dash-pipeline">
      <div class="dash-pipeline__flow" role="list" aria-label="Production stages">
        ${nodes}
      </div>
      <p class="dash-pipeline__insight">${insight}</p>
    </div>
  `;
}

function shipmentProgress(status) {
  const map = {
    pending: 14,
    'label-created': 45,
    'in-transit': 78,
    delivered: 100,
  };
  return map[status] ?? 0;
}

function shipmentStepState(status, step) {
  if (step === 'label') {
    if (status === 'pending') return 'is-current';
    if (['label-created', 'in-transit', 'delivered'].includes(status)) return 'is-done';
  }
  if (step === 'transit') {
    if (status === 'in-transit') return 'is-current';
    if (status === 'delivered') return 'is-done';
  }
  if (step === 'delivered') {
    if (status === 'delivered') return 'is-done';
    if (status === 'in-transit') return 'is-current';
  }
  return '';
}

function orderProduct(orderId) {
  const order = getOrders().find((o) => o.id === orderId);
  return order?.product || orderId;
}

function renderTrackingWidget(breakdown) {
  const el = document.getElementById('dash-tracking');
  if (!el) return;

  const shipments = getShipments();
  const active = shipments.filter((s) => s.status !== 'delivered');
  const inTransit = breakdown.shipByStatus['in-transit'] || 0;
  const pending = breakdown.shipByStatus.pending || 0;
  const labeled = breakdown.shipByStatus['label-created'] || 0;

  const statPills = [
    { label: 'In transit', value: inTransit, color: SHIP_STATUS_COLORS['in-transit'] },
    { label: 'Labels ready', value: labeled, color: SHIP_STATUS_COLORS['label-created'] },
    { label: 'Awaiting label', value: pending, color: SHIP_STATUS_COLORS.pending },
    { label: 'Active total', value: active.length, color: '#F97316' },
  ];

  const listHtml = active.length
    ? active.map((ship) => {
      const progress = shipmentProgress(ship.status);
      const color = SHIP_STATUS_COLORS[ship.status] || '#94A3B8';
      return `
        <li class="dash-track__item" style="--track-color:${color}">
          <div class="dash-track__item-head">
            <div class="dash-track__carrier">${renderShipCarrierCell(ship)}</div>
            <div class="dash-track__item-info">
              <strong class="dash-track__order">${orderProduct(ship.orderId)}</strong>
              <span class="dash-track__client">${clientName(ship.clientId)}</span>
            </div>
            ${statusBadge(ship.status)}
          </div>
          <div class="dash-track__progress" style="--progress:${progress}%">
            <div class="dash-track__progress-track" aria-hidden="true">
              <div class="dash-track__progress-fill"></div>
              <span class="dash-track__progress-dot"></span>
            </div>
            <div class="dash-track__steps" aria-hidden="true">
              <span class="dash-track__step ${shipmentStepState(ship.status, 'label')}">Label</span>
              <span class="dash-track__step ${shipmentStepState(ship.status, 'transit')}">Transit</span>
              <span class="dash-track__step ${shipmentStepState(ship.status, 'delivered')}">Delivered</span>
            </div>
          </div>
          <div class="dash-track__item-foot">
            ${ship.tracking
              ? `<code class="admin-tracking dash-track__tracking">${ship.tracking}</code>`
              : '<span class="dash-track__tracking dash-track__tracking--empty">No tracking yet</span>'}
            <span class="dash-track__meta">${ship.service || '—'}${ship.shipDate ? ` · ${formatDate(ship.shipDate)}` : ''}</span>
          </div>
        </li>
      `;
    }).join('')
    : '<li class="dash-track__empty">No active shipments — create labels in Shipping.</li>';

  el.innerHTML = `
    <header class="dash-card__head dash-card__head--compact dash-track__head">
      <div>
        <h2 class="dash-card__title">Shipment tracking</h2>
        <p class="dash-card__sub">${active.length} package${active.length === 1 ? '' : 's'} being monitored</p>
      </div>
      <button type="button" class="dash-card__link" data-admin-panel="shipping">View all</button>
    </header>
    <div class="dash-track">
      <div class="dash-track__stats">
        ${statPills.map((pill) => `
          <div class="dash-track__stat" style="--stat-color:${pill.color}">
            <strong class="dash-track__stat-val">${pill.value}</strong>
            <span class="dash-track__stat-label">${pill.label}</span>
          </div>
        `).join('')}
      </div>
      <ul class="dash-track__list">${listHtml}</ul>
    </div>
  `;
}

function renderOverviewCharts(breakdown, stats) {
  const orderSegments = ORDER_STATUSES.map((status) => ({
    label: labelStatus(status),
    value: breakdown.orderByStatus[status] || 0,
    color: ORDER_STATUS_COLORS[status],
  }));

  const shipSegments = SHIP_STATUSES.map((status) => ({
    label: labelStatus(status),
    value: breakdown.shipByStatus[status] || 0,
    color: SHIP_STATUS_COLORS[status],
  }));

  const totalShipments = SHIP_STATUSES.reduce(
    (sum, status) => sum + (breakdown.shipByStatus[status] || 0),
    0,
  );

  renderDonutCard({
    id: 'dash-orders-chart',
    title: 'Order status',
    subtitle: 'Distribution across the shop floor',
    segments: orderSegments,
    total: stats.totalOrders,
    centerLabel: 'Orders',
  });

  renderDonutCard({
    id: 'dash-shipping-chart',
    title: 'Shipment status',
    subtitle: 'Labels, transit, and delivery',
    segments: shipSegments,
    total: totalShipments,
    centerLabel: 'Shipments',
  });

  renderPipeline(breakdown.orderByStatus);
  renderTrackingWidget(breakdown);
}

function renderStats() {
  const stats = getDashboardStats();
  const breakdown = getDashboardBreakdown();
  const el = document.getElementById('admin-stats');
  if (!el) return;

  const kpis = [
    {
      label: 'Open orders',
      value: stats.openOrders,
      sub: `${stats.totalOrders} total jobs`,
      panel: 'orders',
      accent: '#3B82F6',
      icon: '◫',
    },
    {
      label: 'Active revenue',
      value: formatCartPrice(stats.revenue),
      sub: 'In production pipeline',
      panel: 'orders',
      accent: '#F97316',
      icon: '◈',
    },
    {
      label: 'In transit',
      value: stats.inTransit,
      sub: `${stats.activeShipments} active shipments`,
      panel: 'shipping',
      accent: '#6366F1',
      icon: '⬡',
    },
    {
      label: 'Unread messages',
      value: stats.unreadMessages,
      sub: breakdown.dueSoon ? `${breakdown.dueSoon} due this week` : 'Inbox clear',
      panel: 'messages',
      accent: '#10B981',
      icon: '◎',
    },
  ];

  el.innerHTML = kpis.map((kpi) => `
    <button type="button" class="dash-kpi" data-admin-panel="${kpi.panel}" style="--kpi-accent:${kpi.accent}">
      <span class="dash-kpi__icon" aria-hidden="true">${kpi.icon}</span>
      <span class="dash-kpi__body">
        <span class="dash-kpi__row">
          <span class="dash-kpi__label">${kpi.label}</span>
          <strong class="dash-kpi__value">${kpi.value}</strong>
        </span>
        <span class="dash-kpi__sub">${kpi.sub}</span>
      </span>
    </button>
  `).join('');

  renderOverviewCharts(breakdown, stats);
}

function renderRecentOrders() {
  const el = document.getElementById('admin-recent-orders');
  if (!el) return;
  const orders = getOrders().slice(0, 5);

  if (!orders.length) {
    el.innerHTML = '<p class="admin-empty dash-feed__empty">No orders yet.</p>';
    return;
  }

  el.innerHTML = orders.map((order) => `
    <article class="dash-feed__item">
      <span class="dash-feed__accent" style="--feed-color:${ORDER_STATUS_COLORS[order.status] || '#94A3B8'}"></span>
      <div class="dash-feed__body">
        <strong class="dash-feed__title">${order.product}</strong>
        <span class="dash-feed__meta">${order.id} · ${clientName(order.clientId)}</span>
      </div>
      <div class="dash-feed__aside">
        ${statusBadge(order.status)}
        <time class="dash-feed__date">${formatDate(order.dueDate)}</time>
      </div>
    </article>
  `).join('');
}

let ordersFilter = 'all';
let ordersSearchQuery = '';

function isOrderDueSoon(dueDate) {
  if (!dueDate) return false;
  const due = new Date(`${dueDate}T12:00:00`);
  const diff = (due - new Date()) / 86400000;
  return diff >= 0 && diff <= 7;
}

function getFilteredOrders() {
  let orders = getOrders();
  if (ordersFilter !== 'all') {
    orders = orders.filter((order) => order.status === ordersFilter);
  }
  if (ordersSearchQuery) {
    const query = ordersSearchQuery.toLowerCase();
    orders = orders.filter((order) => (
      order.product.toLowerCase().includes(query)
      || order.id.toLowerCase().includes(query)
      || clientName(order.clientId).toLowerCase().includes(query)
      || (order.notes || '').toLowerCase().includes(query)
    ));
  }
  return orders;
}

function renderOrdersStats() {
  const el = document.getElementById('orders-stats');
  if (!el) return;

  const orders = getOrders();
  const total = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  const openOrders = orders.filter((order) => !['completed', 'shipped'].includes(order.status)).length;

  const segments = ORDER_STATUSES.map((status) => {
    const count = orders.filter((order) => order.status === status).length;
    return {
      status,
      label: labelStatus(status),
      count,
      color: ORDER_STATUS_COLORS[status],
      pct: total ? (count / total) * 100 : 0,
    };
  });

  const barSegments = segments
    .filter((seg) => seg.count > 0)
    .map((seg) => `
      <span
        class="orders-stats-bar__seg"
        style="width:${seg.pct}%;--seg-color:${seg.color}"
        title="${seg.label}: ${seg.count}"
      ></span>
    `).join('');

  el.innerHTML = `
    <div class="orders-stats-panel">
      <div class="orders-stats-summary">
        <div class="orders-stats-summary__hero">
          <span class="orders-stats-summary__eyebrow">Order queue</span>
          <strong class="orders-stats-summary__total">${total}</strong>
          <span class="orders-stats-summary__caption">${openOrders} open · ${formatCartPrice(totalRevenue)} booked</span>
        </div>
        <div class="orders-stats-summary__metrics">
          <div class="orders-stats-summary__metric">
            <span class="orders-stats-summary__metric-val">${openOrders}</span>
            <span class="orders-stats-summary__metric-label">In pipeline</span>
          </div>
          <div class="orders-stats-summary__metric">
            <span class="orders-stats-summary__metric-val">${formatCartPrice(totalRevenue)}</span>
            <span class="orders-stats-summary__metric-label">Booked value</span>
          </div>
        </div>
      </div>
      <div class="orders-stats-visual">
        <div class="orders-stats-visual__head">
          <span class="orders-stats-visual__title">Status breakdown</span>
          <span class="orders-stats-visual__meta">${total} job${total === 1 ? '' : 's'}</span>
        </div>
        <div class="orders-stats-bar" role="img" aria-label="Orders by status">
          ${barSegments || '<span class="orders-stats-bar__empty"></span>'}
        </div>
        <ul class="orders-stats-legend">
          ${segments.map((seg) => `
            <li class="orders-stats-legend__item" style="--seg-color:${seg.color}">
              <span class="orders-stats-legend__dot"></span>
              <span class="orders-stats-legend__label">${seg.label}</span>
              <strong class="orders-stats-legend__val">${seg.count}</strong>
              <span class="orders-stats-legend__pct">${total ? Math.round(seg.pct) : 0}%</span>
            </li>
          `).join('')}
        </ul>
      </div>
    </div>
  `;
}

function renderOrdersFilters() {
  const el = document.getElementById('orders-filters');
  if (!el) return;

  const orders = getOrders();
  const filters = [
    { id: 'all', label: 'All', count: orders.length },
    ...ORDER_STATUSES.map((status) => ({
      id: status,
      label: labelStatus(status),
      count: orders.filter((order) => order.status === status).length,
    })),
  ];

  el.innerHTML = filters.map((filter) => `
    <button
      type="button"
      class="orders-filter${ordersFilter === filter.id ? ' is-active' : ''}"
      data-orders-filter="${filter.id}"
      role="tab"
      aria-selected="${ordersFilter === filter.id}"
    >
      ${filter.label}
      <span class="orders-filter__count">${filter.count}</span>
    </button>
  `).join('');
}

function renderOrdersTable() {
  renderOrdersStats();
  renderOrdersFilters();

  const el = document.getElementById('admin-orders-table');
  if (!el) return;

  const orders = getFilteredOrders();

  if (!getOrders().length) {
    el.innerHTML = '<p class="orders-empty">No orders yet. Click <strong>New order</strong> to add your first print job.</p>';
    return;
  }

  if (!orders.length) {
    el.innerHTML = '<p class="orders-empty">No orders match your filter. Try a different status or search term.</p>';
    return;
  }

  el.innerHTML = orders.map((order) => {
    const dueSoon = isOrderDueSoon(order.dueDate) && !['completed', 'shipped'].includes(order.status);
    return `
      <article class="order-card" data-order-id="${order.id}" style="--status-color:${ORDER_STATUS_COLORS[order.status] || '#94A3B8'}">
        <span class="order-card__accent" aria-hidden="true"></span>
        <div class="order-card__body">
          <header class="order-card__head">
            <div class="order-card__title-wrap">
              <h3 class="order-card__title">${order.product}</h3>
              <span class="order-card__id">${order.id} · Created ${formatDate(order.createdAt)}</span>
            </div>
            ${statusBadge(order.status)}
          </header>
          <p class="order-card__client">${clientName(order.clientId)}</p>
          ${order.notes ? `<p class="order-card__note">${order.notes}</p>` : ''}
          <div class="order-card__metrics">
            <div class="order-card__metric">
              <span class="order-card__metric-label">Quantity</span>
              <strong class="order-card__metric-val">${order.quantity.toLocaleString()}</strong>
            </div>
            <div class="order-card__metric">
              <span class="order-card__metric-label">Total</span>
              <strong class="order-card__metric-val">${formatCartPrice(order.total)}</strong>
            </div>
            <div class="order-card__metric${dueSoon ? ' order-card__metric--urgent' : ''}">
              <span class="order-card__metric-label">Due</span>
              <strong class="order-card__metric-val">${formatDate(order.dueDate)}</strong>
            </div>
          </div>
        </div>
        <footer class="order-card__foot">
          <label class="order-card__status-field">
            <span class="order-card__status-label">Update status</span>
            <select class="order-card__status-select" data-order-status="${order.id}" aria-label="Order status for ${order.id}">
              ${ORDER_STATUSES.map((status) => `
                <option value="${status}" ${order.status === status ? 'selected' : ''}>${labelStatus(status)}</option>
              `).join('')}
            </select>
          </label>
          <button type="button" class="order-card__delete" data-delete-order="${order.id}" aria-label="Delete order ${order.id}">Delete</button>
        </footer>
      </article>
    `;
  }).join('');
}

const CLIENT_AVATAR_COLORS = ['#F97316', '#3B82F6', '#10B981', '#6366F1', '#EC4899', '#14B8A6'];

let clientsSearchQuery = '';

function clientInitials(company) {
  return company
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0] || '')
    .join('')
    .toUpperCase();
}

function clientAvatarColor(company) {
  let hash = 0;
  for (let i = 0; i < company.length; i += 1) {
    hash = company.charCodeAt(i) + ((hash << 5) - hash);
  }
  return CLIENT_AVATAR_COLORS[Math.abs(hash) % CLIENT_AVATAR_COLORS.length];
}

function clientOrderStats(clientId) {
  const orders = getOrders().filter((order) => order.clientId === clientId);
  return {
    count: orders.length,
    revenue: orders.reduce((sum, order) => sum + (order.total || 0), 0),
    active: orders.filter((order) => !['completed', 'shipped'].includes(order.status)).length,
  };
}

function getFilteredClients() {
  const clients = getClients();
  if (!clientsSearchQuery) return clients;

  const query = clientsSearchQuery.toLowerCase();
  return clients.filter((client) => (
    client.company.toLowerCase().includes(query)
    || client.name.toLowerCase().includes(query)
    || client.email.toLowerCase().includes(query)
    || (client.phone || '').toLowerCase().includes(query)
  ));
}

function renderClientsStats() {
  const el = document.getElementById('clients-stats');
  if (!el) return;

  const clients = getClients();
  const orders = getOrders();
  const totalOrders = orders.length;
  const activeClients = clients.filter((client) => clientOrderStats(client.id).active > 0).length;
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);

  el.innerHTML = `
    <div class="clients-stat clients-stat--total">
      <strong class="clients-stat__val">${clients.length}</strong>
      <span class="clients-stat__label">Total clients</span>
    </div>
    <div class="clients-stat">
      <strong class="clients-stat__val">${activeClients}</strong>
      <span class="clients-stat__label">With active jobs</span>
    </div>
    <div class="clients-stat">
      <strong class="clients-stat__val">${totalOrders}</strong>
      <span class="clients-stat__label">Linked orders</span>
    </div>
    <div class="clients-stat clients-stat--revenue">
      <strong class="clients-stat__val">${formatCartPrice(totalRevenue)}</strong>
      <span class="clients-stat__label">Lifetime value</span>
    </div>
  `;
}

function renderClientsTable() {
  renderClientsStats();

  const el = document.getElementById('admin-clients-table');
  if (!el) return;

  const clients = getFilteredClients();

  if (!getClients().length) {
    el.innerHTML = '<p class="clients-empty">No clients yet. Click <strong>New client</strong> to add your first account.</p>';
    return;
  }

  if (!clients.length) {
    el.innerHTML = '<p class="clients-empty">No clients match your search. Try a different name or company.</p>';
    return;
  }

  el.innerHTML = clients.map((client) => {
    const stats = clientOrderStats(client.id);
    const accent = clientAvatarColor(client.company);
    return `
      <article class="client-card" data-client-id="${client.id}" style="--client-accent:${accent}">
        <header class="client-card__head">
          <span class="client-card__avatar" aria-hidden="true">${clientInitials(client.company)}</span>
          <div class="client-card__identity">
            <h3 class="client-card__company">${client.company}</h3>
            <span class="client-card__name">${client.name}</span>
          </div>
          ${stats.count > 0
            ? `<span class="client-card__orders-badge">${stats.count} order${stats.count === 1 ? '' : 's'}</span>`
            : '<span class="client-card__orders-badge client-card__orders-badge--empty">No orders</span>'}
        </header>
        <div class="client-card__contact">
          <a class="client-card__link" href="mailto:${client.email}">${client.email}</a>
          ${client.phone
            ? `<a class="client-card__link" href="tel:${client.phone.replace(/\D/g, '')}">${client.phone}</a>`
            : '<span class="client-card__link client-card__link--muted">No phone on file</span>'}
        </div>
        <div class="client-card__metrics">
          <div class="client-card__metric">
            <span class="client-card__metric-label">Active jobs</span>
            <strong class="client-card__metric-val">${stats.active}</strong>
          </div>
          <div class="client-card__metric">
            <span class="client-card__metric-label">Booked</span>
            <strong class="client-card__metric-val">${formatCartPrice(stats.revenue)}</strong>
          </div>
          <div class="client-card__metric">
            <span class="client-card__metric-label">Since</span>
            <strong class="client-card__metric-val">${formatDate(client.createdAt)}</strong>
          </div>
        </div>
        <footer class="client-card__foot">
          <a class="client-card__action client-card__action--email" href="mailto:${client.email}">Email client</a>
          <button type="button" class="client-card__delete" data-delete-client="${client.id}" aria-label="Delete ${client.company}">Delete</button>
        </footer>
      </article>
    `;
  }).join('');
}

function renderShippingTable() {
  const el = document.getElementById('admin-shipping-table');
  if (!el) return;
  const shipments = getShipments();

  if (!shipments.length) {
    el.innerHTML = '<p class="admin-empty">No labels created yet. Use rate shop above to create your first label.</p>';
    return;
  }

  el.innerHTML = `
    <table class="admin-table admin-table--actions">
      <thead>
        <tr>
          <th>Order</th>
          <th>Carrier / service</th>
          <th>Tracking</th>
          <th>Rate</th>
          <th>Status</th>
          <th>Ship date</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        ${shipments.map((ship) => `
          <tr data-shipment-id="${ship.id}">
            <td>
              <strong>${ship.orderId}</strong>
              <span class="admin-table__meta">${clientName(ship.clientId)}</span>
            </td>
            <td>${renderShipCarrierCell(ship)}</td>
            <td>${ship.tracking ? `<code class="admin-tracking">${ship.tracking}</code>` : '—'}</td>
            <td>${ship.rate != null ? formatCartPrice(ship.rate) : '—'}</td>
            <td>
              <select class="admin-inline-select" data-ship-status="${ship.id}" aria-label="Shipment status for ${ship.id}">
                ${SHIP_STATUSES.map((status) => `
                  <option value="${status}" ${ship.status === status ? 'selected' : ''}>${labelStatus(status)}</option>
                `).join('')}
              </select>
            </td>
            <td>${formatDate(ship.shipDate)}</td>
            <td>
              <button type="button" class="admin-table__delete" data-delete-shipment="${ship.id}" aria-label="Delete shipment ${ship.id}">Delete</button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

let selectedMessageId = null;
let expandedChannelId = null;

const MESSAGE_CHANNELS = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    provider: 'WhatsApp Business API',
    description: 'Receive and reply to customer messages through WhatsApp Business.',
    webhook: '/api/webhooks/whatsapp',
    docsUrl: 'https://developers.facebook.com/docs/whatsapp',
  },
  {
    id: 'email',
    name: 'Email',
    provider: 'SendGrid / SMTP',
    description: 'Sync inbound support mail and send templated replies from the dashboard.',
    webhook: '/api/webhooks/email',
    docsUrl: 'https://docs.sendgrid.com',
  },
  {
    id: 'sms',
    name: 'SMS',
    provider: 'Twilio Messaging',
    description: 'Send order updates and capture two-way SMS conversations with clients.',
    webhook: '/api/webhooks/sms',
    docsUrl: 'https://www.twilio.com/docs/messaging',
  },
  {
    id: 'internal',
    name: 'Internal Chat',
    provider: 'PRIME Studio Chat',
    description: 'Team-only threads for production notes, proofs, and handoffs.',
    webhook: '/api/webhooks/internal-chat',
    docsUrl: '#',
  },
];

const CHANNEL_ICONS = {
  whatsapp: '<img class="msg-channel__icon-logo" src="/assets/channels/whatsapp.svg" alt="" width="28" height="28" loading="lazy" />',
  email: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  sms: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/><path d="M8 10h8M8 14h5"/></svg>',
  internal: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
};

function formatSyncTime(value) {
  if (!value) return 'Never synced';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Never synced';
  return `Last sync ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
}

function renderChannelCard(channelDef) {
  const state = getChannel(channelDef.id) || { connected: false, lastSync: null, apiKey: '' };
  const isExpanded = expandedChannelId === channelDef.id;
  const statusClass = state.connected ? 'is-connected' : 'is-disconnected';
  const statusLabel = state.connected ? 'Connected' : 'Not connected';

  return `
    <article class="msg-channel msg-channel--${channelDef.id}${isExpanded ? ' is-expanded' : ''}" data-channel-card="${channelDef.id}">
      <div class="msg-channel__main">
        <div class="msg-channel__top">
          <div class="msg-channel__icon" aria-hidden="true">${CHANNEL_ICONS[channelDef.id]}</div>
          <span class="msg-channel__status ${statusClass}">${statusLabel}</span>
        </div>
        <h3 class="msg-channel__name">${channelDef.name}</h3>
        <p class="msg-channel__provider">${channelDef.provider}</p>
        <p class="msg-channel__desc">${channelDef.description}</p>
        <p class="msg-channel__sync">${formatSyncTime(state.lastSync)}</p>
        <div class="msg-channel__actions">
          <button
            type="button"
            class="btn btn-outline btn-thin msg-channel__toggle"
            data-channel-toggle="${channelDef.id}"
          >${state.connected ? 'Disconnect' : 'Connect'}</button>
          <button
            type="button"
            class="btn btn-thin msg-channel__configure"
            data-channel-configure="${channelDef.id}"
            aria-expanded="${isExpanded}"
          >${isExpanded ? 'Close' : 'Configure API'}</button>
        </div>
      </div>
      <div class="msg-channel__api" ${isExpanded ? '' : 'hidden'}>
        <div class="msg-channel__api-grid">
          <label class="msg-channel__field">
            <span class="msg-channel__field-label">Webhook endpoint</span>
            <div class="msg-channel__field-row">
              <input type="text" class="msg-channel__input" value="${channelDef.webhook}" readonly />
              <button type="button" class="btn btn-outline btn-thin" data-copy-value="${channelDef.webhook}">Copy</button>
            </div>
          </label>
          <label class="msg-channel__field">
            <span class="msg-channel__field-label">API key</span>
            <input
              type="password"
              class="msg-channel__input"
              name="apiKey"
              placeholder="Enter API key or token"
              value="${state.apiKey || ''}"
              autocomplete="off"
            />
          </label>
        </div>
        <div class="msg-channel__api-footer">
          <a href="${channelDef.docsUrl}" class="msg-channel__docs" target="_blank" rel="noopener noreferrer">View API documentation</a>
          <button type="button" class="btn btn-thin" data-channel-save="${channelDef.id}">Save configuration</button>
        </div>
      </div>
    </article>
  `;
}

function renderChannels() {
  const gridEl = document.getElementById('admin-channels-grid');
  if (!gridEl) return;
  gridEl.innerHTML = MESSAGE_CHANNELS.map(renderChannelCard).join('');
}

function renderMessagesBadge() {
  const badge = document.getElementById('admin-messages-badge');
  if (!badge) return;
  const count = getUnreadMessageCount();
  if (count > 0) {
    badge.textContent = count;
    badge.hidden = false;
  } else {
    badge.hidden = true;
  }
}

function renderMessagesList() {
  const listEl = document.getElementById('admin-messages-list');
  if (!listEl) return;
  const messages = getMessages();

  if (!messages.length) {
    listEl.innerHTML = '<li class="admin-empty">No messages yet.</li>';
    return;
  }

  listEl.innerHTML = messages.map((msg) => `
    <li>
      <button
        type="button"
        class="admin-messages__item${msg.read ? '' : ' is-unread'}${msg.id === selectedMessageId ? ' is-active' : ''}"
        data-message-id="${msg.id}"
      >
        <span class="admin-messages__item-top">
          <strong class="admin-messages__item-name">${msg.name}</strong>
          <span class="admin-messages__item-date">${formatDate(msg.createdAt)}</span>
        </span>
        <span class="admin-messages__item-preview">${msg.body}</span>
      </button>
    </li>
  `).join('');
}

function renderMessageDetail() {
  const detailEl = document.getElementById('admin-message-detail');
  if (!detailEl) return;

  if (!selectedMessageId) {
    detailEl.innerHTML = '<p class="admin-empty">Select a message to read.</p>';
    return;
  }

  const msg = getMessageById(selectedMessageId);
  if (!msg) {
    detailEl.innerHTML = '<p class="admin-empty">Message not found.</p>';
    return;
  }

  const client = msg.clientId ? getClientById(msg.clientId) : null;

  detailEl.innerHTML = `
    <header class="admin-message-detail__header">
      <div>
        <h2 class="admin-message-detail__subject">${msg.name}${client ? ` · ${client.company}` : ''}</h2>
        <p class="admin-message-detail__meta">
          <a href="mailto:${msg.email}">${msg.email}</a>
          ${msg.phone ? ` · <a href="tel:${msg.phone.replace(/\D/g, '')}">${msg.phone}</a>` : ''}
          · ${formatDate(msg.createdAt)}
        </p>
      </div>
      <div class="admin-message-detail__actions">
        <a href="mailto:${msg.email}" class="btn btn-outline btn-thin">Reply</a>
        <button type="button" class="admin-table__delete" data-delete-message="${msg.id}">Delete</button>
      </div>
    </header>
    <div class="admin-message-detail__body">${msg.body.replace(/\n/g, '<br />')}</div>
  `;
}

function renderMessages() {
  renderChannels();
  renderMessagesBadge();
  renderMessagesList();
  renderMessageDetail();
}

function refreshClientSelects() {
  const clients = getClients();
  const options = clients.map((c) => ({ value: c.id, label: `${c.company} — ${c.name}` }));
  populateSelect(document.getElementById('order-client'), options, { includeBlank: true, blankLabel: 'Select client' });
}

function refreshOrderSelectForShipping() {
  shippingUi?.refreshOrderSelect();
}

function refreshStatusSelects() {
  populateSelect(
    document.getElementById('order-status'),
    ORDER_STATUSES.map((s) => ({ value: s, label: labelStatus(s) })),
  );
}

function renderAll() {
  renderStats();
  renderRecentOrders();
  renderOrdersTable();
  renderClientsTable();
  renderShippingTable();
  renderMessages();
  refreshClientSelects();
  refreshOrderSelectForShipping();
}

function showPanel(panelId) {
  document.querySelectorAll('.admin-panel').forEach((panel) => {
    const active = panel.dataset.panel === panelId;
    panel.classList.toggle('is-active', active);
    panel.hidden = !active;
  });
  document.querySelectorAll('[data-admin-panel]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.adminPanel === panelId);
  });
}

function initClientsBoard() {
  document.getElementById('clients-search')?.addEventListener('input', (event) => {
    clientsSearchQuery = event.target.value.trim();
    renderClientsTable();
  });
}

function initOrdersBoard() {
  document.getElementById('orders-search')?.addEventListener('input', (event) => {
    ordersSearchQuery = event.target.value.trim();
    renderOrdersTable();
  });

  document.getElementById('admin-main')?.addEventListener('click', (event) => {
    const filterBtn = event.target.closest('[data-orders-filter]');
    if (!filterBtn) return;
    ordersFilter = filterBtn.dataset.ordersFilter;
    renderOrdersTable();
  });
}

function initNav() {
  document.querySelector('.admin-layout')?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-admin-panel]');
    if (!btn) return;
    showPanel(btn.dataset.adminPanel);
  });
}

function initForms() {
  refreshStatusSelects();

  document.getElementById('admin-add-order-btn')?.addEventListener('click', () => {
    document.getElementById('admin-order-form')?.removeAttribute('hidden');
    refreshClientSelects();
  });

  document.getElementById('admin-add-client-btn')?.addEventListener('click', () => {
    document.getElementById('admin-client-form')?.removeAttribute('hidden');
  });

  document.querySelectorAll('[data-cancel-form]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const form = document.getElementById(btn.dataset.cancelForm);
      form?.reset();
      form?.setAttribute('hidden', '');
    });
  });

  document.getElementById('admin-order-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    addOrder({
      clientId: form.clientId.value,
      product: form.product.value.trim(),
      quantity: Number(form.quantity.value),
      total: Number(form.total.value),
      dueDate: form.dueDate.value,
      status: form.status.value,
      notes: form.notes.value.trim(),
    });
    form.reset();
    form.setAttribute('hidden', '');
    showToast('Order saved', 'success');
  });

  document.getElementById('admin-client-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    addClient({
      name: form.name.value.trim(),
      company: form.company.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
    });
    form.reset();
    form.setAttribute('hidden', '');
    showToast('Client saved', 'success');
  });
}

function initTableActions() {
  document.getElementById('admin-main')?.addEventListener('change', (event) => {
    const orderSelect = event.target.closest('[data-order-status]');
    if (orderSelect) {
      updateOrder(orderSelect.dataset.orderStatus, { status: orderSelect.value });
      showToast('Order status updated', 'info');
      return;
    }

    const shipSelect = event.target.closest('[data-ship-status]');
    if (shipSelect) {
      updateShipment(shipSelect.dataset.shipStatus, { status: shipSelect.value });
      showToast('Shipment status updated', 'info');
    }
  });

  document.getElementById('admin-main')?.addEventListener('click', (event) => {
    const orderBtn = event.target.closest('[data-delete-order]');
    if (orderBtn && confirm('Delete this order and linked shipments?')) {
      deleteOrder(orderBtn.dataset.deleteOrder);
      showToast('Order deleted', 'info');
      return;
    }

    const clientBtn = event.target.closest('[data-delete-client]');
    if (clientBtn && confirm('Delete this client?')) {
      deleteClient(clientBtn.dataset.deleteClient);
      showToast('Client deleted', 'info');
      return;
    }

    const shipBtn = event.target.closest('[data-delete-shipment]');
    if (shipBtn && confirm('Delete this shipment?')) {
      deleteShipment(shipBtn.dataset.deleteShipment);
      showToast('Shipment deleted', 'info');
      return;
    }

    const messageItem = event.target.closest('[data-message-id]');
    if (messageItem) {
      selectedMessageId = messageItem.dataset.messageId;
      markMessageRead(selectedMessageId);
      renderMessages();
      return;
    }

    const messageBtn = event.target.closest('[data-delete-message]');
    if (messageBtn && confirm('Delete this message?')) {
      deleteMessage(messageBtn.dataset.deleteMessage);
      if (selectedMessageId === messageBtn.dataset.deleteMessage) {
        selectedMessageId = null;
      }
      showToast('Message deleted', 'info');
      return;
    }

    const channelToggle = event.target.closest('[data-channel-toggle]');
    if (channelToggle) {
      const channelId = channelToggle.dataset.channelToggle;
      const channel = getChannel(channelId);
      const nextConnected = !channel?.connected;
      setChannelConnected(channelId, nextConnected);
      showToast(
        nextConnected ? `${MESSAGE_CHANNELS.find((c) => c.id === channelId)?.name} connected` : 'Channel disconnected',
        nextConnected ? 'success' : 'info',
      );
      return;
    }

    const channelConfigure = event.target.closest('[data-channel-configure]');
    if (channelConfigure) {
      const channelId = channelConfigure.dataset.channelConfigure;
      expandedChannelId = expandedChannelId === channelId ? null : channelId;
      renderChannels();
      return;
    }

    const copyBtn = event.target.closest('[data-copy-value]');
    if (copyBtn) {
      navigator.clipboard?.writeText(copyBtn.dataset.copyValue).then(() => {
        showToast('Copied to clipboard', 'success');
      }).catch(() => {
        showToast('Could not copy', 'error');
      });
      return;
    }

    const channelSave = event.target.closest('[data-channel-save]');
    if (channelSave) {
      const channelId = channelSave.dataset.channelSave;
      const card = channelSave.closest('[data-channel-card]');
      const apiKeyInput = card?.querySelector('input[name="apiKey"]');
      updateChannel(channelId, { apiKey: apiKeyInput?.value?.trim() || '' });
      showToast('API configuration saved', 'success');
    }
  });
}

initNav();
initForms();
initOrdersBoard();
initClientsBoard();
initTableActions();

let shippingUi;
setShippingRefreshCallback(() => renderAll());
shippingUi = initShippingUI({
  getOrders,
  getClientById,
  addShipment,
  updateOrder,
  onShipmentCreated: ({ type, message }) => {
    if (message) showToast(message, type === 'error' ? 'error' : 'success');
    renderAll();
  },
});

subscribeAdmin(renderAll);
renderAll();
