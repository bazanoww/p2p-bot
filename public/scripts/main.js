let currentPage = 'home';

function navigate(page) {
    currentPage = page;
    switch (page) {
        case 'home':
            showHome();
            break;
        case 'profile':
            showProfile();
            break;
        case 'orders':
            showOrders();
            break;
        default:
            showHome();
    }
}

function showHome() {
    document.getElementById('content').innerHTML = `
        <h2>Добро пожаловать!</h2>
        <p>Выберите раздел для работы</p>
    `;
}

function showProfile() {
    document.getElementById('content').innerHTML = `
        <h2>Ваш профиль</h2>
        <p>Загрузка данных профиля...</p>
    `;
    // Здесь добавить код для получения данных из Telegram
}

function showOrders() {
    document.getElementById('content').innerHTML = `
        <h2>Мои заказы</h2>
        <p>Загрузка ваших заказов...</p>
    `;
    // Здесь добавить код для получения заказов
}

tg.onOpen((payload) => {
    console.log('Приложение открыто', payload);
    navigate('home');
});

tg.onOpen((payload) => {
    console.log('Приложение открыто', payload);
    // Здесь можно добавить логику для работы с данными пользователя
});

// Пример функции для отправки данных в бот
function sendDataToBot(data) {
    tg.sendData(JSON.stringify(data));
}
