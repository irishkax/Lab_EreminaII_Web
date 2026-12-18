// ======================================================
// ЛР7: Загрузка блюд через API
// ======================================================

const API_BASE_URL = 'https://web-basics-api-gagashaggy.msk1.amvera.tech';
const API_KEY = '7272804e-82f8-399a-ad76-003fc19f623b';


const localImages = {  \маппинг картинок если блюдо называется gaspacho — бери картинку soup1.jpg
    'gaspacho': 'images/soup1.jpg',
    'gazpacho': 'images/soup1.jpg',
    'mushroom_soup': 'images/soup2.jpg',
    'norwegian_soup': 'images/soup3.jpg',
    'ramen': 'images/soup4.jpg',
    'tom_yum': 'images/soup5.jpg',
    'tom_yam': 'images/soup5.jpg',
    'chicken_soup': 'images/soup6.jpg',

    'fried_potatoes_with_mushrooms': 'images/main1.jpg',
    'fried_potato': 'images/main1.jpg',
    'lasagna': 'images/main2.jpg',
    'chicken_cutlets_with_puree': 'images/main3.jpg',
    'cutlets': 'images/main3.jpg',
    'fish_cutlet_with_rice': 'images/main4.jpg',
    'fish_cutlet': 'images/main4.jpg',
    'margherita_pizza': 'images/main5.jpg',
    'pizza_margarita': 'images/main5.jpg',
    'shrimp_pasta': 'images/main6.jpg',
    'pasta_shrimp': 'images/main6.jpg',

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

    'baklava': 'images/dessert1.jpg',
    'pakhlava': 'images/dessert1.jpg',
    'cheesecake': 'images/dessert2.jpg',
    'chocolate_cheesecake': 'images/dessert3.jpg',
    'choco_cheesecake': 'images/dessert3.jpg',
    'chocolate_cake': 'images/dessert4.jpg',
    'choco_cake': 'images/dessert4.jpg',
    'donuts3': 'images/dessert5.jpg',
    'donuts_3': 'images/dessert5.jpg',
    'donuts6': 'images/dessert6.jpg',
    'donuts_6': 'images/dessert6.jpg'
};

// Встроенные данные (fallback, если API недоступен)
let dishes = [
    { keyword: 'gaspacho', name: 'Гаспачо', price: 195, category: 'soup', kind: 'veg', count: '350 г', image: 'images/soup1.jpg' },
    { keyword: 'mushroom_soup', name: 'Грибной суп-пюре', price: 185, category: 'soup', kind: 'veg', count: '330 г', image: 'images/soup2.jpg' },
    { keyword: 'norwegian_soup', name: 'Норвежский суп', price: 270, category: 'soup', kind: 'fish', count: '330 г', image: 'images/soup3.jpg' },
    { keyword: 'ramen', name: 'Рамен', price: 375, category: 'soup', kind: 'meat', count: '425 г', image: 'images/soup4.jpg' },
    { keyword: 'tom_yum', name: 'Том ям с креветками', price: 650, category: 'soup', kind: 'fish', count: '500 г', image: 'images/soup5.jpg' },
    { keyword: 'chicken_soup', name: 'Куриный суп', price: 330, category: 'soup', kind: 'meat', count: '350 г', image: 'images/soup6.jpg' },
    { keyword: 'fried_potatoes_with_mushrooms', name: 'Жареная картошка с грибами', price: 150, category: 'main', kind: 'veg', count: '250 г', image: 'images/main1.jpg' },
    { keyword: 'lasagna', name: 'Лазанья', price: 385, category: 'main', kind: 'meat', count: '310 г', image: 'images/main2.jpg' },
    { keyword: 'chicken_cutlets_with_puree', name: 'Котлеты из курицы с картофельным пюре', price: 225, category: 'main', kind: 'meat', count: '280 г', image: 'images/main3.jpg' },
    { keyword: 'fish_cutlet_with_rice', name: 'Рыбная котлета с рисом и спаржей', price: 320, category: 'main', kind: 'fish', count: '270 г', image: 'images/main4.jpg' },
    { keyword: 'margherita_pizza', name: 'Пицца Маргарита', price: 450, category: 'main', kind: 'veg', count: '470 г', image: 'images/main5.jpg' },
    { keyword: 'shrimp_pasta', name: 'Паста с креветками', price: 340, category: 'main', kind: 'fish', count: '280 г', image: 'images/main6.jpg' },
    { keyword: 'korean_salad', name: 'Корейский салат с овощами и яйцом', price: 330, category: 'salad', kind: 'veg', count: '250 г', image: 'images/salad1.jpg' },
    { keyword: 'caesar_chicken', name: 'Цезарь с цыпленком', price: 370, category: 'salad', kind: 'meat', count: '220 г', image: 'images/salad2.jpg' },
    { keyword: 'caprese', name: 'Капрезе с моцареллой', price: 350, category: 'salad', kind: 'veg', count: '235 г', image: 'images/salad3.jpg' },
    { keyword: 'tuna_salad', name: 'Салат с тунцом', price: 480, category: 'salad', kind: 'fish', count: '250 г', image: 'images/salad4.jpg' },
    { keyword: 'fries_caesar', name: 'Картофель фри с соусом Цезарь', price: 280, category: 'salad', kind: 'veg', count: '235 г', image: 'images/salad5.jpg' },
    { keyword: 'fries_ketchup', name: 'Картофель фри с кетчупом', price: 260, category: 'salad', kind: 'veg', count: '235 г', image: 'images/salad6.jpg' },
    { keyword: 'orange_juice', name: 'Апельсиновый сок', price: 120, category: 'drink', kind: 'cold', count: '300 мл', image: 'images/drink1.jpg' },
    { keyword: 'apple_juice', name: 'Яблочный сок', price: 90, category: 'drink', kind: 'cold', count: '300 мл', image: 'images/drink2.jpg' },
    { keyword: 'carrot_juice', name: 'Морковный сок', price: 110, category: 'drink', kind: 'cold', count: '300 мл', image: 'images/drink3.jpg' },
    { keyword: 'cappuccino', name: 'Капучино', price: 180, category: 'drink', kind: 'hot', count: '300 мл', image: 'images/drink4.jpg' },
    { keyword: 'green_tea', name: 'Зеленый чай', price: 100, category: 'drink', kind: 'hot', count: '300 мл', image: 'images/drink5.jpg' },
    { keyword: 'black_tea', name: 'Черный чай', price: 90, category: 'drink', kind: 'hot', count: '300 мл', image: 'images/drink6.jpg' },
    { keyword: 'baklava', name: 'Пахлава', price: 220, category: 'dessert', kind: 'small', count: '300 г', image: 'images/dessert1.jpg' },
    { keyword: 'cheesecake', name: 'Чизкейк', price: 240, category: 'dessert', kind: 'medium', count: '125 г', image: 'images/dessert2.jpg' },
    { keyword: 'chocolate_cheesecake', name: 'Шоколадный чизкейк', price: 260, category: 'dessert', kind: 'medium', count: '125 г', image: 'images/dessert3.jpg' },
    { keyword: 'chocolate_cake', name: 'Шоколадный торт', price: 270, category: 'dessert', kind: 'small', count: '140 г', image: 'images/dessert4.jpg' },
    { keyword: 'donuts3', name: 'Пончики (3 штуки)', price: 410, category: 'dessert', kind: 'medium', count: '350 г', image: 'images/dessert5.jpg' },
    { keyword: 'donuts6', name: 'Пончики (6 штук)', price: 650, category: 'dessert', kind: 'large', count: '700 г', image: 'images/dessert6.jpg' }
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
// 1. ЗАГРУЗКА БЛЮД ЧЕРЕЗ API (функция для ЛР7) эта функция идёт на сервер, просит список блюд, получает JSON, 
// заменяет пути картинок на локальные и перерисовывает сайт.
// ======================================================
async function loadDishes() {
    try {
        const response = await fetch(
            `${API_BASE_URL}/labs/api/dishes/default?api_key=${API_KEY}`
        );

        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const data = await response.json();

        // Нормализуем данные: категория main-course → main,
        // и подменяем путь картинки на локальный
        dishes = data.map(dish => ({
            ...dish,
            category: dish.category === 'main-course' ? 'main' : dish.category,
            image: localImages[dish.keyword] || dish.image
        }));

        console.log('✅ Блюда загружены с API:', dishes.length, 'шт.');

        // Перерисовываем интерфейс с новыми данными
        renderDishes();
        renderOrderSummary();
    } catch (error) {
        console.error('❌ Не удалось загрузить блюда:', error);
        // Если API недоступен — остаются встроенные данные,
        // интерфейс уже отрисован при загрузке страницы
    }
}

// ======================================================
// 2. Отрисовка карточек (с фильтрами)
// ======================================================
function renderDishes() {
    document.querySelectorAll('.dishes-grid').forEach(container => {
        const category = container.dataset.category;
        const section = container.closest('.menu-section');
        const activeKind = section.dataset.activeFilter || null;

        let items = dishes.filter(d => d.category === category);
        if (activeKind) items = items.filter(d => d.kind === activeKind);

        items = items.sort((a, b) => {
            if (a.kind !== b.kind) return a.kind.localeCompare(b.kind);
            return a.name.localeCompare(b.name);
        });

        container.innerHTML = '';

        items.forEach(dish => {
            const card = document.createElement('div');
            card.className = 'dish-card';
            card.dataset.dish = dish.keyword;

            if (order[dish.category] && order[dish.category].keyword === dish.keyword) {
                card.classList.add('selected');
            }

            card.innerHTML = `
                <img src="${dish.image}" alt="${dish.name}">
                <p class="dish-price">${dish.price}₽</p>
                <p class="dish-name">${dish.name}</p>
                <p class="dish-weight">${dish.count}</p>
                <button type="button" class="add-btn">Добавить</button>
            `;

            card.addEventListener('click', () => selectDish(dish.keyword));
            container.appendChild(card);
        });
    });
}

// ======================================================
// 3. Выбор блюда
// ======================================================
function selectDish(keyword) {
    const dish = dishes.find(d => d.keyword === keyword);
    if (!dish) return;

    if (order[dish.category] && order[dish.category].keyword === keyword) {
        order[dish.category] = null;
    } else {
        order[dish.category] = dish;
    }

    renderDishes();
    renderOrderSummary();
}

// ======================================================
// 4. Фильтры
// ======================================================
function setupFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.closest('.menu-section');
            const kind = btn.dataset.kind;

            if (section.dataset.activeFilter === kind) {
                section.dataset.activeFilter = '';
                btn.classList.remove('active');
            } else {
                section.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                section.dataset.activeFilter = kind;
                btn.classList.add('active');
            }

            renderDishes();
        });
    });
}

// ======================================================
// 5. Блок "Ваш заказ"
// ======================================================
function renderOrderSummary() {
    const summary = document.getElementById('order-summary');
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
            const emptyText = cat === 'drink'
                ? 'Напиток не выбран'
                : (cat === 'dessert' ? 'Десерт не выбран' : 'Блюдо не выбрано');
            html += `<p class="order-empty">${emptyText}</p>`;
        }

        html += `</div>`;
    });

    html += `<div class="order-total">`;
    html += `<p class="order-category">Стоимость заказа</p>`;
    html += `<p class="order-dish">${total}₽</p>`;
    html += `</div>`;

    summary.innerHTML = html;
}

// ======================================================
// 6. Проверка состава ланча при отправке формы
// ======================================================
function checkLunchComposition() {
    const has = cat => order[cat] !== null;

    const anySelected = categoryOrder.some(cat => has(cat));
    if (!anySelected) {
        return 'Ничего не выбрано. Выберите блюда для заказа';
    }

    if (has('dessert') && !has('soup') && !has('main') && !has('salad') && !has('drink')) {
        return 'Выберите главное блюдо';
    }

    if ((has('drink') || has('dessert')) && !has('soup') && !has('main') && !has('salad')) {
        return 'Выберите главное блюдо';
    }

    if (has('salad') && !has('soup') && !has('main')) {
        return 'Выберите суп или главное блюдо';
    }

    if (has('soup') && !has('main') && !has('salad')) {
        return 'Выберите главное блюдо/салат/стартер';
    }

    if (has('soup') && has('salad') && !has('main') && !has('drink')) {
        return 'Выберите главное блюдо';
    }

    if (has('soup') && has('main') && has('salad') && !has('drink')) {
        return 'Выберите напиток';
    }

    return null;
}

// ======================================================
// 7. Модальное окно
// ======================================================
function showModal(text) {
    document.getElementById('modal-text').textContent = text;
    document.getElementById('modal-overlay').classList.add('visible');
}

function hideModal() {
    document.getElementById('modal-overlay').classList.remove('visible');
}

// ======================================================
// 8. Обработка отправки формы
// ======================================================
function setupFormSubmit() {
    const form = document.getElementById('order-form');
    form.addEventListener('submit', (e) => {
        const errorText = checkLunchComposition();
        if (errorText) {
            e.preventDefault();
            showModal(errorText);
        }
    });
}


function setupModal() {
    document.getElementById('modal-ok').addEventListener('click', hideModal);
}

// ======================================================
// 10. Запуск (сайт сразу показывает блюда из dishes.js, а потом loadDishes() 
// пытается получить свежие данные с сервера. Если сервер недоступен — сайт всё равно работает.
// ======================================================
document.addEventListener('DOMContentLoaded', () => {
    renderDishes();
    renderOrderSummary();
    setupFilters();
    setupFormSubmit();
    setupModal();
    loadDishes();
});

\\\loadDishes , которая через fetch делает GET-запрос на API сервера. В запросе передаётся мой персональный 
API ключ — без него сервер не отдаст данные. API возвращает JSON с блюдами, но пути к картинкам у сервера свои, 
поэтому я сделала объект localImages — он сопоставляет keyword блюда с локальным файлом картинки.
 Также API отдаёт категорию main-course, а у меня в HTML написано
 main — поэтому я нормализую категорию. Функция вызывается после загрузки страницы и обновляет интерфейс.




 \\\Fetch API — это современный способ делать запросы к серверу из браузера.
 Вместо старого громоздкого инструмента теперь используют одну простую функцию fetch().

Как работает fetch(): ты даёшь ей адрес (URL) и настройки, она сразу возвращает «обещание» (промис).
Когда сервер отвечает, в этом обещании приходит объект Response. Важно: даже если сервер вернул ошибку (404, 500),
промис всё равно считается успешным — надо самому проверить response.ok, и если не OK — выкинуть ошибку.
А чтобы достать сами данные, надо вызвать метод вроде response.json() или response.text() — они тоже возвращают 
промис.

Что есть у Response:

status — код ответа (200, 404 и т. д.);
ok — правда или ложь: правда, если код от 200 до 299;
headers — заголовки ответа;
методы для чтения тела: json() (для данных), text() (для текста), blob() (для картинок и файлов).
На чём это построено: Fetch — это часть браузерных Web API. В современных средах (Node.js, Deno, Bun) 
она тоже есть «из коробки».

AJAX — это не какой‑то отдельный инструмент, а идея: обновлять часть страницы без её полной перезагрузки.
 Раньше для этого брали XMLHttpRequest — он умеет слать запросы и получать ответы, но устроен неудобно.

XMLHttpRequest работает через методы open() и send(), а про изменения узнаёт через событие onreadystatechange.
 У него есть status, statusText, responseText.

Кросс‑доменные запросы (к другому сайту) возможны, но браузер не даст просто так взять ответ — работает
 правило CORS. Сервер должен явно сказать: «Я разрешаю этому сайту брать у меня данные».
  Без этого браузер заблокирует доступ к отв