document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".agahi[data-product-id]");
    const cartCount = document.getElementById("cart-count");
    const menuButton = document.getElementById("hamburger");
    const menu = document.getElementById("main-menu");
    const modal = document.getElementById("product-modal");
    let selectedProduct = null;

    function updateCartCount() {
        if (cartCount) cartCount.textContent = getCartCount();
    }

    function productFromCard(card) {
        return {
            id: card.dataset.productId,
            name: card.dataset.name,
            brand: card.dataset.brand,
            condition: card.dataset.condition,
            price: Number(card.dataset.price),
            image: card.dataset.image
        };
    }

    for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const addButton = card.querySelector(".add-to-cart");
        const detailsButton = card.querySelector(".details-button");
        if (addButton) {
            addButton.addEventListener("click", function () {
                addToCart(productFromCard(card));
                updateCartCount();
                alert("خودرو به سبد خرید اضافه شد.");
            });
        }
        if (detailsButton) {
            detailsButton.addEventListener("click", function () {
                selectedProduct = productFromCard(card);
                document.getElementById("modal-image").src = selectedProduct.image;
                document.getElementById("modal-image").alt = selectedProduct.name;
                document.getElementById("modal-title").textContent = selectedProduct.name;
                document.getElementById("modal-description").textContent = selectedProduct.brand + " | " + selectedProduct.condition;
                document.getElementById("modal-price").textContent = formatPrice(selectedProduct.price);
                modal.classList.add("show");
                modal.setAttribute("aria-hidden", "false");
            });
        }
    }

    if (menuButton && menu) {
        menuButton.addEventListener("click", function () {
            menu.classList.toggle("menu-open");
            const isOpen = menu.classList.contains("menu-open");
            menuButton.setAttribute("aria-expanded", isOpen);
        });
    }

    const modalClose = document.getElementById("modal-close");
    if (modalClose && modal) modalClose.addEventListener("click", function () {
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
    });
    if (modal) modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.classList.remove("show");
            modal.setAttribute("aria-hidden", "true");
        }
    });
    const modalAdd = document.getElementById("modal-add");
    if (modalAdd && modal) modalAdd.addEventListener("click", function () {
        if (selectedProduct !== null) {
            addToCart(selectedProduct);
            updateCartCount();
            modal.classList.remove("show");
            modal.setAttribute("aria-hidden", "true");
            alert("خودرو به سبد خرید اضافه شد.");
        }
    });

    // جست‌وجوی امتیازی محصولات
    const searchInput = document.getElementById("search-input");
    const searchMessage = document.getElementById("search-message");
    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const phrase = searchInput.value.trim().toLowerCase();
            let visibleCount = 0;
            for (let i = 0; i < cards.length; i++) {
                const name = cards[i].dataset.name.toLowerCase();
                const brand = cards[i].dataset.brand.toLowerCase();
                if (name.includes(phrase) || brand.includes(phrase)) {
                    cards[i].style.display = "flex";
                    visibleCount++;
                } else cards[i].style.display = "none";
            }
            searchMessage.textContent = phrase === "" ? "" : (visibleCount === 0 ? "خودرویی پیدا نشد." : visibleCount + " خودرو پیدا شد.");
        });
        const searchClear = document.getElementById("search-clear");
        if (searchClear) searchClear.addEventListener("click", function () {
            searchInput.value = "";
            searchInput.dispatchEvent(new Event("input"));
        });
    }

    // محصول پیشنهادی ویژه
    const specialButton = document.getElementById("special-add");
    if (specialButton) {
        specialButton.addEventListener("click", function () {
            addToCart({ id: "special-amg", name: "Mercedes-Benz AMG GT", brand: "مرسدس بنز", condition: "پیشنهاد ویژه", price: 13000000000, image: "Screenshot 2026-12-19 063028.png", quantity: 1 });
            updateCartCount();
            alert("پیشنهاد ویژه به سبد خرید اضافه شد.");
        });
    }
    updateCartCount();
});
