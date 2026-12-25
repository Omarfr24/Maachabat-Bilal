'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Banknote, CheckCircle2, Package, ShoppingBag, Star, Truck, XCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../lib/format';
import { getRelatedProducts } from '../../services/productService';
import ProductCard from '../common/ProductCard';

export default function ProductDetailClient({ slug }) {
  const router = useRouter();
  const { products, categories, settings, delivery, addToCart, notify } = useStore();
  const product = products.find((item) => item.slug === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
  }, [slug]);

  if (!product) {
    return (
      <div className="container section">
        <div className="empty-state">
          <Package size={36} />
          <h3>المنتج غير موجود</h3>
          <p>ربما تم حذف المنتج أو تغيير رابطه. يمكنك العودة إلى المتجر لاكتشاف المنتجات المتاحة.</p>
          <Link href="/shop" className="btn btn-primary">العودة إلى المتجر</Link>
        </div>
      </div>
    );
  }

  const category = categories.find((item) => item.id === product.categoryId);
  const images = product.images?.length ? product.images : ['/images/herbs-table.jpg'];
  const isAvailable = product.available && product.stock > 0;
  const related = getRelatedProducts(products, product, 4);
  const cod = settings.paymentMethods.find((method) => method.id === 'cod' && method.enabled);

  function handleBuyNow() {
    if (!isAvailable) {
      notify('هذا المنتج غير متوفر حالياً.', 'error');
      return;
    }
    if (addToCart(product, quantity)) {
      router.push('/checkout');
    }
  }

  return (
    <>
      <div className="container section-sm">
        <nav className="breadcrumbs" aria-label="مسار التنقل">
          <Link href="/">الرئيسية</Link>
          <span>/</span>
          <Link href="/shop">المتجر</Link>
          {category && (
            <>
              <span>/</span>
              <Link href={`/shop?category=${category.id}`}>{category.name}</Link>
            </>
          )}
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-detail-grid">
          <div>
            <div className="gallery-main">
              <img src={images[activeImage]} alt={`${product.name} – صورة ${activeImage + 1}`} />
            </div>
            {images.length > 1 && (
              <div className="gallery-thumbs">
                {images.map((image, index) => (
                  <button
                    key={image + index}
                    type="button"
                    className={`gallery-thumb ${activeImage === index ? 'active' : ''}`}
                    onClick={() => setActiveImage(index)}
                    aria-label={`عرض الصورة ${index + 1}`}
                  >
                    <img src={image} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="detail-badges">
              {category && <span className="badge badge-info">{category.name}</span>}
              {product.badge && <span className="badge">{product.badge}</span>}
              {product.oldPrice > product.price && <span className="badge badge-warning">تخفيض</span>}
            </div>
            <h1 className="detail-title">{product.name}</h1>
            <p className="detail-short">{product.shortDescription}</p>

            <div className="detail-meta">
              <span><Star size={15} fill="#D6A441" color="#D6A441" /> {Number(product.rating || 5).toFixed(1)} (تقييم تجريبي)</span>
              {product.weight && <span><Package size={15} /> الوزن / الحجم: {product.weight}</span>}
            </div>

            <div className="detail-price-box">
              <span className="detail-price">{formatPrice(product.price, settings.currencySymbol)}</span>
              {product.oldPrice > product.price && (
                <span className="detail-old-price">{formatPrice(product.oldPrice, settings.currencySymbol)}</span>
              )}
            </div>

            <div className={`detail-availability ${isAvailable ? 'in' : 'out'}`}>
              {isAvailable ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
              {isAvailable ? `متوفر (${product.stock} قطعة)` : 'غير متوفر حالياً'}
            </div>

            <div className="detail-buy-row">
              <div className="qty-control" aria-label="اختيار الكمية">
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  disabled={!isAvailable || quantity <= 1}
                  aria-label="تقليل الكمية"
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.min(product.stock || 99, current + 1))}
                  disabled={!isAvailable || quantity >= (product.stock || 99)}
                  aria-label="زيادة الكمية"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!isAvailable}
                onClick={() => addToCart(product, quantity)}
              >
                <ShoppingBag size={17} />
                {isAvailable ? 'أضف إلى السلة' : 'غير متوفر'}
              </button>
              <button
                type="button"
                className="btn btn-forest"
                disabled={!isAvailable}
                onClick={handleBuyNow}
              >
                اشترِ الآن
              </button>
            </div>

            <div className="detail-info-list">
              <div>
                <h3>وصف المنتج</h3>
                <p>{product.description}</p>
              </div>
              {product.ingredients?.length > 0 && (
                <div>
                  <h3>المكوّنات</h3>
                  <div className="ingredient-tags">
                    {product.ingredients.map((ingredient) => (
                      <span key={ingredient} className="badge">{ingredient}</span>
                    ))}
                  </div>
                </div>
              )}
              {product.usage && (
                <div>
                  <h3>طريقة الاستخدام المقترحة</h3>
                  <p>{product.usage}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="delivery-info-strip">
          <div className="delivery-info-item">
            <Truck size={22} />
            <div>
              <strong>التوصيل لجميع أنحاء المغرب</strong>
              <span>{delivery.estimatedDays} · رسوم توضيحية: {formatPrice(settings.deliveryFee, settings.currencySymbol)}</span>
            </div>
          </div>
          <div className="delivery-info-item">
            <Banknote size={22} />
            <div>
              <strong>{cod ? cod.label : 'الدفع عند الاستلام'}</strong>
              <span>{cod?.description || 'ادفع عند استلام طلبك.'}</span>
            </div>
          </div>
          <div className="delivery-info-item">
            <Package size={22} />
            <div>
              <strong>معلومات واضحة</strong>
              <span>المكوّنات والوزن مذكوران في صفحة المنتج. لا توجد ادعاءات علاجية.</span>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section" style={{ background: '#F3EFE5' }}>
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-eyebrow">قد يعجبك أيضاً</span>
                <h2 className="section-title">منتجات ذات صلة</h2>
              </div>
              <Link href="/shop" className="text-link">عرض كل المنتجات</Link>
            </div>
            <div className="product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
