'use client';

import Link from 'next/link';
import { ArrowLeft, CheckCircle2, ClipboardList, Package, ShoppingCart, TrendingUp } from 'lucide-react';
import { ORDER_STATUSES } from '../../data/config';
import { useStore } from '../../context/StoreContext';
import { formatDate, formatPrice } from '../../lib/format';
import {
  getOrderStats, getPopularProducts, getSalesSeries, getStatusDistribution, getOrderStatusLabel,
} from '../../services/orderService';

const TONE_COLORS = {
  info: '#526B42',
  warning: '#B5833A',
  purple: '#7A6386',
  blue: '#4A6F8A',
  success: '#3E7B52',
  danger: '#B4483E',
};

export default function AdminDashboardPage() {
  const { orders, products, settings, hydrated } = useStore();
  const stats = getOrderStats(orders);
  const series = getSalesSeries(orders);
  const popular = getPopularProducts(orders);
  const distribution = getStatusDistribution(orders);
  const maxSale = Math.max(100, ...series.map((item) => item.total));
  const maxDist = Math.max(1, ...distribution.map((item) => item.count));

  const statCards = [
    { label: 'إجمالي الطلبات', value: stats.totalOrders, icon: ShoppingCart, foot: 'طلبات تجريبية' },
    { label: 'الطلبات الجديدة', value: stats.newOrders, icon: ClipboardList, foot: 'جديد + قيد التأكيد' },
    { label: 'قيد المعالجة', value: stats.processingOrders, icon: Package, foot: 'قيد التجهيز + تم الشحن' },
    { label: 'الطلبات المكتملة', value: stats.completedOrders, icon: CheckCircle2, foot: 'حالة مكتمل' },
    { label: 'إجمالي المبيعات', value: formatPrice(stats.totalSales, settings.currencySymbol), icon: TrendingUp, foot: 'بيانات توضيحية' },
  ];

  if (!hydrated) return <div>جارٍ تحميل لوحة التحكم...</div>;

  return (
    <>
      <div className="stats-grid">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.label} className="stat-card">
              <div className="stat-head">
                <span className="stat-label">{card.label}</span>
                <span className="stat-icon"><Icon size={17} /></span>
              </div>
              <strong className="stat-value">{card.value}</strong>
              <span className="stat-foot">{card.foot}</span>
            </article>
          );
        })}
      </div>

      <div className="admin-panels-2">
        <div className="panel">
          <div className="section-head" style={{ marginBottom: '0.5rem' }}>
            <div>
              <h2 className="panel-title" style={{ marginBottom: 0 }}>نظرة عامة على المبيعات</h2>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-muted)' }}>آخر 7 أيام · بيانات تجريبية بالدرهم المغربي</p>
            </div>
          </div>
          <div className="chart" role="img" aria-label="رسم بياني توضيحي للمبيعات خلال آخر سبعة أيام">
            {series.map((point) => (
              <div key={point.date} className="chart-col" title={`${point.label}: ${formatPrice(point.total, settings.currencySymbol)}`}>
                <span className="chart-value">{point.total > 0 ? Math.round(point.total) : ''}</span>
                <div className="chart-bar-wrap">
                  <div className="chart-bar" style={{ height: `${Math.max(4, (point.total / maxSale) * 100)}%` }} />
                </div>
                <span className="chart-label">{point.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <h2 className="panel-title">توزيع حالات الطلبات</h2>
          <div className="dist-list">
            {distribution.map((item) => (
              <div key={item.id} className="dist-row">
                <span className="dist-label">{item.label}</span>
                <div className="dist-track">
                  <div className="dist-fill" style={{ width: `${(item.count / maxDist) * 100}%`, backgroundColor: TONE_COLORS[item.tone] || '#526B42' }} />
                </div>
                <span className="dist-count">{item.count}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-muted)', marginTop: '1.25rem' }}>
            إجمالي المنتجات في الكتالوج: {products.filter((p) => p.published !== false).length} منتج
          </p>
        </div>
      </div>

      <div className="panel">
        <div className="section-head" style={{ marginBottom: '1rem' }}>
          <h2 className="panel-title" style={{ marginBottom: 0 }}>أحدث الطلبات</h2>
          <Link href="/admin/orders" className="text-link">كل الطلبات <ArrowLeft size={15} /></Link>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>رقم الطلب</th>
                <th>العميل</th>
                <th>المدينة</th>
                <th>التاريخ</th>
                <th>الإجمالي</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 6).map((order) => {
                const status = ORDER_STATUSES.find((item) => item.id === order.status);
                return (
                  <tr key={order.id}>
                    <td><strong dir="ltr">{order.id}</strong></td>
                    <td>{order.customerName}</td>
                    <td>{order.city}</td>
                    <td>{formatDate(order.date)}</td>
                    <td><strong>{formatPrice(order.total, settings.currencySymbol)}</strong></td>
                    <td><span className={`badge badge-${status?.tone || 'muted'}`}>{getOrderStatusLabel(order.status)}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <h2 className="panel-title">المنتجات الأكثر طلباً</h2>
        <div className="popular-list" style={{ maxWidth: 620 }}>
          {popular.map((item, index) => (
            <div key={item.productId} className="popular-row">
              <span className="popular-rank">{index + 1}</span>
              <span className="popular-name">{item.name}</span>
              <span className="popular-qty">{item.quantity} قطعة · {formatPrice(item.revenue, settings.currencySymbol)}</span>
            </div>
          ))}
          {popular.length === 0 && <p style={{ color: 'var(--color-muted)', fontSize: 'var(--text-sm)' }}>لا توجد بيانات مبيعات بعد.</p>}
        </div>
      </div>
    </>
  );
}
