const express = require('express');
const app = express();

// 1. Статичний файл (CSS) — віддаємо його за запитом /style.css
app.get('/style.css', (req, res) => {
    res.type('text/css');
    res.send('body { background: #f4f4f4; } h1 { color: blue; }');
});

// 2. Маршрут "/" — головна сторінка
app.get('/', (req, res) => {
    res.send(`
        <html>
            <head><link rel="stylesheet" href="/style.css"></head>
            <body><h1>Home Page</h1><a href="/users">Users</a></body>
        </html>
    `);
});

// 3. Маршрут "/users" — сторінка користувачів
app.get('/users', (req, res) => {
    res.send(`
        <html>
            <head><link rel="stylesheet" href="/style.css"></head>
            <body><h1>Users Page</h1><a href="/">Home</a></body>
        </html>
    `);
});

app.listen(3000);