// Simple cart handling using localStorage. No real payments here—just UI and totals.

const CART_STORAGE_KEY = "artGalleryCartV1";

function readCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function writeCart(items) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  updateCartCountBadge();
}

function addToCart(artworkId, variantId, quantity = 1) {
  const art = artworks.find((a) => a.id === artworkId);
  if (!art) return;
  const variant = art.variants.find((v) => v.id === variantId);
  if (!variant) return;

  const cart = readCart();
  const existing = cart.find(
    (item) => item.artworkId === artworkId && item.variantId === variantId
  );

  if (existing) {
    // For originals and sold-out, force quantity 1
    if (variant.type === "original") {
      existing.quantity = 1;
    } else {
      existing.quantity += quantity;
    }
  } else {
    cart.push({
      artworkId,
      variantId,
      quantity: variant.type === "original" ? 1 : quantity,
    });
  }

  writeCart(cart);
  showToast("Added to cart");
}

function removeFromCart(artworkId, variantId) {
  const cart = readCart().filter(
    (item) => !(item.artworkId === artworkId && item.variantId === variantId)
  );
  writeCart(cart);
}

function clearCart() {
  writeCart([]);
}

function getCartSummary() {
  const cart = readCart();
  let physicalSubtotal = 0;
  let digitalSubtotal = 0;

  const lines = cart.map((item) => {
    const art = artworks.find((a) => a.id === item.artworkId);
    if (!art) return null;
    const variant = art.variants.find((v) => v.id === item.variantId);
    if (!variant) return null;

    const lineTotal = variant.pricePkr * item.quantity;
    const type = variant.type === "digital" ? "digital" : "physical";
    if (type === "digital") digitalSubtotal += lineTotal;
    else physicalSubtotal += lineTotal;

    return {
      ...item,
      art,
      variant,
      lineTotal,
      type,
    };
  }).filter(Boolean);

  const subtotal = physicalSubtotal + digitalSubtotal;
  // Simple placeholder shipping / tax logic; replace with real values or API later.
  const shipping = physicalSubtotal > 0 ? Math.round(physicalSubtotal * 0.03) : 0;
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + shipping + tax;

  return {
    lines,
    subtotal,
    physicalSubtotal,
    digitalSubtotal,
    shipping,
    tax,
    total,
  };
}

function formatPrice(pkr) {
  const value = Number.isFinite(pkr) ? pkr : 0;
  return `${ARTIST.currencySymbol}${value.toLocaleString("en-PK")}`;
}

function updateCartCountBadge() {
  const el = document.querySelector("[data-cart-count]");
  if (!el) return;
  const cart = readCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  el.textContent = count > 0 ? String(count) : "";
  el.style.visibility = count > 0 ? "visible" : "hidden";
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCountBadge();

  document.body.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.matches("[data-add-to-cart]")) {
      const artId = target.getAttribute("data-artwork-id");
      const variantId = target.getAttribute("data-variant-id");
      if (artId && variantId) {
        addToCart(artId, variantId, 1);
      }
    }

    if (target.matches("[data-remove-line]")) {
      const artId = target.getAttribute("data-artwork-id");
      const variantId = target.getAttribute("data-variant-id");
      if (artId && variantId) {
        removeFromCart(artId, variantId);
        if (typeof renderCartPage === "function") {
          renderCartPage();
        }
      }
    }
  });
});

