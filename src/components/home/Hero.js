'use client';

import Link from 'next/link';
import { ArrowLeft, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function Hero() {
  const { brand } = useStore();
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="hero-kicker"><Leaf size={14} /> منتجات طبيعية من المغرب</span>
          <h1 className="hero-title">
            طعم الطبيعة <span>ببساطة وثقة</span> في {brand.name}
          </h1>
          <p className="hero-text">
            اكتشف تشكيلة مختارة من المنتجات الغذائية الطبيعية، الخلطات التقليدية، الفواكه المجففة،
            والمكملات النباتية، بمعلومات واضحة وطلب سهل مع الدفع عند الاستلام.
          </p>
          <div className="hero-actions">
            <Link href="/shop" className="btn btn-primary btn-lg">
              اكتشف منتجاتنا
              <ArrowLeft size={18} />
            </Link>
            <Link href="/shop?sort=popular" className="btn btn-outline btn-lg">
              تسوق الآن
            </Link>
          </div>
          <div className="hero-highlights">
            <span className="hero-highlight"><ShieldCheck size={18} /> مكوّنات واضحة</span>
            <span className="hero-highlight"><Truck size={18} /> توصيل لجميع أنحاء المغرب</span>
            <span className="hero-highlight"><Leaf size={18} /> الدفع عند الاستلام</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-frame">
            <img src="/images/hero-main.jpg" alt="تشكيلة من المنتجات الطبيعية والفواكه المجففة والأعشاب" />
          </div>
          <div className="hero-float-card">
            <div className="hero-float-icon"><Leaf size={21} /></div>
            <div>
              <strong>اختيار بعناية</strong>
              <span>منتجات طبيعية لوصفاتك اليومية</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
