// TrendVault product catalogue. Product photos were supplied by TrendVault.
// Prices are intentionally shown as "Check current price" because listings can change.
const products = [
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
function renderProducts(filter = "all") {
  const visible = products.filter(p => filter === "all" || p.category === filter);
  grid.innerHTML = visible.map(p => {
    const ready = p.affiliateUrl.startsWith("https://");
    const action = ready
      ? `<a class="deal-link" href="${p.affiliateUrl}" target="_blank" rel="sponsored nofollow noopener">View on ${p.merchant} ↗</a>`
      : `<span class="deal-link" title="Affiliate link not configured">Link coming soon</span>`;
    const gallery = p.gallery.map((src, i) => `<button class="product-thumb ${i === 0 ? "selected" : ""}" type="button" data-image="${src}" aria-label="Show product image ${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join("");
    return `<article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-tag">${p.tag}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${p.categoryLabel} · ${p.merchant}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="product-gallery" aria-label="More product photos">${gallery}</div>
        <div class="product-bottom"><span class="price">${p.price}</span>${action}</div>
      </div>
    </article>`;
  }).join("");
  grid.querySelectorAll(".product-thumb").forEach(thumb => {
    thumb.addEventListener("click", () => {
      const card = thumb.closest(".product-card");
      card.querySelector(".product-image").src = thumb.dataset.image;
      card.querySelectorAll(".product-thumb").forEach(t => t.classList.remove("selected"));
      thumb.classList.add("selected");
    });
  });
}
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});
const toggle = document.querySelector(".menu-toggle");
toggle.addEventListener("click", () => {
  const nav = document.querySelector(".desktop-nav");
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".desktop-nav a").forEach(a => a.addEventListener("click", () => {
  document.querySelector(".desktop-nav").classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
