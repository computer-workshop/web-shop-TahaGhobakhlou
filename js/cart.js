document.addEventListener("DOMContentLoaded", function () {
    const itemsBox = document.getElementById("cart-items");
    const totalCount = document.getElementById("cart-total-count");
    const totalPrice = document.getElementById("cart-total-price");

    function renderCart() {
        const cart = getCart();
        itemsBox.innerHTML = "";
        let count = 0;
        let total = 0;
        if (cart.length === 0) itemsBox.innerHTML = '<p class="empty-state">سبد خرید شما خالی است.</p>';
        for (let i = 0; i < cart.length; i++) {
            const product = cart[i];
            count += product.quantity;
            total += product.price * product.quantity;
            const item = document.createElement("article");
            item.className = "cart-item";
            item.innerHTML = '<img src="' + product.image + '" alt="' + product.name + '"><div class="cart-item-info"><h3>' + product.name + '</h3><p>' + product.brand + ' | ' + product.condition + '</p><strong>' + formatPrice(product.price) + '</strong><div class="quantity-controls"><button type="button" class="decrease">−</button><span>' + product.quantity + '</span><button type="button" class="increase">+</button><button type="button" class="remove-item">حذف</button></div></div>';
            item.querySelector(".increase").addEventListener("click", function () { changeQuantity(product.id, 1); });
            item.querySelector(".decrease").addEventListener("click", function () { changeQuantity(product.id, -1); });
            item.querySelector(".remove-item").addEventListener("click", function () { removeProduct(product.id); });
            itemsBox.appendChild(item);
        }
        totalCount.textContent = count.toLocaleString("fa-IR");
        totalPrice.textContent = formatPrice(total);
        document.getElementById("checkout-button").disabled = cart.length === 0;
    }

    function changeQuantity(id, amount) {
        const cart = getCart();
        for (let i = 0; i < cart.length; i++) {
            if (cart[i].id === id) {
                cart[i].quantity += amount;
                if (cart[i].quantity <= 0) cart.splice(i, 1);
                break;
            }
        }
        saveCart(cart);
        renderCart();
    }
    function removeProduct(id) {
        const cart = getCart();
        for (let i = 0; i < cart.length; i++) {
            if (cart[i].id === id) { cart.splice(i, 1); break; }
        }
        saveCart(cart);
        renderCart();
    }

    document.getElementById("checkout-form").addEventListener("submit", function (event) {
        event.preventDefault();
        const cart = getCart();
        if (cart.length === 0) return;
        let total = 0;
        for (let i = 0; i < cart.length; i++) total += cart[i].price * cart[i].quantity;
        const order = {
            id: Date.now(),
            date: new Date().toLocaleDateString("fa-IR"),
            customerName: document.getElementById("customer-name").value.trim(),
            phone: document.getElementById("customer-phone").value.trim(),
            address: document.getElementById("customer-address").value.trim(),
            products: cart,
            total: total,
            status: "در حال بررسی"
        };
        const orders = getOrders();
        orders.push(order);
        saveOrders(orders);
        saveCart([]);
        document.getElementById("checkout-message").textContent = "سفارش شما با موفقیت ثبت شد. برای مشاهده به صفحه سفارش‌های من بروید.";
        renderCart();
        document.getElementById("checkout-form").reset();
    });
    renderCart();
});
