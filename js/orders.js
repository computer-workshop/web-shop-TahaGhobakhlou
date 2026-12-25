document.addEventListener("DOMContentLoaded", function () {
    const list = document.getElementById("orders-list");
    const orders = getOrders();
    if (orders.length === 0) {
        list.innerHTML = '<p class="empty-state">هنوز سفارشی ثبت نکرده‌اید. <a href="home.html">مشاهده خودروها</a></p>';
        return;
    }
    for (let i = orders.length - 1; i >= 0; i--) {
        const order = orders[i];
        const card = document.createElement("section");
        card.className = "order-card";
        let productsHtml = "";
        for (let j = 0; j < order.products.length; j++) {
            const product = order.products[j];
            productsHtml += '<div class="order-product"><img src="' + product.image + '" alt="' + product.name + '"><div><h3>' + product.name + '</h3><p>تعداد: ' + product.quantity.toLocaleString("fa-IR") + '</p><strong>' + formatPrice(product.price * product.quantity) + '</strong></div></div>';
        }
        card.innerHTML = '<div class="order-header"><span>سفارش شماره #' + String(order.id).slice(-6) + '</span><span class="status">' + order.status + '</span></div><div class="order-products">' + productsHtml + '</div><div class="order-customer"><p>نام: ' + escapeHTML(order.customerName) + '</p><p>شماره تماس: ' + escapeHTML(order.phone) + '</p><p>آدرس: ' + escapeHTML(order.address) + '</p></div><div class="order-footer"><span>تاریخ سفارش: ' + order.date + '</span><strong>مبلغ کل: ' + formatPrice(order.total) + '</strong></div>';
        list.appendChild(card);
    }
});
