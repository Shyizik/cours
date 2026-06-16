const express = require('express');
const mongoose = require('mongoose');
const { exec } = require('child_process');
const fs = require('fs');
const app = express();

// --- 1. Налаштування бази даних MongoDB та шляхів файлової системи ---
const mongoPath = 'F:\\mongodb-win32-x86_64-windows-6.0.29\\bin\\mongod.exe';
const dataPath = 'F:\\mongo-data';

/**
 * Функція для автоматичного запуску локального сервера MongoDB.
 * Перевіряє наявність директорії для зберігання даних і створює її за необхідності.
 */
function startMongo() {
    if (!fs.existsSync(dataPath)) {
        fs.mkdirSync(dataPath, { recursive: true });
        console.log(`Створено нову директорію для бази даних: ${dataPath}`);
    }

    const command = `start "" "${mongoPath}" --dbpath="${dataPath}"`;

    console.log('Ініціалізація запуску MongoDB...');
    exec(command, (err) => {
        if (err) {
            console.error('Помилка автоматичного запуску MongoDB:', err.message);
        } else {
            console.log('Процес MongoDB успішно запущено у фоновому режимі.');
        }
    });
}

// Виклик функції ініціалізації бази даних
startMongo();

// --- 2. Встановлення з'єднання з базою даних через Mongoose ---
// Використовується затримка для забезпечення повного запуску процесу mongod перед підключенням клієнта
setTimeout(() => {
    mongoose.connect('mongodb://127.0.0.1:27017/myAuthDB')
        .then(async () => {
            console.log('З\'єднання з MongoDB встановлено успішно.');
            // await User.deleteMany({}); // Очищення колекції користувачів (закоментовано для збереження даних)
        })
        .catch(err => {
            console.error('Помилка підключення до бази даних. Перевірте стан процесу MongoDB.', err);
        });
}, 2500);

// --- 3. Визначення схеми (Schema) та моделі (Model) користувача ---
const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
const User = mongoose.model('User', UserSchema);

// --- 4. Глобальні стилі інтерфейсу (CSS) ---
// Використання CSS-анімацій та стилізації елементів інтерфейсу
const styles = `
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
        
        body { 
            margin: 0; 
            background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab); 
            background-size: 400% 400%; 
            animation: gradient 15s ease infinite; 
            min-height: 100vh; 
            display: flex; 
            justify-content: center; 
            align-items: center; 
            font-family: 'Segoe UI', sans-serif; 
        }
        
        @keyframes gradient { 
            0% { background-position: 0% 50%; } 
            50% { background-position: 100% 50%; } 
            100% { background-position: 0% 50%; } 
        }
        
        .container { 
            background: linear-gradient(135deg, #fff5e6, #ffe4e1); 
            padding: 3rem; 
            border-radius: 20px; 
            box-shadow: 0 10px 30px rgba(0,0,0,0.15); 
            width: 450px; 
            text-align: center; 
            border: 4px solid #fff; 
        }
        
        h1 { 
            font-family: 'Press Start 2P', cursive; 
            font-size: 0.9rem; 
            color: #5d4037; 
            margin-bottom: 25px; 
            text-transform: uppercase; 
            line-height: 1.5;
        }
        
        input { 
            width: 85%; 
            padding: 12px; 
            border: 2px solid #d7ccc8; 
            border-radius: 5px; 
            margin-bottom: 15px; 
            font-family: 'Press Start 2P', cursive; 
            font-size: 0.6rem; 
            outline: none;
        }
        
        input:focus { border-color: #81c784; }
        
        button { 
            font-family: 'Press Start 2P', cursive; 
            font-size: 0.6rem; 
            padding: 12px; 
            cursor: pointer; 
            border: none; 
            border-radius: 5px; 
            background: #81c784; 
            color: white; 
            width: 95%; 
            transition: 0.2s; 
            margin-bottom: 10px;
        }
        
        button:hover { background: #66bb6a; }
        
        a { 
            font-family: 'Press Start 2P', cursive; 
            font-size: 0.5rem; 
            color: #5d4037; 
            text-decoration: none; 
            display: inline-block; 
            margin-top: 20px; 
            transition: 0.2s;
        }
        
        a:hover { color: #e73c7e; }
    </style>
`;

// --- 5. Налаштування проміжних обробників (Middleware) ---
// Парсинг вхідних даних у форматі urlencoded (дані HTML-форм)
app.use(express.urlencoded({ extended: false }));

// Логування вхідних HTTP-запитів для цілей моніторингу та зневадження
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] HTTP ${req.method} ${req.url}`);
    next();
});

// --- 6. Визначення маршрутів (Routes) веб-додатка ---

// Маршрут: Головна сторінка (Форма авторизації)
app.get('/', (req, res) => {
    res.send(`<html><head><meta charset="utf-8"><title>Вхід</title>${styles}</head><body>
        <div class="container">
            <h1>Вхід в систему</h1>
            <form action="/login" method="POST">
                <input type="text" name="username" placeholder="Логін" required>
                <input type="password" name="password" placeholder="Пароль" required>
                <button type="submit">Увійти</button>
            </form>
            <a href="/register">Немає акаунту? Реєстрація</a>
        </div>
    </body></html>`);
});

// Маршрут: Сторінка реєстрації нового користувача
app.get('/register', (req, res) => {
    res.send(`<html><head><meta charset="utf-8"><title>Реєстрація</title>${styles}</head><body>
        <div class="container">
            <h1>Реєстрація</h1>
            <form action="/register" method="POST">
                <input type="text" name="username" placeholder="Придумайте логін" required>
                <input type="password" name="password" placeholder="Придумайте пароль" required>
                <button type="submit">Створити акаунт</button>
            </form>
            <a href="/">&larr; Назад до входу</a>
        </div>
    </body></html>`);
});

// Обробник POST-запиту: Реєстрація користувача
app.post('/register', async (req, res) => {
    try {
        const newUser = new User({ username: req.body.username, password: req.body.password });
        // Асинхронне збереження документа в колекцію
        await newUser.save();
        // Перенаправлення на сторінку авторизації після успішної реєстрації
        res.redirect('/');
    } catch (err) {
        // Обробка помилки унікальності (MongoServerError: E11000 duplicate key error)
        res.send(`<html><head><meta charset="utf-8"><title>Помилка</title>${styles}</head><body>
            <div class="container">
                <h1>Помилка: Користувач вже існує</h1>
                <a href="/register">Спробувати інший логін</a>
            </div>
        </body></html>`);
    }
});

// Обробник POST-запиту: Авторизація користувача
app.post('/login', async (req, res) => {
    // Етап 1: Пошук користувача за унікальним ідентифікатором (логіном)
    const user = await User.findOne({ username: req.body.username });

    // Перевірка наявності користувача в базі даних
    if (!user) {
        return res.send(`<html><head><meta charset="utf-8"><title>Помилка</title>${styles}</head><body>
            <div class="container">
                <h1 style="color: #e57373;">Незареєстрований учасник</h1>
                <p style="font-family: 'Press Start 2P', cursive; font-size: 0.5rem; line-height: 1.5; color: #5d4037; margin-bottom: 20px;">
                    Облікового запису з таким логіном не існує.
                </p>
                <a href="/register" style="background: #81c784; color: white; padding: 10px; border-radius: 5px; text-decoration: none; display: block; margin-bottom: 10px;">Перейти до реєстрації</a>
                <a href="/">&larr; Назад до входу</a>
            </div>
        </body></html>`);
    }

    // Етап 2: Валідація введеного пароля
    // Примітка: У виробничому середовищі має використовуватись безпечне порівняння хешів
    if (user.password !== req.body.password) {
        return res.send(`<html><head><meta charset="utf-8"><title>Помилка</title>${styles}</head><body>
            <div class="container">
                <h1 style="color: #e57373;">Невірний пароль</h1>
                <p style="font-family: 'Press Start 2P', cursive; font-size: 0.5rem; line-height: 1.5; color: #5d4037; margin-bottom: 20px;">
                    Спробуйте ввести пароль ще раз.
                </p>
                <a href="/">&larr; Повернутися</a>
            </div>
        </body></html>`);
    }

    // Етап 3: Успішна авторизація та відображення панелі керування (особистого кабінету)
    res.send(`<html><head><meta charset="utf-8"><title>Кабінет</title>${styles}</head><body>
        <div class="container">
            <h1>Вітаємо, ${user.username}!</h1>
            <p style="font-family: 'Press Start 2P', cursive; font-size: 0.5rem; line-height: 1.5; color: #5d4037; margin-bottom: 20px;">
                Ви успішно пройшли автентифікацію.
            </p>
            <a href="/" style="background: #81c784; color: white; padding: 10px; border-radius: 5px; text-decoration: none; display: block; margin-bottom: 20px;">Вийти з облікового запису</a>
            
            <div style="border-top: 2px dashed #e57373; margin-top: 25px; padding-top: 25px;">
                <h2 style="font-family: 'Press Start 2P', cursive; font-size: 0.6rem; color: #e57373; margin-bottom: 15px;">Керування профілем</h2>
                <form action="/delete-account" method="POST" style="margin: 0;">
                    <input type="hidden" name="username" value="${user.username}">
                    <input type="password" name="password" placeholder="Пароль для підтвердження" required>
                    <button type="submit" style="background: #e57373;">Видалити мій обліковий запис</button>
                </form>
            </div>
        </div>
    </body></html>`);
});

// Обробник POST-запиту: Видалення облікового запису
app.post('/delete-account', async (req, res) => {
    try {
        // Атомарна операція: пошук і видалення документа за умови повного збігу облікових даних
        const deletedUser = await User.findOneAndDelete({
            username: req.body.username,
            password: req.body.password
        });

        // Перевірка результату виконання запиту
        if (deletedUser) {
            res.send(`<html><head><meta charset="utf-8"><title>Видалення завершено</title>${styles}</head><body>
                <div class="container">
                    <h1>Акаунт видалено</h1>
                    <p style="font-family: 'Press Start 2P', cursive; font-size: 0.5rem; line-height: 1.5; color: #5d4037; margin-bottom: 20px;">
                        Ваш обліковий запис було успішно вилучено з бази даних.
                    </p>
                    <a href="/">&larr; На головну</a>
                </div>
            </body></html>`);
        } else {
            res.send(`<html><head><meta charset="utf-8"><title>Помилка</title>${styles}</head><body>
                <div class="container">
                    <h1>Помилка видалення</h1>
                    <p style="font-family: 'Press Start 2P', cursive; font-size: 0.5rem; line-height: 1.5; color: #e57373; margin-bottom: 20px;">
                        Введено невірний пароль підтвердження. Операцію скасовано.
                    </p>
                    <a href="/">&larr; Повернутися</a>
                </div>
            </body></html>`);
        }
    } catch (err) {
        // Обробка непередбачених помилок на рівні сервера
        res.status(500).send("Внутрішня помилка сервера.");
    }
});

// Глобальний обробник помилок 404 (Ресурс не знайдено)
app.use((req, res) => {
    res.status(404).send(`<html><head><meta charset="utf-8"><title>404</title>${styles}</head><body>
        <div class="container">
            <h1>404: Сторінку не знайдено</h1>
            <a href="/">&larr; На головну</a>
        </div>
    </body></html>`);
});

// --- 7. Ініціалізація та запуск веб-сервера ---
const PORT = 3000;
app.listen(PORT, () => {
    console.log('-------------------------------------------');
    console.log('Сервер Express успішно ініціалізовано.');
    console.log(`Прослуховування порту: http://localhost:${PORT}`);
    console.log('-------------------------------------------');
});