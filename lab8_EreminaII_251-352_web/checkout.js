// ======================================================
// ЛР8: Страница "Оформить заказ"
// ======================================================

const API_BASE_URL = 'https://web-basics-api-gagashaggy.msk1.amvera.tech';
const API_KEY = '7272804e-82f8-399a-ad76-003fc19f623b';
const STORAGE_KEY = 'lunchOrder';

// Маппинг keyword из API → локальная картинка
const localImages = {
    'gaspacho': 'images/soup1.jpg', 'gazpacho': 'images/soup1.jpg',
    'mushroom_soup': 'images/soup2.jpg',
    'norwegian_soup': 'images/soup3.jpg',
    'ramen': 'images/soup4.jpg',
    'tom_yum': 'images/soup5.jpg', 'tom_yam': 'images/soup5.jpg',
    'chicken_soup': 'images/soup6.jpg',
    'fried_potatoes_with_mushrooms': 'images/main1.jpg', 'fried_potato': 'images/main1.jpg',
    'lasagna': 'images/main2.jpg',
    'chicken_cutlets_with_puree': 'images/main3.jpg', 'cutlets': 'images/main3.jpg',
    'fish_cutlet_with_rice': 'images/main4.jpg', 'fish_cutlet': 'images/main4.jpg',
    'margherita_pizza': 'images/main5.jpg', 'pizza_margarita': 'images/main5.jpg',
    'shrimp_pasta': 'images/main6.jpg', 'pasta_shrimp': 'images/main6.jpg',
    'korean_salad': 'images/salad1.jpg',
    'caesar_chicken': 'images/salad2.jpg',
    'caprese': 'images/salad3.jpg',
    'tuna_salad': 'images/salad4.jpg',
    'fries_caesar': 'images/salad5.jpg',
    'fries_ketchup': 'images/salad6.jpg',
    'orange_juice': 'images/drink1.jpg',
    'apple_juice': 'images/drink2.jpg',
    'carrot_juice': 'images/drink3.jpg',
    'cappuccino': 'images/drink4.jpg',
    'green_tea': 'images/drink5.jpg',
    'black_tea': 'images/drink6.jpg',
    'baklava': 'images/dessert1.jpg', 'pakhlava': 'images/dessert1.jpg',
    'cheesecake': 'images/dessert2.jpg',
    'chocolate_cheesecake': 'images/dessert3.jpg', 'choco_cheesecake': 'images/dessert3.jpg',
    'chocolate_cake': 'images/dessert4.jpg', 'choco_cake': 'images/dessert4.jpg',
    'donuts3': 'images/dessert5.jpg', 'donuts_3': 'images/dessert5.jpg',
    'donuts6': 'images/dessert6.jpg', 'donuts_6': 'images/dessert6.jpg'
};

// ⚠️ ВАЖНО: встроенные данные (как в script.js)
let dishes = [
    { id: 1, keyword: 'gaspacho', name: 'Гаспачо', price: 195, category: 'soup', kind: 'veg', count: '350 г', image: 'images/soup1.jpg' },
    { id: 2, keyword: 'mushroom_soup', name: 'Грибной суп-пюре', price: 185, category: 'soup', kind: 'veg', count: '330 г', image: 'images/soup2.jpg' },
    { id: 3, keyword: 'norwegian_soup', name: 'Норвежский суп', price: 270, category: 'soup', kind: 'fish', count: '330 г', image: 'images/soup3.jpg' },
    { id: 4, keyword: 'ramen', name: 'Рамен', price: 375, category: 'soup', kind: 'meat', count: '425 г', image: 'images/soup4.jpg' },
    { id: 5, keyword: 'tom_yum', name: 'Том ям с креветками', price: 650, category: 'soup', kind: 'fish', count: '500 г', image: 'images/soup5.jpg' },
    { id: 6, keyword: 'chicken_soup', name: 'Куриный суп', price: 330, category: 'soup', kind: 'meat', count: '350 г', image: 'images/soup6.jpg' },
    { id: 7, keyword: 'fried_potatoes_with_mushrooms', name: 'Жареная картошка с грибами', price: 150, category: 'main', kind: 'veg', count: '250 г', image: 'images/main1.jpg' },
    { id: 8, keyword: 'lasagna', name: 'Лазанья', price: 385, category: 'main', kind: 'meat', count: '310 г', image: 'images/main2.jpg' },
    { id: 9, keyword: 'chicken_cutlets_with_puree', name: 'Котлеты из курицы с картофельным пюре', price: 225, category: 'main', kind: 'meat', count: '280 г', image: 'images/main3.jpg' },
    { id: 10, keyword: 'fish_cutlet_with_rice', name: 'Рыбная котлета с рисом и спаржей', price: 320, category: 'main', kind: 'fish', count: '270 г', image: 'images/main4.jpg' },
    { id: 11, keyword: 'margherita_pizza', name: 'Пицца Маргарита', price: 450, category: 'main', kind: 'veg', count: '470 г', image: 'images/main5.jpg' },
    { id: 12, keyword: 'shrimp_pasta', name: 'Паста с креветками', price: 340, category: 'main', kind: 'fish', count: '280 г', image: 'images/main6.jpg' },
    { id: 13, keyword: 'korean_salad', name: 'Корейский салат с овощами и яйцом', price: 330, category: 'salad', kind: 'veg', count: '250 г', image: 'images/salad1.jpg' },
    { id: 14, keyword: 'caesar_chicken', name: 'Цезарь с цыпленком', price: 370, category: 'salad', kind: 'meat', count: '220 г', image: 'images/salad2.jpg' },
    { id: 15, keyword: 'caprese', name: 'Капрезе с моцареллой', price: 350, category: 'salad', kind: 'veg', count: '235 г', image: 'images/salad3.jpg' },
    { id: 16, keyword: 'tuna_salad', name: 'Салат с тунцом', price: 480, category: 'salad', kind: 'fish', count: '250 г', image: 'images/salad4.jpg' },
    { id: 17, keyword: 'fries_caesar', name: 'Картофель фри с соусом Цезарь', price: 280, category: 'salad', kind: 'veg', count: '235 г', image: 'images/salad5.jpg' },
    { id: 18, keyword: 'fries_ketchup', name: 'Картофель фри с кетчупом', price: 260, category: 'salad', kind: 'veg', count: '235 г', image: 'images/salad6.jpg' },
    { id: 19, keyword: 'orange_juice', name: 'Апельсиновый сок', price: 120, category: 'drink', kind: 'cold', count: '300 мл', image: 'images/drink1.jpg' },
    { id: 20, keyword: 'apple_juice', name: 'Яблочный сок', price: 90, category: 'drink', kind: 'cold', count: '300 мл', image: 'images/drink2.jpg' },
    { id: 21, keyword: 'carrot_juice', name: 'Морковный сок', price: 110, category: 'drink', kind: 'cold', count: '300 мл', image: 'images/drink3.jpg' },
    { id: 22, keyword: 'cappuccino', name: 'Капучино', price: 180, category: 'drink', kind: 'hot', count: '300 мл', image: 'images/drink4.jpg' },
    { id: 23, keyword: 'green_tea', name: 'Зеленый чай', price: 100, category: 'drink', kind: 'hot', count: '300 мл', image: 'images/drink5.jpg' },
    { id: 24, keyword: 'black_tea', name: 'Черный чай', price: 90, category: 'drink', kind: 'hot', count: '300 мл', image: 'images/drink6.jpg' },
    { id: 25, keyword: 'baklava', name: 'Пахлава', price: 220, category: 'dessert', kind: 'small', count: '300 г', image: 'images/dessert1.jpg' },
    { id: 26, keyword: 'cheesecake', name: 'Чизкейк', price: 240, category: 'dessert', kind: 'medium', count: '125 г', image: 'images/dessert2.jpg' },
    { id: 27, keyword: 'chocolate_cheesecake', name: 'Шоколадный чизкейк', price: 260, category: 'dessert', kind: 'medium', count: '125 г', image: 'images/dessert3.jpg' },
    { id: 28, keyword: 'chocolate_cake', name: 'Шоколадный торт', price: 270, category: 'dessert', kind: 'small', count: '140 г', image: 'images/dessert4.jpg' },
    { id: 29, keyword: 'donuts3', name: 'Пончики (3 штуки)', price: 410, category: 'dessert', kind: 'medium', count: '350 г', image: 'images/dessert5.jpg' },
    { id: 30, keyword: 'donuts6', name: 'Пончики (6 штук)', price: 650, category: 'dessert', kind: 'large', count: '700 г', image: 'images/dessert6.jpg' }
];

const order = {
    soup: null,
    main: null,
    salad: null,
    drink: null,
    dessert: null
};

const categoryNames = {
    soup: 'Суп',
    main: 'Главное блюдо',
    salad: 'Салат/стартер',
    drink: 'Напиток',
    dessert: 'Десерт'
};

const categoryOrder = ['soup', 'main', 'salad', 'drink', 'dessert'];

// ======================================================
// LOCALSTORAGE
// ======================================================
function loadOrderFromStorage() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
        categoryOrder.forEach(cat => {
            if (saved[cat]) {
                const dish = dishes.find(d => d.keyword === saved[cat]);
                if (dish) order[cat] = dish;
            } else {
                order[cat] = null;
            }
        });
    } catch (e) {
        console.warn('Не удалось прочитать localStorage', e);
    }
}

function saveOrderToStorage() {
    const ids = {};
    categoryOrder.forEach(cat => {
        ids[cat] = order[cat] ? order[cat].keyword : null;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

function clearOrderFromStorage() {
    localStorage.removeItem(STORAGE_KEY);
}

// ======================================================
// ЗАГРУЗКА БЛЮД С API
// ======================================================
async function loadDishes() {
    try {
        const response = await fetch(
            `${API_BASE_URL}/labs/api/dishes/default?api_key=${API_KEY}`
        );
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();
        dishes = data.map(dish => ({
            ...dish,
            category: dish.category === 'main-course' ? 'main' : dish.category,
            image: localImages[dish.keyword] || dish.image
        }));

        console.log('✅ Блюда загружены с API:', dishes.length, 'шт.');
    } catch (error) {
        console.warn('⚠️ API недоступен, используем встроенные данные');
    }

    // Сначала загружаем из localStorage, потом отрисовываем
    loadOrderFromStorage();
    renderCheckoutDishes();
    renderCheckoutSummary();
}

// ======================================================
// Отрисовка карточек на странице оформления
// ======================================================
function renderCheckoutDishes() {
    const container = document.getElementById('checkout-dishes');
    const emptyMsg = document.getElementById('empty-checkout');

    const selected = categoryOrder
        .filter(cat => order[cat])
        .map(cat => order[cat])
        .filter(Boolean);

    if (selected.length === 0) {
        container.style.display = 'none';
        emptyMsg.style.display = 'block';
        return;
    }

    container.style.display = 'grid';
    emptyMsg.style.display = 'none';
    container.innerHTML = '';

    selected.forEach(dish => {
        const card = document.createElement('div');
        card.className = 'dish-card checkout-card';
        card.innerHTML = `
            <img src="${dish.image}" alt="${dish.name}">
            <p class="dish-price">${dish.price}₽</p>
            <p class="dish-name">${dish.name}</p>
            <p class="dish-weight">${dish.count}</p>
            <button type="button" class="remove-btn">Удалить</button>
        `;
        card.querySelector('.remove-btn').addEventListener('click', () => removeDish(dish.keyword));
        container.appendChild(card);
    });
}

// ======================================================
// Удаление блюда
// ======================================================
function removeDish(keyword) {
    const dish = dishes.find(d => d.keyword === keyword);
    if (!dish) return;
    order[dish.category] = null;
    saveOrderToStorage();
    renderCheckoutDishes();
    renderCheckoutSummary();
}

// ======================================================
// Сводка заказа в форме
// ======================================================
function renderCheckoutSummary() {
    const summary = document.getElementById('checkout-summary');
    const anySelected = categoryOrder.some(cat => order[cat] !== null);

    if (!anySelected) {
        summary.innerHTML = '<p class="empty-order">Ничего не выбрано</p>';
        return;
    }

    let html = '';
    let total = 0;

    categoryOrder.forEach(cat => {
        const dish = order[cat];
        html += `<div class="order-item">`;
        html += `<p class="order-category">${categoryNames[cat]}</p>`;
        if (dish) {
            html += `<p class="order-dish">${dish.name} ${dish.price}₽</p>`;
            total += dish.price;
        } else {
            const emptyText = cat === 'main' ? 'Не выбрано'
                : (cat === 'drink' ? 'Напиток не выбран'
                : (cat === 'dessert' ? 'Десерт не выбран' : 'Блюдо не выбрано'));
            html += `<p class="order-empty">${emptyText}</p>`;
        }
        html += `</div>`;
    });

    html += `<div class="order-total">
        <p class="order-category">Стоимость заказа</p>
        <p class="order-dish">${total}₽</p>
    </div>`;

    summary.innerHTML = html;
}

// ======================================================
// Проверка состава
// ======================================================
function checkLunchComposition() {
    const has = cat => order[cat] !== null;
    const anySelected = categoryOrder.some(cat => has(cat));
    if (!anySelected) return 'Ничего не выбрано. Выберите блюда для заказа';
    if (has('dessert') && !has('soup') && !has('main') && !has('salad') && !has('drink')) return 'Выберите главное блюдо';
    if ((has('drink') || has('dessert')) && !has('soup') && !has('main') && !has('salad')) return 'Выберите главное блюдо';
    if (has('salad') && !has('soup') && !has('main')) return 'Выберите суп или главное блюдо';
    if (has('soup') && !has('main') && !has('salad')) return 'Выберите главное блюдо/салат/стартер';
    if (has('soup') && has('salad') && !has('main') && !has('drink')) return 'Выберите главное блюдо';
    if (has('soup') && has('main') && has('salad') && !has('drink')) return 'Выберите напиток';
    return null;
}

// ======================================================
// ОТПРАВКА ЗАКАЗА НА СЕРВЕР
// ======================================================
async function submitOrder(e) {
    e.preventDefault();

    const compositionError = checkLunchComposition();
    if (compositionError) {
        showModal(compositionError);
        return;
    }

    const form = document.getElementById('checkout-form');
    const formData = new FormData(form);

    const deliveryType = formData.get('delivery_type') || 'now';
    const deliveryTime = formData.get('delivery_time') || '';

    if (deliveryType === 'by_time' && !deliveryTime) {
        showModal('Укажите время доставки');
        return;
    }

    const orderData = {
        full_name: formData.get('name'),
        email: formData.get('email'),
        subscribe: formData.get('subscribe') ? 1 : 0,
        phone: formData.get('phone'),
        delivery_address: formData.get('address'),
        delivery_type: deliveryType,
        comment: formData.get('comment') || '',
        soup_id: order.soup ? order.soup.id : -1,
        main_course_id: order.main ? order.main.id : -1,
        salad_id: order.salad ? order.salad.id : -1,
        drink_id: order.drink ? order.drink.id : -1,
        dessert_id: order.dessert ? order.dessert.id : -1
    };

    if (deliveryType === 'by_time') {
        orderData.delivery_time = deliveryTime;
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}/labs/api/orders?api_key=${API_KEY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            }
        );

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`Сервер вернул ошибку ${response.status}: ${errText}`);
        }

        const result = await response.json();
        console.log('✅ Заказ создан:', result);

        clearOrderFromStorage();
        showModal('Заказ успешно оформлен!');

        setTimeout(() => {
            window.location.href = 'lunch-menu.html';
        }, 1800);

    } catch (error) {
        console.error('❌ Ошибка отправки заказа:', error);
        showModal('Не удалось оформить заказ. Попробуйте позже.');
    }
}

// ======================================================
// Модальное окно
// ======================================================
function showModal(text) {
    const modalText = document.getElementById('modal-text');
    const modalOverlay = document.getElementById('modal-overlay');
    if (modalText) modalText.textContent = text;
    if (modalOverlay) modalOverlay.classList.add('visible');
}

function hideModal() {
    const modalOverlay = document.getElementById('modal-overlay');
    if (modalOverlay) modalOverlay.classList.remove('visible');
}

// ======================================================
// Запуск
// ======================================================
document.addEventListener('DOMContentLoaded', () => {
    const modalOk = document.getElementById('modal-ok');
    if (modalOk) modalOk.addEventListener('click', hideModal);

    const form = document.getElementById('checkout-form');
    if (form) form.addEventListener('submit', submitOrder);

    loadDishes();
});