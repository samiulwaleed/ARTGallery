// Shared UI helpers, gallery rendering, filters, and page-specific initializers.

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast._timeoutId);
  showToast._timeoutId = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

function setupHeader() {
  const toggle = document.querySelector("[data-header-toggle]");
  const nav = document.querySelector("[data-site-nav]");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    nav.classList.toggle("is-open");
  });
}

function createArtworkCard(artwork) {
  const primaryImage =
    artwork.images.find((img) => img.isPrimary) || artwork.images[0];
  const firstVariant = artwork.variants[0];
  const soldOut = artwork.availability === "sold" || firstVariant.availability === "sold";

  const badgeLabel = soldOut
    ? "Sold"
    : artwork.type === "digital"
    ? "Digital"
    : artwork.edition?.isLimited
    ? "Limited"
    : "New";

  const card = document.createElement("article");
  card.className = "art-card";
  card.innerHTML = `
    <a href="artwork.html?slug=${encodeURIComponent(artwork.slug)}" aria-label="${artwork.title}">
      <div class="art-card-image-wrap">
        ${
          primaryImage
            ? `<img src="${primaryImage.src}" alt="${primaryImage.alt}">`
            : ""
        }
        <span class="art-card-badge ${
          soldOut ? "art-card-badge-sold" : ""
        }">${badgeLabel}</span>
      </div>
    </a>
    <div class="art-card-body">
      <div class="art-card-title">${artwork.title}</div>
      <div class="art-card-meta">
        ${artwork.medium} ${
          artwork.year ? "· " + artwork.year : ""
        } ${artwork.type === "digital" ? "· Digital download" : ""}
      </div>
      <div class="art-card-price">
        ${
          firstVariant.pricePkr > 0
            ? `${formatPrice(firstVariant.pricePkr)}`
            : "Sold"
        }
      </div>
      <div class="art-card-footer">
        <span class="badge-pill">${
          artwork.availability === "sold"
            ? "Sold Out"
            : artwork.availability === "made_to_order"
            ? "Made to order"
            : "Available"
        }</span>
        <a class="btn btn-secondary" href="artwork.html?slug=${encodeURIComponent(
          artwork.slug
        )}">View</a>
      </div>
    </div>
  `;
  return card;
}

function renderGallery(containerSelector, options = {}) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  const { filterFn = () => true } = options;
  const filtered = artworks.filter(filterFn);

  if (filtered.length === 0) {
    container.innerHTML =
      '<p class="muted mt-md">No artworks match your filters. Try clearing filters or browsing all works.</p>';
    return;
  }

  const grid = document.createElement("div");
  grid.className = "grid grid-3";
  filtered.forEach((art) => {
    grid.appendChild(createArtworkCard(art));
  });

  container.innerHTML = "";
  container.appendChild(grid);
}

function initHomePage() {
  renderGallery("[data-home-featured-grid]", {
    filterFn: (a) => a.featured,
  });

  const collectionsWrap = document.querySelector("[data-home-collections]");
  if (collectionsWrap) {
    const featured = collections.filter((c) => c.isFeatured);
    if (featured.length) {
      const grid = document.createElement("div");
      grid.className = "grid grid-3";
      featured.forEach((c) => {
        const card = document.createElement("article");
        card.className = "art-card";
        card.innerHTML = `
          <a href="collections.html?slug=${encodeURIComponent(c.slug)}">
            <div class="art-card-image-wrap">
              <img src="${c.heroImage}" alt="${c.title}">
            </div>
          </a>
          <div class="art-card-body">
            <div class="art-card-title">${c.title}</div>
            <div class="art-card-meta">${c.description}</div>
            <div class="art-card-footer">
              <span class="badge-pill">Collection</span>
              <a class="btn btn-secondary" href="collections.html?slug=${encodeURIComponent(
                c.slug
              )}">View</a>
            </div>
          </div>
        `;
        grid.appendChild(card);
      });
      collectionsWrap.appendChild(grid);
    }
  }
}

function initShopPage() {
  const mediumSelect = document.querySelector('[data-filter="medium"]');
  const typeSelect = document.querySelector('[data-filter="type"]');
  const availabilitySelect = document.querySelector(
    '[data-filter="availability"]'
  );
  const sortSelect = document.querySelector('[data-filter="sort"]');
  const searchInput = document.querySelector('[data-filter="search"]');

  function applyFilters() {
    const medium = mediumSelect?.value || "";
    const type = typeSelect?.value || "";
    const availability = availabilitySelect?.value || "";
    const sort = sortSelect?.value || "newest";
    const query = (searchInput?.value || "").toLowerCase().trim();

    const synonyms = {
      painting: ["canvas", "oil", "acrylic"],
      print: ["giclée", "giclee", "fine art print"],
      "black and white": ["monochrome"],
    };

    renderGallery("[data-shop-grid]", {
      filterFn: (art) => {
        if (medium && art.medium.toLowerCase().indexOf(medium.toLowerCase()) === -1) {
          return false;
        }
        if (type && art.type !== type) {
          return false;
        }
        if (availability && art.availability !== availability) {
          return false;
        }
        if (query) {
          const haystack = (
            art.title +
            " " +
            art.description +
            " " +
            art.medium +
            " " +
            (art.tags || []).join(" ")
          ).toLowerCase();
          if (!haystack.includes(query)) {
            let matchedSynonym = false;
            Object.keys(synonyms).forEach((key) => {
              if (matchedSynonym) return;
              const list = synonyms[key];
              if (list.some((term) => query.includes(term))) {
                if (haystack.includes(key)) matchedSynonym = true;
              }
            });
            if (!matchedSynonym) return false;
          }
        }
        return true;
      },
    });

    if (sort && sort !== "newest") {
      const list = Array.from(
        document.querySelectorAll("[data-shop-grid] .art-card")
      );
      const grid = document.querySelector("[data-shop-grid] .grid");
      if (!grid) return;
      const sortedArtworks = [...artworks];
      if (sort === "price-asc") {
        sortedArtworks.sort(
          (a, b) => a.variants[0].pricePkr - b.variants[0].pricePkr
        );
      } else if (sort === "price-desc") {
        sortedArtworks.sort(
          (a, b) => b.variants[0].pricePkr - a.variants[0].pricePkr
        );
      }
      grid.innerHTML = "";
      sortedArtworks.forEach((a) => {
        const card = list.find((el) =>
          el.querySelector(`a[href*="${a.slug}"]`)
        );
        if (card) grid.appendChild(card);
      });
    }
  }

  [mediumSelect, typeSelect, availabilitySelect, sortSelect].forEach((el) => {
    if (!el) return;
    el.addEventListener("change", applyFilters);
  });
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      window.clearTimeout(searchInput._timeoutId);
      searchInput._timeoutId = window.setTimeout(applyFilters, 200);
    });
  }

  renderGallery("[data-shop-grid]");
}

function parseQuery() {
  const params = {};
  const search = window.location.search.replace(/^\?/, "");
  search.split("&").forEach((pair) => {
    if (!pair) return;
    const [key, value] = pair.split("=");
    params[decodeURIComponent(key)] = decodeURIComponent(value || "");
  });
  return params;
}

function initArtworkDetailPage() {
  const params = parseQuery();
  const slug = params.slug;
  const art = slug ? findArtworkBySlug(slug) : artworks[0];
  const wrap = document.querySelector("[data-art-detail]");
  if (!wrap) return;

  if (!art) {
    wrap.innerHTML =
      '<p class="muted">Artwork not found. Please return to the <a href="shop.html">Shop</a>.</p>';
    return;
  }

  document.title = art.metaTitle || art.title + " – " + ARTIST.name;

  const primaryImage =
    art.images.find((img) => img.isPrimary) || art.images[0] || null;

  const soldOut = art.availability === "sold";

  const initialVariant =
    art.variants.find((v) => v.availability === "available") || art.variants[0];

  let activeVariantId = initialVariant?.id;

  function render() {
    const variant =
      art.variants.find((v) => v.id === activeVariantId) || initialVariant;
    const isSoldOut =
      art.availability === "sold" || variant.availability === "sold";

    const priceText =
      variant && variant.pricePkr > 0
        ? formatPrice(variant.pricePkr)
        : "Sold";

    wrap.innerHTML = `
      <div class="art-layout">
        <div class="art-detail-media">
          ${
            primaryImage
              ? `<img src="${primaryImage.src}" alt="${primaryImage.alt}">`
              : ""
          }
        </div>
        <div class="art-detail-main">
          <h1 class="art-detail-title">${art.title}</h1>
          <div class="art-detail-price">${priceText}</div>
          ${
            art.priceUsdApprox
              ? `<div class="art-detail-subprice">Approx. $${art.priceUsdApprox.toLocaleString(
                  "en-US"
                )} USD</div>`
              : ""
          }
          <div class="pill-row">
            <span class="pill">${art.medium}${
              art.year ? " · " + art.year : ""
            }</span>
            ${
              art.type === "digital"
                ? '<span class="pill">Digital download</span>'
                : ""
            }
            ${
              art.edition?.isLimited
                ? '<span class="pill pill-limited">Limited edition</span>'
                : ""
            }
            ${
              soldOut
                ? '<span class="pill pill-sold">Sold</span>'
                : art.availability === "made_to_order"
                ? '<span class="pill">Made to order</span>'
                : ""
            }
          </div>

          ${
            art.variants.length
              ? `
          <div class="variant-group">
            <div class="variant-label">Choose option</div>
            <div class="variant-options">
              ${art.variants
                .map(
                  (v) => `
                <button type="button"
                  class="variant-chip ${
                    v.id === activeVariantId ? "is-active" : ""
                  }"
                  data-variant-choice="${v.id}">
                  ${v.sizeLabel || v.finish || "Option"}
                </button>
              `
                )
                .join("")}
            </div>
          </div>
          `
              : ""
          }

          <div class="detail-section-title">About this artwork</div>
          <p class="detail-text">${art.description}</p>

          <div class="detail-section-title">Details</div>
          <div class="detail-meta-grid">
            <div>
              <div class="detail-meta-label">Medium</div>
              <div class="detail-meta-value">${art.medium}</div>
            </div>
            <div>
              <div class="detail-meta-label">Dimensions</div>
              <div class="detail-meta-value">${
                art.dimensionsIn
                  ? `${art.dimensionsIn} (${art.dimensionsCm})`
                  : "Digital file"
              }</div>
            </div>
            <div>
              <div class="detail-meta-label">Type</div>
              <div class="detail-meta-value">${art.type}</div>
            </div>
            <div>
              <div class="detail-meta-label">Availability</div>
              <div class="detail-meta-value">${
                isSoldOut
                  ? "Sold"
                  : art.availability === "made_to_order"
                  ? "Made to order"
                  : art.availability === "preorder"
                  ? "Preorder"
                  : "Available"
              }</div>
            </div>
          </div>

          ${
            art.edition
              ? `
          <div class="detail-section-title">Edition & authenticity</div>
          <p class="detail-text">
            ${
              art.edition.isLimited
                ? `Limited edition of ${art.edition.editionSize}. `
                : "Open edition. "
            }
            ${
              art.edition.signed
                ? "Each piece is signed by the artist. "
                : ""
            }
            ${
              art.edition.coaIncluded
                ? "Includes a certificate of authenticity. "
                : ""
            }
            ${art.edition.editionNote || ""}
          </p>
          `
              : ""
          }

          <p class="notice-text">
            ${
              art.type === "digital"
                ? "Digital downloads are for personal use only. No physical item will be shipped."
                : "Shipping calculated at checkout. Taxes handled by the payment provider where applicable."
            }
          </p>

          <div class="sticky-cta">
            <div class="sticky-cta-inner">
              <div>
                <div class="sticky-cta-price">${priceText}</div>
                ${
                  art.type === "digital"
                    ? '<div class="sticky-cta-sub">Instant digital download</div>'
                    : '<div class="sticky-cta-sub">Ships from United States · PKR</div>'
                }
              </div>
              ${
                isSoldOut
                  ? `
                <button class="btn btn-secondary" type="button" data-open-waitlist>
                  Join waitlist
                </button>
              `
                  : `
                <button class="btn btn-primary" type="button"
                  data-add-to-cart
                  data-artwork-id="${art.id}"
                  data-variant-id="${variant.id}">
                  Add to cart
                </button>
              `
              }
            </div>
          </div>
        </div>
      </div>
    `;

    wrap.querySelectorAll("[data-variant-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeVariantId = btn.getAttribute("data-variant-choice");
        render();
      });
    });

    const waitlistBtn = wrap.querySelector("[data-open-waitlist]");
    if (waitlistBtn) {
      waitlistBtn.addEventListener("click", () => {
        showToast("Waitlist is a demo for now—hook this to a form service.");
      });
    }
  }

  render();
}

function renderCartPage() {
  const linesWrap = document.querySelector("[data-cart-lines]");
  const summaryWrap = document.querySelector("[data-cart-summary]");
  if (!linesWrap || !summaryWrap) return;

  const cart = getCartSummary();

  if (!cart.lines.length) {
    linesWrap.innerHTML =
      '<p class="muted">Your cart is empty. <a href="shop.html">Browse artwork</a>.</p>';
    summaryWrap.innerHTML = `
      <div class="summary-row">
        <span>Subtotal</span>
        <span>${formatPrice(0)}</span>
      </div>
      <p class="summary-note">Add artworks to see shipping and tax estimates.</p>
      <a href="shop.html" class="btn btn-primary">Browse artwork</a>
    `;
    return;
  }

  linesWrap.innerHTML = "";
  cart.lines.forEach((line) => {
    const primaryImage =
      line.art.images.find((img) => img.isPrimary) || line.art.images[0];
    const node = document.createElement("div");
    node.className = "cart-item";
    node.innerHTML = `
      <div class="cart-item-thumb">
        ${
          primaryImage
            ? `<img src="${primaryImage.src}" alt="${primaryImage.alt}">`
            : ""
        }
      </div>
      <div class="cart-item-main">
        <div class="cart-item-title">${line.art.title}</div>
        <div class="cart-item-meta">
          ${line.variant.sizeLabel || ""}${
      line.variant.frameOption ? " · " + line.variant.frameOption : ""
    } · ${line.type === "digital" ? "Digital" : "Physical"}
        </div>
        <button type="button"
          class="cart-item-remove"
          data-remove-line
          data-artwork-id="${line.artworkId}"
          data-variant-id="${line.variantId}">
          Remove
        </button>
      </div>
      <div class="cart-item-price">
        ${formatPrice(line.lineTotal)}
      </div>
    `;
    linesWrap.appendChild(node);
  });

  summaryWrap.innerHTML = `
    <div class="summary-row">
      <span>Items subtotal</span>
      <span>${formatPrice(cart.subtotal)}</span>
    </div>
    <div class="summary-row">
      <span>Estimated shipping</span>
      <span>${formatPrice(cart.shipping)}</span>
    </div>
    <div class="summary-row">
      <span>Estimated tax</span>
      <span>${formatPrice(cart.tax)}</span>
    </div>
    <div class="summary-row summary-row-total">
      <span>Total</span>
      <span>${formatPrice(cart.total)}</span>
    </div>
    <p class="summary-note">
      Digital items do not incur shipping. Final taxes and shipping may vary slightly at payment.
    </p>
    <a href="checkout.html" class="btn btn-primary" style="width:100%; text-align:center;">Proceed to checkout</a>
  `;
}

function initCartPage() {
  renderCartPage();
}

function initCheckoutPage() {
  const summaryTarget = document.querySelector("[data-checkout-summary]");
  const form = document.querySelector("[data-checkout-form]");
  const cart = getCartSummary();

  if (summaryTarget) {
    if (!cart.lines.length) {
      summaryTarget.innerHTML =
        '<p class="muted">Your cart is empty. <a href="shop.html">Browse artwork</a>.</p>';
    } else {
      summaryTarget.innerHTML = `
        <div class="summary-row">
          <span>Items subtotal</span>
          <span>${formatPrice(cart.subtotal)}</span>
        </div>
        <div class="summary-row">
          <span>Estimated shipping</span>
          <span>${formatPrice(cart.shipping)}</span>
        </div>
        <div class="summary-row">
          <span>Estimated tax</span>
          <span>${formatPrice(cart.tax)}</span>
        </div>
        <div class="summary-row summary-row-total">
          <span>Total</span>
          <span>${formatPrice(cart.total)}</span>
        </div>
        <p class="summary-note">
          This demo checkout does not process real payments. Hook this button to Stripe or your chosen provider.
        </p>
      `;
    }
  }

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!cart.lines.length) {
        showToast("Your cart is empty.");
        return;
      }
      showToast("Simulating checkout…");
      setTimeout(() => {
        clearCart();
        window.location.href = "order-confirmation.html";
      }, 800);
    });
  }
}

function initFaqPage() {
  document.querySelectorAll("[data-faq-item]").forEach((item) => {
    const question = item.querySelector("[data-faq-question]");
    if (!question) return;
    question.addEventListener("click", () => {
      item.classList.toggle("is-open");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupHeader();

  const pageType = document.body.getAttribute("data-page");
  switch (pageType) {
    case "home":
      initHomePage();
      break;
    case "shop":
      initShopPage();
      break;
    case "artwork":
      initArtworkDetailPage();
      break;
    case "cart":
      initCartPage();
      break;
    case "checkout":
      initCheckoutPage();
      break;
    case "faq":
      initFaqPage();
      break;
    default:
      break;
  }
});

