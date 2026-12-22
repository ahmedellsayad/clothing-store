const checkoutProducts = [
  { id: 1, name: "Linen Shirt — Sand", price: 890 },
  { id: 2, name: "Everyday Jacket — Olive", price: 1490 },
  { id: 3, name: "Essential Tee — Off White", price: 490 },
  { id: 4, name: "Oxford Shirt — Blue", price: 790 },
  { id: 5, name: "Light Overshirt — Brown", price: 1690 },
  { id: 6, name: "Cotton Tee — Grey", price: 450 },
  { id: 7, name: "Casual Shirt — Navy", price: 850 },
  { id: 8, name: "Classic Jacket — Black", price: 1790 },
  { id: 9, name: "Relaxed Oxford — White", price: 820 },
  { id: 10, name: "Striped Poplin Shirt", price: 940 },
  { id: 11, name: "Heavyweight Tee — Black", price: 520 },
  { id: 12, name: "Pocket Tee — Olive", price: 490 },
  { id: 13, name: "Classic Tee — Navy", price: 490 },
  { id: 14, name: "Utility Jacket — Stone", price: 1590 },
  { id: 15, name: "Coach Jacket — Navy", price: 1450 },
  { id: 16, name: "Straight Chinos — Sand", price: 990 },
  { id: 17, name: "Everyday Chinos — Olive", price: 1050 },
  { id: 18, name: "Relaxed Pants — Charcoal", price: 1190 },
  { id: 19, name: "Straight Denim — Dark Blue", price: 1290 },
  { id: 20, name: "Everyday Shirt & Chinos", price: 1690 },
  { id: 21, name: "Weekend Tee & Denim", price: 1490 },
  { id: 22, name: "Linen Shirt & Easy Pants", price: 1790 },
  { id: 23, name: "Overshirt & Essential Tee", price: 1990 },
  { id: 24, name: "Black Tee & Olive Chinos", price: 1390 },
];

const summaryItems = document.querySelector(".checkout-summary-items");
const summaryTotal = document.querySelector(".checkout-total strong");
const checkoutForm = document.querySelector(".checkout-form");
const checkoutNotice = document.querySelector(".checkout-notice");

try {
  document.documentElement.dataset.theme = localStorage.getItem("elsayad-theme") === "dark" ? "dark" : "light";
} catch (error) {
  console.error("Could not load the saved color theme:", error);
  document.documentElement.dataset.theme = "light";
}
const themeColor = document.querySelector('meta[name="theme-color"]');
if (themeColor) themeColor.content = document.documentElement.dataset.theme === "dark" ? "#20211e" : "#f5f2eb";

const favoritesLink = document.querySelector(".favorites-link");
const favoritesCount = favoritesLink?.querySelector(".favorites-count");
function updateFavoritesCount() {
  if (!favoritesCount) return;
  let savedFavorites = [];
  try {
    const saved = JSON.parse(localStorage.getItem("elsayad-favorites") || "[]");
    if (Array.isArray(saved)) savedFavorites = [...new Set(saved.map(Number).filter((id) => checkoutProducts.some((product) => product.id === id)))];
  } catch (error) {
    console.error("Could not load saved favorites:", error);
  }
  favoritesCount.textContent = window.elsayadI18n.number(savedFavorites.length);
  favoritesCount.hidden = savedFavorites.length === 0;
  const label = window.elsayadI18n.language === "ar"
    ? `فتح المفضلة، ${window.elsayadI18n.number(savedFavorites.length)} قطعة`
    : `Open favorites, ${window.elsayadI18n.number(savedFavorites.length)} ${savedFavorites.length === 1 ? "item" : "items"}`;
  favoritesLink.setAttribute("aria-label", label);
  favoritesLink.setAttribute("title", label);
}
updateFavoritesCount();
window.addEventListener("elsayad-language-change", updateFavoritesCount);
window.addEventListener("storage", (event) => {
  if (event.key === "elsayad-favorites") updateFavoritesCount();
});

let cart;
let cartLoadError = false;
try {
  const savedCart = JSON.parse(localStorage.getItem("elsayad-cart") || "[]");
  cart = Array.isArray(savedCart)
    ? savedCart.filter((item) => item && checkoutProducts.some((product) => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0)
    : [];
} catch (error) {
  console.error("Could not load the saved shopping bag:", error);
  summaryItems.textContent = "تعذر تحميل السلة المحفوظة.";
  cartLoadError = true;
  cart = [];
}

const formatPrice = (price) => window.elsayadI18n.price(price);
const total = cart.reduce((sum, item) => {
  const product = checkoutProducts.find((entry) => entry.id === item.id);
  return sum + product.price * item.quantity;
}, 0);

function renderCheckoutSummary() {
  if (cart.length) {
    summaryItems.innerHTML = cart.map((item) => {
      const product = checkoutProducts.find((entry) => entry.id === item.id);
      return `<div class="checkout-summary-item"><span>${window.elsayadI18n.translate(product.name)} <bdi>× ${window.elsayadI18n.number(item.quantity)}</bdi></span><strong>${formatPrice(product.price * item.quantity)}</strong></div>`;
    }).join("");
  } else if (cartLoadError) {
    summaryItems.textContent = "تعذر تحميل السلة المحفوظة.";
  } else {
    const emptyMessage = window.elsayadI18n.language === "ar" ? "سلتك فارغة حاليًا." : "Your bag is currently empty.";
    const browseLabel = window.elsayadI18n.language === "ar" ? "تصفح المنتجات" : "Browse products";
    summaryItems.innerHTML = `<p class="checkout-empty">${emptyMessage} <a href="shop.html">${browseLabel}</a></p>`;
  }
  summaryTotal.textContent = formatPrice(total);
}

renderCheckoutSummary();
window.addEventListener("elsayad-language-change", renderCheckoutSummary);
if (!cart.length) {
  checkoutForm.querySelector(".checkout-submit").disabled = true;
  checkoutNotice.textContent = "أضف منتجات إلى السلة قبل إتمام الطلب.";
}

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!cart.length) return;
  if (!checkoutForm.reportValidity()) return;
  checkoutNotice.textContent = "تم التحقق من البيانات، لكن لم يتم إرسال الطلب أو تحصيل أي مبلغ لأن الموقع غير متصل بنظام الطلبات والدفع.";
});

window.elsayadI18n.apply();
