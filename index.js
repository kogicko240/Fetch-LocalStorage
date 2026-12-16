// Сверстать три кнопки (сделано в HTML)
// Первая кнопка получает юзера с айди 5 по ссылке https://jsonplaceholder.typicode.com/users/5
// Вторая кнопка сохраняет его имя и фамилию в localStorage
// Третья кнопка выводит сохраненное имя на страницу
// При обновлении страницы если есть сохраненное имя оно должно быть автоматически выведено

const fetchBtn = document.getElementById('fetch-btn');
const saveBtn = document.getElementById('save-btn');
const showBtn = document.getElementById('show-btn');
const resultSpan = document.getElementById('result');

// Переменная для хранения данных пользователя после запроса
let currentUser = null;

// 1. Первая кнопка: получает юзера с ID 5
fetchBtn.addEventListener('click', async () => {
    try {
        resultSpan.textContent = 'Загрузка...';
        const response = await fetch('https://jsonplaceholder.typicode.com/users/5');
        
        if (!response.ok) {
            throw new Error('Ошибка сети');
        }
        
        currentUser = await response.json();
        resultSpan.textContent = `Получен: ${currentUser.name} (${currentUser.username})`;
        console.log('Данные пользователя:', currentUser);
    } catch (error) {
        resultSpan.textContent = 'Ошибка при получении данных';
        console.error(error);
    }
});

// 2. Вторая кнопка: сохраняет имя и фамилию в localStorage
saveBtn.addEventListener('click', () => {
    if (!currentUser) {
        resultSpan.textContent = 'Сначала получите юзера (нажмите 1-ю кнопку)';
        return;
    }

    // Имя и фамилия уже содержатся в свойстве name (например: "Chelsey Dietrich")
    localStorage.setItem('userFullName', currentUser.name);
    resultSpan.textContent = 'Имя и фамилия сохранены в localStorage!';
});

// 3. Третья кнопка: выводит сохраненное имя на страницу
showBtn.addEventListener('click', () => {
    const savedName = localStorage.getItem('userFullName');
    
    if (savedName) {
        resultSpan.textContent = savedName;
    } else {
        resultSpan.textContent = 'В localStorage ничего не сохранено';
    }
});

// 4. При обновлении страницы автоматический вывод сохраненного имени
window.addEventListener('DOMContentLoaded', () => {
    const savedName = localStorage.getItem('userFullName');
    if (savedName) {
        resultSpan.textContent = savedName;
    }
});
