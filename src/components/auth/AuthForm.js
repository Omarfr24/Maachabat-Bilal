'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, LockKeyhole, Mail, Phone } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { validateForgotPassword, validateLogin, validateRegister } from '../../services/authService';

const COPY = {
  login: {
    title: 'تسجيل الدخول',
    subtitle: 'واجهة تجريبية لحسابات العملاء المستقبلية. لا توجد مصادقة فعلية في هذه النسخة.',
    submit: 'تسجيل الدخول (تجريبي)',
    success: 'هذه واجهة تجريبية فقط؛ لم يتم تسجيل الدخول أو التحقق من أي حساب.',
  },
  register: {
    title: 'إنشاء حساب جديد',
    subtitle: 'واجهة تجريبية لإنشاء حساب مستقبلي. يمكنك إتمام الطلب كضيف دون حساب.',
    submit: 'إنشاء الحساب (تجريبي)',
    success: 'هذه واجهة تجريبية فقط؛ لم يتم إنشاء حساب فعلي أو حفظ بياناتك على خادم.',
  },
  forgot: {
    title: 'استعادة كلمة المرور',
    subtitle: 'واجهة تجريبية لاستعادة كلمة المرور، مخصصة للربط بخدمة بريد مستقبلاً.',
    submit: 'إرسال رابط الاستعادة (تجريبي)',
    success: 'هذه واجهة تجريبية فقط؛ لم يُرسل أي بريد إلكتروني.',
  },
};

const EMPTY = {
  fullName: '', email: '', phone: '', password: '', confirmPassword: '', acceptTerms: false,
};

export default function AuthForm({ mode }) {
  const { notify } = useStore();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const copy = COPY[mode];

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validator = mode === 'login' ? validateLogin : mode === 'register' ? validateRegister : validateForgotPassword;
    const validationErrors = validator(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
    notify(copy.success);
  }

  return (
    <section className="section-sm">
      <div className="container auth-shell">
        <div className="auth-card">
          <span className="section-eyebrow">حساب العميل</span>
          <h1>{copy.title}</h1>
          <p className="auth-subtitle">{copy.subtitle}</p>

          {submitted && (
            <div className="payment-option" style={{ marginBottom: '1.25rem', background: '#E3F1E7', borderColor: '#3E7B52' }}>
              <span>
                <strong>{copy.success}</strong>
                <span>يمكنك المتابعة كضيف من صفحة إتمام الطلب.</span>
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {mode === 'register' && (
                <div className="field">
                  <label htmlFor="auth-name">الاسم الكامل *</label>
                  <input
                    id="auth-name"
                    name="fullName"
                    className={`input ${errors.fullName ? 'invalid' : ''}`}
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="الاسم والنسب"
                  />
                  {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                </div>
              )}

              <div className="field">
                <label htmlFor="auth-email">{mode === 'login' ? 'البريد الإلكتروني أو رقم الهاتف *' : 'البريد الإلكتروني *'}</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', insetInlineStart: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
                  <input
                    id="auth-email"
                    name="email"
                    type={mode === 'login' ? 'text' : 'email'}
                    className={`input ${errors.email ? 'invalid' : ''}`}
                    style={{ paddingInlineStart: '2.3rem' }}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                  />
                </div>
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              {mode === 'register' && (
                <div className="field">
                  <label htmlFor="auth-phone">رقم الهاتف *</label>
                  <div style={{ position: 'relative' }}>
                    <Phone size={16} style={{ position: 'absolute', insetInlineStart: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
                    <input
                      id="auth-phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      className={`input ${errors.phone ? 'invalid' : ''}`}
                      style={{ textAlign: 'right', paddingInlineStart: '2.3rem' }}
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="06XX XXX XXX"
                    />
                  </div>
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>
              )}

              {mode !== 'forgot' && (
                <div className="field">
                  <label htmlFor="auth-password">كلمة المرور *</label>
                  <div style={{ position: 'relative' }}>
                    <LockKeyhole size={16} style={{ position: 'absolute', insetInlineStart: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
                    <input
                      id="auth-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      className={`input ${errors.password ? 'invalid' : ''}`}
                      style={{ paddingInlineStart: '2.3rem', paddingInlineEnd: '2.3rem' }}
                      value={form.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ position: 'absolute', insetInlineEnd: '0.25rem', top: '2px', width: '36px', height: '36px' }}
                      onClick={() => setShowPassword((current) => !current)}
                      aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.password && <span className="field-error">{errors.password}</span>}
                </div>
              )}

              {mode === 'register' && (
                <div className="field">
                  <label htmlFor="auth-confirm">تأكيد كلمة المرور *</label>
                  <input
                    id="auth-confirm"
                    name="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    className={`input ${errors.confirmPassword ? 'invalid' : ''}`}
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="أعد كتابة كلمة المرور"
                  />
                  {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
                </div>
              )}

              {mode === 'register' && (
                <div>
                  <label className="checkbox-row">
                    <input type="checkbox" name="acceptTerms" checked={form.acceptTerms} onChange={handleChange} />
                    <span>أوافق على <Link href="/terms" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>الشروط والأحكام</Link> و<Link href="/privacy" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>سياسة الخصوصية</Link>.</span>
                  </label>
                  {errors.acceptTerms && <span className="field-error">{errors.acceptTerms}</span>}
                </div>
              )}

              {mode === 'login' && (
                <div className="auth-links">
                  <Link href="/forgot-password" className="text-link">نسيت كلمة المرور؟</Link>
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-block btn-lg">{copy.submit}</button>
            </div>
          </form>

          <div className="auth-footer">
            {mode === 'login' && <>ليس لديك حساب؟ <Link href="/register">إنشاء حساب</Link></>}
            {mode === 'register' && <>لديك حساب بالفعل؟ <Link href="/login">تسجيل الدخول</Link></>}
            {mode === 'forgot' && <><Link href="/login">العودة إلى تسجيل الدخول</Link></>}
          </div>
          <p style={{ textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--color-muted)', marginTop: '1rem' }}>
            <Link href="/checkout" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>أو أتمم طلبك كضيف بدون حساب ←</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
