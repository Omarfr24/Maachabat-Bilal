import ProductDetailClient from '../../../../components/product/ProductDetailClient';

export default async function ProductPage({ params }) {
  const { slug } = await params;
  return <ProductDetailClient slug={slug} />;
}
