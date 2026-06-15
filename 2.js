const express = require('express');
const app = express();

// Middleware 1: Логування
app.use((req, res, next) => {
    console.log('Log 1: Request received');
    next();
});

// Middleware 2: Логування
app.use((req, res, next) => {
    console.log('Log 2: Processing request');
    next();
});

// Маршрут: /users
app.use('/users', (req, res) => {
    console.log('Handler: /users');
    res.send('<h1>Users Page</h1>');
});

// Маршрут: /
app.use('/', (req, res) => {
    console.log('Handler: /');
    res.send('<h1>Home Page</h1>');
});

// Запуск сервера
app.listen(3000, () => console.log('Server running on port 3000'));