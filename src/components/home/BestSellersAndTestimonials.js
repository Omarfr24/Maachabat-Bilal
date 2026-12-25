'use client';

import { Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { DEMO_TESTIMONIALS } from '../../data/testimonials';
import SectionHeading from '../common/SectionHeading';
import ProductCard from '../common/ProductCard';

export default function BestSellersAndTestimonials() {
  const { products } = useStore();
  const bestsellers = products.filter((item) => item.bestseller && item.published !== false).slice(0, 4);

  return (
    <>
      <section className="section" style={{ background: '#F3EFE5' }}>
        <div className="container">
          <SectionHeading
            eyebrow="الأكثر طلباً"
            title="منتجات يختارها الزوار كثيراً"
            subtitle="أبرز المنتجات في تشكيلتنا (ترتيب توضيحي لأغراض العرض)."
            linkHref="/shop?sort=popular"
            linkLabel="الأكثر شعبية"
          />
          <div className="product-grid">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="آراء توضيحية"
            title="ماذا يقول الزوار"
            subtitle="المحتوى التالي آراء خيالية لأغراض عرض تصميم الصفحة فقط، ولا يمثل تقييمات عملاء حقيقيين."
          />
          <div className="testimonials-grid">
            {DEMO_TESTIMONIALS.map((item) => (
              <article key={item.id} className="testimonial-card">
                <div className="testimonial-stars" aria-label="تقييم توضيحي">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={15} fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-text">«{item.text}»</p>
                <div className="testimonial-author">
                  <span className="testimonial-avatar">{item.name.charAt(0)}</span>
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.city} · محتوى تجريبي</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
