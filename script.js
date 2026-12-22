// TrendVault product catalogue.
// Replace each placeholder affiliateUrl with your own AliExpress tracking link.
// Only enter a price after checking the live listing and selected variation.
const products = [
  {
    id: "bath-mat",
    name: "3D Pebble Bathroom Mat",
    category: "home",
    categoryLabel: "HOME & LIVING",
    description: "A pebble-textured accent for your bathroom or living space.",
    price: "Check current price",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=85",
    affiliateUrl: "PASTE_BATH_MAT_AFFILIATE_LINK_HERE",
    tag: "HOME FIND"
  },
  {
    id: "kids-gloves",
    name: "Kids' Winter Gloves",
    category: "kids",
    categoryLabel: "KIDS & SEASONAL",
    description: "A cold-weather accessory with sizes listed for ages 3–14.",
    price: "Check current price",
    image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=900&q=85",
    affiliateUrl: "PASTE_KIDS_GLOVES_AFFILIATE_LINK_HERE",
    tag: "SEASONAL FIND"
  },
  {
    id: "verac cosy",
    name: "VeraCosy Men's Memory Foam Slippers",
    category: "lifestyle",
    categoryLabel: "LIFESTYLE",
    description: "Minimal moccasin-style house slippers for relaxed days at home.",
    price: "Check current price",
    image: "assets/verac cosy-slippers.webp",
    affiliateUrl: "PASTE_VERACOSY_AFFILIATE_LINK_HERE",
    tag: "COMFORT EDIT"
  }
];

const grid = document.querySelector("#product-grid");
function renderProducts(filter = "all") {
  const visible = products.filter(p => filter === "all" || p.category === filter);
  grid.innerHTML = visible.map(p => {
    const ready = p.affiliateUrl.startsWith("https://");
    const action = ready
      ? `<a class="deal-link" href="${p.affiliateUrl}" target="_blank" rel="sponsored nofollow noopener">View deal ↗</a>`
      : `<span class="deal-link" title="Add your affiliate link in script.js">Link coming soon</span>`;
    return `<article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-tag">${p.tag}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${p.categoryLabel}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="product-bottom"><span class="price">${p.price}</span>${action}</div>
      </div>
    </article>`;
  }).join("");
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
