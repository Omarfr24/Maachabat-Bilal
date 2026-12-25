'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const IMAGE_PRESETS = [
  '/images/figs.jpg', '/images/dates.jpg', '/images/olive-oil.jpg', '/images/honey.jpg',
  '/images/almonds.jpg', '/images/walnuts.jpg', '/images/nuts-mix.jpg', '/images/moroccan-spices.jpg',
  '/images/hibiscus.jpg', '/images/mint-tea.jpg', '/images/argan.jpg', '/images/saffron.jpg',
  '/images/turmeric.jpg', '/images/ginger.jpg', '/images/granola.jpg', '/images/rose.jpg',
  '/images/cinnamon.jpg', '/images/raisins.jpg', '/images/dried-citrus.jpg', '/images/herbs-table.jpg',
];

const EMPTY_PRODUCT = {
  name: '',
  shortDescription: '',
  description: '',
  price: '',
  oldPrice: '',
  categoryId: 'natural-foods',
  images: ['/images/herbs-table.jpg'],
  weight: '',
  ingredients: '',
  usage: '',
  stock: 10,
  badge: '',
  available: true,
  published: true,
  featured: false,
  bestseller: false,
};

export default function ProductFormModal({ product, onClose }) {
  const { categories, saveProduct } = useStore();
  const [form, setForm] = useState(() =>
    product
      ? {
          ...EMPTY_PRODUCT,
          ...product,
          oldPrice: product.oldPrice ?? '',
          ingredients: (product.ingredients || []).join('، '),
          images: product.images?.length ? product.images : ['/images/herbs-table.jpg'],
        }
      : EMPTY_PRODUCT
  );
  const [errors, setErrors] = useState({});
  const [customImage, setCustomImage] = useState('');

  function setField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function toggleImage(image) {
    setForm((current) => {
      const exists = current.images.includes(image);
      return {
        ...current,
        images: exists ? current.images.filter((item) => item !== image) : [...current.images, image],
      };
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name?.trim()) nextErrors.name = 'يرجى إدخال اسم المنتج.';
    if (!Number(form.price) || Number(form.price) <= 0) nextErrors.price = 'يرجى إدخال سعر صحيح أكبر من صفر.';
    if (Number(form.stock) < 0) nextErrors.stock = 'لا يمكن أن تكون الكمية سالبة.';
    if (form.images.length === 0) nextErrors.images = 'يرجى اختيار صورة واحدة على الأقل.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    saveProduct({
      ...form,
      name: form.name.trim(),
      price: Number(form.price),
      oldPrice: form.oldPrice === '' || form.oldPrice == null ? null : Number(form.oldPrice),
      stock: Number(form.stock) || 0,
      ingredients: form.ingredients
        .split(/[،,]/)
        .map((item) => item.trim())
        .filter(Boolean),
      badge: form.badge?.trim() || null,
      slug: product?.slug,
    });
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={product ? 'تعديل المنتج' : 'إضافة منتج'}>
        <div className="modal-head">
          <h3>{product ? `تعديل: ${product.name}` : 'إضافة منتج جديد'}</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="إغلاق"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="field full">
              <label htmlFor="p-name">اسم المنتج *</label>
              <input id="p-name" className={`input ${errors.name ? 'invalid' : ''}`} value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder="مثال: خلطة التين المجفف مع زيت الزيتون" />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>
            <div className="field full">
              <label htmlFor="p-short">وصف مختصر</label>
              <input id="p-short" className="input" value={form.shortDescription} onChange={(e) => setField('shortDescription', e.target.value)} placeholder="جملة قصيرة تظهر في بطاقة المنتج" />
            </div>
            <div className="field full">
              <label htmlFor="p-desc">الوصف الكامل</label>
              <textarea id="p-desc" className="textarea" value={form.description} onChange={(e) => setField('description', e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="p-price">السعر (د.م.) *</label>
              <input id="p-price" type="number" min="0" className={`input ${errors.price ? 'invalid' : ''}`} value={form.price} onChange={(e) => setField('price', e.target.value)} />
              {errors.price && <span className="field-error">{errors.price}</span>}
            </div>
            <div className="field">
              <label htmlFor="p-old">السعر القديم (اختياري)</label>
              <input id="p-old" type="number" min="0" className="input" value={form.oldPrice} onChange={(e) => setField('oldPrice', e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="p-cat">التصنيف</label>
              <select id="p-cat" className="select" value={form.categoryId} onChange={(e) => setField('categoryId', e.target.value)}>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="p-weight">الوزن / الحجم</label>
              <input id="p-weight" className="input" value={form.weight} onChange={(e) => setField('weight', e.target.value)} placeholder="مثال: 250 غ" />
            </div>
            <div className="field">
              <label htmlFor="p-stock">الكمية في المخزون</label>
              <input id="p-stock" type="number" min="0" className={`input ${errors.stock ? 'invalid' : ''}`} value={form.stock} onChange={(e) => setField('stock', e.target.value)} />
              {errors.stock && <span className="field-error">{errors.stock}</span>}
            </div>
            <div className="field">
              <label htmlFor="p-badge">شارة العرض (اختياري)</label>
              <input id="p-badge" className="input" value={form.badge} onChange={(e) => setField('badge', e.target.value)} placeholder="مثال: عرض موسمي" />
            </div>
            <div className="field full">
              <label htmlFor="p-ingredients">المكوّنات (افصل بفاصلة)</label>
              <input id="p-ingredients" className="input" value={form.ingredients} onChange={(e) => setField('ingredients', e.target.value)} placeholder="تين مجفف، زيت الزيتون" />
            </div>
            <div className="field full">
              <label htmlFor="p-usage">طريقة الاستخدام المقترحة</label>
              <input id="p-usage" className="input" value={form.usage} onChange={(e) => setField('usage', e.target.value)} />
            </div>
            <div className="field full">
              <label>صور المنتج (اختر صورة أو أكثر)</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', maxHeight: '145px', overflowY: 'auto', padding: '0.4rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
                {IMAGE_PRESETS.map((image) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => toggleImage(image)}
                    style={{
                      padding: 0,
                      width: 62,
                      height: 62,
                      borderRadius: 8,
                      overflow: 'hidden',
                      border: form.images.includes(image) ? '3px solid var(--color-primary)' : '2px solid transparent',
                    }}
                    aria-label={`اختيار صورة ${image.split('/').pop()}`}
                  >
                    <img src={image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.4rem' }}>
                <input className="input" value={customImage} onChange={(e) => setCustomImage(e.target.value)} placeholder="أو أضف مسار صورة / رابط..." />
                <button type="button" className="btn btn-outline btn-sm" onClick={() => {
                  if (customImage.trim()) {
                    setField('images', [...form.images, customImage.trim()]);
                    setCustomImage('');
                  }
                }}>إضافة</button>
              </div>
              {errors.images && <span className="field-error">{errors.images}</span>}
            </div>
            <div className="field full" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
              <label className="checkbox-row"><input type="checkbox" checked={form.available} onChange={(e) => setField('available', e.target.checked)} /> متوفر للبيع</label>
              <label className="checkbox-row"><input type="checkbox" checked={form.published} onChange={(e) => setField('published', e.target.checked)} /> منشور في المتجر</label>
              <label className="checkbox-row"><input type="checkbox" checked={form.featured} onChange={(e) => setField('featured', e.target.checked)} /> منتج مميز</label>
              <label className="checkbox-row"><input type="checkbox" checked={form.bestseller} onChange={(e) => setField('bestseller', e.target.checked)} /> الأكثر طلباً</label>
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>إلغاء</button>
            <button type="submit" className="btn btn-primary">{product ? 'حفظ التعديلات' : 'إضافة المنتج'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
