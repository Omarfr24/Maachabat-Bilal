'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import Logo from '../common/Logo';

const NAV_LINKS = [
  { href: '/', label: 'الرئيسية' },
  { href: '/shop', label: 'جميع المنتجات' },
  { href: '/shop?category=natural-blends', label: 'خلطات طبيعية' },
  { href: '/shop?category=dried-fruits', label: 'فواكه مجففة' },
  { href: '/about', label: 'من نحن' },
  { href: '/contact', label: 'اتصل بنا' },
];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { totals, hydrated } = useStore();
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  function handleSearch(event) {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
    setMenuOpen(false);
  }

  function isActive(href) {
    if (href === '/') return pathname === '/';
    if (href.includes('?')) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <header className="site-header">
        <div className="container header-main">
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="فتح القائمة"
          >
            <Menu size={22} />
          </button>

          <Logo />

          <nav className="main-nav" aria-label="التنقل الرئيسي">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${isActive(link.href) ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <form className="header-search" onSubmit={handleSearch} role="search">
            <Search size={17} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ابحث عن منتج..."
              aria-label="ابحث عن منتج"
            />
          </form>

          <div className="header-actions">
            <Link href="/login" className="icon-btn" aria-label="حساب العميل" title="حساب العميل (تجريبي)">
              <UserRound size={21} />
            </Link>
            <Link href="/cart" className="icon-btn" aria-label={`سلة التسوق، ${hydrated ? totals.count : 0} منتجات`} title="سلة التسوق">
              <ShoppingBag size={21} />
              {hydrated && totals.count > 0 && <span className="cart-counter">{totals.count}</span>}
            </Link>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-drawer-backdrop" onClick={() => setMenuOpen(false)} />
        <aside className="mobile-drawer-panel" aria-label="القائمة الجانبية">
          <div className="mobile-drawer-head">
            <Logo />
            <button type="button" className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="إغلاق القائمة">
              <X size={21} />
            </button>
          </div>
          <form className="header-search" style={{ flex: 'none' }} onSubmit={handleSearch} role="search">
            <Search size={17} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ابحث عن منتج..."
              aria-label="ابحث عن منتج"
            />
          </form>
          <nav className="mobile-drawer-links">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
          <hr className="mobile-drawer-divider" />
          <nav className="mobile-drawer-links">
            <Link href="/cart" onClick={() => setMenuOpen(false)}>سلة التسوق</Link>
            <Link href="/login" onClick={() => setMenuOpen(false)}>تسجيل الدخول</Link>
            <Link href="/admin" onClick={() => setMenuOpen(false)}>لوحة التحكم (عرض تجريبي)</Link>
          </nav>
        </aside>
      </div>
    </>
  );
}
