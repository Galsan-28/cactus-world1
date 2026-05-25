// ============================================
// МИР КАКТУСОВ - КОРЗИНА С LOCALSTORAGE
// ============================================

// Массив товаров
let products = [
    {
        id: 1,
        name: "Опунция",
        price: 1500,
        category: "opuntia"
    },
    {
        id: 2,
        name: "Эхинокактус",
        price: 1200,
        category: "echinocactus"
    },
    {
        id: 3,
        name: "Маммиллярия",
        price: 800,
        category: "mammillaria"
    },
    {
        id: 4,
        name: "Цереус",
        price: 2000,
        category: "cereus"
    },
    {
        id: 5,
        name: "Астрофитум",
        price: 1800,
        category: "astrophytum"
    }
];

// Корзина (загрузится из LocalStorage при старте)
let cart = [];

// ========== РАБОТА С LOCALSTORAGE ==========

// Сохранение корзины в LocalStorage
function saveCartToLocalStorage() {
    localStorage.setItem("cactusCart", JSON.stringify(cart));
    console.log("Корзина сохранена:", cart);
}

// Загрузка корзины из LocalStorage
function loadCartFromLocalStorage() {
    let savedCart = localStorage.getItem("cactusCart");
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            console.log("Корзина загружена из LocalStorage:", cart);
        } catch (error) {
            console.log("Ошибка загрузки корзины");
            cart = [];
        }
    } else {
        console.log("Сохраненная корзина не найдена");
        cart = [];
    }
    // Обновляем отображение после загрузки
    updateCartDisplay();
}

// ========== ФУНКЦИИ КОРЗИНЫ ==========

// Функция добавления в корзину
function addToCart(productId) {
    // Ищем товар по id
    let product = products.find(function(p) {
        return p.id === productId;
    });

    if (product) {
        // Проверяем, есть ли уже такой товар в корзине
        let existingItem = cart.find(function(item) {
            return item.id === productId;
        });

        if (existingItem) {
            existingItem.quantity = existingItem.quantity + 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1
            });
        }

        // Обновляем корзину
        updateCartDisplay();
        
        // СОХРАНЯЕМ В LOCALSTORAGE
        saveCartToLocalStorage();

        // Показываем сообщение
        alert(product.name + " добавлен в корзину!");
    }
}

// Функция удаления из корзины
function removeFromCart(productId) {
    // Создаем новый массив без удаляемого товара
    let newCart = [];
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id !== productId) {
            newCart.push(cart[i]);
        }
    }
    cart = newCart;

    // Обновляем корзину
    updateCartDisplay();
    
    // СОХРАНЯЕМ В LOCALSTORAGE
    saveCartToLocalStorage();
    
    alert("Товар удален из корзины");
}

// Функция подсчета общей суммы
function calculateTotal() {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total = total + (cart[i].price * cart[i].quantity);
    }
    return total;
}

// Функция отображения корзины
function updateCartDisplay() {
    // Получаем контейнер для корзины
    let cartContainer = document.getElementById("cart-items");
    let totalElement = document.getElementById("cart-total");
    let countElement = document.getElementById("cart-count");

    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<div class="cart-empty">🛒 Корзина пуста<br>Добавьте товары!</div>';
        if (totalElement) totalElement.innerHTML = "Итого: 0 ₽";
        if (countElement) countElement.innerHTML = "0";
        return;
    }

    // Отображаем товары в корзине
    let cartHTML = "";
    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];
        cartHTML = cartHTML + '<div class="cart-item">';
        cartHTML = cartHTML + '<div class="cart-item-info">';
        cartHTML = cartHTML + '<span class="cart-item-name">' + item.name + '</span>';
        cartHTML = cartHTML + '<span class="cart-item-price">' + item.price + ' ₽ × ' + item.quantity + '</span>';
        cartHTML = cartHTML + '</div>';
        cartHTML = cartHTML + '<button class="remove-btn" onclick="removeFromCart(' + item.id + ')">Удалить</button>';
        cartHTML = cartHTML + '</div>';
    }
    cartContainer.innerHTML = cartHTML;

    // Подсчитываем и отображаем сумму
    let total = calculateTotal();
    if (totalElement) totalElement.innerHTML = "Итого: " + total + " ₽";

    // Считаем количество товаров
    let totalItems = 0;
    for (let i = 0; i < cart.length; i++) {
        totalItems = totalItems + cart[i].quantity;
    }
    if (countElement) countElement.innerHTML = totalItems;
}

// ========== ФИЛЬТРАЦИЯ ==========

// Функция фильтрации товаров
function filterProducts(category) {
    // Получаем все карточки товаров
    let cards = document.querySelectorAll(".product-card");

    for (let i = 0; i < cards.length; i++) {
        let card = cards[i];
        let cardCategory = card.getAttribute("data-category");

        if (category === "all" || cardCategory === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    }
}

// ========== ОПЛАТА И ОЧИСТКА ==========

// Функция оформления заказа
function checkout() {
    if (cart.length === 0) {
        alert("Корзина пуста! Добавьте товары для оформления заказа.");
        return;
    }

    let total = calculateTotal();
    alert("Заказ оформлен! Сумма: " + total + " ₽. Спасибо за покупку!");

    // Очищаем корзину
    cart = [];
    updateCartDisplay();
    
    // СОХРАНЯЕМ ПУСТУЮ КОРЗИНУ В LOCALSTORAGE
    saveCartToLocalStorage();
}

// Функция очистки корзины
function clearCart() {
    if (cart.length > 0) {
        cart = [];
        updateCartDisplay();
        
        // СОХРАНЯЕМ ПУСТУЮ КОРЗИНУ В LOCALSTORAGE
        saveCartToLocalStorage();
        
        alert("Корзина очищена");
    } else {
        alert("Корзина уже пуста");
    }
}

// ========== ЗАГРУЗКА СТРАНИЦЫ ==========

// Загрузка страницы
window.onload = function() {
    // ЗАГРУЖАЕМ КОРЗИНУ ИЗ LOCALSTORAGE
    loadCartFromLocalStorage();

    // Находим все кнопки "Добавить в корзину"
    let addButtons = document.querySelectorAll(".add-to-cart");
    for (let i = 0; i < addButtons.length; i++) {
        let button = addButtons[i];
        button.onclick = function() {
            let productId = parseInt(button.getAttribute("data-id"));
            addToCart(productId);
        };
    }

    // Находим кнопку оплаты
    let checkoutBtn = document.getElementById("checkout-btn");
    if (checkoutBtn) {
        checkoutBtn.onclick = checkout;
    }

    // Находим кнопку очистки корзины
    let clearBtn = document.getElementById("clear-cart-btn");
    if (clearBtn) {
        clearBtn.onclick = clearCart;
    }

    // Находим кнопки фильтров
    let filterBtns = document.querySelectorAll(".filter-btn");
    for (let i = 0; i < filterBtns.length; i++) {
        let btn = filterBtns[i];
        btn.onclick = function() {
            let category = btn.getAttribute("data-filter");
            filterProducts(category);
        };
    }
    
    console.log("Сайт загружен! LocalStorage готов к работе.");
};