'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ExternalLink, LayoutDashboard, Menu, Package, ShoppingCart,
  Tags, Users, Settings, X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import Logo from '../common/Logo';

const ADMIN_LINKS = [
  { href: '/admin', label: 'لوحة التحكم', icon: LayoutDashboard, exact: true },
  { href: '/admin/products', label: 'المنتجات', icon: Package },
  { href: '/admin/orders', label: 'الطلبات', icon: ShoppingCart },
  { href: '/admin/categories', label: 'التصنيفات', icon: Tags },
  { href: '/admin/customers', label: 'العملاء', icon: Users },
  { href: '/admin/settings', label: 'الإعدادات', icon: Settings },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const { brand, demoNotice } = useStore();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const current = ADMIN_LINKS.find((item) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href)
  ) || ADMIN_LINKS[0];

  return (
    <div className="admin-shell">
      {open && <div className="mobile-drawer-backdrop" style={{ zIndex: 60 }} onClick={() => setOpen(false)} />}
      <aside className={`admin-sidebar ${open ? 'open' : ''}`} aria-label="قائمة لوحة التحكم">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Logo compact href="/admin" />
          <button type="button" className="icon-btn" style={{ color: '#fff' }} onClick={() => setOpen(false)} aria-label="إغلاق القائمة">
            <X size={20} />
          </button>
        </div>
        <div>
          <p className="admin-side-label">إدارة المتجر</p>
          <nav className="admin-nav">
            {ADMIN_LINKS.map((link) => {
              const Icon = link.icon;
              const active = link.exact ? pathname === link.href : pathname.startsWith(link.href);
              return (
                <Link key={link.href} href={link.href} className={active ? 'active' : ''}>
                  <Icon size={18} />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="admin-sidebar-foot">
          <Link href="/"><ExternalLink size={14} /> عرض المتجر</Link>
          <span style={{ fontSize: '0.7rem', color: '#9CA89A', lineHeight: 1.6 }}>{demoNotice}</span>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button type="button" className="icon-btn admin-menu-btn" onClick={() => setOpen(true)} aria-label="فتح قائمة لوحة التحكم">
              <Menu size={21} />
            </button>
            <div>
              <h1>{current.label}</h1>
              <span style={{ fontSize: '0.72rem', color: 'var(--color-muted)' }}>{brand.name} · واجهة إدارية تجريبية</span>
            </div>
          </div>
          <div className="admin-topbar-actions">
            <span className="demo-pill">عرض تجريبي</span>
            <Link href="/" className="btn btn-outline btn-sm"><ExternalLink size={14} /> المتجر</Link>
          </div>
        </header>
        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}
