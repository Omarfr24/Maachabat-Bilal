'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function NewsletterSection() {
  const { notify } = useStore();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('يرجى إدخال بريد إلكتروني صحيح.');
      return;
    }
    setError('');
    setEmail('');
    notify('شكراً لك! هذه واجهة توضيحية فقط ولم يتم الاشتراك فعلياً.');
  }

  return (
    <section className="section-sm">
      <div className="container">
        <div className="newsletter">
          <div>
            <span className="section-eyebrow">ابقَ على اطلاع</span>
            <h2>كن أول من يعرف مستجداتنا</h2>
            <p>
              واجهة اشتراك توضيحية لعرض كيفية إبقاء الزوار على اطلاع بالمنتجات الجديدة والعروض
              المستقبلية. لا يتم إرسال أو حفظ أي بريد إلكتروني في هذه النسخة.
            </p>
          </div>
          <form onSubmit={handleSubmit} noValidate>
            <div className="newsletter-form">
              <label htmlFor="newsletter-email" className="sr-only">البريد الإلكتروني</label>
              <input
                id="newsletter-email"
                type="email"
                className={`input ${error ? 'invalid' : ''}`}
                placeholder="أدخل بريدك الإلكتروني"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                <Send size={16} />
                اشتراك تجريبي
              </button>
            </div>
            {error && <p className="field-error" style={{ marginTop: '0.5rem' }}>{error}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
