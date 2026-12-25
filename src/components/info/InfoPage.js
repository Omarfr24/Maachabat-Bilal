'use client';

import Link from 'next/link';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT } from '../../data/config';
import { INFO_PAGES } from '../../data/content';
import { useStore } from '../../context/StoreContext';

const NAV = [
  { slug: 'about', href: '/about', label: 'من نحن' },
  { slug: 'contact', href: '/contact', label: 'اتصل بنا' },
  { slug: 'privacy', href: '/privacy', label: 'سياسة الخصوصية' },
  { slug: 'terms', href: '/terms', label: 'الشروط والأحكام' },
  { slug: 'delivery', href: '/delivery', label: 'سياسة التوصيل' },
  { slug: 'returns', href: '/returns', label: 'الإرجاع والاستبدال' },
];

export default function InfoPage({ slug }) {
  const { brand, demoNotice } = useStore();
  const content = INFO_PAGES[slug];

  return (
    <section className="section-sm">
      <div className="container">
        <div className="breadcrumbs">
          <Link href="/">الرئيسية</Link>
          <span>/</span>
          <span>{content.title}</span>
        </div>
        <div className="page-banner" style={{ padding: 0, background: 'transparent', border: 0, marginBottom: '1.5rem' }}>
          <h1>{content.title}</h1>
          <p>{content.subtitle}</p>
        </div>
        <div className="legal-layout">
          <nav className="legal-nav" aria-label="صفحات المعلومات">
            {NAV.map((item) => (
              <Link key={item.slug} href={item.href} className={item.slug === slug ? 'active' : ''}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="legal-content">
            <p style={{ fontSize: 'var(--text-lg)', color: 'var(--color-forest)' }}>{content.intro}</p>

            {slug === 'contact' ? (
              <div style={{ marginTop: '1.75rem' }}>
                <div className="contact-card">
                  <Phone size={20} />
                  <div><strong>رقم الهاتف</strong><span>{CONTACT.phone}</span></div>
                </div>
                <div className="contact-card">
                  <Mail size={20} />
                  <div><strong>البريد الإلكتروني</strong><span>{CONTACT.email}</span></div>
                </div>
                <div className="contact-card">
                  <MapPin size={20} />
                  <div><strong>العنوان</strong><span>{CONTACT.address}</span></div>
                </div>
                <div className="contact-card">
                  <Clock size={20} />
                  <div><strong>أوقات العمل</strong><span>{CONTACT.hours}</span></div>
                </div>
                <p style={{ marginTop: '1.25rem', fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  بيانات التواصل أعلاه نموذجية وتحتاج إلى تأكيد من صاحب المتجر قبل النشر. {demoNotice}
                </p>
              </div>
            ) : (
              content.sections.map((section) => (
                <div key={section.heading}>
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                </div>
              ))
            )}

            <div style={{ marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid var(--color-border)' }}>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                {brand.name} · {demoNotice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
