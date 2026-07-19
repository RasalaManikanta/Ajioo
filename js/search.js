// AURA Live Search Logic

const TRENDING_SEARCHES = ["Wool Blazer", "Silk Midi Dress", "Retro Sneakers", "Prada Handbag", "Trench Coat", "Ethnic Anarkali"];

document.addEventListener("DOMContentLoaded", () => {
  setupLiveSearch();
});

function setupLiveSearch() {
  const searchInputs = document.querySelectorAll(".search-input");
  
  searchInputs.forEach(input => {
    // Create and append results container if it doesn't exist
    let container = input.parentElement.querySelector(".search-results-overlay");
    if (!container) {
      container = document.createElement("div");
      container.className = "search-results-overlay glass-panel anim-fade-in";
      input.parentElement.appendChild(container);
    }
    
    // Bind search typing events
    input.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      renderSearchResults(query, container);
    });
    
    // Hide overlay when clicking outside
    document.addEventListener("click", (e) => {
      if (!input.contains(e.target) && !container.contains(e.target)) {
        container.classList.remove("active");
      }
    });
    
    // Show trending terms when focused but empty
    input.addEventListener("focus", (e) => {
      if (e.target.value.trim() === "") {
        renderTrendingSearches(container);
      }
    });
  });
}

function renderTrendingSearches(container) {
  container.innerHTML = `
    <div class="search-results-header">Trending Searches</div>
    <ul class="search-results-list">
      ${TRENDING_SEARCHES.map(term => `
        <li class="search-result-item trending-item" onclick="selectSearchTerm('${term}')">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
            <polyline points="17 6 23 6 23 12"></polyline>
          </svg>
          <span style="font-size: 0.85rem; font-weight:600; margin-left: 0.5rem;">${term}</span>
        </li>
      `).join("")}
    </ul>
  `;
  container.classList.add("active");
}

function renderSearchResults(query, container) {
  if (query.length < 2) {
    if (query.length === 0) {
      renderTrendingSearches(container);
    } else {
      container.classList.remove("active");
    }
    return;
  }
  
  const matches = PRODUCTS.filter(p => 
    p.title.toLowerCase().includes(query) || 
    p.brand.toLowerCase().includes(query) || 
    p.category.toLowerCase().includes(query)
  ).slice(0, 5); // Limit matches
  
  if (matches.length === 0) {
    container.innerHTML = `
      <div class="search-results-header">No Results Found</div>
      <div style="padding: 1rem; text-align: center; font-size: 0.85rem; color: var(--text-muted);">
        Try searching for "Blazer", "Dress", "Sneakers", or "Prada".
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="search-results-header">Matching Products</div>
      <ul class="search-results-list">
        ${matches.map(p => `
          <li class="search-result-item" onclick="viewSearchProduct('${p.id}')">
            <img src="${p.primaryImage}" class="search-result-thumb" alt="${p.title}" />
            <div class="search-result-info">
              <h5>${p.title}</h5>
              <span>${p.brand} &bull; $${p.price}</span>
            </div>
          </li>
        `).join("")}
      </ul>
    `;
  }
  container.classList.add("active");
}

function selectSearchTerm(term) {
  const searchInputs = document.querySelectorAll(".search-input");
  searchInputs.forEach(input => {
    input.value = term;
    input.dispatchEvent(new Event("input"));
  });
  
  // Custom filter if on a products page, else navigate to home products grid
  const gridSection = document.getElementById("catalog-section") || document.getElementById("new-arrivals-grid");
  if (gridSection) {
    gridSection.scrollIntoView({ behavior: 'smooth' });
    if (typeof handleLiveFilterSearch === 'function') {
      handleLiveFilterSearch(term);
    }
  } else {
    window.location.href = `./index.html?search=${encodeURIComponent(term)}`;
  }
}

function viewSearchProduct(productId) {
  window.location.href = `./product.html?id=${productId}`;
}
