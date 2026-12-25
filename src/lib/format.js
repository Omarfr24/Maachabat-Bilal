export function formatPrice(amount, symbol = 'د.م.') {
  const value = Number(amount) || 0;
  return `${new Intl.NumberFormat('fr-MA', { maximumFractionDigits: 0 }).format(value)} ${symbol}`;
}

export function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat('ar-MA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function cn(...parts) {
  return parts.filter(Boolean).join(' ');
}

export function slugify(text, fallback = 'product') {
  const base = String(text || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF\s-]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 60);
  return base || `${fallback}-${Date.now()}`;
}
