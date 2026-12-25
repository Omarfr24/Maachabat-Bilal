'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { MOCK_CUSTOMERS } from '../../../data/customers';
import { useStore } from '../../../context/StoreContext';
import { formatDate, formatPrice } from '../../../lib/format';

export default function AdminCustomersPage() {
  const { orders, settings, hydrated } = useStore();
  const [query, setQuery] = useState('');

  const customers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOCK_CUSTOMERS.filter((item) =>
      !q || `${item.name} ${item.phone} ${item.city}`.toLowerCase().includes(q)
    );
  }, [query]);

  if (!hydrated) return <div>جارٍ تحميل العملاء...</div>;

  return (
    <>
      <div className="demo-pill" style={{ alignSelf: 'flex-start' }}>
        بيانات عملاء توضيحية فقط · لا توجد حسابات فعلية
      </div>
      <div className="admin-toolbar">
        <div className="shop-search">
          <Search size={16} />
          <input className="input" placeholder="ابحث بالاسم أو المدينة..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="البحث في العملاء" />
        </div>
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)', marginInlineStart: 'auto' }}>
          إجمالي الطلبات المسجلة: {orders.length}
        </span>
      </div>

      <div className="panel">
        <h2 className="panel-title">العملاء ({customers.length})</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>الاسم</th><th>الهاتف</th><th>المدينة</th><th>عدد الطلبات</th><th>إجمالي الإنفاق التوضيحي</th><th>تاريخ أول طلب</th></tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td><strong>{customer.name}</strong></td>
                  <td dir="ltr" style={{ textAlign: 'right' }}>{customer.phone}</td>
                  <td>{customer.city}</td>
                  <td>{customer.orders}</td>
                  <td>{formatPrice(customer.totalSpent, settings.currencySymbol)}</td>
                  <td>{formatDate(customer.joined)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {customers.length === 0 && <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-muted)' }}>لا توجد نتائج مطابقة.</p>}
        </div>
      </div>
    </>
  );
}
