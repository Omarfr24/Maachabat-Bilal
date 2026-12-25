'use client';

import Link from 'next/link';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { formatPrice } from '../../../lib/format';

export default function CartPage() {
  const { cart, totals, settings, updateQuantity, removeFromCart, hydrated } = useStore();

  if (!hydrated) {
    return <div className="container section">جارٍ تحميل السلة...</div>;
  }

  return (
    <section className="section-sm">
      <div className="container">
        <div className="breadcrumbs">
          <Link href="/">الرئيسية</Link>
          <span>/</span>
          <span>سلة التسوق</span>
        </div>
        <div className="section-head">
          <div>
            <span className="section-eyebrow">طلبك</span>
            <h1 className="section-title">سلة التسوق</h1>
          </div>
          {cart.length > 0 && <Link href="/shop" className="text-link">متابعة التسوق</Link>}
        </div>

        {cart.length === 0 ? (
          <div className="empty-state">
            <ShoppingBag size={38} />
            <h3>سلتك فارغة حالياً</h3>
            <p>تصفّح منتجاتنا الطبيعية وأضف ما يعجبك إلى السلة لتجربة خطوات الطلب.</p>
            <Link href="/shop" className="btn btn-primary">اكتشف المنتجات</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cart.map((item) => {
                return (
                  <article key={item.productId} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div>
                      <Link href={`/product/${item.slug}`} className="cart-item-title">{item.name}</Link>
                      <p className="cart-item-meta">
                        {item.weight ? `${item.weight} · ` : ''}{formatPrice(item.price, settings.currencySymbol)} للقطعة
                      </p>
                      <div className="cart-item-controls">
                        <div className="qty-control">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            aria-label={`تقليل كمية ${item.name}`}
                          >
                            <Minus size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            aria-label={`زيادة كمية ${item.name}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => removeFromCart(item.productId)}
                        >
                          <Trash2 size={15} /> حذف
                        </button>
                      </div>
                    </div>
                    <div className="cart-item-end">
                      <span className="cart-item-price">{formatPrice(item.price * item.quantity, settings.currencySymbol)}</span>
                    </div>
                  </article>
                );
              })}
              <div style={{ marginTop: '0.5rem' }}>
                <Link href="/shop" className="text-link">← متابعة التسوق وإضافة منتجات أخرى</Link>
              </div>
            </div>

            <aside className="summary-box">
              <h2 className="panel-title">ملخص الطلب</h2>
              <div className="summary-row">
                <span>عدد القطع</span>
                <strong>{totals.count}</strong>
              </div>
              <div className="summary-row">
                <span>المجموع الفرعي</span>
                <strong>{formatPrice(totals.subtotal, settings.currencySymbol)}</strong>
              </div>
              <div className="summary-row">
                <span>رسوم التوصيل (تجريبية)</span>
                <strong>{formatPrice(totals.deliveryFee, settings.currencySymbol)}</strong>
              </div>
              <div className="summary-row total">
                <span>الإجمالي</span>
                <span>{formatPrice(totals.total, settings.currencySymbol)}</span>
              </div>
              <div className="summary-actions">
                <Link href="/checkout" className="btn btn-primary btn-block btn-lg">
                  إتمام الطلب
                  <ArrowLeft size={17} />
                </Link>
                <Link href="/shop" className="btn btn-outline btn-block">متابعة التسوق</Link>
              </div>
              <p className="summary-note">
                <Truck size={14} style={{ verticalAlign: 'middle', marginInlineEnd: '0.3rem' }} />
                الدفع عند الاستلام فقط في هذه النسخة. جميع المبالغ والرسوم لأغراض العرض التجريبي.
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
