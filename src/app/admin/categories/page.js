'use client';

import { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';

const IMAGE_CHOICES = [
  '/images/cat-foods.jpg', '/images/cat-blends.jpg', '/images/cat-dried.jpg',
  '/images/cat-supplements.jpg', '/images/herbs-table.jpg', '/images/promo-spices.jpg',
];

const EMPTY = { name: '', shortName: '', description: '', image: '/images/herbs-table.jpg' };

export default function AdminCategoriesPage() {
  const { categories, products, saveCategory, removeCategory, hydrated } = useStore();
  const [editing, setEditing] = useState(undefined);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');

  if (!hydrated) return <div>جارٍ تحميل التصنيفات...</div>;

  function openModal(category) {
    setEditing(category);
    setForm(category ? { ...category } : EMPTY);
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name?.trim()) {
      setError('يرجى إدخال اسم التصنيف.');
      return;
    }
    saveCategory({ ...form, name: form.name.trim(), shortName: form.shortName?.trim() || form.name.trim() });
    setEditing(undefined);
  }

  return (
    <>
      <div className="admin-toolbar">
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
          إدارة تصنيفات المتجر وتحديث أسمائها وصورها التجريبية.
        </p>
        <button type="button" className="btn btn-primary" style={{ marginInlineStart: 'auto' }} onClick={() => openModal(null)}>
          <Plus size={17} /> إضافة تصنيف
        </button>
      </div>

      <div className="panel">
        <h2 className="panel-title">التصنيفات ({categories.length})</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>الصورة</th><th>الاسم</th><th>الوصف</th><th>المنتجات</th><th>إجراءات</th></tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category.id}>
                  <td><img className="admin-product-thumb" src={category.image} alt="" /></td>
                  <td><strong>{category.name}</strong></td>
                  <td style={{ maxWidth: 360, color: 'var(--color-muted)' }}>{category.description}</td>
                  <td>{products.filter((p) => p.categoryId === category.id).length}</td>
                  <td>
                    <div className="action-group">
                      <button type="button" className="icon-btn" onClick={() => openModal(category)} aria-label={`تعديل ${category.name}`}><Pencil size={16} /></button>
                      <button type="button" className="icon-btn" style={{ color: 'var(--color-danger)' }} onClick={() => removeCategory(category.id)} aria-label={`حذف ${category.name}`}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing !== undefined && (
        <div className="modal-overlay" onClick={() => setEditing(undefined)}>
          <div className="modal modal-sm" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="modal-head">
              <h3>{editing ? 'تعديل التصنيف' : 'إضافة تصنيف'}</h3>
              <button type="button" className="icon-btn" onClick={() => setEditing(undefined)} aria-label="إغلاق"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} noValidate>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="field">
                  <label htmlFor="c-name">اسم التصنيف *</label>
                  <input id="c-name" className={`input ${error ? 'invalid' : ''}`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  {error && <span className="field-error">{error}</span>}
                </div>
                <div className="field">
                  <label htmlFor="c-short">الاسم المختصر</label>
                  <input id="c-short" className="input" value={form.shortName} onChange={(e) => setForm({ ...form, shortName: e.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="c-desc">الوصف</label>
                  <textarea id="c-desc" className="textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
                <div className="field">
                  <label>صورة التصنيف</label>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {IMAGE_CHOICES.map((image) => (
                      <button
                        type="button"
                        key={image}
                        onClick={() => setForm({ ...form, image })}
                        style={{
                          width: 62, height: 62, padding: 0, borderRadius: 8, overflow: 'hidden',
                          border: form.image === image ? '3px solid var(--color-primary)' : '2px solid transparent',
                        }}
                        aria-label={`اختيار ${image}`}
                      >
                        <img src={image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setEditing(undefined)}>إلغاء</button>
                <button type="submit" className="btn btn-primary">حفظ</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
