'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionHeading from '../common/SectionHeading';

export default function CategoriesSection() {
  const { categories, products } = useStore();

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="تصفّح حسب الفئة"
          title="تشكيلة من الطبيعة"
          subtitle="أربع فئات تجمع المكونات والخلطات التي تختارها بسهولة لكل مناسبة."
          linkHref="/shop"
          linkLabel="كل المنتجات"
        />
        <div className="category-grid">
          {categories.map((category) => {
            const count = products.filter((p) => p.categoryId === category.id && p.published !== false).length;
            return (
              <Link
                key={category.id}
                href={`/shop?category=${category.id}`}
                className="category-card"
              >
                <img src={category.image} alt={category.name} loading="lazy" />
                <div className="category-card-body">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <span className="category-card-link">
                    {count} منتجات <ArrowLeft size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
