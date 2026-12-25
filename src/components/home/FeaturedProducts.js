'use client';

import { useStore } from '../../context/StoreContext';
import SectionHeading from '../common/SectionHeading';
import ProductCard from '../common/ProductCard';

export default function FeaturedProducts() {
  const { products } = useStore();
  const featured = products.filter((item) => item.featured && item.published !== false).slice(0, 8);

  return (
    <section className="section" style={{ background: '#F3EFE5' }}>
      <div className="container">
        <SectionHeading
          eyebrow="اختياراتنا"
          title="منتجات مميزة"
          subtitle="منتجات اختارها المتجر لتكون نقطة بداية جميلة لاكتشاف تشكيلتنا."
          linkHref="/shop"
          linkLabel="عرض المتجر كاملاً"
        />
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
