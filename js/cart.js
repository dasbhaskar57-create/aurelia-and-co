/**
 * Aurelia & Co. — Shared Cart, Navigation, Newsletter & Tracking Utilities
 */
(function () {
  const CART_KEY = 'aurelia_cart';
  const ORDER_KEY = 'aurelia_last_order';

  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
  }

  function updateCartBadge() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    document.querySelectorAll('.cart-badge, #cart-count').forEach((el) => {
      el.textContent = totalItems;
    });
  }

  function showToast(message) {
    let toast = document.getElementById('aurelia-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'aurelia-toast';
      toast.className = 'toast-notification';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(window.__aureliaToastTimer);
    window.__aureliaToastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  function generateEventId(prefix) {
    const cleanPrefix = (prefix || 'evt').toLowerCase().replace(/[^a-z0-9]/g, '');
    const randomPart = Math.random().toString(36).slice(2, 10);
    return `${cleanPrefix}_${Date.now()}_${randomPart}`;
  }

  function trackMetaEvent(eventName, params, eventId) {
    const eid = eventId || generateEventId(eventName);
    if (typeof window.fbq === 'function') {
      window.fbq('track', eventName, params || {}, { eventID: eid });
    }
    return eid;
  }

  function addToCart(product, variant, quantity) {
    const qty = quantity || 1;
    const selectedVariant = variant || (product.options && product.options[0]) || 'Standard';
    const cart = getCart();
    const existing = cart.find(
      (item) => String(item.id) === String(product.id) && item.variant === selectedVariant
    );

    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        image: product.image,
        category: product.categoryLabel || product.category,
        variant: selectedVariant,
        quantity: qty
      });
    }

    saveCart(cart);
    showToast(`${product.name} (${selectedVariant}) added to bag.`);

    const eventValue = Number(product.price) * qty;
    const eventId = trackMetaEvent('AddToCart', {
      content_ids: [String(product.id)],
      content_name: product.name,
      content_category: product.categoryLabel || product.category || 'Collection',
      content_type: 'product',
      contents: [
        {
          id: String(product.id),
          quantity: qty,
          item_price: Number(product.price)
        }
      ],
      num_items: qty,
      value: eventValue,
      currency: 'INR'
    });

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'add_to_cart',
      event_id: eventId,
      ecommerce: {
        currency: 'INR',
        value: eventValue,
        items: [
          {
            item_id: String(product.id),
            item_name: product.name,
            item_variant: selectedVariant,
            price: Number(product.price),
            quantity: qty
          }
        ]
      }
    });
  }

  function updateItemQuantity(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
  }

  function removeItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
  }

  function clearCart() {
    localStorage.removeItem(CART_KEY);
    updateCartBadge();
  }

  function saveLastOrder(orderData) {
    localStorage.setItem(ORDER_KEY, JSON.stringify(orderData));
  }

  function getLastOrder() {
    try {
      const raw = localStorage.getItem(ORDER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function bindQuickAddButtons(root) {
    const container = root || document;
    container.querySelectorAll('.btn-add-to-cart').forEach((btn) => {
      if (btn.dataset.bound === 'true') return;
      btn.dataset.bound = 'true';
      btn.addEventListener('click', function () {
        const productId = Number(this.dataset.productId);
        const productName = this.dataset.productName;
        const productPrice = Number(this.dataset.price);
        const catalog = window.AURELIA_PRODUCTS || [];
        const matched =
          catalog.find((p) => p.id === productId) || {
            id: productId || Date.now(),
            name: productName,
            price: productPrice,
            image: this.dataset.image || 'images/watch-lumiere.jpg',
            categoryLabel: 'Collection',
            options: ['Standard']
          };
        addToCart(matched, matched.options ? matched.options[0] : 'Standard', 1);
      });
    });
  }

  function initSharedUI() {
    updateCartBadge();
    bindQuickAddButtons(document);

    // Mobile menu toggle
    const menuBtn = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('primary-nav-links');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
      });
    }

    // Footer newsletter signup (no reload)
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterBtn = document.getElementById('btn-newsletter-submit');
    const newsletterInput = document.getElementById('newsletter-email');
    const newsletterMsg = document.getElementById('newsletter-confirmation');

    function handleNewsletterSubmit(e) {
      if (e) e.preventDefault();
      if (!newsletterInput || !newsletterMsg) return;
      const email = newsletterInput.value.trim();
      if (!email || !email.includes('@')) {
        newsletterMsg.textContent = 'Please enter a valid email address.';
        newsletterMsg.style.color = '#e08b82';
        return;
      }
      newsletterMsg.style.color = '#d9c598';
      newsletterMsg.textContent =
        'Thank you for subscribing. Welcome to the Aurelia & Co. Private List.';
      newsletterInput.value = '';

      const eventId = trackMetaEvent('Subscribe', {
        currency: 'INR',
        value: 0,
        predicted_ltv: 0
      });

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'newsletter_signup',
        event_id: eventId,
        email_domain: email.split('@')[1] || ''
      });
    }

    if (newsletterForm) {
      newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    } else if (newsletterBtn) {
      newsletterBtn.addEventListener('click', handleNewsletterSubmit);
    }
  }

  window.AureliaCart = {
    getCart,
    saveCart,
    updateCartBadge,
    addToCart,
    updateItemQuantity,
    removeItem,
    clearCart,
    saveLastOrder,
    getLastOrder,
    bindQuickAddButtons,
    showToast,
    generateEventId,
    trackMetaEvent
  };

  document.addEventListener('DOMContentLoaded', initSharedUI);
})();
