// ======================================================
// ЛР9: История заказов + просмотр / редактирование / удаление
// ======================================================
const API_BASE_URL = 'https://web-basics-api-gagashaggy.msk1.amvera.tech';
const API_KEY = '7272804e-82f8-399a-ad76-003fc19f623b';

let dishes = [];
let orders = [];
let currentOrderId = null;

// ======================================================
// ЗАГРУЗКА БЛЮД (нужны для отображения названий и цен)
// ======================================================
async function loadDishes() {
    try {
        const response = await fetch(
            `${API_BASE_URL}/labs/api/dishes/default?api_key=${API_KEY}`
        );
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        dishes = await response.json();
    } catch (error) {
        console.warn('Не удалось загрузить блюда:', error);
    }
}

function getDishById(id) {
    return dishes.find(d => d.id === id) || null;
}

// ======================================================
// ЗАГРУЗКА ЗАКАЗОВ
// ======================================================
async function loadOrders() {
    try {
        const response = await fetch(
            `${API_BASE_URL}/labs/api/orders?api_key=${API_KEY}`
        );
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        orders = await response.json();

        // Сортировка по убыванию даты (новые сверху)
        orders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

        renderOrdersTable();
    } catch (error) {
        console.error('Не удалось загрузить заказы:', error);
        showToast('Не удалось загрузить список заказов', 'error');
    }
}

// ======================================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ======================================================
function formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${day}.${month}.${year} ${hours}:${minutes}`;
}

function getDishNames(order) {
    const ids = [order.soup_id, order.main_course_id, order.salad_id, order.drink_id, order.dessert_id];
    const names = ids
        .filter(id => id && id > 0)
        .map(id => {
            const dish = getDishById(id);
            return dish ? dish.name : null;
        })
        .filter(Boolean);
    return names.join(', ');
}

function getOrderTotal(order) {
    const ids = [order.soup_id, order.main_course_id, order.salad_id, order.drink_id, order.dessert_id];
    return ids.reduce((sum, id) => {
        const dish = getDishById(id);
        return sum + (dish ? dish.price : 0);
    }, 0);
}

function getDeliveryTimeText(order) {
    if (order.delivery_type === 'by_time' && order.delivery_time) {
        return order.delivery_time;
    }
    return 'В течение дня (с 07:00 до 23:00)';
}

// ======================================================
// ОТРИСОВКА ТАБЛИЦЫ
// ======================================================
function renderOrdersTable() {
    const tbody = document.getElementById('orders-tbody');
    const emptyMsg = document.getElementById('orders-empty');

    if (orders.length === 0) {
        tbody.innerHTML = '';
        emptyMsg.style.display = 'block';
        return;
    }

    emptyMsg.style.display = 'none';
    tbody.innerHTML = '';

    orders.forEach((order, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${formatDate(order.created_at)}</td>
            <td>${getDishNames(order)}</td>
            <td>${getOrderTotal(order)}₽</td>
            <td>${getDeliveryTimeText(order)}</td>
            <td class="actions-cell">
                <button class="action-btn view-btn" data-id="${order.id}" title="Подробнее">👁</button>
                <button class="action-btn edit-btn" data-id="${order.id}" title="Редактировать">✏</button>
                <button class="action-btn delete-btn" data-id="${order.id}" title="Удалить">🗑</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Навешиваем обработчики
    tbody.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => openViewModal(Number(btn.dataset.id)));
    });
    tbody.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => openEditModal(Number(btn.dataset.id)));
    });
    tbody.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => openDeleteModal(Number(btn.dataset.id)));
    });
}

// ======================================================
// СОСТАВ ЗАКАЗА (строки для модалок)
// ======================================================
function buildCompositionHtml(order) {
    const rows = [
        { label: 'Суп', id: order.soup_id },
        { label: 'Основное блюдо', id: order.main_course_id },
        { label: 'Салат', id: order.salad_id },
        { label: 'Напиток', id: order.drink_id },
        { label: 'Десерт', id: order.dessert_id }
    ];
    let html = '';
    rows.forEach(row => {
        if (row.id && row.id > 0) {
            const dish = getDishById(row.id);
            if (dish) {
                html += `<div class="modal-row">
                    <span>${row.label}</span>
                    <span>${dish.name} (${dish.price}₽)</span>
                </div>`;
            }
        }
    });
    return html;
}

// ======================================================
// МОДАЛКА ПРОСМОТРА
// ======================================================
function openViewModal(id) {
    const order = orders.find(o => o.id === id);
    if (!order) return;

    document.getElementById('view-date').textContent = formatDate(order.created_at);
    document.getElementById('view-name').textContent = order.full_name;
    document.getElementById('view-address').textContent = order.delivery_address;
    document.getElementById('view-time').textContent = getDeliveryTimeText(order);
    document.getElementById('view-phone').textContent = order.phone;
    document.getElementById('view-email').textContent = order.email;
    document.getElementById('view-comment').textContent = order.comment || '—';
    document.getElementById('view-composition').innerHTML = buildCompositionHtml(order);
    document.getElementById('view-total').textContent = `Стоимость: ${getOrderTotal(order)}₽`;

    document.getElementById('view-modal').classList.add('visible');
}

// ======================================================
// МОДАЛКА РЕДАКТИРОВАНИЯ
// ======================================================
function openEditModal(id) {
    const order = orders.find(o => o.id === id);
    if (!order) return;

    currentOrderId = id;

    document.getElementById('edit-date').textContent = formatDate(order.created_at);
    document.getElementById('edit-name').value = order.full_name || '';
    document.getElementById('edit-address').value = order.delivery_address || '';
    document.getElementById('edit-email').value = order.email || '';
    document.getElementById('edit-phone').value = order.phone || '';
    document.getElementById('edit-comment').value = order.comment || '';
    document.getElementById('edit-composition').innerHTML = buildCompositionHtml(order);
    document.getElementById('edit-total').textContent = `Стоимость: ${getOrderTotal(order)}₽`;

    // Тип доставки
    if (order.delivery_type === 'by_time') {
        document.getElementById('edit-asap').checked = false;
        document.getElementById('edit-scheduled').checked = true;
        document.getElementById('edit-time').value = order.delivery_time || '';
        document.getElementById('edit-time').style.display = 'block';
    } else {
        document.getElementById('edit-asap').checked = true;
        document.getElementById('edit-scheduled').checked = false;
        document.getElementById('edit-time').value = '';
        document.getElementById('edit-time').style.display = 'none';
    }

    document.getElementById('edit-modal').classList.add('visible');
}

// ======================================================
// СОХРАНЕНИЕ ИЗМЕНЕНИЙ (PUT)
// ======================================================
async function saveOrder() {
    const deliveryType = document.getElementById('edit-scheduled').checked ? 'by_time' : 'now';
    const deliveryTime = document.getElementById('edit-time').value;

    if (deliveryType === 'by_time' && !deliveryTime) {
        showToast('Укажите время доставки', 'error');
        return;
    }

    const payload = {
        full_name: document.getElementById('edit-name').value,
        email: document.getElementById('edit-email').value,
        phone: document.getElementById('edit-phone').value,
        delivery_address: document.getElementById('edit-address').value,
        delivery_type: deliveryType,
        comment: document.getElementById('edit-comment').value
    };
    if (deliveryType === 'by_time') {
        payload.delivery_time = deliveryTime;
    } else {
        payload.delivery_time = null;
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}/labs/api/orders/${currentOrderId}?api_key=${API_KEY}`,
            {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            }
        );
        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errText}`);
        }

        closeModal('edit-modal');
        showToast('Заказ успешно изменён', 'success');
        await loadOrders();
    } catch (error) {
        console.error('Ошибка сохранения заказа:', error);
        showToast('Не удалось изменить заказ', 'error');
    }
}

// ======================================================
// МОДАЛКА УДАЛЕНИЯ
// ======================================================
function openDeleteModal(id) {
    currentOrderId = id;
    document.getElementById('delete-modal').classList.add('visible');
}

async function confirmDelete() {
    try {
        const response = await fetch(
            `${API_BASE_URL}/labs/api/orders/${currentOrderId}?api_key=${API_KEY}`,
            { method: 'DELETE' }
        );
        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errText}`);
        }

        closeModal('delete-modal');
        showToast('Заказ успешно удалён', 'success');
        await loadOrders();
    } catch (error) {
        console.error('Ошибка удаления заказа:', error);
        showToast('Не удалось удалить заказ', 'error');
    }
}

// ======================================================
// ЗАКРЫТИЕ МОДАЛОК
// ======================================================
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('visible');
}

function setupModals() {
    // Крестики
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal-overlay').classList.remove('visible');
        });
    });

    // Клик по фону
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.classList.remove('visible');
        });
    });

    // Кнопка ОК в просмотре
    document.getElementById('view-ok').addEventListener('click', () => closeModal('view-modal'));

    // Кнопки редактирования
    document.getElementById('edit-cancel').addEventListener('click', () => closeModal('edit-modal'));
    document.getElementById('edit-save').addEventListener('click', saveOrder);

    // Кнопки удаления
    document.getElementById('delete-cancel').addEventListener('click', () => closeModal('delete-modal'));
    document.getElementById('delete-confirm').addEventListener('click', confirmDelete);

    // Переключение видимости поля времени
    document.getElementById('edit-asap').addEventListener('change', () => {
        document.getElementById('edit-time').style.display = 'none';
    });
    document.getElementById('edit-scheduled').addEventListener('change', () => {
        document.getElementById('edit-time').style.display = 'block';
    });
}

// ======================================================
// TOAST-УВЕДОМЛЕНИЯ
// ======================================================
function showToast(text, type) {
    const toast = document.getElementById('toast');
    toast.textContent = text;
    toast.className = `toast visible ${type}`;
    setTimeout(() => {
        toast.classList.remove('visible');
    }, 3000);
}

// ======================================================
// ЗАПУСК
// ======================================================
document.addEventListener('DOMContentLoaded', async () => {
    setupModals();
    await loadDishes();
    await loadOrders();
});