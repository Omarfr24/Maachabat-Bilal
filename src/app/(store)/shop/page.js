import { Suspense } from 'react';
import ShopClient from '../../../components/shop/ShopClient';

export const metadata = {
  title: 'المتجر',
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container section">جارٍ تحميل المنتجات...</div>}>
      <ShopClient />
    </Suspense>
  );
}
