export function getCartKey(userId) {
  if (typeof window === 'undefined') return 'cart';
  const uid = userId || localStorage.getItem('userId');
  return uid ? `cart_${uid}` : 'cart';
}

function dispatchCartEvent() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('cartUpdated'));
  }
}

export function getCart(userId) {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(getCartKey(userId));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToCart(product, userId) {
  if (typeof window === 'undefined') return;
  try {
    const key = getCartKey(userId);
    const cart = getCart(userId);
    const idx = cart.findIndex((item) => item._id === product._id);
    if (idx !== -1) {
      cart[idx].qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    localStorage.setItem(key, JSON.stringify(cart));
    dispatchCartEvent();
  } catch {
    // fail silently
  }
}

export function removeFromCart(id, userId) {
  if (typeof window === 'undefined') return;
  try {
    const key = getCartKey(userId);
    const cart = getCart(userId).filter((item) => item._id !== id);
    localStorage.setItem(key, JSON.stringify(cart));
    dispatchCartEvent();
  } catch {
    // fail silently
  }
}

export function clearCart(userId) {
  if (typeof window === 'undefined') return;
  try {
    const key = getCartKey(userId);
    localStorage.removeItem(key);
    dispatchCartEvent();
  } catch {
    // fail silently
  }
}
