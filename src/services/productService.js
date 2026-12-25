export function slugify(value, fallback = 'item') {
  const base = String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  return base || `${fallback}-${Date.now().toString(36)}`;
}

export function filterProducts(
  products,
  { category = 'all', query = '', sort = 'featured', inStockOnly = false } = {}
) {
  let result = products.filter((product) => product.published !== false);

  if (category && category !== 'all') {
    result = result.filter((product) => product.categoryId === category);
  }

  const normalized = query.trim().toLowerCase();
  if (normalized) {
    result = result.filter((product) => {
      const haystack = [
        product.name,
        product.shortDescription,
        product.description,
        ...(product.ingredients || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }

  if (inStockOnly) {
    result = result.filter((product) => product.available && product.stock > 0);
  }

  const sorted = [...result];
  switch (sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'popular':
      sorted.sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0) || b.rating - a.rating);
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      sorted.sort((a, b) => String(b.id).localeCompare(String(a.id)));
      break;
    default:
      sorted.sort(
        (a, b) =>
          (b.featured ? 1 : 0) - (a.featured ? 1 : 0) ||
          (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0)
      );
  }
  return sorted;
}

export function getProductBySlug(products, slug) {
  return products.find((product) => product.slug === slug) || null;
}

export function getRelatedProducts(products, product, limit = 4) {
  return products
    .filter((item) => item.published !== false && item.id !== product.id)
    .sort(
      (a, b) =>
        (b.categoryId === product.categoryId ? 1 : 0) -
        (a.categoryId === product.categoryId ? 1 : 0)
    )
    .slice(0, limit);
}

export function createProduct(products, input) {
  const id = `p-${Date.now().toString(36)}`;
  const slug = input.slug || `${id}`;
  const product = {
    id,
    slug,
    name: '',
    shortDescription: '',
    description: '',
    price: 0,
    oldPrice: null,
    categoryId: 'natural-foods',
    images: ['/images/herbs-table.jpg'],
    weight: '',
    ingredients: [],
    usage: '',
    rating: 5,
    ratingCount: 0,
    stock: 0,
    available: true,
    published: true,
    featured: false,
    bestseller: false,
    badge: null,
    ...input,
    id,
    slug,
  };
  return [product, ...products];
}

export function updateProduct(products, id, patch) {
  return products.map((product) => (product.id === id ? { ...product, ...patch, id: product.id } : product));
}

export function deleteProduct(products, id) {
  return products.filter((product) => product.id !== id);
}
