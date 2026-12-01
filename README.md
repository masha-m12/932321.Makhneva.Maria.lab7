# 932321.Makhneva.Maria.lab7  

## Лабораторная работа №7. Работа с базой данных (SQLite) и CRUD-операции.  

### Описание работы  

Разработан REST-подобный API на Node.js с использованием фреймворка Express и реляционной базы данных SQLite. Реализована сущность «*События*» (events). Выполнены CRUD-операции (создание, чтение, обновление, удаление). Строгая валидация входящих данных согласно заданию. Настроены Express-маршруты, обрабатывающие GET, POST, PUT и DELETE запросы.  

### Реализация  
  
**Инициализация проекта:** настроен `package.json`, установлен `Express` и `sqlite3`, сервер запускается через `npm start`.  
**База данных:** `database.js` отвечает за подключение к SQLite и создание таблицы `events`.  
**CRUD-функции:** логика работы с базой данных вынесена в `events.js` (функции `createEvent`, `getEvents`, `updateEvent`, `deleteEvent`).  
**Маршруты:** `/api/events`, `/api/events/:id`.  

### Запуск проекта  

1. Запустите сервер:  
```bash  
npm start  
```  
2. Откройте в браузере: `http://localhost:3000`.  

**Примеры запросов:**  
1.Создать событие (POST)  
```bash  
curl -i -X POST http://localhost:3000/api/events -H "Content-Type: application/json" -d "{\"event_name\": \"Конференция\", \"date\": \"2028-05-15T10:00:00\", \"location\": \"Москва\"}"  
```  
`http://localhost:3000/api/events`  
Вернёт статус 201 и созданный объект:  
```bash  
[
  {
    "id": 1,
    "event_name": "Конференция",
    "date": "2028-05-15T10:00:00",
    "location": "Москва"
  }
]
```  

2. Получить все события (GET)  
```bash  
curl -i http://localhost:3000/api/events
```  
`http://localhost:3000/api/events`  
Вернёт статус 200 и массив всех событий:  
```bash  
[
  {
    "id": 1,
    "event_name": "Конференция",
    "date": "2028-05-15T10:00:00",
    "location": "Москва"
  }
]
```  

3. Получить события с фильтрацией по дате (GET с query-параметром)  
```bash  
curl -i "http://localhost:3000/api/events?after=2029-01-01"
```  
`http://localhost:3000/api/events?after=2029-01-01`  
Вернёт статус 200 и массив событий, дата которых больше указанной. (Если событий после этой даты нет, вернётся пустой массив [] - пример).  
```bash  
[]
```  

4. Обновить событие (PUT)  
```bash  
curl -i -X PUT http://localhost:3000/api/events/1 -H "Content-Type: application/json" -d "{\"event_name\": \"Конференция (обновлено)\", \"date\": \"2028-06-01T10:00:00\", \"location\": \"Санкт-Петербург\"}"
```  
`http://localhost:3000/api/events`  
Вернёт статус 200 и обновлённый объект:  
```bash  
[
  {
    "id": 1,
    "event_name": "Конференция (обновлено)",
    "date": "2028-06-01T10:00:00",
    "location": "Санкт-Петербург"
  }
]
```  

5. Удалить событие (DELETE)  
```bash  
curl -i -X DELETE http://localhost:3000/api/events/1
```  
`http://localhost:3000/api/events`  
Вернёт статус 204 и пустой объект:  
```bash  
[]
```  

**Примеры обработки ошибок:**  
1. Попытка создать событие с датой в прошлом (400)  
```bash  
curl -i -X POST http://localhost:3000/api/events -H "Content-Type: application/json" -d "{\"event_name\": \"Старое событие\", \"date\": \"2020-01-01T10:00:00\", \"location\": \"Москва\"}"
```  
Вернёт статус 400: `{"error": "Дата события должна быть в будущем"}`  

2. Попытка удалить несуществующее событие (404)  
```bash  
curl -i -X DELETE http://localhost:3000/api/events/999
```  
Вернёт статус 404: `{"error": "Событие не найдено"}`  

**Инструменты:** Node.js, Express, SQLite, npm, терминал.  
