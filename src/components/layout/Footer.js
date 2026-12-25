'use client';

import Link from 'next/link';
import { Camera, ThumbsUp, MessageCircle, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { CONTACT } from '../../data/config';
import { useStore } from '../../context/StoreContext';
import Logo from '../common/Logo';

const SHOP_LINKS = [
  { href: '/shop', label: 'جميع المنتجات' },
  { href: '/shop?category=natural-foods', label: 'منتجات غذائية طبيعية' },
  { href: '/shop?category=natural-blends', label: 'خلطات طبيعية' },
  { href: '/shop?category=dried-fruits', label: 'فواكه مجففة' },
  { href: '/shop?category=natural-supplements', label: 'مكملات غذائية طبيعية' },
];

const SERVICE_LINKS = [
  { href: '/cart', label: 'سلة التسوق' },
  { href: '/checkout', label: 'إتمام الطلب' },
  { href: '/login', label: 'تسجيل الدخول (تجريبي)' },
  { href: '/delivery', label: 'سياسة التوصيل' },
  { href: '/returns', label: 'الإرجاع والاستبدال' },
  { href: '/contact', label: 'اتصل بنا' },
];

const LEGAL_LINKS = [
  { href: '/privacy', label: 'سياسة الخصوصية' },
  { href: '/terms', label: 'الشروط والأحكام' },
  { href: '/about', label: 'من نحن' },
  { href: '/admin', label: 'لوحة التحكم (عرض)' },
];

export default function Footer() {
  const { brand, demoNotice } = useStore();

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div>
          <Logo />
          <p className="footer-about">{brand.shortDescription}</p>
          <div className="social-links">
            <a className="social-link" href={CONTACT.social.instagram} target="_blank" rel="noreferrer" aria-label="إنستغرام">
              <Camera size={17} />
            </a>
            <a className="social-link" href={CONTACT.social.facebook} target="_blank" rel="noreferrer" aria-label="فيسبوك">
              <ThumbsUp size={17} />
            </a>
            <a className="social-link" href={CONTACT.social.whatsapp} target="_blank" rel="noreferrer" aria-label="واتساب">
              <MessageCircle size={17} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="footer-heading">تصفّح المتجر</h3>
          <ul className="footer-links">
            {SHOP_LINKS.map((link) => (
              <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">خدمة العملاء</h3>
          <ul className="footer-links">
            {SERVICE_LINKS.map((link) => (
              <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">معلومات التواصل</h3>
          <ul className="footer-contact">
            <li><Phone size={16} /><span>{CONTACT.phone}</span></li>
            <li><Mail size={16} /><span>{CONTACT.email}</span></li>
            <li><MapPin size={16} /><span>{CONTACT.address}</span></li>
            <li><Clock size={16} /><span>{CONTACT.hours}</span></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {brand.name}. جميع الحقوق محفوظة.</span>
        <ul className="footer-links" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: '1rem' }}>
          {LEGAL_LINKS.map((link) => (
            <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
          ))}
        </ul>
      </div>
      <div className="container" style={{ paddingBottom: '1.1rem', fontSize: '0.75rem', color: '#9CA89A' }}>
        {demoNotice}
      </div>
    </footer>
  );
}
