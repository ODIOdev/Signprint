const STORAGE_KEY = 'primeAdminData';

const ORDER_STATUSES = ['pending', 'in-production', 'ready', 'shipped', 'completed'];
const SHIP_STATUSES = ['pending', 'label-created', 'in-transit', 'delivered'];

function createId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function seedData() {
  const clients = [
    {
      id: 'cli-001',
      name: 'Maria Lopez',
      company: 'Fat Taco',
      email: 'maria@fattaco.com',
      phone: '(718) 555-0142',
      createdAt: '2026-06-12',
    },
    {
      id: 'cli-002',
      name: 'James Chen',
      company: 'Neon Ice Cream',
      email: 'james@neonicecream.nyc',
      phone: '(347) 555-0198',
      createdAt: '2026-06-18',
    },
    {
      id: 'cli-003',
      name: 'Sarah Williams',
      company: 'Garage Auto Repair',
      email: 'sarah@garageauto.com',
      phone: '(929) 555-0111',
      createdAt: '2026-06-22',
    },
  ];

  const orders = [
    {
      id: 'ord-1042',
      clientId: 'cli-001',
      product: 'Custom Marquee Sign',
      quantity: 1,
      total: 2450,
      status: 'in-production',
      notes: 'Channel letters, warm white LEDs',
      createdAt: '2026-06-28',
      dueDate: '2026-07-10',
    },
    {
      id: 'ord-1043',
      clientId: 'cli-002',
      product: 'Business Cards',
      quantity: 500,
      total: 89,
      status: 'ready',
      notes: '16pt matte, double-sided',
      createdAt: '2026-06-30',
      dueDate: '2026-07-05',
    },
    {
      id: 'ord-1044',
      clientId: 'cli-003',
      product: 'Vehicle Wrap — Partial',
      quantity: 1,
      total: 1800,
      status: 'pending',
      notes: 'White van, logo on both sides',
      createdAt: '2026-07-01',
      dueDate: '2026-07-15',
    },
    {
      id: 'ord-1045',
      clientId: 'cli-001',
      product: 'Flyers',
      quantity: 1000,
      total: 165,
      status: 'shipped',
      notes: '8.5×11, full color both sides',
      createdAt: '2026-06-20',
      dueDate: '2026-06-27',
    },
  ];

  const shipments = [
    {
      id: 'shp-301',
      orderId: 'ord-1045',
      clientId: 'cli-001',
      carrier: 'UPS',
      service: 'Ground',
      rate: 14.2,
      tracking: '1Z999AA10123456784',
      status: 'in-transit',
      shipDate: '2026-06-26',
      address: '84-02 Roosevelt Ave, Jackson Heights, NY 11372',
    },
    {
      id: 'shp-302',
      orderId: 'ord-1043',
      clientId: 'cli-002',
      carrier: 'Local Pickup',
      service: 'Will Call',
      rate: 0,
      tracking: '',
      status: 'pending',
      shipDate: '',
      address: '142 Steinway St, Astoria, NY 11105',
    },
  ];

  const messages = [
    {
      id: 'msg-001',
      clientId: 'cli-001',
      name: 'Maria Lopez',
      email: 'maria@fattaco.com',
      phone: '(718) 555-0142',
      body: 'Hi — can you confirm the install date for our marquee sign? We need it up before the July 15 opening.',
      read: false,
      createdAt: '2026-07-02',
    },
    {
      id: 'msg-002',
      clientId: 'cli-002',
      name: 'James Chen',
      email: 'james@neonicecream.nyc',
      phone: '(347) 555-0198',
      body: 'Business cards look great in the proof. Please proceed with the full run of 500. Can we pick up Friday?',
      read: false,
      createdAt: '2026-07-01',
    },
    {
      id: 'msg-003',
      clientId: 'cli-003',
      name: 'Sarah Williams',
      email: 'sarah@garageauto.com',
      phone: '',
      body: 'Looking for a quote on a partial wrap for our white Ford Transit. Logo files attached on last email.',
      read: true,
      createdAt: '2026-06-29',
    },
    {
      id: 'msg-004',
      clientId: null,
      name: 'Alex Rivera',
      email: 'alex@brooklynprint.co',
      phone: '(646) 555-0188',
      body: 'Do you offer same-day flyer printing for 200 copies? Need 8.5×11 full color by tomorrow noon.',
      read: true,
      createdAt: '2026-06-27',
    },
  ];

  const channels = {
    whatsapp: { connected: false, lastSync: null, apiKey: '' },
    email: { connected: true, lastSync: '2026-07-02T09:00:00', apiKey: '' },
    sms: { connected: false, lastSync: null, apiKey: '' },
    internal: { connected: true, lastSync: '2026-07-03T14:30:00', apiKey: '' },
  };

  return { clients, orders, shipments, messages, channels };
}

function seedMessages() {
  return seedData().messages;
}

function seedChannels() {
  return seedData().channels;
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      let migrated = false;
      if (!Array.isArray(parsed.messages)) {
        parsed.messages = seedMessages();
        migrated = true;
      }
      if (!parsed.channels) {
        parsed.channels = seedChannels();
        migrated = true;
      }
      if (migrated) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      }
      return parsed;
    }
  } catch {
    /* use seed */
  }
  const data = seedData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  return data;
}

let data = loadData();
const listeners = new Set();

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  listeners.forEach((fn) => fn(data));
}

export function subscribeAdmin(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getAdminData() {
  return structuredClone(data);
}

export function getClients() {
  return [...data.clients];
}

export function getClientById(id) {
  return data.clients.find((c) => c.id === id) || null;
}

export function addClient(client) {
  const entry = {
    id: createId('cli'),
    createdAt: new Date().toISOString().slice(0, 10),
    ...client,
  };
  data.clients.unshift(entry);
  persist();
  return entry;
}

export function updateClient(id, updates) {
  const index = data.clients.findIndex((c) => c.id === id);
  if (index === -1) return null;
  data.clients[index] = { ...data.clients[index], ...updates };
  persist();
  return data.clients[index];
}

export function deleteClient(id) {
  data.clients = data.clients.filter((c) => c.id !== id);
  persist();
}

export function getOrders() {
  return [...data.orders];
}

export function addOrder(order) {
  const entry = {
    id: createId('ord'),
    status: 'pending',
    createdAt: new Date().toISOString().slice(0, 10),
    ...order,
  };
  data.orders.unshift(entry);
  persist();
  return entry;
}

export function updateOrder(id, updates) {
  const index = data.orders.findIndex((o) => o.id === id);
  if (index === -1) return null;
  data.orders[index] = { ...data.orders[index], ...updates };
  persist();
  return data.orders[index];
}

export function deleteOrder(id) {
  data.orders = data.orders.filter((o) => o.id !== id);
  data.shipments = data.shipments.filter((s) => s.orderId !== id);
  persist();
}

export function getShipments() {
  return [...data.shipments];
}

export function addShipment(shipment) {
  const entry = {
    id: createId('shp'),
    status: 'pending',
    shipDate: '',
    tracking: '',
    ...shipment,
  };
  data.shipments.unshift(entry);
  if (entry.orderId) {
    const order = data.orders.find((o) => o.id === entry.orderId);
    if (order && order.status === 'ready') {
      order.status = 'shipped';
    }
  }
  persist();
  return entry;
}

export function updateShipment(id, updates) {
  const index = data.shipments.findIndex((s) => s.id === id);
  if (index === -1) return null;
  data.shipments[index] = { ...data.shipments[index], ...updates };
  persist();
  return data.shipments[index];
}

export function deleteShipment(id) {
  data.shipments = data.shipments.filter((s) => s.id !== id);
  persist();
}

export function getMessages() {
  return [...(data.messages || [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getMessageById(id) {
  return (data.messages || []).find((m) => m.id === id) || null;
}

export function getUnreadMessageCount() {
  return (data.messages || []).filter((m) => !m.read).length;
}

export function markMessageRead(id) {
  const message = getMessageById(id);
  if (!message || message.read) return message;
  message.read = true;
  persist();
  return message;
}

export function deleteMessage(id) {
  data.messages = (data.messages || []).filter((m) => m.id !== id);
  persist();
}

export function addMessage(message) {
  const entry = {
    id: createId('msg'),
    read: false,
    createdAt: new Date().toISOString().slice(0, 10),
    clientId: null,
    phone: '',
    ...message,
  };
  if (!data.messages) data.messages = [];
  data.messages.unshift(entry);
  persist();
  return entry;
}

export function getOrderCountByClient(clientId) {
  return data.orders.filter((o) => o.clientId === clientId).length;
}

export function getChannels() {
  return { ...data.channels };
}

export function getChannel(id) {
  return data.channels[id] ? { ...data.channels[id] } : null;
}

export function setChannelConnected(id, connected) {
  if (!data.channels[id]) return null;
  data.channels[id] = {
    ...data.channels[id],
    connected,
    lastSync: connected ? new Date().toISOString() : null,
  };
  persist();
  return data.channels[id];
}

export function updateChannel(id, updates) {
  if (!data.channels[id]) return null;
  data.channels[id] = { ...data.channels[id], ...updates };
  persist();
  return data.channels[id];
}

export function getDashboardStats() {
  const orders = data.orders;
  const shipments = data.shipments;
  const revenue = orders
    .filter((o) => o.status !== 'pending')
    .reduce((sum, o) => sum + (o.total || 0), 0);

  return {
    openOrders: orders.filter((o) => !['completed', 'shipped'].includes(o.status)).length,
    clients: data.clients.length,
    inTransit: shipments.filter((s) => s.status === 'in-transit').length,
    unreadMessages: getUnreadMessageCount(),
    revenue,
    totalOrders: orders.length,
    activeShipments: shipments.filter((s) => s.status !== 'delivered').length,
  };
}

export function getDashboardBreakdown() {
  const orderByStatus = Object.fromEntries(ORDER_STATUSES.map((s) => [s, 0]));
  data.orders.forEach((o) => {
    orderByStatus[o.status] = (orderByStatus[o.status] || 0) + 1;
  });

  const shipByStatus = Object.fromEntries(SHIP_STATUSES.map((s) => [s, 0]));
  data.shipments.forEach((s) => {
    shipByStatus[s.status] = (shipByStatus[s.status] || 0) + 1;
  });

  const now = new Date();
  const dueSoon = data.orders.filter((o) => {
    if (!o.dueDate || ['completed', 'shipped'].includes(o.status)) return false;
    const due = new Date(`${o.dueDate}T12:00:00`);
    const diff = (due - now) / 86400000;
    return diff >= 0 && diff <= 7;
  }).length;

  const revenueByStatus = ORDER_STATUSES.map((status) => ({
    status,
    value: data.orders
      .filter((o) => o.status === status)
      .reduce((sum, o) => sum + (o.total || 0), 0),
  }));

  return { orderByStatus, shipByStatus, dueSoon, revenueByStatus };
}

export { ORDER_STATUSES, SHIP_STATUSES };
