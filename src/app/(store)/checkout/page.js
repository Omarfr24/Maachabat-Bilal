'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Banknote, CheckCircle2, ClipboardCheck, ShieldAlert } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { formatPrice } from '../../../lib/format';
import { validateCheckout } from '../../../services/authService';

const MOROCCAN_CITIES = [
  'الدار البيضاء', 'الرباط', 'مراكش', 'طنجة', 'فاس', 'أكادير', 'مكناس', 'سلا',
  'القنيطرة', 'وجدة', 'تطوان', 'الجديدة', 'بني ملال', 'الناظور', 'سوسة',
];

const EMPTY_FORM = { fullName: '', phone: '', city: '', address: '', notes: '' };

export default function CheckoutPage() {
  const { cart, totals, settings, createOrder, hydrated, demoNotice } = useStore();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (!hydrated) {
    return <div className="container section">جارٍ تحميل صفحة الطلب...</div>;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateCheckout(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    const order = createOrder(form);
    setConfirmedOrder(order);
    setForm(EMPTY_FORM);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (confirmedOrder) {
    return (
      <section className="section-sm">
        <div className="container">
          <div className="confirmation-card">
            <div className="confirmation-icon"><CheckCircle2 size={38} /></div>
            <h1>تم تأكيد الطلب التجريبي بنجاح</h1>
            <p style={{ color: 'var(--color-muted)' }}>
              شكراً لك يا {confirmedOrder.customerName}. هذه شاشة تأكيد توضيحية داخل المتصفح فقط،
              ولم يُرسل أي طلب أو بيانات إلى أي خادم.
            </p>
            <div className="confirmation-number">{confirmedOrder.id}</div>
            <div style={{ textAlign: 'right', marginTop: '1.5rem' }}>
              <div className="detail-grid-2">
                <div className="detail-kv"><span>الاسم الكامل</span><strong>{confirmedOrder.customerName}</strong></div>
                <div className="detail-kv"><span>رقم الهاتف</span><strong dir="ltr" style={{ textAlign: 'right' }}>{confirmedOrder.phone}</strong></div>
                <div className="detail-kv"><span>المدينة</span><strong>{confirmedOrder.city}</strong></div>
                <div className="detail-kv"><span>طريقة الدفع</span><strong>الدفع عند الاستلام</strong></div>
                <div className="detail-kv" style={{ gridColumn: '1 / -1' }}><span>العنوان بالتفصيل</span><strong>{confirmedOrder.address}</strong></div>
              </div>
              <h3 style={{ color: 'var(--color-forest)', marginBottom: '0.75rem' }}>ملخص المنتجات</h3>
              <div className="order-summary-mini">
                {confirmedOrder.items.map((item) => (
                  <div key={item.productId} className="order-summary-item">
                    <span>{item.name} × {item.quantity}</span>
                    <strong>{formatPrice(item.price * item.quantity, settings.currencySymbol)}</strong>
                  </div>
                ))}
              </div>
              <div className="summary-row"><span>رسوم التوصيل</span><strong>{formatPrice(confirmedOrder.deliveryFee, settings.currencySymbol)}</strong></div>
              <div className="summary-row total"><span>الإجمالي</span><span>{formatPrice(confirmedOrder.total, settings.currencySymbol)}</span></div>
            </div>
            <div className="hero-actions" style={{ justifyContent: 'center', marginTop: '1.75rem', marginBottom: 0 }}>
              <Link href="/shop" className="btn btn-primary">متابعة التصفّح</Link>
              <Link href="/admin/orders" className="btn btn-outline">عرض الطلب في لوحة التحكم</Link>
            </div>
            <p style={{ color: 'var(--color-muted)', fontSize: 'var(--text-xs)', marginTop: '1.25rem' }}>{demoNotice}</p>
          </div>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="section-sm">
        <div className="container">
          <div className="empty-state">
            <ClipboardCheck size={38} />
            <h3>لا توجد منتجات لإتمام طلبها</h3>
            <p>أضف منتجات إلى السلة أولاً، ثم عد إلى هنا لإكمال بيانات التوصيل.</p>
            <Link href="/shop" className="btn btn-primary">تصفّح المنتجات</Link>
          </div>
        </div>
      </section>
    );
  }

  const enabledPayments = settings.paymentMethods.filter((method) => method.enabled);

  return (
    <section className="section-sm">
      <div className="container">
        <div className="breadcrumbs">
          <Link href="/">الرئيسية</Link>
          <span>/</span>
          <Link href="/cart">سلة التسوق</Link>
          <span>/</span>
          <span>إتمام الطلب</span>
        </div>
        <div className="section-head">
          <div>
            <span className="section-eyebrow">طلب كضيف</span>
            <h1 className="section-title">إتمام الطلب</h1>
            <p className="section-subtitle">لا حاجة لإنشاء حساب أو تسجيل الدخول لإتمام الطلب.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="checkout-layout">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="panel">
                <h2 className="panel-title">بيانات التوصيل</h2>
                <div className="form-grid">
                  <div className="field full">
                    <label htmlFor="checkout-name">الاسم الكامل *</label>
                    <input
                      id="checkout-name"
                      name="fullName"
                      className={`input ${errors.fullName ? 'invalid' : ''}`}
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="الاسم والنسب"
                      autoComplete="name"
                    />
                    {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="checkout-phone">رقم الهاتف *</label>
                    <input
                      id="checkout-phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      className={`input ${errors.phone ? 'invalid' : ''}`}
                      style={{ textAlign: 'right' }}
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="06XX XXX XXX"
                      autoComplete="tel"
                    />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="checkout-city">المدينة *</label>
                    <input
                      id="checkout-city"
                      name="city"
                      list="moroccan-cities"
                      className={`input ${errors.city ? 'invalid' : ''}`}
                      value={form.city}
                      onChange={handleChange}
                      placeholder="اختر أو اكتب مدينتك"
                      autoComplete="address-level2"
                    />
                    <datalist id="moroccan-cities">
                      {MOROCCAN_CITIES.map((city) => <option key={city} value={city} />)}
                    </datalist>
                    {errors.city && <span className="field-error">{errors.city}</span>}
                  </div>
                  <div className="field full">
                    <label htmlFor="checkout-address">العنوان بالتفصيل *</label>
                    <textarea
                      id="checkout-address"
                      name="address"
                      className={`textarea ${errors.address ? 'invalid' : ''}`}
                      value={form.address}
                      onChange={handleChange}
                      placeholder="الحي، الشارع، رقم المنزل أو الشقة، أقرب معلم"
                      autoComplete="street-address"
                    />
                    {errors.address && <span className="field-error">{errors.address}</span>}
                  </div>
                  <div className="field full">
                    <label htmlFor="checkout-notes">ملاحظات إضافية (اختياري)</label>
                    <input
                      id="checkout-notes"
                      name="notes"
                      className="input"
                      value={form.notes}
                      onChange={handleChange}
                      placeholder="مثلاً: وقت مناسب للتوصيل"
                    />
                  </div>
                </div>
              </div>

              <div className="panel">
                <h2 className="panel-title">طريقة الدفع</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {enabledPayments.map((method) => (
                    <label key={method.id} className="payment-option">
                      <input type="radio" name="paymentMethod" value={method.id} defaultChecked style={{ accentColor: 'var(--color-primary)' }} />
                      <Banknote size={22} />
                      <span>
                        <strong>{method.label}</strong>
                        <span>{method.description}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <p className="summary-note">
                  <ShieldAlert size={14} style={{ verticalAlign: 'middle', marginInlineEnd: '0.3rem' }} />
                  {demoNotice}
                </p>
              </div>
            </div>

            <aside className="summary-box">
              <h2 className="panel-title">ملخص الطلب</h2>
              <div className="order-summary-mini">
                {cart.map((item) => (
                  <div key={item.productId} className="order-summary-item">
                    <span>{item.name} × {item.quantity}</span>
                    <strong>{formatPrice(item.price * item.quantity, settings.currencySymbol)}</strong>
                  </div>
                ))}
              </div>
              <div className="summary-row">
                <span>المجموع الفرعي</span>
                <strong>{formatPrice(totals.subtotal, settings.currencySymbol)}</strong>
              </div>
              <div className="summary-row">
                <span>رسوم التوصيل</span>
                <strong>{formatPrice(totals.deliveryFee, settings.currencySymbol)}</strong>
              </div>
              <div className="summary-row total">
                <span>الإجمالي</span>
                <span>{formatPrice(totals.total, settings.currencySymbol)}</span>
              </div>
              <div className="summary-actions">
                <button type="submit" className="btn btn-primary btn-block btn-lg">تأكيد الطلب التجريبي</button>
                <Link href="/cart" className="btn btn-outline btn-block">العودة إلى السلة</Link>
              </div>
              <p className="summary-note">بالضغط على التأكيد سيظهر رقم طلب تجريبي داخل المتصفح فقط، دون أي معالجة فعلية.</p>
            </aside>
          </div>
        </form>
      </div>
    </section>
  );
}
