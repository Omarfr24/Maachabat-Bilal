'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND, CURRENCY, DELIVERY, PAYMENT_METHODS, DEMO_NOTICE } from '../data/config';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { MOCK_ORDERS } from '../data/orders';
import { addCartItem, calculateCartTotals, removeCartItem, updateCartQuantity } from '../services/cartService';
import { createProduct, deleteProduct, slugify, updateProduct } from '../services/productService';
import { createDemoOrder, updateOrderStatus } from '../services/orderService';

const StoreContext = createContext(null);

const DEFAULT_SETTINGS = {
  deliveryFee: DELIVERY.fee,
  paymentMethods: PAYMENT_METHODS,
  announcement: BRAND.announcement,
  currencySymbol: CURRENCY.symbol,
};

const STORAGE_KEYS = {
  cart: 'mb_cart_v1',
  products: 'mb_products_v1',
  categories: 'mb_categories_v1',
  orders: 'mb_orders_v1',
  brand: 'mb_brand_v1',
  settings: 'mb_settings_v1',
  lastOrder: 'mb_last_order_v1',
};

function readStorage(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return undefined;
  }
}

export function StoreProvider({ children }) {
  const [hydrated, setHydrated] = useState(false);
  const [products, setProducts] = useState(PRODUCTS);
  const [categories, setCategories] = useState(CATEGORIES);
  const [orders, setOrders] = useState(MOCK_ORDERS);
  const [cart, setCart] = useState([]);
  const [brand, setBrand] = useState(BRAND);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [lastOrder, setLastOrder] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setProducts(readStorage(STORAGE_KEYS.products, PRODUCTS));
    setCategories(readStorage(STORAGE_KEYS.categories, CATEGORIES));
    setOrders(readStorage(STORAGE_KEYS.orders, MOCK_ORDERS));
    setCart(readStorage(STORAGE_KEYS.cart, []));
    setBrand(readStorage(STORAGE_KEYS.brand, BRAND));
    setSettings({ ...DEFAULT_SETTINGS, ...readStorage(STORAGE_KEYS.settings, {}) });
    setLastOrder(readStorage(STORAGE_KEYS.lastOrder, null));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeStorage(STORAGE_KEYS.products, products);
  }, [hydrated, products]);
  useEffect(() => {
    if (hydrated) writeStorage(STORAGE_KEYS.categories, categories);
  }, [hydrated, categories]);
  useEffect(() => {
    if (hydrated) writeStorage(STORAGE_KEYS.orders, orders);
  }, [hydrated, orders]);
  useEffect(() => {
    if (hydrated) writeStorage(STORAGE_KEYS.cart, cart);
  }, [hydrated, cart]);
  useEffect(() => {
    if (hydrated) writeStorage(STORAGE_KEYS.brand, brand);
  }, [hydrated, brand]);
  useEffect(() => {
    if (hydrated) writeStorage(STORAGE_KEYS.settings, settings);
  }, [hydrated, settings]);
  useEffect(() => {
    if (hydrated) writeStorage(STORAGE_KEYS.lastOrder, lastOrder);
  }, [hydrated, lastOrder]);

  const notify = useCallback((message, tone = 'success') => {
    setToast({ message, tone, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const addToCart = useCallback(
    (product, quantity = 1) => {
      if (!product || !product.available || product.stock <= 0) {
        notify('هذا المنتج غير متوفر حالياً.', 'error');
        return false;
      }
      setCart((current) => addCartItem(current, product, quantity));
      notify(`تمت إضافة «${product.name}» إلى السلة.`);
      return true;
    },
    [notify]
  );

  const updateQuantity = useCallback((productId, quantity) => {
    setCart((current) => {
      const product = products.find((item) => item.id === productId);
      return updateCartQuantity(current, productId, quantity, product?.stock ?? 99);
    });
  }, [products]);

  const removeFromCart = useCallback((productId) => {
    setCart((current) => removeCartItem(current, productId));
    notify('تم حذف المنتج من السلة.');
  }, [notify]);

  const clearCart = useCallback(() => setCart([]), []);

  const createOrder = useCallback(
    (customer) => {
      const payment = settings.paymentMethods.find((method) => method.enabled);
      const order = createDemoOrder({
        cart,
        customer,
        deliveryFee: settings.deliveryFee,
        paymentMethodId: payment?.id || 'cod',
        orders,
      });
      setOrders((current) => [order, ...current]);
      setCart([]);
      setLastOrder(order);
      return order;
    },
    [cart, orders, settings.deliveryFee, settings.paymentMethods]
  );

  const saveProduct = useCallback(
    (input) => {
      if (input.id) {
        setProducts((current) =>
          updateProduct(current, input.id, { ...input, slug: input.slug || slugify(input.name, input.id) })
        );
        notify('تم تحديث المنتج بنجاح.');
      } else {
        const next = createProduct(products, { ...input, slug: slugify(input.name, 'product') });
        setProducts(next);
        notify('تمت إضافة المنتج بنجاح.');
      }
    },
    [products, notify]
  );

  const removeProduct = useCallback(
    (id) => {
      setProducts((current) => deleteProduct(current, id));
      setCart((current) => current.filter((item) => item.productId !== id));
      notify('تم حذف المنتج.');
    },
    [notify]
  );

  const setProductAvailability = useCallback(
    (id, available) => {
      setProducts((current) => updateProduct(current, id, { available }));
      notify(available ? 'تم تفعيل توفر المنتج.' : 'تم إيقاف توفر المنتج.');
    },
    [notify]
  );

  const saveCategory = useCallback(
    (input) => {
      if (input.id) {
        setCategories((current) =>
          current.map((category) => (category.id === input.id ? { ...category, ...input } : category))
        );
        notify('تم تحديث التصنيف.');
      } else {
        const id = slugify(input.name, 'category');
        setCategories((current) => [
          ...current,
          {
            id,
            name: input.name,
            shortName: input.shortName || input.name,
            description: input.description || '',
            image: input.image || '/images/herbs-table.jpg',
            icon: 'leaf',
          },
        ]);
        notify('تمت إضافة التصنيف.');
      }
    },
    [notify]
  );

  const removeCategory = useCallback(
    (id) => {
      setCategories((current) => current.filter((category) => category.id !== id));
      setProducts((current) =>
        current.map((product) =>
          product.categoryId === id ? { ...product, categoryId: categories[0]?.id || 'natural-foods' } : product
        )
      );
      notify('تم حذف التصنيف ونقل منتجاته إلى تصنيف آخر.');
    },
    [categories, notify]
  );

  const changeOrderStatus = useCallback(
    (orderId, status) => {
      setOrders((current) => updateOrderStatus(current, orderId, status));
      notify('تم تحديث حالة الطلب.');
    },
    [notify]
  );

  const updateBrand = useCallback(
    (patch) => {
      setBrand((current) => ({ ...current, ...patch }));
      notify('تم حفظ إعدادات العلامة التجارية.');
    },
    [notify]
  );

  const updateSettings = useCallback(
    (patch) => {
      setSettings((current) => ({ ...current, ...patch }));
      notify('تم حفظ إعدادات المتجر.');
    },
    [notify]
  );

  const totals = useMemo(
    () => calculateCartTotals(cart, settings.deliveryFee),
    [cart, settings.deliveryFee]
  );

  const value = useMemo(
    () => ({
      hydrated,
      brand,
      demoNotice: DEMO_NOTICE,
      delivery: DELIVERY,
      settings,
      products,
      categories,
      orders,
      cart,
      totals,
      lastOrder,
      toast,
      notify,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      createOrder,
      saveProduct,
      removeProduct,
      setProductAvailability,
      saveCategory,
      removeCategory,
      changeOrderStatus,
      updateBrand,
      updateSettings,
      dismissToast: () => setToast(null),
    }),
    [
      hydrated, brand, settings, products, categories, orders, cart, totals, lastOrder, toast,
      notify, addToCart, updateQuantity, removeFromCart, clearCart, createOrder, saveProduct,
      removeProduct, setProductAvailability, saveCategory, removeCategory, changeOrderStatus,
      updateBrand, updateSettings,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used inside StoreProvider');
  return context;
}
