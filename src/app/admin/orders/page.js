'use client';

import { useMemo, useState } from 'react';
import { Eye, Search, X } from 'lucide-react';
import { ORDER_STATUSES } from '../../../data/config';
import { useStore } from '../../../context/StoreContext';
import { formatDate, formatPrice } from '../../../lib/format';
import { filterOrders, getOrderStatusLabel } from '../../../services/orderService';

export default function AdminOrdersPage() {
  const { orders, settings, changeOrderStatus, hydrated } = useStore();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () => filterOrders(orders, { status, query, dateFrom, dateTo }),
    [orders, status, query, dateFrom, dateTo]
  );

  const activeOrder = selected ? orders.find((order) => order.id === selected.id) || selected : null;

  if (!hydrated) return <div>جارٍ تحميل الطلبات...</div>;

  return (
    <>
      <div className="admin-toolbar">
        <div className="shop-search">
          <Search size={16} />
          <input className="input" placeholder="ابحث برقم الطلب أو الاسم أو الهاتف..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="البحث في الطلبات" />
        </div>
        <select className="select" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="تصفية حسب الحالة">
          <option value="all">كل الحالات</option>
          {ORDER_STATUSES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
        <label style={{ fontSize: 'var(--text-xs)', color: 'var(--color-muted)' }}>من:
          <input type="date" className="input" style={{ width: 'auto', marginInlineStart: '0.4rem' }} value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
        </label>
        <label style={{ fontSize: 'var(--text-xs)', color: 'var(--color-muted)' }}>إلى:
          <input type="date" className="input" style={{ width: 'auto', marginInlineStart: '0.4rem' }} value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
        </label>
        {(query || status !== 'all' || dateFrom || dateTo) && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setQuery(''); setStatus('all'); setDateFrom(''); setDateTo(''); }}>
            إعادة ضبط
          </button>
        )}
      </div>

      <div className="panel">
        <div className="section-head" style={{ marginBottom: '1rem' }}>
          <h2 className="panel-title" style={{ marginBottom: 0 }}>الطلبات ({filtered.length})</h2>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-muted)' }}>جميع التحديثات تجريبية ومحفوظة محلياً</span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>رقم الطلب</th>
                <th>العميل</th>
                <th>الهاتف</th>
                <th>التاريخ</th>
                <th>الإجمالي</th>
                <th>الدفع</th>
                <th>الحالة</th>
                <th>تفاصيل</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => {
                const currentStatus = ORDER_STATUSES.find((item) => item.id === order.status);
                return (
                  <tr key={order.id}>
                    <td><strong dir="ltr">{order.id}</strong>{order.isDemo && <div style={{ fontSize: '0.68rem', color: 'var(--color-primary)' }}>طلب تجريبي جديد</div>}</td>
                    <td>{order.customerName}</td>
                    <td dir="ltr" style={{ textAlign: 'right' }}>{order.phone}</td>
                    <td>{formatDate(order.date)}</td>
                    <td><strong>{formatPrice(order.total, settings.currencySymbol)}</strong></td>
                    <td>الدفع عند الاستلام</td>
                    <td>
                      <select
                        className="status-select"
                        value={order.status}
                        onChange={(e) => changeOrderStatus(order.id, e.target.value)}
                        aria-label={`تحديث حالة الطلب ${order.id}`}
                      >
                        {ORDER_STATUSES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                      </select>
                      <div style={{ marginTop: '0.3rem' }}>
                        <span className={`badge badge-${currentStatus?.tone || 'muted'}`}>{getOrderStatusLabel(order.status)}</span>
                      </div>
                    </td>
                    <td>
                      <button type="button" className="icon-btn" onClick={() => setSelected(order)} aria-label={`عرض تفاصيل ${order.id}`} title="عرض التفاصيل">
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-muted)' }}>لا توجد طلبات مطابقة للفلاتر الحالية.</p>}
        </div>
      </div>

      {activeOrder && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={`تفاصيل الطلب ${activeOrder.id}`}>
            <div className="modal-head">
              <div>
                <h3>تفاصيل الطلب <span dir="ltr">{activeOrder.id}</span></h3>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-muted)' }}>{formatDate(activeOrder.date)}</span>
              </div>
              <button type="button" className="icon-btn" onClick={() => setSelected(null)} aria-label="إغلاق"><X size={20} /></button>
            </div>

            <h4 style={{ color: 'var(--color-forest)', marginBottom: '0.75rem' }}>بيانات العميل</h4>
            <div className="detail-grid-2">
              <div className="detail-kv"><span>الاسم الكامل</span><strong>{activeOrder.customerName}</strong></div>
              <div className="detail-kv"><span>رقم الهاتف</span><strong dir="ltr" style={{ textAlign: 'right' }}>{activeOrder.phone}</strong></div>
              <div className="detail-kv"><span>المدينة</span><strong>{activeOrder.city}</strong></div>
              <div className="detail-kv"><span>طريقة الدفع</span><strong>الدفع عند الاستلام</strong></div>
              <div className="detail-kv" style={{ gridColumn: '1 / -1' }}><span>العنوان</span><strong>{activeOrder.address}</strong></div>
              {activeOrder.notes && <div className="detail-kv" style={{ gridColumn: '1 / -1' }}><span>ملاحظات</span><strong>{activeOrder.notes}</strong></div>}
            </div>

            <h4 style={{ color: 'var(--color-forest)', marginBottom: '0.75rem' }}>المنتجات</h4>
            <div className="table-wrap" style={{ marginBottom: '1rem' }}>
              <table className="data-table" style={{ minWidth: 'auto' }}>
                <thead><tr><th>المنتج</th><th>الكمية</th><th>السعر</th><th>المجموع</th></tr></thead>
                <tbody>
                  {activeOrder.items.map((item) => (
                    <tr key={item.productId}>
                      <td>{item.name}</td>
                      <td>× {item.quantity}</td>
                      <td>{formatPrice(item.price, settings.currencySymbol)}</td>
                      <td><strong>{formatPrice(item.price * item.quantity, settings.currencySymbol)}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="summary-row"><span>المجموع الفرعي</span><strong>{formatPrice(activeOrder.subtotal, settings.currencySymbol)}</strong></div>
            <div className="summary-row"><span>رسوم التوصيل</span><strong>{formatPrice(activeOrder.deliveryFee, settings.currencySymbol)}</strong></div>
            <div className="summary-row total"><span>الإجمالي</span><span>{formatPrice(activeOrder.total, settings.currencySymbol)}</span></div>

            <div className="field" style={{ marginTop: '1.25rem' }}>
              <label htmlFor="modal-status">تحديث حالة الطلب</label>
              <select
                id="modal-status"
                className="select"
                value={activeOrder.status}
                onChange={(e) => {
                  changeOrderStatus(activeOrder.id, e.target.value);
                  setSelected({ ...activeOrder, status: e.target.value });
                }}
              >
                {ORDER_STATUSES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn btn-primary" onClick={() => setSelected(null)}>إغلاق</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
