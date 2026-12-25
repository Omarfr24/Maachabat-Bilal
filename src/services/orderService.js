import { ORDER_STATUSES } from '../data/config';

export function generateDemoOrderNumber(orders) {
  const numbers = orders
    .map((order) => Number(String(order.id).replace(/\D/g, '')))
    .filter((n) => !Number.isNaN(n));
  const next = Math.max(1000, ...numbers) + 1;
  return `ORD-${next}`;
}

export function createDemoOrder({ cart, customer, deliveryFee, paymentMethodId, orders }) {
  const items = cart.map((item) => ({
    productId: item.productId,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
  }));
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const fee = Number(deliveryFee) || 0;
  return {
    id: generateDemoOrderNumber(orders),
    customerName: customer.fullName.trim(),
    phone: customer.phone.trim(),
    city: customer.city.trim(),
    address: customer.address.trim(),
    notes: (customer.notes || '').trim(),
    items,
    subtotal,
    deliveryFee: fee,
    total: subtotal + fee,
    paymentMethodId,
    status: 'new',
    date: new Date().toISOString().slice(0, 10),
    isDemo: true,
  };
}

export function updateOrderStatus(orders, orderId, status) {
  return orders.map((order) => (order.id === orderId ? { ...order, status } : order));
}

export function filterOrders(
  orders,
  { status = 'all', query = '', dateFrom = '', dateTo = '' } = {}
) {
  return orders.filter((order) => {
    if (status !== 'all' && order.status !== status) return false;
    if (dateFrom && order.date < dateFrom) return false;
    if (dateTo && order.date > dateTo) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return [order.id, order.customerName, order.phone, order.city]
        .join(' ')
        .toLowerCase()
        .includes(q);
    }
    return true;
  });
}

export function getOrderStatusLabel(statusId) {
  return ORDER_STATUSES.find((status) => status.id === statusId)?.label || statusId;
}

export function getOrderStats(orders) {
  const totalOrders = orders.length;
  const newOrders = orders.filter((o) => o.status === 'new' || o.status === 'confirming').length;
  const processingOrders = orders.filter((o) => o.status === 'preparing' || o.status === 'shipped').length;
  const completedOrders = orders.filter((o) => o.status === 'completed').length;
  const totalSales = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, order) => sum + Number(order.total || 0), 0);
  return { totalOrders, newOrders, processingOrders, completedOrders, totalSales };
}

export function getSalesSeries(orders) {
  const days = [];
  const today = new Date();
  for (let i = 6; i >= 0; i -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const key = date.toISOString().slice(0, 10);
    const total = orders
      .filter((order) => order.date === key && order.status !== 'cancelled')
      .reduce((sum, order) => sum + Number(order.total || 0), 0);
    days.push({
      date: key,
      label: new Intl.DateTimeFormat('ar-MA', { day: 'numeric', month: 'short' }).format(date),
      total,
    });
  }
  return days;
}

export function getStatusDistribution(orders) {
  return ORDER_STATUSES.map((status) => ({
    ...status,
    count: orders.filter((order) => order.status === status.id).length,
  }));
}

export function getPopularProducts(orders) {
  const map = new Map();
  orders.forEach((order) => {
    if (order.status === 'cancelled') return;
    order.items.forEach((item) => {
      const entry = map.get(item.productId) || {
        productId: item.productId,
        name: item.name,
        quantity: 0,
        revenue: 0,
      };
      entry.quantity += Number(item.quantity || 0);
      entry.revenue += Number(item.price) * Number(item.quantity || 0);
      map.set(item.productId, entry);
    });
  });
  return [...map.values()].sort((a, b) => b.quantity - a.quantity).slice(0, 5);
}
