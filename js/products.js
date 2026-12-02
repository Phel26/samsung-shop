// Product catalogue. Prices are sample values in USD, not official Samsung prices.
// Specs are short summaries; check them against Samsung's website before submitting.
const PRODUCTS = [
  // ----- Phones: Galaxy S series -----
  { id: 1, image: "images/s22.jpg", fallback: "images/phone.svg", name: "Galaxy S22", category: "Phones", price: 599, hue: 215, featured: false, specs: "6.1\" display · 50MP camera · 3700mAh", description: "Compact flagship from 2022." },
  { id: 2, image: "images/s22-ultra.jpg", fallback: "images/phone.svg", name: "Galaxy S22 Ultra", category: "Phones", price: 799, hue: 225, featured: false, specs: "6.8\" display · 108MP camera · built-in S Pen", description: "Big screen phone with a built-in S Pen." },
  { id: 3, image: "images/s23.jpg", fallback: "images/phone.svg", name: "Galaxy S23", category: "Phones", price: 699, hue: 220, featured: false, specs: "6.1\" display · 50MP camera · 3900mAh", description: "Compact flagship with a fast chip." },
  { id: 4, image: "images/s23-ultra.jpg", fallback: "images/phone.svg", name: "Galaxy S23 Ultra", category: "Phones", price: 999, hue: 230, featured: true, specs: "6.8\" display · 200MP camera · 5000mAh · S Pen", description: "Top camera and S Pen in one phone." },
  { id: 5, image: "images/s24.jpg", fallback: "images/phone.svg", name: "Galaxy S24", category: "Phones", price: 799, hue: 210, featured: false, specs: "6.2\" display · 50MP camera · Galaxy AI", description: "Flagship with Galaxy AI features." },
  { id: 6, image: "images/s24-ultra.jpg", fallback: "images/phone.svg", name: "Galaxy S24 Ultra", category: "Phones", price: 1199, hue: 235, featured: true, specs: "6.8\" display · 200MP camera · titanium frame · S Pen", description: "Premium titanium design with S Pen." },
  { id: 7, image: "images/s25.jpg", fallback: "images/phone.svg", name: "Galaxy S25", category: "Phones", price: 799, hue: 205, featured: false, specs: "6.2\" display · 50MP camera · Snapdragon 8 Elite", description: "Latest compact flagship." },
  { id: 8, image: "images/s25-ultra.jpg", fallback: "images/phone.svg", name: "Galaxy S25 Ultra", category: "Phones", price: 1299, hue: 240, featured: true, specs: "6.9\" display · 200MP camera · Snapdragon 8 Elite · S Pen", description: "Largest screen and best camera in the S25 range." },
  // ----- Phones: foldables -----
  { id: 9, image: "images/z-fold5.jpg", fallback: "images/fold.svg", name: "Galaxy Z Fold5", category: "Phones", price: 1299, hue: 250, featured: false, specs: "7.6\" inner screen · 6.2\" cover screen", description: "Folds open into a tablet-sized screen." },
  { id: 10, image: "images/z-fold6.jpg", fallback: "images/fold.svg", name: "Galaxy Z Fold6", category: "Phones", price: 1599, hue: 255, featured: false, specs: "7.6\" inner screen · 6.3\" cover screen · Galaxy AI", description: "Slimmer, lighter foldable with Galaxy AI." },
  { id: 11, image: "images/z-flip5.jpg", fallback: "images/fold.svg", name: "Galaxy Z Flip5", category: "Phones", price: 699, hue: 280, featured: false, specs: "6.7\" inner screen · 3.4\" cover screen", description: "Pocket-sized flip phone with a big cover screen." },
  { id: 12, image: "images/z-flip6.jpg", fallback: "images/fold.svg", name: "Galaxy Z Flip6", category: "Phones", price: 899, hue: 285, featured: false, specs: "6.7\" inner screen · 3.4\" cover screen · Galaxy AI", description: "Flip phone with a better camera and Galaxy AI." },
  // ----- Phones: Galaxy A series -----
  { id: 14, image: "images/a35.jpg", fallback: "images/phone.svg", name: "Galaxy A35", category: "Phones", price: 379, hue: 200, featured: false, specs: "6.6\" display · 50MP camera · 5000mAh", description: "Mid-range phone with a smooth screen." },
  // ----- Tablets -----
  { id: 17, image: "images/tab-s9.jpg", fallback: "images/tablet.svg", name: "Galaxy Tab S9", category: "Tablets", price: 799, hue: 230, featured: false, specs: "11\" AMOLED · S Pen included", description: "Premium tablet with an S Pen." },
  { id: 18, image: "images/tab-s9-ultra.jpg", fallback: "images/tablet.svg", name: "Galaxy Tab S9 Ultra", category: "Tablets", price: 1199, hue: 235, featured: true, specs: "14.6\" AMOLED · S Pen included", description: "Huge screen for drawing and multitasking." },
  // ----- Wearables -----
  { id: 19, image: "images/watch7.jpg", fallback: "images/watch.svg", name: "Galaxy Watch7", category: "Wearables", price: 299, hue: 160, featured: false, specs: "40mm or 44mm · sleep and heart tracking", description: "Fitness and health tracking on your wrist." },
  { id: 20, image: "images/watch-ultra.jpg", fallback: "images/watch.svg", name: "Galaxy Watch Ultra", category: "Wearables", price: 649, hue: 165, featured: false, specs: "47mm · titanium case · long battery life", description: "Tough watch for outdoor sports." },
  // ----- Audio -----
  { id: 22, image: "images/buds-fe.jpg", fallback: "images/buds.svg", name: "Galaxy Buds FE", category: "Audio", price: 99, hue: 300, featured: false, specs: "Active noise cancelling · up to 30 hours with case", description: "Affordable earbuds with noise cancelling." },
  { id: 23, image: "images/buds3.jpg", fallback: "images/buds.svg", name: "Galaxy Buds3", category: "Audio", price: 179, hue: 270, featured: false, specs: "Blade design · noise cancelling", description: "Wireless earbuds with a new stem design." },
  { id: 24, image: "images/buds3-pro.jpg", fallback: "images/buds.svg", name: "Galaxy Buds3 Pro", category: "Audio", price: 249, hue: 275, featured: true, specs: "Adaptive noise cancelling · hi-fi sound", description: "Top earbuds with the best sound." },
  
];
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
function formatPrice(n) { return "$" + n.toFixed(2); }
function productMedia(p) {
  if (p.image) return `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='${p.fallback}'">`;
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}
function productCard(p) {
  return `
  <article class="card">
    <div class="card-media">${productMedia(p)}</div>
    <div class="card-body">
      <p class="card-cat">${p.category}</p>
      <h3 class="card-title">${p.name}</h3>
      <p class="card-specs">${p.specs}</p>
      <p class="card-desc">${p.description}</p>
      <div class="card-foot"><span class="price">${formatPrice(p.price)}</span>
      <button class="btn btn-small" data-add="${p.id}">Add to cart</button></div>
    </div>
  </article>`;
}