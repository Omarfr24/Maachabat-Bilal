'use client';

import { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { formatPrice } from '../../../lib/format';
import ProductFormModal from '../../../components/admin/ProductFormModal';

export default function AdminProductsPage() {
  const { products, categories, settings, removeProduct, setProductAvailability, hydrated } = useStore();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [editing, setEditing] = useState(undefined);
  const [deleting, setDeleting] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => {
      if (category !== 'all' && product.categoryId !== category) return false;
      if (status === 'published' && !product.published) return false;
      if (status === 'draft' && product.published) return false;
      if (status === 'available' && (!product.available || product.stock <= 0)) return false;
      if (q && !`${product.name} ${product.shortDescription || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, query, category, status]);

  if (!hydrated) return <div>جارٍ تحميل المنتجات...</div>;

  return (
    <>
      <div className="admin-toolbar">
        <div className="shop-search">
          <Search size={16} />
          <input className="input" placeholder="ابحث باسم المنتج..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="البحث في المنتجات" />
        </div>
        <select className="select" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="تصفية حسب التصنيف">
          <option value="all">كل التصنيفات</option>
          {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <select className="select" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="تصفية حسب الحالة">
          <option value="all">كل الحالات</option>
          <option value="published">منشور</option>
          <option value="draft">مسودة</option>
          <option value="available">متوفر</option>
        </select>
        <button type="button" className="btn btn-primary" style={{ marginInlineStart: 'auto' }} onClick={() => setEditing(null)}>
          <Plus size={17} /> إضافة منتج
        </button>
      </div>

      <div className="panel">
        <div className="section-head" style={{ marginBottom: '1rem' }}>
          <h2 className="panel-title" style={{ marginBottom: 0 }}>قائمة المنتجات ({filtered.length})</h2>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-muted)' }}>التعديلات محفوظة محلياً في المتصفح</span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>المنتج</th>
                <th>التصنيف</th>
                <th>السعر</th>
                <th>المخزون</th>
                <th>الحالة</th>
                <th>إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => {
                const cat = categories.find((item) => item.id === product.categoryId);
                return (
                  <tr key={product.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img className="admin-product-thumb" src={product.images?.[0] || '/images/herbs-table.jpg'} alt="" />
                        <div>
                          <strong style={{ color: 'var(--color-forest)' }}>{product.name}</strong>
                          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-muted)' }}>
                            {product.weight || '—'} {product.featured ? '· مميز' : ''}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>{cat?.shortName || cat?.name || '—'}</td>
                    <td><strong>{formatPrice(product.price, settings.currencySymbol)}</strong></td>
                    <td>{product.stock}</td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                        <span className={`badge ${product.published ? 'badge-success' : 'badge-muted'}`}>
                          {product.published ? 'منشور' : 'مسودة'}
                        </span>
                        <button
                          type="button"
                          className={`badge ${product.available && product.stock > 0 ? 'badge-info' : 'badge-danger'}`}
                          style={{ border: 'none' }}
                          onClick={() => setProductAvailability(product.id, !product.available)}
                          title="تغيير التوفر"
                        >
                          {product.available && product.stock > 0 ? 'متوفر' : 'غير متوفر'}
                        </button>
                      </div>
                    </td>
                    <td>
                      <div className="action-group">
                        <button type="button" className="icon-btn" onClick={() => setEditing(product)} aria-label={`تعديل ${product.name}`} title="تعديل">
                          <Pencil size={16} />
                        </button>
                        <button type="button" className="icon-btn" style={{ color: 'var(--color-danger)' }} onClick={() => setDeleting(product)} aria-label={`حذف ${product.name}`} title="حذف">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-muted)' }}>لا توجد منتجات مطابقة للفلاتر الحالية.</p>}
        </div>
      </div>

      {editing !== undefined && <ProductFormModal product={editing} onClose={() => setEditing(undefined)} />}

      {deleting && (
        <div className="modal-overlay" onClick={() => setDeleting(null)}>
          <div className="modal modal-sm" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
            <div className="modal-head"><h3>تأكيد الحذف</h3></div>
            <p style={{ fontSize: 'var(--text-sm)', color: '#5C6157' }}>
              هل تريد حذف «{deleting.name}» من الكتالوج التجريبي؟ يمكن إعادته بتحديث الصفحة لاستعادة البيانات الأصلية.
            </p>
            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setDeleting(null)}>إلغاء</button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => {
                  removeProduct(deleting.id);
                  setDeleting(null);
                }}
              >
                حذف المنتج
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
