'use client';

import Link from 'next/link';
import { ArrowLeft, BadgePercent, Check } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="section">
      <div className="container">
        <div className="promo-banner">
          <div className="promo-image">
            <img src="/images/promo-spices.jpg" alt="خلطات وتوابل طبيعية مختارة" loading="lazy" />
          </div>
          <div className="promo-content">
            <span className="section-eyebrow">عروض مختارة</span>
            <h2>خلطات طبيعية لبدايات لذيذة</h2>
            <p>
              اكتشف خلطة التين المجفف مع زيت الزيتون ومجموعة من الخلطات المختارة بعناية،
              مع أسعار واضحة وتفاصيل مكوّنات مدونة لكل منتج.
            </p>
            <ul className="promo-points">
              <li><Check size={15} /> مكوّنات معلومة</li>
              <li><Check size={15} /> تغليف مرتب</li>
              <li><BadgePercent size={15} /> عروض على منتجات مختارة</li>
            </ul>
            <div>
              <Link href="/product/fig-olive-oil-blend" className="btn btn-light btn-lg">
                اكتشف الخلطة
                <ArrowLeft size={17} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
