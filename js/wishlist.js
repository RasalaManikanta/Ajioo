// AURA Wishlist Controller

let wishlist = JSON.parse(localStorage.getItem("aura_wishlist")) || [];

// Save to storage
function saveWishlist() {
  localStorage.setItem("aura_wishlist", JSON.stringify(wishlist));
  updateWishlistBadges();
  syncHeartIcons();
}

// Toggle Wishlist Status
function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);
  const prod = getProductById(productId);
  if (!prod) return;
  
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast(`${prod.title} removed from wishlist`);
  } else {
    wishlist.push(productId);
    showToast(`${prod.title} added to wishlist!`);
  }
  
  saveWishlist();
  
  // If on wishlist page, trigger re-render
  if (typeof renderWishlistPage === 'function') {
    renderWishlistPage();
  }
}

// Check status
function isInWishlist(productId) {
  return wishlist.includes(productId);
}

// Update wishlist counter bubble on header
function updateWishlistBadges() {
  const badgeCounts = document.querySelectorAll(".wishlist-count-badge");
  const totalItems = wishlist.length;
  
  badgeCounts.forEach(badge => {
    badge.textContent = totalItems;
    if (totalItems === 0) {
      badge.style.display = "none";
    } else {
      badge.style.display = "flex";
    }
  });
}

// Synchronize all wishlist heart button classes on grid cards
function syncHeartIcons() {
  const heartBtns = document.querySelectorAll(".wishlist-btn[data-id]");
  heartBtns.forEach(btn => {
    const id = btn.getAttribute("data-id");
    if (isInWishlist(id)) {
      btn.classList.add("active");
      const icon = btn.querySelector("svg");
      if (icon) icon.setAttribute("fill", "var(--accent-color)");
    } else {
      btn.classList.remove("active");
      const icon = btn.querySelector("svg");
      if (icon) icon.setAttribute("fill", "none");
    }
  });
}

// Move item from Wishlist to Cart
function moveWishlistToCart(productId) {
  const prod = getProductById(productId);
  if (!prod) return;
  
  // Add to cart
  addToCart(productId);
  
  // Remove from wishlist
  wishlist = wishlist.filter(id => id !== productId);
  saveWishlist();
  
  if (typeof renderWishlistPage === 'function') {
    renderWishlistPage();
  }
}

// Initial Sync
document.addEventListener("DOMContentLoaded", () => {
  updateWishlistBadges();
  setTimeout(syncHeartIcons, 100); // Small delay to ensure cards are rendered
});
