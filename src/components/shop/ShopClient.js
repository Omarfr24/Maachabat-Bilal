'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { filterProducts } from '../../services/productService';
import ProductCard from '../../components/common/ProductCard';

const PAGE_SIZE = 8;

const SORT_OPTIONS = [
  { value: 'featured', label: 'الترتيب الافتراضي' },
  { value: 'popular', label: 'الأكثر شعبية' },
  { value: 'price-asc', label: 'السعر: من الأقل للأعلى' },
  { value: 'price-desc', label: 'السعر: من الأعلى للأقل' },
  { value: 'rating', label: 'الأعلى تقييماً (تجريبي)' },
  { value: 'newest', label: 'الأحدث' },
];

export default function ShopClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { products, categories } = useStore();

  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setCategory(searchParams.get('category') || 'all');
    setQuery(searchParams.get('q') || '');
    setSort(searchParams.get('sort') || 'featured');
    setVisibleCount(PAGE_SIZE);
  }, [searchParams]);

  const results = useMemo(
    () => filterProducts(products, { category, query, sort, inStockOnly }),
    [products, category, query, sort, inStockOnly]
  );

  function applyParams(next) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(next).forEach(([key, value]) => {
      if (!value || value === 'all' || value === 'featured') params.delete(key);
      else params.set(key, value);
    });
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : '/shop', { scroll: false });
  }

  function handleCategory(value) {
    setCategory(value);
    setVisibleCount(PAGE_SIZE);
    applyParams({ category: value });
  }

  function handleSort(value) {
    setSort(value);
    applyParams({ sort: value });
  }

  function handleQuery(value) {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  }

  const activeCategory = categories.find((item) => item.id === category);

  return (
    <>
      <div className="page-banner">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">الرئيسية</Link>
            <span>/</span>
            <span>المتجر</span>
          </div>
          <h1>{activeCategory ? activeCategory.name : 'جميع المنتجات الطبيعية'}</h1>
          <p>
            {activeCategory
              ? activeCategory.description
              : 'تصفّح تشكيلة المنتجات الغذائية الطبيعية والخلطات والفواكه المجففة والمكملات النباتية، واختر ما يناسبك بسهولة.'}
          </p>
        </div>
      </div>

      <section className="section-sm">
        <div className="container">
          <div className="shop-layout">
            <aside className="shop-sidebar" aria-label="تصفية المنتجات">
              <h3><SlidersHorizontal size={16} style={{ verticalAlign: 'middle', marginInlineEnd: '0.4rem' }} /> التصنيفات</h3>
              <div className="filter-list">
                <button
                  type="button"
                  className={`filter-btn ${category === 'all' ? 'active' : ''}`}
                  onClick={() => handleCategory('all')}
                >
                  <span>جميع المنتجات</span>
                  <span className="filter-count">{products.filter((p) => p.published !== false).length}</span>
                </button>
                {categories.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`filter-btn ${category === item.id ? 'active' : ''}`}
                    onClick={() => handleCategory(item.id)}
                  >
                    <span>{item.name}</span>
                    <span className="filter-count">
                      {products.filter((p) => p.categoryId === item.id && p.published !== false).length}
                    </span>
                  </button>
                ))}
              </div>

              <h3 style={{ marginTop: '1.5rem' }}>التوفر</h3>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(event) => {
                    setInStockOnly(event.target.checked);
                    setVisibleCount(PAGE_SIZE);
                  }}
                />
                <span>المتوفر فقط</span>
              </label>
            </aside>

            <div>
              <div className="shop-mobile-categories">
                <button
                  type="button"
                  className={category === 'all' ? 'active' : ''}
                  onClick={() => handleCategory('all')}
                >
                  الكل
                </button>
                {categories.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={category === item.id ? 'active' : ''}
                    onClick={() => handleCategory(item.id)}
                  >
                    {item.shortName}
                  </button>
                ))}
              </div>

              <div className="shop-toolbar">
                <div className="shop-search">
                  <Search size={16} />
                  <input
                    type="search"
                    className="input"
                    placeholder="ابحث داخل المنتجات..."
                    value={query}
                    onChange={(event) => handleQuery(event.target.value)}
                    aria-label="البحث في المنتجات"
                  />
                </div>
                <div className="shop-sort">
                  <label htmlFor="shop-sort-select">ترتيب حسب:</label>
                  <select
                    id="shop-sort-select"
                    className="select"
                    value={sort}
                    onChange={(event) => handleSort(event.target.value)}
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <p style={{ color: 'var(--color-muted)', fontSize: 'var(--text-sm)', marginBottom: '1.25rem' }}>
                عرض {Math.min(visibleCount, results.length)} من أصل {results.length} منتج
                {query ? ` لعبارة «${query}»` : ''}
              </p>

              {results.length === 0 ? (
                <div className="empty-state">
                  <Search size={34} />
                  <h3>لم نعثر على منتجات مطابقة</h3>
                  <p>جرّب تعديل كلمة البحث أو اختيار تصنيف آخر لاستعراض تشكيلتنا.</p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setQuery('');
                      setInStockOnly(false);
                      handleCategory('all');
                    }}
                  >
                    إعادة ضبط الفلاتر
                  </button>
                </div>
              ) : (
                <>
                  <div className="product-grid">
                    {results.slice(0, visibleCount).map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                  {visibleCount < results.length && (
                    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => setVisibleCount((current) => current + PAGE_SIZE)}
                      >
                        عرض المزيد ({results.length - visibleCount} متبقٍ)
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
