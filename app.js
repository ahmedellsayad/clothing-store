const products = [
  { id: 1, name: "Linen Shirt — Sand", category: "Shirts", price: 890, oldPrice: 1090, badge: "BESTSELLER", image: "photo-1603252109303-2751441dd157" },
  { id: 2, name: "Everyday Jacket — Olive", category: "Jackets", price: 1490, oldPrice: 1690, badge: "NEW IN", image: "photo-1551028719-00167b16eac5" },
  { id: 3, name: "Essential Tee — Off White", category: "T-Shirts", price: 490, oldPrice: 590, image: "photo-1521572163474-6864f9cf17ab" },
  { id: 4, name: "Oxford Shirt — Blue", category: "Shirts", price: 790, oldPrice: 990, image: "photo-1596755094514-f87e34085b2c" },
  { id: 5, name: "Light Overshirt — Brown", category: "Jackets", price: 1690, oldPrice: 1890, image: "photo-1591047139829-d91aecb6caea" },
  { id: 6, name: "Cotton Tee — Grey", category: "T-Shirts", price: 450, image: "photo-1503342217505-b0a15ec3261c" },
  { id: 7, name: "Casual Shirt — Navy", category: "Shirts", price: 850, oldPrice: 990, image: "photo-1618354691373-d851c5c3a990" },
  { id: 8, name: "Classic Jacket — Black", category: "Jackets", price: 1790, badge: "THE CLASSIC", image: "photo-1617137968427-85924c800a22" },
  { id: 9, name: "Relaxed Oxford — White", category: "Shirts", price: 820, image: "photo-1620012253295-c15a3e4cbe95" },
  { id: 10, name: "Striped Poplin Shirt", category: "Shirts", price: 940, badge: "NEW IN", image: "photo-1607345366928-199ea26cfe3e" },
  { id: 11, name: "Heavyweight Tee — Black", category: "T-Shirts", price: 520, image: "photo-1523398002811-999ca8dec234" },
  { id: 12, name: "Pocket Tee — Olive", category: "T-Shirts", price: 490, image: "photo-1583743814966-8936f5b7be1a" },
  { id: 13, name: "Classic Tee — Navy", category: "T-Shirts", price: 490, image: "photo-1562157873-818bc0726f68" },
  { id: 14, name: "Utility Jacket — Stone", category: "Jackets", price: 1590, oldPrice: 1790, image: "photo-1544923246-77307dd654cb" },
  { id: 15, name: "Coach Jacket — Navy", category: "Jackets", price: 1450, image: "photo-1548883354-7622d03aca27" },
  { id: 16, name: "Straight Chinos — Sand", category: "Pants", price: 990, oldPrice: 1190, badge: "BESTSELLER", image: "photo-1473966968600-fa801b869a1a" },
  { id: 17, name: "Everyday Chinos — Olive", category: "Pants", price: 1050, image: "photo-1624378439575-d8705ad7ae80" },
  { id: 18, name: "Relaxed Pants — Charcoal", category: "Pants", price: 1190, image: "photo-1517438476312-10d79c077509" },
  { id: 19, name: "Straight Denim — Dark Blue", category: "Pants", price: 1290, image: "photo-1542272604-787c3835535d" },
  { id: 20, name: "Everyday Shirt & Chinos", category: "Outfits", price: 1690, outfit: "Oxford Shirt + Sand Chinos", badge: "READY TO WEAR", image: "photo-1617137968427-85924c800a22" },
  { id: 21, name: "Weekend Tee & Denim", category: "Outfits", price: 1490, oldPrice: 1690, outfit: "Cotton Tee + Dark Denim", image: "photo-1515886657613-9f3515b0c78f" },
  { id: 22, name: "Linen Shirt & Easy Pants", category: "Outfits", price: 1790, outfit: "Linen Shirt + Relaxed Pants", badge: "READY TO WEAR", image: "photo-1516257984-b1b4d707412e" },
  { id: 23, name: "Overshirt & Essential Tee", category: "Outfits", price: 1990, outfit: "Light Overshirt + Essential Tee", image: "photo-1487222477894-8943e31ef7b2" },
  { id: 24, name: "Black Tee & Olive Chinos", category: "Outfits", price: 1390, outfit: "Heavyweight Tee + Olive Chinos", image: "photo-1529139574466-a303027c1d8b" },
];

const imageUrl = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
const productGrids = document.querySelectorAll(".product-grid");
const cartDrawer = document.querySelector(".cart-drawer");
const overlay = document.querySelector(".overlay");
const cartItems = document.querySelector(".cart-items");
const toast = document.querySelector(".toast");
const searchPanel = document.querySelector(".search-panel");
const searchInput = document.querySelector(".search-field input");
const page = document.body.dataset.page;
const pageCategory = { shirts: "Shirts", tshirts: "T-Shirts", jackets: "Jackets", pants: "Pants", outfits: "Outfits" }[page];
const socialColumn = [...document.querySelectorAll(".footer-column")].find((column) => /FOLLOW|CONTACT US/i.test(column.querySelector("strong")?.textContent || ""));
if (socialColumn) {
  socialColumn.innerHTML = `
    <strong>FOLLOW US</strong>
    <div class="social-links">
      <a href="#facebook" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.3H16l.4-2.9h-2.9V9c0-.8.2-1.4 1.5-1.4h1.5V5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v1.9H7.7v2.9h2.6V21h3.2Z" /></svg></a>
      <a href="#github" aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9A11.1 11.1 0 0 0 8.5 22.5c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.3-1.6-1.3-1.6-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.5-.3-5.1-1.3-5.1-5.5 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.4 10.4 0 0 1 5.4 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.2-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" /></svg></a>
      <a class="whatsapp-link" href="https://wa.me/201221303654" aria-label="WhatsApp: +20 122 130 3654" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.5-5a8.4 8.4 0 1 1 16-3.8Z" /><path d="M8.2 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7 0l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1 .6-1.7.5-1-.1-2.3-.7-3.7-1.8-1.2-1-2.2-2.3-2.5-3.5-.2-.9 0-1.7.4-2.3Z" /></svg><span>+20 122 130 3654</span></a>
    </div>`;
}
const favoritesLink = document.createElement("a");
favoritesLink.className = "icon-button favorites-link";
favoritesLink.href = "favorites.html";
favoritesLink.setAttribute("aria-label", window.elsayadI18n.translate("Open favorites"));
favoritesLink.setAttribute("title", window.elsayadI18n.translate("Open favorites"));
if (document.body.dataset.page === "favorites") favoritesLink.setAttribute("aria-current", "page");
favoritesLink.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg><span class="favorites-count" aria-live="polite" hidden>0</span>';
const headerActions = document.querySelector(".header-actions");
headerActions.insertBefore(favoritesLink, document.querySelector(".cart-button"));
const themeToggle = document.createElement("button");
themeToggle.type = "button";
themeToggle.id = "theme-toggle";
themeToggle.className = "icon-button";
themeToggle.setAttribute("aria-label", "Switch to dark mode");
themeToggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle class="sun-icon" cx="12" cy="12" r="4" /><path class="sun-icon" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /><path class="moon-icon" d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z" /></svg>';
document.querySelector(".header-actions").prepend(themeToggle);
let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("elsayad-theme") === "dark" ? "dark" : "light";
} catch (error) {
  console.error("Could not load the saved color theme:", error);
}
document.documentElement.dataset.theme = savedTheme;
themeToggle.setAttribute("aria-label", window.elsayadI18n.translate(savedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"));
themeToggle.setAttribute("aria-pressed", String(savedTheme === "dark"));
const themeColor = document.querySelector('meta[name="theme-color"]');
if (themeColor) themeColor.content = savedTheme === "dark" ? "#20211e" : "#f5f2eb";
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  themeToggle.setAttribute("aria-label", window.elsayadI18n.translate(nextTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"));
  themeToggle.setAttribute("aria-pressed", String(nextTheme === "dark"));
  if (themeColor) themeColor.content = nextTheme === "dark" ? "#20211e" : "#f5f2eb";
  try {
    localStorage.setItem("elsayad-theme", nextTheme);
  } catch (error) {
    console.error("Could not save the selected color theme:", error);
    showToast("Your theme preference could not be saved.");
  }
});
let activeFilter = pageCategory || "All";
let searchQuery = "";
let toastTimer;
let cart = loadCart();
let favorites = loadFavorites();
const favoritesCount = favoritesLink.querySelector(".favorites-count");

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem("elsayad-favorites") || "[]");
    if (!Array.isArray(saved)) return [];
    return [...new Set(saved.map(Number).filter((id) => products.some((product) => product.id === id)))];
  } catch (error) {
    console.error("Could not load saved favorites:", error);
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem("elsayad-favorites", JSON.stringify(favorites));
  } catch (error) {
    console.error("Could not save favorites:", error);
    showToast("Your favorites could not be saved on this device.");
  }
}

function updateFavoritesCounter() {
  favoritesCount.textContent = formatNumber(favorites.length);
  favoritesCount.hidden = favorites.length === 0;
  const accessibleLabel = window.elsayadI18n.language === "ar"
    ? `فتح المفضلة، ${formatNumber(favorites.length)} قطعة`
    : `Open favorites, ${formatNumber(favorites.length)} ${favorites.length === 1 ? "item" : "items"}`;
  favoritesLink.setAttribute("aria-label", accessibleLabel);
  favoritesLink.setAttribute("title", accessibleLabel);
}
updateFavoritesCounter();

function formatPrice(price) {
  return window.elsayadI18n.price(price);
}

function formatNumber(value) {
  return window.elsayadI18n.number(value);
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("elsayad-cart") || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((entry) => products.some((product) => product.id === entry.id) && Number.isInteger(entry.quantity) && entry.quantity > 0);
  } catch (error) {
    console.error("Could not load the saved shopping bag:", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("elsayad-cart", JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the shopping bag:", error);
    showToast("Your bag could not be saved on this device.");
  }
}

function renderProducts() {
  if (!productGrids.length) return;
  const matchesSale = (product) => Boolean(product.oldPrice);
  const saleCount = document.querySelector(".sale-count");
  if (saleCount) saleCount.textContent = formatNumber(products.filter(matchesSale).length);
  productGrids.forEach((grid) => {
    const limit = Number(grid.dataset.limit) || products.length;
    const filter = grid.dataset.filter;
    const visibleProducts = products
      .filter((product) => (page !== "favorites" || favorites.includes(product.id))
        && (filter === "sale" || activeFilter === "sale" ? matchesSale(product) : activeFilter === "All" || product.category === activeFilter)
        && `${product.name} ${product.category} ${product.outfit || ""} ${window.elsayadI18n.translate(product.name, "ar")} ${window.elsayadI18n.translate(product.category, "ar")} ${window.elsayadI18n.translate(product.outfit || "", "ar")}`.toLowerCase().includes(searchQuery.trim().toLowerCase()))
      .slice(0, limit);

    const productCards = visibleProducts.map((product) => {
      const isFavorite = favorites.includes(product.id);
      const productName = window.elsayadI18n.translate(product.name);
      const favoriteLabel = window.elsayadI18n.language === "ar"
        ? `${isFavorite ? "إزالة" : "أضف"} ${window.elsayadI18n.translate(product.name, "ar")} ${isFavorite ? "من" : "إلى"} المفضلة`
        : `${isFavorite ? "Remove" : "Add"} ${product.name} ${isFavorite ? "from" : "to"} favorites`;
      const addLabel = window.elsayadI18n.language === "ar"
        ? `${product.category === "Outfits" ? "أضف الطقم إلى الحقيبة" : "أضف إلى الحقيبة"}: ${window.elsayadI18n.translate(product.name, "ar")}`
        : `${product.category === "Outfits" ? "Add outfit to bag" : "Add to bag"}: ${product.name}`;

      return `<article class="product-card">
        <div class="product-image-wrap">
          <img src="${imageUrl(product.image)}" alt="${productName}" loading="lazy" />
          ${product.oldPrice ? '<span class="product-badge">ON SALE</span>' : product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
          <button class="favorite-button${isFavorite ? " active" : ""}" data-favorite="${product.id}" aria-label="${favoriteLabel}" aria-pressed="${isFavorite}">${isFavorite ? "♥" : "♡"}</button>
          <button class="add-to-cart" data-add="${product.id}" aria-label="${addLabel}"><span aria-hidden="true">+</span></button>
        </div>
        <div class="product-info">
          <div><h3 class="product-name">${productName}</h3><span class="product-category">${window.elsayadI18n.translate(product.outfit || product.category)}</span></div>
          <div class="product-price">${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}<span>${formatPrice(product.price)}</span></div>
        </div>
      </article>`;
    }).join("");
    const emptyFavorites = `<div class="favorites-empty"><span class="favorites-empty-heart" aria-hidden="true">♡</span><h2>${window.elsayadI18n.translate("Nothing saved just yet.")}</h2><p>${window.elsayadI18n.translate("Tap the heart on a product to add it to your favorites.")}</p><a class="button button-dark" href="shop.html">${window.elsayadI18n.translate("Browse the collection")}</a></div>`;
    const emptySearch = `<p class="empty-search">${window.elsayadI18n.translate("No matches just yet. Try another search.")}</p>`;
    grid.innerHTML = productCards || (page === "favorites" && favorites.length === 0 ? emptyFavorites : emptySearch);

    const resultsCount = document.querySelector(".results-count");
    if (resultsCount) resultsCount.textContent = window.elsayadI18n.language === "ar"
      ? `${formatNumber(visibleProducts.length)} ${visibleProducts.length === 1 ? "منتج" : "منتجات"}`
      : `${formatNumber(visibleProducts.length)} ${visibleProducts.length === 1 ? "item" : "items"}`;
  });
}

function renderCart() {
  if (!cartDrawer) return;
  const quantity = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + products.find((product) => product.id === item.id).price * item.quantity, 0);

  document.querySelector(".cart-count").textContent = formatNumber(quantity);
  document.querySelector(".drawer-count").textContent = `(${formatNumber(quantity)})`;
  cartItems.innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `<article class="cart-item">
      <img src="${imageUrl(product.image, 220)}" alt="${window.elsayadI18n.translate(product.name)}" />
        <div class="cart-item-details"><strong>${window.elsayadI18n.translate(product.name)}</strong><span>${window.elsayadI18n.translate(product.outfit || product.category)}</span>
        <div class="quantity-control"><button data-quantity="${product.id}" data-change="-1" aria-label="${window.elsayadI18n.translate("Decrease quantity")}">−</button><span>${formatNumber(item.quantity)}</span><button data-quantity="${product.id}" data-change="1" aria-label="${window.elsayadI18n.translate("Increase quantity")}">+</button></div>
      </div>
      <div class="cart-item-price">${formatPrice(product.price * item.quantity)}<br /><button class="remove-item" data-remove="${product.id}">Remove</button></div>
    </article>`;
  }).join("");

  document.querySelector(".cart-empty").classList.toggle("visible", cart.length === 0);
  document.querySelector(".cart-footer").hidden = cart.length === 0;
  document.querySelector(".cart-subtotal strong").textContent = formatPrice(total);
}

function showToast(message) {
  toast.textContent = window.elsayadI18n.translate(message);
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

function updateCart(productId, change) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item && change > 0) cart.push({ id: productId, quantity: change });
  else if (item) {
    item.quantity += change;
    if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== productId);
  }
  saveCart();
  renderCart();
}

function toggleFavorite(productId) {
  favorites = favorites.includes(productId)
    ? favorites.filter((id) => id !== productId)
    : [...favorites, productId];
  saveFavorites();
  updateFavoritesCounter();
  renderProducts();
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartDrawer.removeAttribute("inert");
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add("visible"));
  document.body.classList.add("drawer-open");
  document.querySelector(".cart-close").focus();
}

function closeCart() {
  if (!cartDrawer) return;
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartDrawer.setAttribute("inert", "");
  overlay.classList.remove("visible");
  document.body.classList.remove("drawer-open");
  setTimeout(() => { overlay.hidden = true; }, 250);
}

document.querySelector(`[data-nav="${page}"]`)?.classList.add("active");
if (page === "shop") {
  const query = new URLSearchParams(location.search);
  const requestedCategory = query.get("category");
  if (query.get("deal") === "1") activeFilter = "sale";
  else if (["Shirts", "T-Shirts", "Jackets", "Pants", "Outfits"].includes(requestedCategory)) activeFilter = requestedCategory;
  document.querySelectorAll(".filter-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === activeFilter);
  });
}
document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.toggle("active", item === button));
    renderProducts();
  });
});

productGrids.forEach((grid) => grid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const favoriteButton = event.target.closest(".favorite-button");
  if (addButton) {
    updateCart(Number(addButton.dataset.add), 1);
    showToast("Added to your bag.");
  }
  if (favoriteButton) {
    const productId = Number(favoriteButton.dataset.favorite);
    const wasFavorite = favorites.includes(productId);
    toggleFavorite(productId);
    showToast(wasFavorite ? "Removed from your favorites." : "Added to your favorites.");
  }
}));

document.querySelector(".cart-button").addEventListener("click", openCart);
document.querySelector(".cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
    searchPanel.hidden = true;
    document.querySelector(".search-toggle").setAttribute("aria-expanded", "false");
  }
});

cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) updateCart(Number(quantityButton.dataset.quantity), Number(quantityButton.dataset.change));
  if (removeButton) {
    const item = cart.find((entry) => entry.id === Number(removeButton.dataset.remove));
    if (item) updateCart(item.id, -item.quantity);
  }
});

document.querySelector(".checkout-button").addEventListener("click", () => {
  location.href = "checkout.html";
});
document.querySelector(".search-toggle").addEventListener("click", () => {
  searchPanel.hidden = !searchPanel.hidden;
  document.querySelector(".search-toggle").setAttribute("aria-expanded", String(!searchPanel.hidden));
  if (!searchPanel.hidden) searchInput.focus();
});
document.querySelector(".search-close").addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  searchPanel.hidden = true;
  document.querySelector(".search-toggle").setAttribute("aria-expanded", "false");
  renderProducts();
});
searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  if (!['shop', 'favorites'].includes(page)) location.href = `shop.html?search=${encodeURIComponent(searchQuery)}`;
  else renderProducts();
});
if (page === "shop" || page === "favorites") {
  const requestedSearch = new URLSearchParams(location.search).get("search");
  if (requestedSearch) {
    searchQuery = requestedSearch;
    searchInput.value = requestedSearch;
    searchPanel.hidden = false;
    document.querySelector(".search-toggle").setAttribute("aria-expanded", "true");
  }
}

document.querySelector(".mobile-menu-button").addEventListener("click", (event) => {
  const menu = document.querySelector(".main-nav");
  const isOpen = menu.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.remove("open");
    document.querySelector(".mobile-menu-button").setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".newsletter-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    showToast("Thanks for signing up. Talk soon!");
    form.reset();
  });
});

const complaintForm = document.querySelector(".complaint-form");
if (complaintForm) {
  complaintForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!complaintForm.reportValidity()) return;

    const details = new FormData(complaintForm);
    const message = window.elsayadI18n.language === "ar"
      ? [
        "مرحبًا فريق دعم الصياد، أحتاج إلى المساعدة بخصوص:",
        "",
        `الاسم: ${details.get("name")}`,
        `البريد الإلكتروني: ${details.get("email")}`,
        `رقم الطلب: ${details.get("order") || "غير متوفر"}`,
        `الموضوع: ${window.elsayadI18n.translate(details.get("topic"), "ar")}`,
        "",
        `التفاصيل: ${details.get("message")}`,
      ].join("\n")
      : [
        "Hello Elsayad Support, I would like help with the following:",
        "",
        `Name: ${details.get("name")}`,
        `Email: ${details.get("email")}`,
        `Order number: ${details.get("order") || "Not provided"}`,
        `Topic: ${details.get("topic")}`,
        "",
        `Details: ${details.get("message")}`,
      ].join("\n");

    const whatsappUrl = `https://wa.me/201221303654?text=${encodeURIComponent(message)}`;
    window.location.assign(whatsappUrl);
  });
}

window.addEventListener("elsayad-language-change", () => {
  renderProducts();
  renderCart();
  updateFavoritesCounter();
});

window.addEventListener("storage", (event) => {
  if (event.key !== "elsayad-favorites") return;
  favorites = loadFavorites();
  updateFavoritesCounter();
  renderProducts();
});

renderProducts();
renderCart();
closeCart();
window.elsayadI18n.apply();
