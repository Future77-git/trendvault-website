// TrendVault 4.0 — curated product catalogue and discovery interactions.
const products = [
  {
    id: "urevo-strol-2e-pro",
    name: "UREVO Strol 2E Pro Walking Pad",
    category: "lifestyle",
    categoryLabel: "FITNESS & LIFESTYLE",
    merchant: "Amazon",
    description: "A compact walking and running treadmill designed to bring more movement into your everyday routine.",
    price: "Check current price",
    image: "assets/urevo-walk-run.webp",
    gallery: ["assets/urevo-walk-run.webp", "assets/urevo-desk-walking.webp", "assets/urevo-incline.webp", "assets/urevo-music-app.webp", "assets/urevo-running-display.webp", "assets/urevo-folding-storage.webp", "assets/urevo-cushioning.webp", "assets/urevo-progress-tracking.webp"],
    affiliateUrl: "https://link.amazon/B01LwNwl7",
    tag: "ACTIVE LIVING"
  },
  {
    id: "fire-tv-stick-4k-plus",
    name: "Amazon Fire TV Stick 4K Plus",
    category: "home",
    categoryLabel: "HOME ENTERTAINMENT",
    merchant: "Amazon",
    description: "A compact streaming device that brings compatible streaming apps and entertainment to your TV.",
    price: "Check current price",
    image: "assets/fire-tv-4k-plus-product.webp",
    gallery: ["assets/fire-tv-4k-plus-product.webp", "assets/fire-tv-4k-plus-cinematic.webp"],
    affiliateUrl: "https://link.amazon/B05oM5qUG",
    tag: "ENTERTAINMENT FIND"
  },
  {
    id: "bath-mat",
    name: "3D Pebble Memory Sponge Bathroom Mat",
    category: "home",
    categoryLabel: "HOME & LIVING",
    merchant: "AliExpress",
    description: "A soft, pebble-textured bathroom mat with a slow-rebound memory-sponge feel.",
    price: "Check current price",
    image: "assets/mat-main.webp",
    gallery: ["assets/mat-main.webp", "assets/mat-colors.jpg"],
    affiliateUrl: "https://s.click.aliexpress.com/e/_c4D4kxA2",
    tag: "HOME FIND"
  },
  {
    id: "kids-gloves",
    name: "Kids' Winter Grip Gloves",
    category: "kids",
    categoryLabel: "KIDS & SEASONAL",
    merchant: "Amazon",
    description: "Cold-weather gloves with a grippy silicone palm and a water-resistant outer design.",
    price: "Check current price",
    image: "assets/gloves-main.webp",
    gallery: ["assets/gloves-main.webp", "assets/gloves-layers.webp", "assets/gloves-wear.webp", "assets/gloves-scenes.webp"],
    affiliateUrl: "https://link.amazon/A0c1TGaLB",
    tag: "SEASONAL FIND"
  },
  {
    id: "veracosy-slippers",
    name: "VeraCosy Men's Memory Foam Slippers",
    category: "lifestyle",
    categoryLabel: "LIFESTYLE",
    merchant: "Amazon",
    description: "Minimal, moccasin-style house slippers designed for relaxed everyday comfort.",
    price: "Check current price",
    image: "assets/slippers-main.webp",
    gallery: ["assets/slippers-main.webp", "assets/slippers-gift.webp", "assets/slippers-sole.webp"],
    affiliateUrl: "https://link.amazon/B01BfRqLl",
    tag: "COMFORT EDIT"
  }
];

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const countLabel = document.querySelector("#results-count");
let activeFilter = "all";
let searchTerm = "";

function renderProducts() {
  const visible = products.filter(product => {
    const matchesFilter = activeFilter === "all" || product.category === activeFilter;
    const haystack = `${product.name} ${product.categoryLabel} ${product.description} ${product.merchant}`.toLowerCase();
    return matchesFilter && haystack.includes(searchTerm);
  });

  countLabel.textContent = `${String(visible.length).padStart(2, "0")} ${visible.length === 1 ? "DISCOVERY" : "DISCOVERIES"}`;

  if (!visible.length) {
    grid.innerHTML = `<div class="empty-state"><span>✳</span><h3>No finds in this search.</h3><p>Try another word or clear your filters.</p><button type="button" class="clear-search">Clear search</button></div>`;
    grid.querySelector(".clear-search").addEventListener("click", () => {
      searchInput.value = "";
      searchTerm = "";
      activeFilter = "all";
      document.querySelectorAll(".filter").forEach(button => button.classList.toggle("active", button.dataset.filter === "all"));
      renderProducts();
    });
    return;
  }

  grid.innerHTML = visible.map(product => {
    const action = product.affiliateUrl
      ? `<a class="deal-link" href="${product.affiliateUrl}" target="_blank" rel="sponsored nofollow noopener">VIEW ON ${product.merchant.toUpperCase()} ↗</a>`
      : `<span class="deal-link">LINK COMING SOON</span>`;
    const gallery = product.gallery.map((src, index) =>
      `<button class="product-thumb ${index === 0 ? "selected" : ""}" type="button" data-image="${src}" aria-label="Show product image ${index + 1}" aria-pressed="${index === 0}"><img src="${src}" alt="" loading="lazy"></button>`
    ).join("");
    return `<article class="product-card" data-product="${product.id}">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.categoryLabel} · ${product.merchant}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-gallery" aria-label="More product photos">${gallery}</div>
        <div class="product-bottom"><span class="price">${product.price}</span>${action}</div>
      </div>
    </article>`;
  }).join("");

  grid.querySelectorAll(".product-thumb").forEach(thumb => {
    thumb.addEventListener("click", () => {
      const card = thumb.closest(".product-card");
      card.querySelector(".product-image").src = thumb.dataset.image;
      card.querySelectorAll(".product-thumb").forEach(item => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });
      thumb.classList.add("selected");
      thumb.setAttribute("aria-pressed", "true");
    });
  });
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
    renderProducts();
  });
});

searchInput.addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

document.querySelectorAll("[data-jump-filter]").forEach(card => {
  card.addEventListener("click", () => {
    activeFilter = card.dataset.jumpFilter;
    document.querySelectorAll(".filter").forEach(button => button.classList.toggle("active", button.dataset.filter === activeFilter));
    renderProducts();
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
document.querySelectorAll(".desktop-nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape") {
    searchInput.blur();
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
