'use client';

import Link from 'next/link';
import { useStore } from '../../context/StoreContext';

export default function Logo({ compact = false, href = '/' }) {
  const { brand } = useStore();
  return (
    <Link href={href} className="brand" aria-label={`${brand.name} – الصفحة الرئيسية`}>
      <span className="brand-mark" aria-hidden="true">{brand.logoMark || 'مب'}</span>
      <span className="brand-text">
        <span className="brand-name">{brand.name}</span>
        {!compact && <span className="brand-latin">{brand.latinName}</span>}
      </span>
    </Link>
  );
}
