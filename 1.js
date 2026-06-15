// Підключення вбудованого модуля для роботи з HTTP
const http = require('http');

// Імітація бази даних: масив для збереження користувачів у пам'яті (очищується при перезапуску сервера)
const users = ['User 1', 'User 2', 'Bohdan'];

// Загальні CSS-стилі, які підключаються до кожної сторінки для єдиного дизайну
const commonStyles = `
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f9; color: #333; display: flex; flex-direction: column; align-items: center; padding-top: 50px; }
        h1 { color: #4a235a; }
        form { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); display: flex; gap: 10px; margin-bottom: 20px; }
        input { padding: 10px; border: 1px solid #ccc; border-radius: 4px; font-size: 16px; outline: none; }
        input:focus { border-color: #4a235a; }
        button { padding: 10px 20px; background-color: #4a235a; color: white; border: none; border-radius: 4px; font-size: 16px; cursor: pointer; transition: background 0.3s; }
        button:hover { background-color: #2f1539; }
        ul { list-style: none; padding: 0; width: 100%; max-width: 300px; }
        li { background: white; margin-bottom: 10px; padding: 15px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); text-align: center; font-size: 18px; font-weight: 500; }
        a { color: #4a235a; text-decoration: none; font-weight: bold; margin-top: 15px; }
        a:hover { text-decoration: underline; }
    </style>
`;

// Створення HTTP-сервера та функція-обробник запитів
const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    // МАРШРУТ 1: Головна сторінка ("/")
    // Відображає привітання та форму для створення нового користувача
    if (url === '/') {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.write(`
            <!DOCTYPE html>
            <html>
            <head><title>Головна</title>${commonStyles}</head>
            <body>
                <h1>Welcome to my Node.js Server!</h1>
                <form action="/create-user" method="POST">
                    <input type="text" name="username" placeholder="Введіть Username..." required>
                    <button type="submit">Send</button>
                </form>
                <a href="/users">Переглянути список користувачів &rarr;</a>
            </body>
            </html>
        `);
        return res.end();
    }

    // МАРШРУТ 2: Сторінка списку користувачів ("/users")
    // Динамічно генерує список <li> на основі поточного стану масиву users
    if (url === '/users') {
        const usersHtmlList = users.map(user => `<li>${user}</li>`).join('');

        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.write(`
            <!DOCTYPE html>
            <html>
            <head><title>Список користувачів</title>${commonStyles}</head>
            <body>
                <h1>Список користувачів</h1>
                <ul>
                    ${usersHtmlList}
                </ul>
                <a href="/">&larr; Повернутися на головну</a>
            </body>
            </html>
        `);
        return res.end();
    }

    // МАРШРУТ 3: Обробка відправки форми ("/create-user")
    // Приймає POST-запит, парсить дані та додає нового користувача в масив
    if (url === '/create-user' && method === 'POST') {
        const body = [];

        // Збір фрагментів вхідних даних (streams)
        req.on('data', (chunk) => {
            body.push(chunk);
        });

        // Виконується, коли всі дані отримано
        return req.on('end', () => {
            // Конвертація буфера в рядок (вигляд: "username=ВведенеІмя")
            const parsedBody = Buffer.concat(body).toString();

            // Відсікання "username=" для отримання самого значення
            const username = parsedBody.split('=')[1];

            // Декодування спецсимволів та пробілів з URL-формату
            const decodedUsername = decodeURIComponent(username.replace(/\+/g, ' '));

            console.log('New User Added:', decodedUsername);

            // Якщо ім'я не порожнє — додаємо його до масиву
            if (decodedUsername) {
                users.push(decodedUsername);
            }

            // Перенаправлення (Redirect 302) на сторінку /users після успішного збереження
            res.statusCode = 302;
            res.setHeader('Location', '/users');
            return res.end();
        });
    }

    // МАРШРУТ 4: Обробка помилки 404 (якщо користувач ввів неіснуючий URL)
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.write(`<html><head><title>404</title>${commonStyles}</head><body><h1>404 - Сторінку не знайдено</h1><a href="/">&larr; На головну</a></body></html>`);
    res.end();
});

// Запуск сервера на 3000 порту
server.listen(3000, () => {
    console.log('Сервер запущено: http://localhost:3000');
});