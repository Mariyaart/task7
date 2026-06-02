const express = require('express');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

let activeTasks = [
    'Опанувати JavaScript',
    'Опанувати Node.js'
];

let completedTasks = [
    'Опанувати HTML та CSS',
    'Опанувати Git та GitHub'
];

app.get('/', (req, res) => {

    const activeHtml = activeTasks
        .map(task =>
            `<li><input type="checkbox"> ${task}</li>`
        )
        .join('');

    const completedHtml = completedTasks
        .map(task =>
            `<li><input type="checkbox" checked> ${task}</li>`
        )
        .join('');

    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>Список завдань</title>
        <link rel="stylesheet" href="/style.css">
    </head>

    <body>

        <h1>Список завдань</h1>

        <form action="/add" method="POST">
            <input
                type="text"
                name="task"
                placeholder="Введіть нове завдання"
                required>
            <button type="submit">
                Додати завдання
            </button>
        </form>

        <h2>Додані завдання</h2>

        <ul>
            ${activeHtml}
        </ul>

        <form action="/complete" method="POST">
            <button type="submit">
                Виконати завдання
            </button>
        </form>

        <h2>Виконані завдання</h2>

        <ul>
            ${completedHtml}
        </ul>

    </body>
    </html>
    `);
});

app.post('/add', (req, res) => {

    activeTasks.push(req.body.task);

    res.redirect('/');
});

app.post('/complete', (req, res) => {

    completedTasks.push(...activeTasks);

    activeTasks = [];

    res.redirect('/');
});

app.listen(3000, () => {
    console.log('Сервер працює на порту 3000');
});