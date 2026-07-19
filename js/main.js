// AURA General Layout & Interaction Controller

// Dark Theme State
let theme = localStorage.getItem("aura_theme") || "light";
document.documentElement.setAttribute("data-theme", theme);

document.addEventListener("DOMContentLoaded", () => {
  // Page Transition Fade In
  initPageTransition();
  
  // Theme Manager Init
  initThemeManager();
  
  // Sticky Navbar Scroll Observer
  initStickyHeader();
  
  // Mobile drawer Hamburger controls
  initMobileDrawer();
  
  // Back to top button triggers
  initBackToTop();
  
  // General details accordion listeners
  initAccordions();
  
  // Bind dynamic event delegated selectors (Quickview modal, general elements)
  initDelegatedEvents();
});

// Toast notification helper
function showToast(message, type = "success") {
  let toastContainer = document.querySelector(".toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.className = "toast-container";
    document.body.appendChild(toastContainer);
  }
  
  const toast = document.createElement("div");
  toast.className = "toast glass-panel";
  
  let iconHtml = `
    <svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  `;
  
  if (type === "error") {
    iconHtml = `
      <svg class="toast-icon" style="color: #ff3333;" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="15" y1="9" x2="9" y2="15"></line>
        <line x1="9" y1="9" x2="15" y2="15"></line>
      </svg>
    `;
  } else if (type === "warning") {
    iconHtml = `
      <svg class="toast-icon" style="color: #ff9900;" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
        <line x1="12" y1="9" x2="12" y2="13"></line>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
      </svg>
    `;
  }
  
  toast.innerHTML = `
    ${iconHtml}
    <div class="toast-message">${message}</div>
    <div class="toast-close" onclick="this.parentElement.remove()">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </div>
  `;
  
  toastContainer.appendChild(toast);
  
  // Slide in
  setTimeout(() => {
    toast.classList.add("show");
  }, 50);
  
  // Auto remove after 3s
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3500);
}

// Sticky Header
function initStickyHeader() {
  const header = document.querySelector(".header-wrapper");
  if (!header) return;
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  
  window.addEventListener("scroll", handleScroll);
  handleScroll(); // Trigger check initially
}

// Mobile Menu toggles
function initMobileDrawer() {
  const burger = document.querySelector(".hamburger");
  const drawer = document.querySelector(".mobile-nav-drawer");
  if (!burger || !drawer) return;
  
  burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    drawer.classList.toggle("active");
  });
  
  // Close drawer if clicking link inside
  drawer.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      burger.classList.remove("active");
      drawer.classList.remove("active");
    });
  });
}

// Back to top button logic
function initBackToTop() {
  const btt = document.getElementById("back-to-top");
  if (!btt) return;
  
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btt.classList.add("visible");
    } else {
      btt.classList.remove("visible");
    }
  });
  
  btt.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Theme controller
function initThemeManager() {
  const togglers = document.querySelectorAll(".theme-toggle");
  
  const updateToggleIcons = (currentTheme) => {
    togglers.forEach(btn => {
      if (currentTheme === "dark") {
        btn.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        `;
      } else {
        btn.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        `;
      }
    });
  };

  updateToggleIcons(theme);
  
  togglers.forEach(btn => {
    btn.addEventListener("click", () => {
      theme = theme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("aura_theme", theme);
      updateToggleIcons(theme);
      showToast(`${theme === 'dark' ? 'Dark' : 'Light'} Mode enabled`);
    });
  });
}

// Accordions logic
function initAccordions() {
  const headers = document.querySelectorAll(".accordion-header");
  headers.forEach(header => {
    header.addEventListener("click", () => {
      const acc = header.parentElement;
      const content = acc.querySelector(".accordion-content");
      
      if (acc.classList.contains("active")) {
        content.style.maxHeight = null;
        acc.classList.remove("active");
      } else {
        // Close others
        const siblingAccs = acc.parentElement.querySelectorAll(".accordion");
        siblingAccs.forEach(sib => {
          if (sib !== acc) {
            sib.classList.remove("active");
            const sibContent = sib.querySelector(".accordion-content");
            if (sibContent) sibContent.style.maxHeight = null;
          }
        });
        
        acc.classList.add("active");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}

// Page Transition
function initPageTransition() {
  const overlay = document.createElement("div");
  overlay.className = "page-transition-overlay";
  document.body.appendChild(overlay);
  
  // Fade out on load
  setTimeout(() => {
    overlay.classList.add("fade-out");
  }, 100);
  
  // Intercept links for fade in
  document.querySelectorAll("a").forEach(link => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("javascript:") || link.getAttribute("target") === "_blank") return;
    
    link.addEventListener("click", (e) => {
      e.preventDefault();
      overlay.classList.remove("fade-out");
      setTimeout(() => {
        window.location.href = href;
      }, 500);
    });
  });
}

// Event Delegations
function initDelegatedEvents() {
  // Wishlist click listeners
  document.body.addEventListener("click", (e) => {
    const wishlistBtn = e.target.closest(".wishlist-btn");
    if (wishlistBtn) {
      e.preventDefault();
      const id = wishlistBtn.getAttribute("data-id");
      toggleWishlist(id);
    }
  });
  
  // Quick View click listeners
  document.body.addEventListener("click", (e) => {
    const quickviewTrigger = e.target.closest(".quickview-trigger");
    if (quickviewTrigger) {
      e.preventDefault();
      const id = quickviewTrigger.getAttribute("data-id");
      openQuickViewModal(id);
    }
  });
}

// Quick View Modal Controller
function openQuickViewModal(productId) {
  const prod = getProductById(productId);
  if (!prod) return;
  
  let modalOverlay = document.querySelector(".quickview-modal-overlay");
  if (!modalOverlay) {
    modalOverlay = document.createElement("div");
    modalOverlay.className = "modal-overlay quickview-modal-overlay";
    document.body.appendChild(modalOverlay);
  }
  
  modalOverlay.innerHTML = `
    <div class="modal-container">
      <button class="modal-close">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <div class="quickview-body">
        <div class="quickview-gallery">
          <img src="${prod.primaryImage}" alt="${prod.title}" />
        </div>
        <div class="quickview-details">
          <span class="product-brand">${prod.brand}</span>
          <h2 style="font-size: 1.8rem;">${prod.title}</h2>
          
          <div class="product-rating">
            <span>&#9733;&#9733;&#9733;&#9733;&#9734;</span>
            <span class="product-rating-count">(${prod.ratingCount} reviews)</span>
          </div>
          
          <div class="product-price-wrapper">
            <span class="product-price" style="font-size: 1.5rem;">$${prod.price}</span>
            <span class="product-original-price" style="font-size: 1.1rem;">$${prod.originalPrice}</span>
            <span class="product-discount" style="font-size: 1rem;">${prod.discount}% OFF</span>
          </div>
          
          <p style="font-size: 0.9rem; color: var(--text-secondary);">${prod.description}</p>
          
          <div style="display:flex; flex-direction:column; gap:0.5rem; margin: 1rem 0;">
            <span style="font-size:0.8rem; font-weight:700; text-transform:uppercase;">Select Size:</span>
            <div style="display:flex; gap:0.5rem;">
              ${prod.sizes.map((s, idx) => `
                <button class="size-bubble" style="border: 1px solid var(--card-border); padding: 0.5rem 1rem; border-radius:50px; font-size:0.85rem; font-weight:600; cursor:pointer;" onclick="selectQuickViewSize(this)">${s}</button>
              `).join("")}
            </div>
          </div>
          
          <div style="display:flex; gap: 1rem; margin-top: 1rem;">
            <button class="btn btn-primary btn-press" style="flex: 1;" onclick="addQuickViewToCart('${prod.id}')">Add To Cart</button>
            <button class="btn btn-secondary" style="flex: 1;" onclick="window.location.href='./product.html?id=${prod.id}'">Details</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Bind close buttons
  const closeBtn = modalOverlay.querySelector(".modal-close");
  closeBtn.addEventListener("click", () => {
    modalOverlay.classList.remove("active");
  });
  
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.remove("active");
  });
  
  // Highlight first size bubble
  const firstBubble = modalOverlay.querySelector(".size-bubble");
  if (firstBubble) firstBubble.classList.add("active-bubble");
  
  // Show Modal
  modalOverlay.classList.add("active");
}

let quickViewSelectedSize = null;
function selectQuickViewSize(bubbleElement) {
  const parent = bubbleElement.parentElement;
  parent.querySelectorAll(".size-bubble").forEach(b => {
    b.style.borderColor = "var(--card-border)";
    b.style.backgroundColor = "transparent";
    b.style.color = "var(--text-primary)";
  });
  
  bubbleElement.style.borderColor = "var(--accent-color)";
  bubbleElement.style.backgroundColor = "var(--accent-color)";
  bubbleElement.style.color = "white";
  quickViewSelectedSize = bubbleElement.textContent;
}

function addQuickViewToCart(productId) {
  const size = quickViewSelectedSize || getProductById(productId).sizes[0];
  addToCart(productId, 1, size);
  
  // Close Modal
  document.querySelector(".quickview-modal-overlay").classList.remove("active");
  
  // Trigger fly-to-cart animation on details box as source
  const gallery = document.querySelector(".quickview-gallery");
  if (gallery) {
    animateFlyToCart(gallery);
  }
}
