'use client';

import Link from 'next/link';
import { Eye, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../lib/format';

export default function ProductCard({ product }) {
  const { categories, addToCart, settings } = useStore();
  const category = categories.find((item) => item.id === product.categoryId);
  const isAvailable = product.available && product.stock > 0;
  const image = product.images?.[0] || '/images/herbs-table.jpg';

  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`} className="product-media" aria-label={product.name}>
        <img src={image} alt={product.name} loading="lazy" />
        <div className="product-media-badges">
          {product.badge && <span className="product-badge">{product.badge}</span>}
          {product.oldPrice > product.price && <span className="product-badge sale">تخفيض</span>}
        </div>
        {!isAvailable && <div className="product-unavailable">غير متوفر</div>}
      </Link>
      <div className="product-body">
        <span className="product-category">{category?.shortName || category?.name || 'منتج طبيعي'}</span>
        <h3 className="product-title">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-desc">{product.shortDescription}</p>
        <div className="product-rating" title="تقييم توضيحي لأغراض العرض فقط">
          <Star size={13} />
          <span>{Number(product.rating || 5).toFixed(1)}</span>
          <span>({product.ratingCount || 0} – بيانات تجريبية)</span>
        </div>
        <div className="product-price-row">
          <span className="product-price">{formatPrice(product.price, settings.currencySymbol)}</span>
          {product.oldPrice > product.price && (
            <span className="product-old-price">{formatPrice(product.oldPrice, settings.currencySymbol)}</span>
          )}
        </div>
        <div className="product-card-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={!isAvailable}
            onClick={() => addToCart(product, 1)}
          >
            <ShoppingBag size={15} />
            {isAvailable ? 'أضف إلى السلة' : 'نفدت الكمية'}
          </button>
          <Link
            href={`/product/${product.slug}`}
            className="icon-btn"
            aria-label={`عرض تفاصيل ${product.name}`}
            title="عرض التفاصيل"
          >
            <Eye size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}
