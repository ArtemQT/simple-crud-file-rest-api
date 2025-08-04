# 🚀 User Management REST API

Простое и эффективное REST API для управления пользователями, построенное на стеке Node.js + Express.

## 📂 Структура проекта
src/
├── controllers/ # Бизнес-логика
│ └── usersController.js
├── helpers/ # Вспомогательные функции
│ └── fileHelper.js
├── models/ # Работа с данными
│ └── usersModel.js
├── routes/ # Маршрутизация
│ └── usersRoute.js
├── app.js # Основной файл приложения
└── users.json # База данных (JSON)

text

## 🛠 Технологии

- **Node.js** - JavaScript runtime
- **Express** - Веб-фреймворк
- **UUID** - Генерация уникальных ID
- **FS/promises** - Работа с файловой системой

## 🔌 Установка и запуск

1. Клонировать репозиторий:
```bash
git clone https://github.com/your-repo.git
cd nodeJS-express-REST-api
Установить зависимости:

bash
npm install
Запустить сервер:

bash
node src/app.js
Сервер будет доступен по адресу: http://localhost:3000

📡 API Endpoints
Получить всех пользователей
http
GET /api/users
Получить конкретного пользователя
http
GET /api/users/:id
Создать пользователя
http
POST /api/users
Content-Type: application/json

{
  "userName": "John Doe",
  "userEmail": "john@example.com"
}
Обновить пользователя
http
PUT /api/users/:id
Content-Type: application/json

{
  "userName": "Updated Name",
  "userEmail": "updated@example.com"
}
Удалить пользователя
http
DELETE /api/users/:id