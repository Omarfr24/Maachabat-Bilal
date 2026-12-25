'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { BRAND, CURRENCY, DELIVERY, PAYMENT_METHODS, DEMO_NOTICE } from '../../../data/config';
import { useStore } from '../../../context/StoreContext';

export default function AdminSettingsPage() {
  const { brand, settings, updateBrand, updateSettings, notify, hydrated } = useStore();
  const [brandForm, setBrandForm] = useState(null);
  const [settingsForm, setSettingsForm] = useState(null);

  const b = brandForm || brand;
  const s = settingsForm || settings;
  const cod = s.paymentMethods.find((method) => method.id === 'cod') || PAYMENT_METHODS[0];

  if (!hydrated) return <div>جارٍ تحميل الإعدادات...</div>;

  function saveBrand(event) {
    event.preventDefault();
    updateBrand(b);
    if (settingsForm) updateSettings({ announcement: settingsForm.announcement });
    setBrandForm(null);
    setSettingsForm(null);
  }

  function saveSettings(event) {
    event.preventDefault();
    updateSettings({
      ...s,
      paymentMethods: s.paymentMethods.map((method) => (method.id === 'cod' ? cod : method)),
    });
    setSettingsForm(null);
  }

  function resetDemoData() {
    Object.keys(localStorage)
      .filter((key) => key.startsWith('mb_'))
      .forEach((key) => localStorage.removeItem(key));
    notify('تمت إعادة ضبط البيانات التجريبية. جارٍ تحديث الصفحة...');
    setTimeout(() => window.location.reload(), 500);
  }

  return (
    <>
      <div className="demo-pill" style={{ alignSelf: 'flex-start' }}>{DEMO_NOTICE}</div>

      <form className="panel" onSubmit={saveBrand}>
        <h2 className="panel-title">إعدادات العلامة التجارية</h2>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)', marginBottom: '1.25rem' }}>
          يمكن استبدال اسم المتجر بسهولة من هنا أو من ملف <code>src/data/config.js</code>، وتُطبّق التغييرات مباشرة على واجهة المتجر.
        </p>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="s-name">اسم المتجر</label>
            <input id="s-name" className="input" value={b.name} onChange={(e) => setBrandForm({ ...b, name: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="s-latin">الاسم اللاتيني</label>
            <input id="s-latin" className="input" dir="ltr" value={b.latinName} onChange={(e) => setBrandForm({ ...b, latinName: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="s-mark">رمز الشعار المختصر</label>
            <input id="s-mark" className="input" value={b.logoMark} onChange={(e) => setBrandForm({ ...b, logoMark: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="s-tagline">الشعار النصي</label>
            <input id="s-tagline" className="input" value={b.tagline} onChange={(e) => setBrandForm({ ...b, tagline: e.target.value })} />
          </div>
          <div className="field full">
            <label htmlFor="s-announcement">شريط الإعلان العلوي</label>
            <input id="s-announcement" className="input" value={s.announcement} onChange={(e) => setSettingsForm({ ...s, announcement: e.target.value })} />
          </div>
          <div className="field full">
            <label htmlFor="s-desc">وصف المتجر</label>
            <textarea id="s-desc" className="textarea" value={b.shortDescription} onChange={(e) => setBrandForm({ ...b, shortDescription: e.target.value })} />
          </div>
        </div>
        <div className="modal-actions">
          <button type="submit" className="btn btn-primary">حفظ هوية المتجر</button>
        </div>
      </form>

      <form className="panel" onSubmit={saveSettings}>
        <h2 className="panel-title">التوصيل والدفع</h2>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="s-fee">رسوم التوصيل التوضيحية (د.م.)</label>
            <input id="s-fee" type="number" min="0" className="input" value={s.deliveryFee} onChange={(e) => setSettingsForm({ ...s, deliveryFee: Number(e.target.value) })} />
            <span className="field-hint">القيمة الافتراضية: {DELIVERY.fee} د.م.</span>
          </div>
          <div className="field">
            <label htmlFor="s-currency">رمز العملة</label>
            <input id="s-currency" className="input" value={s.currencySymbol || CURRENCY.symbol} onChange={(e) => setSettingsForm({ ...s, currencySymbol: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="s-cod-label">اسم طريقة الدفع</label>
            <input id="s-cod-label" className="input" value={cod.label} onChange={(e) => setSettingsForm({ ...s, paymentMethods: s.paymentMethods.map((method) => method.id === 'cod' ? { ...method, label: e.target.value } : method) })} />
          </div>
          <div className="field">
            <label htmlFor="s-cod-desc">وصف طريقة الدفع</label>
            <input id="s-cod-desc" className="input" value={cod.description} onChange={(e) => setSettingsForm({ ...s, paymentMethods: s.paymentMethods.map((method) => method.id === 'cod' ? { ...method, description: e.target.value } : method) })} />
          </div>
          <div className="field full">
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={cod.enabled}
                onChange={(e) => setSettingsForm({ ...s, paymentMethods: s.paymentMethods.map((method) => method.id === 'cod' ? { ...method, enabled: e.target.checked } : method) })}
              />
              <span>تفعيل الدفع عند الاستلام في صفحة إتمام الطلب</span>
            </label>
            <span className="field-hint">طرق الدفع مُعرّفة في <code>src/data/config.js</code> لدعم إضافة طرق أخرى مستقبلاً.</span>
          </div>
        </div>
        <div className="modal-actions">
          <button type="submit" className="btn btn-primary">حفظ إعدادات المتجر</button>
        </div>
      </form>

      <div className="panel">
        <h2 className="panel-title">إعادة ضبط العرض التجريبي</h2>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)', marginBottom: '1rem' }}>
          استعادة المنتجات والطلبات والتصنيفات وإعدادات العلامة التجارية إلى البيانات الأصلية المخزنة في ملفات <code>src/data/</code>.
        </p>
        <button type="button" className="btn btn-danger" onClick={resetDemoData}>
          <RotateCcw size={16} /> إعادة ضبط البيانات المحلية
        </button>
      </div>
    </>
  );
}
