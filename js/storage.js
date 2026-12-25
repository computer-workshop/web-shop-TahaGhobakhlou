// ابزارهای ذخیره‌سازی سبد خرید و سفارش‌ها در مرورگر
const CART_KEY = "tgMotorCart";
const ORDERS_KEY = "tgMotorOrders";

function getCart() {
    const savedCart = localStorage.getItem(CART_KEY);
    if (savedCart === null) return [];
    try { return JSON.parse(savedCart); }
    catch (error) { return []; }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getOrders() {
    const savedOrders = localStorage.getItem(ORDERS_KEY);
    if (savedOrders === null) return [];
    try { return JSON.parse(savedOrders); }
    catch (error) { return []; }
}

function saveOrders(orders) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function addToCart(product) {
    const cart = getCart();
    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === product.id) {
            cart[i].quantity++;
            found = true;
            break;
        }
    }
    if (found === false) {
        product.quantity = 1;
        cart.push(product);
    }
    saveCart(cart);
}

function getCartCount() {
    const cart = getCart();
    let count = 0;
    for (let i = 0; i < cart.length; i++) count += cart[i].quantity;
    return count;
}

function formatPrice(price) {
    return Number(price).toLocaleString("fa-IR") + " تومان";
}

function escapeHTML(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&#039;");
}
