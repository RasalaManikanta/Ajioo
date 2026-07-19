// AURA Cart Controller

let cart = JSON.parse(localStorage.getItem("aura_cart")) || [];
let activeCoupon = JSON.parse(localStorage.getItem("aura_coupon")) || null;

// Save to storage
function saveCart() {
  localStorage.setItem("aura_cart", JSON.stringify(cart));
  updateCartBadges();
}

// Add Item
function addToCart(productId, quantity = 1, size = null, color = null) {
  const prod = getProductById(productId);
  if (!prod) return false;
  
  // Set default size and color if not specified
  const chosenSize = size || prod.sizes[0];
  const chosenColor = color || prod.colors[0];
  
  const existingItemIndex = cart.findIndex(item => 
    item.id === productId && item.size === chosenSize && item.color === chosenColor
  );
  
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({
      id: prod.id,
      title: prod.title,
      brand: prod.brand,
      price: prod.price,
      originalPrice: prod.originalPrice,
      discount: prod.discount,
      image: prod.primaryImage,
      size: chosenSize,
      color: chosenColor,
      quantity: quantity
    });
  }
  
  saveCart();
  showToast(`${prod.title} added to cart!`);
  return true;
}

// Remove Item
function removeFromCart(productId, size, color) {
  cart = cart.filter(item => 
    !(item.id === productId && item.size === size && item.color === color)
  );
  saveCart();
  showToast("Item removed from cart");
  // If on cart page, trigger re-render
  if (typeof renderCartPage === 'function') {
    renderCartPage();
  }
}

// Update Quantity
function updateQuantity(productId, size, color, quantity) {
  const itemIndex = cart.findIndex(item => 
    item.id === productId && item.size === size && item.color === color
  );
  
  if (itemIndex > -1) {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
    } else {
      cart[itemIndex].quantity = quantity;
      saveCart();
      if (typeof renderCartPage === 'function') {
        renderCartPage();
      }
    }
  }
}

// Update cart counter bubble on header
function updateCartBadges() {
  const badgeCounts = document.querySelectorAll(".cart-count-badge");
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  
  badgeCounts.forEach(badge => {
    badge.textContent = totalItems;
    if (totalItems === 0) {
      badge.style.display = "none";
    } else {
      badge.style.display = "flex";
    }
  });
}

// Coupon validation
const COUPONS = {
  "AURA10": 0.10, // 10% off
  "LUXE20": 0.20, // 20% off
  "FIRST30": 0.30 // 30% off
};

function applyCoupon(code) {
  const cleanCode = code.toUpperCase().trim();
  if (COUPONS[cleanCode]) {
    activeCoupon = {
      code: cleanCode,
      discountPct: COUPONS[cleanCode]
    };
    localStorage.setItem("aura_coupon", JSON.stringify(activeCoupon));
    showToast(`Promo Code ${cleanCode} applied!`);
    if (typeof renderCartPage === 'function') {
      renderCartPage();
    }
    return true;
  } else {
    showToast("Invalid Promo Code", "error");
    return false;
  }
}

function removeCoupon() {
  activeCoupon = null;
  localStorage.removeItem("aura_coupon");
  showToast("Promo Code removed");
  if (typeof renderCartPage === 'function') {
    renderCartPage();
  }
}

// Totals Calculation
function calculateCartTotals() {
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  let discountAmount = 0;
  
  if (activeCoupon) {
    discountAmount = subtotal * activeCoupon.discountPct;
  }
  
  const discountedSubtotal = subtotal - discountAmount;
  
  // Luxury Delivery rules: Free shipping above $300, else $15
  const shipping = subtotal > 300 || subtotal === 0 ? 0 : 15;
  
  // Tax rule: 18% GST on clothing
  const gst = discountedSubtotal * 0.18;
  const total = discountedSubtotal + shipping + gst;
  
  return {
    subtotal,
    discountAmount,
    shipping,
    gst,
    total
  };
}

// Curved Fly-to-Cart Animation
function animateFlyToCart(startElement, targetSelector = ".cart-icon-wrapper") {
  const target = document.querySelector(targetSelector);
  if (!startElement || !target) return;
  
  const startRect = startElement.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  
  // Create animated element
  const flyItem = document.createElement("img");
  
  // Find img inside card or use placeholder
  const cardImg = startElement.querySelector("img");
  flyItem.src = cardImg ? cardImg.src : "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=100";
  flyItem.className = "cart-fly-item";
  
  // Set initial position
  flyItem.style.left = `${startRect.left + startRect.width/2 - 25}px`;
  flyItem.style.top = `${startRect.top + startRect.height/2 - 25}px`;
  
  document.body.appendChild(flyItem);
  
  // Forces reflow
  flyItem.offsetWidth;
  
  // Move to target with curve
  flyItem.style.transform = `translate(${targetRect.left - startRect.left - startRect.width/2 + 25}px, ${targetRect.top - startRect.top - startRect.height/2 + 25}px) scale(0.1)`;
  flyItem.style.opacity = "0.3";
  
  setTimeout(() => {
    flyItem.remove();
    // Bounce effect on cart badge
    target.classList.add("anim-bounce");
    setTimeout(() => {
      target.classList.remove("anim-bounce");
    }, 1000);
  }, 800);
}

// Initial update on page load
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadges();
});
