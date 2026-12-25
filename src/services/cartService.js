export function addCartItem(cart, product, quantity = 1) {
  const qty = Math.max(1, Number(quantity) || 1);
  const existing = cart.find((item) => item.productId === product.id);
  if (existing) {
    return cart.map((item) =>
      item.productId === product.id
        ? { ...item, quantity: Math.min(Math.max(1, item.quantity + qty), product.stock || 99) }
        : item
    );
  }
  return [
    ...cart,
    {
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || '/images/herbs-table.jpg',
      weight: product.weight,
      quantity: Math.min(qty, product.stock || 99),
    },
  ];
}

export function updateCartQuantity(cart, productId, quantity, stock = 99) {
  const qty = Number(quantity);
  if (qty <= 0) return cart.filter((item) => item.productId !== productId);
  return cart.map((item) =>
    item.productId === productId
      ? { ...item, quantity: Math.min(qty, Math.max(1, stock || 99)) }
      : item
  );
}

export function removeCartItem(cart, productId) {
  return cart.filter((item) => item.productId !== productId);
}

export function calculateCartTotals(cart, deliveryFee = 0) {
  const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
  const count = cart.reduce((sum, item) => sum + Number(item.quantity), 0);
  return {
    subtotal,
    deliveryFee: cart.length > 0 ? Number(deliveryFee) || 0 : 0,
    total: subtotal + (cart.length > 0 ? Number(deliveryFee) || 0 : 0),
    count,
  };
}
