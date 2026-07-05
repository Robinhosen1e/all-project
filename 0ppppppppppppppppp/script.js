// Demo product data
const PRODUCTS = [
  { id: 1, title: "Essential Cotton Tee", price: 24, category: "tops",
    image: "https://images.unsplash.com/photo-1520975922200-2b0d1a2f2c6f?q=80&w=800&auto=format&fit=crop" },
  { id: 2, title: "Relaxed Linen Shirt", price: 39, category: "tops",
    image: "https://images.unsplash.com/photo-1520974735194-6a4f3a65f3b1?q=80&w=800&auto=format&fit=crop" },
  { id: 3, title: "Tailored Trousers", price: 59, category: "bottoms",
    image: "https://images.unsplash.com/photo-1520975922200-2b0d1a2f2c6f?q=80&w=800&auto=format&fit=crop" },
  { id: 4, title: "Minimalist Denim", price: 69, category: "bottoms",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop" },
  { id: 5, title: "Lightweight Bomber", price: 89, category: "outerwear",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop" },
  { id: 6, title: "Classic Trench", price: 129, category: "outerwear",
    image: "https://images.unsplash.com/photo-1520974735194-6a4f3a65f3b1?q=80&w=800&auto=format&fit=crop" },
  { id: 7, title: "Leather Belt", price: 34, category: "accessories",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop" },
  { id: 8, title: "Wool Beanie", price: 19, category: "accessories",
    image: "https://images.unsplash.com/photo-1520975922200-2b0d1a2f2c6f?q=80&w=800&auto=format&fit=crop" },
];

// Simple cart state
const cart = {
  items: [],
  add(product) {
    const existing = this.items.find(i => i.id === product.id);
    if (existing) existing.qty += 1;
    else this.items.push({ ...product, qty: 1 });
    renderCart();
  },
  remove(id) {
    this.items = this.items.filter(i => i.id !== id);
    renderCart();
  },
  total() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },
  count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  }
};

// DOM helpers
const qs = sel => document.querySelector(sel);
const qsa = sel => Array.from(document.querySelectorAll(sel));

// Initialize common UI
document.addEventListener("DOMContentLoaded", () => {
  setupCartDrawer();
  setupNewsletter();
  setupContactForm();

  // Home: featured products
  const featuredGrid = qs("#featured-grid");
  if (featuredGrid) {
    const featured = PRODUCTS.slice(0, 4);
    featured.forEach(p => featuredGrid.appendChild(productCard(p)));
  }

  // Products page
  const productsGrid = qs("#products-grid");
  if (productsGrid) {
    renderProducts(PRODUCTS);
    setupFilters();
  }
});

// Product card component
function productCard(p) {
  const card = document.createElement("div");
  card.className = "card product-card";
  card.innerHTML = `
    <img src="${p.image}" alt="${p.title}">
    <div class="meta">
      <div>
        <div class="title">${p.title}</div>
        <div class="muted">${capitalize(p.category)}</div>
      </div>
      <div class="price">$${p.price.toFixed(2)}</div>
    </div>
    <div style="margin-top:10px; display:flex; gap:8px;">
      <button class="btn btn-secondary" data-id="${p.id}" data-action="details">Details</button>
      <button class="btn btn-primary" data-id="${p.id}" data-action="add">Add to bag</button>
    </div>
  `;
  card.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const product