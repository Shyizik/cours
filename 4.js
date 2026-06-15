const express = require('express');
const app = express();

const users = ['User 1', 'User 2', 'Bohdan'];

// Твій стиль з першої лаби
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

app.use(express.urlencoded({ extended: false }));

// Головна сторінка
app.get('/', (req, res) => {
    res.send(`
        <html>
            <head><title>Головна</title>${commonStyles}</head>
            <body>
                <h1>Welcome to my Node.js Server!</h1>
                <form action="/add-user" method="POST">
                    <input type="text" name="username" placeholder="Введіть Username..." required>
                    <button type="submit">Send</button>
                </form>
                <a href="/users">Переглянути список користувачів &rarr;</a>
            </body>
        </html>
    `);
});

// Обробка POST-запиту
app.post('/add-user', (req, res) => {
    users.push(req.body.username);
    res.redirect('/users');
});

// Список користувачів
app.get('/users', (req, res) => {
    const list = users.map(u => `<li>${u}</li>`).join('');
    res.send(`
        <html>
            <head><title>Список користувачів</title>${commonStyles}</head>
            <body>
                <h1>Список користувачів</h1>
                <ul>${list}</ul>
                <a href="/">&larr; Повернутися на головну</a>
            </body>
        </html>
    `);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));